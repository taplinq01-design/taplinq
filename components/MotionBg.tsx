'use client';

import { useEffect, useRef } from 'react';

/**
 * Flowing, slowly-moving navy/teal background (WebGL fragment shader).
 * - Renders at reduced resolution and is blurred by CSS, so it is cheap on phones.
 * - Pauses when off-screen or when the tab is hidden.
 * - Respects prefers-reduced-motion (draws one still frame).
 * - If WebGL is unavailable, the CSS aurora behind it is shown instead.
 */

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision mediump float;
uniform vec2 r;
uniform float t;
uniform float flip;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x),u.y);
}
float fbm(vec2 p){
  float v=0.,a=.5;
  for(int i=0;i<5;i++){v+=a*noise(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}
  return v;
}
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  if(flip>0.5) uv.y=1.-uv.y;
  vec2 p=uv*vec2(r.x/r.y,1.)*1.4;
  float s=t*.075;
  vec2 q=vec2(fbm(p+vec2(0.,s)),fbm(p+vec2(5.2,1.3)-s*.8));
  vec2 w=vec2(fbm(p+2.6*q+vec2(1.7,9.2)+s*1.4),fbm(p+2.6*q+vec2(8.3,2.8)-s));
  float f=fbm(p+2.8*w);

  vec3 bg=vec3(.020,.043,.078);
  vec3 navy=vec3(.055,.105,.175);
  vec3 deep=vec3(.0,.24,.23);
  vec3 teal=vec3(.0,.44,.40);
  vec3 bright=vec3(.25,.95,.80);

  vec3 c=mix(bg,navy,smoothstep(.15,.65,f));
  c=mix(c,deep,smoothstep(.30,.70,f*length(q)*1.5));
  c=mix(c,teal,smoothstep(.45,.90,f*w.x*1.7)*.8);
  // thin silky highlights riding the flow
  float band=abs(sin((f*6.+w.y*3.)-s*6.));
  c+=bright*pow(1.-band,18.)*.22*smoothstep(.3,.8,f);

  // light from the top, fading into the page colour at the bottom
  float glow=smoothstep(1.25,.0,distance(uv,vec2(.5,1.05)));
  c=mix(bg,c,.55+.45*glow);
  c=mix(c,bg,smoothstep(.32,.0,uv.y));
  c=min(c,vec3(.10,.48,.43));
  gl_FragColor=vec4(c,1.);
}`;

export function MotionBg({ flip = false }: { flip?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, 'r');
    const uT = gl.getUniformLocation(prog, 't');
    gl.uniform1f(gl.getUniformLocation(prog, 'flip'), flip ? 1 : 0);

    const SCALE = 0.35; // render small, CSS stretches + blurs it
    const resize = () => {
      const w = Math.max(1, Math.round(canvas.clientWidth * SCALE));
      const h = Math.max(1, Math.round(canvas.clientHeight * SCALE));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      gl.uniform2f(uR, w, h);
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const offset = Math.random() * 100;
    let raf = 0;
    let visible = true;
    const start = performance.now();
    const draw = () => {
      resize();
      gl.uniform1f(uT, offset + (performance.now() - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = () => {
      draw();
      raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
    };
    const kick = () => {
      if (!raf && visible && !document.hidden && !reduced) raf = requestAnimationFrame(loop);
    };

    canvas.classList.add('is-on');
    draw();
    if (!reduced) kick();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      kick();
    });
    io.observe(canvas);
    const onVis = () => kick();
    const onResize = () => draw();
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('resize', onResize);
    };
  }, [flip]);

  return <canvas ref={ref} className="motion-bg" aria-hidden="true" />;
}
