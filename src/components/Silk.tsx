"use client";

import { useEffect, useRef } from "react";

const VERT = `attribute vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;

// A sheet of pale silk: icy blue above a slow ridge, pink below it, with glints of light running along the fold.
const FRAG = `
precision highp float;
uniform vec2 res; uniform float t; uniform float dark; uniform vec3 bg;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.03 + 17.; a *= .5; } return v; }

// Height of the ridge: high at both sides, a shoulder on each slope, lowest in the middle.
float ridge(float x){
  float u = sqrt(x * x + .006) * 2.;
  return .19 + .235 * pow(u, 1.5) + .05 * sin(u * 8.6 - 1.9) + .022 * sin(x * 7. + t * .32) + .016 * sin(x * 13. - t * .23);
}

// Short slanted strokes of light in rows that follow the ridge.
float glints(float x, float d, float offset, float seed){
  float s = x * 62. + d * 30. + t * .22 + seed * 9.;
  float cell = floor(s), f = fract(s) - .5;
  float r = hash(vec2(cell, seed));
  float row = d - offset - (r - .5) * .03;
  float body = exp(-f * f * 11.) * exp(-row * row * 5200.);
  float cluster = smoothstep(.22, .60, noise(vec2(x * 5.5 + seed * 3., t * .12)));
  return body * (.25 + .75 * r) * cluster * (.7 + .3 * sin(t * (.6 + r) + r * 40.));
}

void main(){
  vec2 uv = gl_FragCoord.xy / res;
  float span = clamp(res.x / res.y / 1.5, .5, 1.);
  float x = (uv.x - .5) * span, y = uv.y;

  float warp = fbm(vec2(x * 3. + t * .04, y * 2.2 - t * .03));
  float d = y - ridge(x) + (warp - .5) * .10;

  // Fine folds, stretched along the ridge so they read as fabric.
  float fine = fbm(vec2(x * 4. + d * 7. + t * .05, d * 15. - x * 5. * sign(x)));
  float folds = .5 + .5 * sin(d * 26. + warp * 9. + abs(x) * 7. - t * .18);

  vec3 ice   = mix(vec3(.73, .955, .985), vec3(.05, .27, .36), dark);
  vec3 peri  = mix(vec3(.69, .79, .985),  vec3(.14, .19, .46), dark);
  vec3 pink  = mix(vec3(.945, .74, .855), vec3(.38, .13, .30), dark);
  vec3 peach = mix(vec3(1., .82, .68),    vec3(.44, .20, .07), dark);

  vec3 col = mix(peri, ice, smoothstep(-.01, .13, d + (fine - .5) * .10));
  col = mix(pink, col, smoothstep(-.17, .015, d + (fine - .5) * .08));
  col = mix(col, pink, smoothstep(.30, .56, abs(x) + (warp - .5) * .25) * .75);
  col = mix(col, peach, smoothstep(.50, .80, fbm(vec2(x * 3.2 + 8., y * 2.6 - t * .03))) * .55);

  // Mostly highlights: dark folds would turn the pastels grey.
  float sheen = mix(.17, .08, dark);
  col += (folds - .28) * sheen * exp(-d * d * 26.) + (fine - .40) * sheen * 1.1;

  // Dissolve into the page above and below.
  float cover = (1. - smoothstep(.05, .33, d + (warp - .5) * .10)) * smoothstep(0., .20, y);
  cover *= mix(1., .9, dark);
  col = mix(bg, col, clamp(cover, 0., 1.));

  float g = glints(x, d, .0, 1.) + .75 * glints(x, d, .042, 2.) + .55 * glints(x, d, -.038, 3.);
  float halo = exp(-d * d * 420.) * .20 * smoothstep(.35, .7, noise(vec2(x * 5.5 + 3., t * .12)));
  col += (g * 1.5 + halo) * mix(1., .55, dark) * smoothstep(.02, .16, y);

  col += (hash(gl_FragCoord.xy) - .5) / 160.;   // hides banding
  gl_FragColor = vec4(clamp(col, 0., 1.), 1.);
}`;

/** Animated silk behind the hero. Without WebGL the CSS colour wash underneath stays visible. */
export default function Silk() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const program = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const shader = gl.createShader(type);
      if (!shader) return;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const a = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(a);
    gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
    const u = (name: string) => gl.getUniformLocation(program, name);
    const uRes = u("res"), uT = u("t"), uDark = u("dark"), uBg = u("bg");

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, last = 0, onScreen = true;

    const draw = (now: number) => {
      gl.uniform1f(uT, still.matches ? 12 : 12 + now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 32) return;   // ~30 fps is plenty for motion this slow
      last = now;
      draw(now);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      draw(performance.now());
      if (onScreen && !still.matches) frame = requestAnimationFrame(loop);
    };
    const theme = () => {
      const light = document.documentElement.dataset.theme === "light";
      gl.uniform1f(uDark, light ? 0 : 1);
      if (light) gl.uniform3f(uBg, 253 / 255, 252 / 255, 250 / 255);
      else gl.uniform3f(uBg, 14 / 255, 15 / 255, 17 / 255);
      run();
    };
    const size = () => {
      // Soft imagery: render below full resolution to stay light on the GPU.
      const scale = Math.min(1, 1100 / Math.max(1, canvas.clientWidth));
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      run();
    };

    const resize = new ResizeObserver(size);
    const seen = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); });
    const themed = new MutationObserver(theme);
    size();
    theme();
    canvas.classList.add("on");
    resize.observe(canvas);
    seen.observe(canvas);
    themed.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    still.addEventListener("change", run);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect(); seen.disconnect(); themed.disconnect();
      still.removeEventListener("change", run);
    };
  }, []);

  return <canvas ref={ref} className="silk" aria-hidden="true" />;
}
