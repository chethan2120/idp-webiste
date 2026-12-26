"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

// Full-screen frozen-ice sheet: frost, milky cracks, slow refraction shimmer.
// `uMelt` clears it from the centre outward with a glowing wet rim.
const FRAG = /* glsl */ `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uMelt;
uniform vec2 uMouse;

float hash(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
vec2 hash2(vec2 p){ return fract(sin(vec2(dot(p,vec2(127.1,311.7)), dot(p,vec2(269.5,183.3))))*43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
}
float fbm(vec2 p){ float v = 0.0, a = 0.5; for(int i=0;i<5;i++){ v += a*noise(p); p = p*2.03 + 7.1; a *= 0.5; } return v; }
// x = nearest, y = second nearest (cell edges = cracks)
vec2 voronoi(vec2 p){
  vec2 n = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){
    vec2 g = vec2(float(i), float(j));
    vec2 o = hash2(n+g);
    float d = length(g + o - f);
    if(d < d1){ d2 = d1; d1 = d; } else if(d < d2){ d2 = d; }
  }
  return vec2(d1, d2);
}
vec3 bg(vec2 uv, float aspect){
  // radial gradient from a pale bottom-centre to deep green edges
  float r = length((uv - vec2(0.5, -0.08)) * vec2(aspect*0.75, 1.0));
  vec3 c0 = vec3(0.93, 0.97, 0.88);
  vec3 c1 = vec3(0.80, 0.91, 0.72);
  vec3 c2 = vec3(0.53, 0.72, 0.47);
  vec3 c3 = vec3(0.28, 0.48, 0.30);
  vec3 c4 = vec3(0.10, 0.22, 0.13);
  vec3 c = mix(c0, c1, smoothstep(0.0, 0.3, r));
  c = mix(c, c2, smoothstep(0.3, 0.6, r));
  c = mix(c, c3, smoothstep(0.6, 0.95, r));
  return mix(c, c4, smoothstep(0.95, 1.35, r));
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / uRes.y;
  vec2 p = (gl_FragCoord.xy - 0.5*uRes) / uRes.y;
  float t = uTime;

  // surface height -> normal (slow shimmer)
  vec2 q = p*2.4 + vec2(t*0.02, -t*0.015);
  float h = fbm(q);
  vec2 gr = vec2(fbm(q+vec2(0.02,0.0)) - h, fbm(q+vec2(0.0,0.02)) - h) / 0.02;

  // refracted background
  vec2 ruv = uv + gr*0.018 + (uMouse-0.5)*0.01;
  vec3 col = bg(ruv, aspect);

  // cracks at two scales, bent by the surface
  vec2 v1 = voronoi(p*2.6 + gr*0.08 + 1.7);
  vec2 v2 = voronoi(p*8.0 + gr*0.05 + 9.3);
  float c1 = 1.0 - smoothstep(0.0, 0.018, v1.y - v1.x);
  float c2 = 1.0 - smoothstep(0.0, 0.012, v2.y - v2.x);
  float crackMask = smoothstep(0.35, 0.7, fbm(p*1.6 + 3.0));

  // milky frost
  float frost = smoothstep(0.32, 0.85, fbm(p*4.2 + 5.0 + t*0.005));

  // caustic cells shimmering under the ice
  float caus = pow(1.0 - abs(sin(v1.x*7.0 - t*0.55)), 10.0) * 0.12;

  col = mix(col, vec3(0.94, 0.98, 0.94), frost*0.5 + 0.08 + fbm(p*14.0)*0.1);
  col += vec3(0.95, 1.0, 0.96) * (c1*0.22*crackMask + c2*0.08*(1.0-crackMask));
  col += caus * vec3(0.85, 1.0, 0.9);

  // specular sheen
  vec3 N = normalize(vec3(-gr*0.22, 1.0));
  vec3 L = normalize(vec3(-0.45, 0.6, 0.75));
  col += pow(max(dot(reflect(-L, N), vec3(0.0,0.0,1.0)), 0.0), 28.0) * 0.22;

  // melt from the centre with a ragged, glowing rim
  float d = length(p * vec2(1.0, 1.15));
  float front = uMelt * 1.45 - 0.08 + (fbm(p*3.5 + 2.0) - 0.5) * 0.28 * uMelt;
  float frozen = smoothstep(front - 0.015, front + 0.035, d);
  float rim = exp(-pow((d - front) / 0.035, 2.0)) * smoothstep(0.0, 0.08, uMelt);
  float a = max(frozen, rim * 0.9);
  vec3 outc = col * frozen + vec3(1.0) * rim;
  gl_FragColor = vec4(outc, a);
}`;

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

function makeGL(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  if (!gl) return null;
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
  };
  const vs = sh(gl.VERTEX_SHADER, VERT);
  const fs = sh(gl.FRAGMENT_SHADER, FRAG);
  if (!vs || !fs) return null;
  const prog = gl.createProgram()!;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  return { gl, uRes: u("uRes"), uTime: u("uTime"), uMelt: u("uMelt"), uMouse: u("uMouse") };
}

/** Loader: counter to 99 frosted into the ice, then the ice melts away. Calls onDone when clear. */
export default function FrostLoader({ onMelt, onDone }: { onMelt: () => void; onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const word = useRef<HTMLSpanElement>(null);
  const done = useRef({ onMelt, onDone });

  useEffect(() => {
    const cvs = canvas.current!;
    const ctx = makeGL(cvs);
    const state = { melt: 0, n: 0 };
    const mouse = { x: 0.5, y: 0.5 };
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      cvs.width = Math.round(window.innerWidth * dpr);
      cvs.height = Math.round(window.innerHeight * dpr);
      ctx?.gl.viewport(0, 0, cvs.width, cvs.height);
    };
    resize();
    window.addEventListener("resize", resize);
    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX / window.innerWidth;
      mouse.y = 1 - e.clientY / window.innerHeight;
    };
    window.addEventListener("pointermove", onMove);

    const t0 = performance.now();
    let raf = 0;
    let first = true;
    const draw = () => {
      if (ctx) {
        const { gl } = ctx;
        gl.uniform2f(ctx.uRes, cvs.width, cvs.height);
        gl.uniform1f(ctx.uTime, (performance.now() - t0) / 1000);
        gl.uniform1f(ctx.uMelt, state.melt);
        gl.uniform2f(ctx.uMouse, mouse.x, mouse.y);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (first) {
        first = false;
        document.documentElement.dataset.frost = "1";
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    const tl = gsap.timeline({
      onComplete: () => done.current.onDone(),
    });
    tl.to(state, {
      n: 99,
      duration: 2.4,
      ease: "power1.inOut",
      onUpdate: () => {
        if (count.current) count.current.textContent = String(Math.round(state.n)).padStart(2, "0");
      },
    })
      .to(count.current, { opacity: 0, filter: "blur(18px)", scale: 1.04, duration: 0.6, ease: "power2.in" }, "+=0.15")
      .fromTo(word.current, { opacity: 0, filter: "blur(18px)" }, { opacity: 1, filter: "blur(0px)", duration: 0.7, ease: "power2.out" }, "<0.25")
      .to(word.current, { opacity: 0, filter: "blur(10px)", duration: 0.6, ease: "power2.in" }, "+=0.5")
      .call(() => done.current.onMelt(), [], "<0.2")
      .to(state, { melt: 1, duration: 1.6, ease: "expo.inOut" }, "<");
    if (!ctx) tl.to(root.current, { opacity: 0, duration: 0.8 }, "<");

    // Any key or click speeds the intro up.
    const skip = () => tl.timeScale(4);
    window.addEventListener("keydown", skip, { once: true });
    cvs.addEventListener("pointerdown", skip, { once: true });

    return () => {
      tl.kill();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("keydown", skip);
      ctx?.gl.getExtension("WEBGL_lose_context")?.loseContext();
      delete document.documentElement.dataset.frost;
    };
  }, []);

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[70]"
      style={{ background: "transparent" }}
      role="progressbar"
      aria-label="Loading"
      aria-valuemin={0}
      aria-valuemax={99}
    >
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-hidden />
      <svg className="absolute size-0" aria-hidden>
        <filter id="frost-text" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="7" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="1" seed="9" result="g" />
          <feColorMatrix in="g" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -2.2 1.7" result="mask" />
          <feComposite in="d" in2="mask" operator="in" />
        </filter>
      </svg>
      <div
        className="frost-count pointer-events-none absolute font-bold leading-[0.8] tracking-[-0.04em] text-white"
        aria-hidden
      >
        <span ref={count} className="block tabular-nums">
          00
        </span>
        <span ref={word} className="absolute bottom-0 left-0 block whitespace-nowrap opacity-0">
          idp
        </span>
      </div>
    </div>
  );
}
