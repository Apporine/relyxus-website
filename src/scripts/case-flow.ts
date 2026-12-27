// Slow moving painted light behind case study headers and banners.
// One shader, four palettes that match the case study cards. If WebGL is not
// available the canvas stays empty and the CSS gradient behind it shows.

type Palette = { a: number[]; b: number[]; c: number[]; dots?: boolean; lines?: boolean };

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

export const palettes: Record<string, Palette> = {
  coral: { a: hex("#FF6B4A"), b: hex("#FF9E85"), c: hex("#F8B8A4") },
  silver: { a: hex("#AFC0DD"), b: hex("#E4EAF4"), c: hex("#8FA6CC") },
  mint: { a: hex("#7FD4B1"), b: hex("#D3F2E4"), c: hex("#5EC39C") },
  night: { a: hex("#0B0D12"), b: hex("#9FB4D6"), c: hex("#FF6B4A"), dots: true },
  navy: { a: hex("#0A1628"), b: hex("#5878B4"), c: hex("#FF7A5A") },
  green: { a: hex("#07110D"), b: hex("#3DAE80"), c: hex("#9FE1CB"), lines: true },
};

const FRAG = `precision mediump float;
uniform float t;uniform vec2 r;uniform vec2 m;uniform vec3 a;uniform vec3 b;uniform vec3 c;uniform float mode;
float n(){return fract(sin(dot(gl_FragCoord.xy+floor(t*24.),vec2(12.9898,78.233)))*43758.5453)-.5;}
void main(){
  vec2 uv=gl_FragCoord.xy/r;vec2 p=vec2(uv.x*r.x/r.y,uv.y);
  float v=0.;
  for(int i=1;i<6;i++){float f=float(i);v+=sin(p.x*f*1.5+t*.1*f+sin(p.y*f*2.1-t*.08+f)*1.8+m.x*.8)/f;}
  float s=abs(sin((p.x*.9+p.y*.4+v*.15)*90.));
  vec3 col;
  if(mode>1.5){
    col=a;
    for(int i=0;i<6;i++){float f=float(i);float d=abs(uv.y-.5-.32*sin(p.x*1.4+t*.18+f*.9)*sin(p.x*.6-t*.1+f));col+=b*(.0025/(d+.004))*.5;}
    col*=1.-.45*length((uv-.5)*vec2(.8,1.4));
  } else if(mode>.5){
    vec2 g=fract(gl_FragCoord.xy/18.);float d=1.-smoothstep(.1,.18,length(g-.5));
    col=a+mix(b,c,smoothstep(.9,1.4,v))*d*(.12+.75*smoothstep(-.2,1.3,v+.3*sin(t*.5+p.x)));
    col*=1.-.25*length((uv-.5)*vec2(.8,1.3));
  } else {
    col=mix(a,b,smoothstep(-1.,1.2,v));
    col=mix(col,c,smoothstep(.3,1.,sin(p.y*2.+v))*.45);
    col=mix(col,vec3(1.),smoothstep(.96,1.,s)*.32);
    col*=1.-.12*length((uv-.5)*vec2(.8,1.3));
  }
  col+=n()*.045;
  gl_FragColor=vec4(col,1.);
}`;

export function mountFlow(canvas: HTMLCanvasElement, name: string) {
  const pal = palettes[name] ?? palettes.coral;
  const gl = canvas.getContext("webgl", { premultipliedAlpha: false });
  if (!gl) return;
  const sh = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const pr = gl.createProgram()!;
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(pr, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (k: string) => gl.getUniformLocation(pr, k);
  gl.uniform3fv(u("a"), pal.a); gl.uniform3fv(u("b"), pal.b); gl.uniform3fv(u("c"), pal.c);
  gl.uniform1f(u("mode"), pal.lines ? 2 : pal.dots ? 1 : 0);
  const ut = u("t"), ur = u("r"), um = u("m");
  const mouse = [0.5, 0.5], target = [0.5, 0.5];
  canvas.parentElement?.addEventListener("pointermove", (e) => {
    const b = canvas.getBoundingClientRect();
    target[0] = (e.clientX - b.left) / b.width; target[1] = 1 - (e.clientY - b.top) / b.height;
  });
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let visible = true, raf = 0;
  const draw = (ms: number) => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (w && h) {
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      mouse[0] += (target[0] - mouse[0]) * 0.05; mouse[1] += (target[1] - mouse[1]) * 0.05;
      gl.viewport(0, 0, w, h);
      gl.uniform1f(ut, still ? 12 : ms / 1000);
      gl.uniform2f(ur, w, h);
      gl.uniform2f(um, mouse[0], mouse[1]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      canvas.classList.add("on");
    }
    if (!still && visible) raf = requestAnimationFrame(draw);
  };
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    cancelAnimationFrame(raf);
    if (visible) raf = requestAnimationFrame(draw);
  }).observe(canvas);
}

export function mountAllFlows(root: ParentNode = document) {
  root.querySelectorAll<HTMLCanvasElement>("canvas[data-flow]").forEach((c) => mountFlow(c, c.dataset.flow || "coral"));
}
