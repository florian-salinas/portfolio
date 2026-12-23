/**
 * morph-orb — transition de thème « orbe qui se métamorphose puis explose ».
 * WebGL pur, zéro dépendance. Le rendu est une fonction pure du temps :
 * le même fichier tourne dans le navigateur (rAF) et dans Remotion/Animatiq (frame).
 */

export type RGB = [number, number, number];
export type OrbPalette = { base: string; mid: string; rim: string; flash: string };
export type Circle = { x: number; y: number; r: number };

/** Repères temporels, en secondes. */
export const MORPH = {
  arrive: 0.62, // l'orbe est au centre
  implode: 1.62, // début de l'implosion
  boom: 1.94, // explosion
  covered: 2.1, // le flash couvre tout l'écran
  swap: 2.12, // on change le thème ICI, sous le flash
  open: 2.2, // le trou s'ouvre sur le nouveau thème
  end: 3.05,
} as const;

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `
precision highp float;
uniform vec2 uRes;        // px
uniform vec2 uC;          // centre de l'orbe, px, origine en haut à gauche
uniform float uR;         // rayon, px
uniform float uT;         // temps, s
uniform vec4 uW;          // poids des formes : sphère, gouttes, cube, étoile
uniform float uWob;       // amplitude des ondulations
uniform float uHeat;      // 0 -> 1, chauffe à blanc
uniform float uGlow;
uniform float uDim;
uniform vec3 uStretch;    // direction xy + quantité
uniform float uDisc;      // rayon du flash, px
uniform float uHole;      // rayon du trou, px
uniform float uFx;        // vie des éclats, 1 -> 0
uniform float uBt;        // temps depuis l'explosion
uniform vec3 uBase, uMid, uRim, uFlash;

mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}

float map(vec3 p){
  float d=0.;
  float bump=sin(p.x*3.1+uT*4.2)*sin(p.y*2.7-uT*3.4)*sin(p.z*3.3+uT*2.9);
  vec3 q=p;
  q.xz*=rot(uT*2.3); q.xy*=rot(uT*1.5+.4);
  if(uW.x>.001) d+=uW.x*(length(p)-1.);
  if(uW.y>.001){
    float b=length(q)-.5;
    for(int i=0;i<6;i++){
      float f=float(i);
      vec3 o=vec3(sin(f*2.4+uT*3.),cos(f*1.7+uT*2.3),sin(f*3.1-uT*2.7))*.82;
      b=smin(b,length(q-o)-(.27+.12*h1(f+3.)),.42);
    }
    d+=uW.y*b;
  }
  if(uW.z>.001){
    vec3 a=abs(q)-vec3(.56);
    d+=uW.z*(length(max(a,0.))+min(max(a.x,max(a.y,a.z)),0.)-.2);
  }
  if(uW.w>.001){
    vec3 n=normalize(q+1e-4);
    float s=pow(abs(n.x*n.y*n.z)*5.196,1.5)*.55+pow(max(abs(n.x),max(abs(n.y),abs(n.z))),14.)*.5;
    d+=uW.w*(length(q)-.62-s)*.62;
  }
  return d+bump*uWob;
}

vec3 shade(vec3 p){
  vec2 e=vec2(.004,0.);
  vec3 n=normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));
  vec3 v=vec3(0.,0.,1.);
  vec3 r=reflect(-v,n);
  float f=pow(1.-clamp(n.z,0.,1.),2.4);
  float flow=.5+.5*sin(n.x*2.6+n.y*3.4+p.z*1.5+uT*1.6);
  vec3 c=mix(uBase,uMid,smoothstep(.18,.86,flow));
  c*=.42+.75*clamp(dot(n,normalize(vec3(-.45,.75,.6)))*.5+.5,0.,1.);
  // faux environnement : une boîte à lumière et un horizon
  c+=vec3(1.)*smoothstep(.55,.72,r.y)*smoothstep(-.75,.15,-abs(r.x+.15)+.45)*.5;
  c+=uRim*smoothstep(.16,.0,abs(r.y+.34))*.35;
  c=mix(c,uRim*1.15,f*.85);
  c+=pow(max(dot(r,normalize(vec3(-.5,.65,.62))),0.),46.)*1.1;
  return mix(c,vec3(1.),uHeat*(.55+.45*n.z));
}

void over(inout vec4 o,vec3 c,float a){a=clamp(a,0.,1.);o=vec4(c*a+o.rgb*(1.-a),a+o.a*(1.-a));}

void main(){
  vec2 px=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  vec2 rel=(px-uC)*vec2(1.,-1.);
  float dist=length(rel);
  vec4 o=vec4(0.);
  over(o,vec3(.015,.018,.03),uDim*(.72+.28*smoothstep(0.,uRes.y*.7,dist)));

  if(uR>.5){
    float gl=uGlow*exp(-max(dist-uR*.75,0.)/(uR*.62));
    o.rgb+=mix(uMid,uRim,.5+.5*sin(atan(rel.y,rel.x)*2.+uT*3.))*gl;
    o.a=clamp(o.a+gl*.35,0.,1.);
    vec2 q=rel/uR, dir=uStretch.xy;
    float along=dot(q,dir);
    q=dir*along/(1.+uStretch.z)+(q-dir*along)*(1.+uStretch.z*.45);
    if(dot(q,q)<3.6){
      float z=1.9,m=1e3; bool hit=false; vec3 p;
      for(int i=0;i<56;i++){
        p=vec3(q,z);
        float d=map(p);
        m=min(m,d);
        if(d<.002){hit=true;break;}
        z-=max(d*.72,.006);
        if(z<-1.9)break;
      }
      if(hit) over(o,shade(p),1.);
      else {float a=1.-smoothstep(0.,1.6,m*uR); if(a>0.) over(o,mix(uRim,vec3(1.),uHeat),a);}
    }
    // étoile de lumière pendant l'implosion
    float fl=uHeat*uHeat;
    if(fl>.001){
      float s=uRes.y*.2;
      float ray=exp(-abs(rel.y)/(3.+s*.012))*exp(-abs(rel.x)/(s*1.6))+exp(-abs(rel.x)/(3.+s*.008))*exp(-abs(rel.y)/(s*.7));
      o.rgb+=mix(uRim,vec3(1.),.6)*ray*fl; o.a=clamp(o.a+ray*fl*.6,0.,1.);
    }
  }

  if(uDisc>0.){
    float an=atan(rel.y,rel.x);
    float jag=(sin(an*9.+uBt*7.)*.5+sin(an*17.-uBt*5.)*.3+sin(an*5.+2.)*.4);
    float ed=uDisc*(1.+jag*.035), ho=uHole*(1.+jag*.045);
    float inD=1.-smoothstep(ed-uRes.y*.03,ed,dist);
    float inH=uHole>0.?smoothstep(ho-1.5,ho+1.5,dist):1.;
    float band=uHole>0.?1.-smoothstep(0.,uRes.y*.17,dist-ho):0.;
    float thin=uHole>0.?1.-smoothstep(0.,uRes.y*.05,dist-ho):0.;
    vec3 fc=mix(vec3(1.),uFlash,smoothstep(.04,.3,uBt));
    fc=mix(fc,uMid,band*.9); fc=mix(fc,uRim,thin*.95);
    over(o,fc,inD*inH);
    // éclats liquides
    if(uFx>0.){
      for(int i=0;i<30;i++){
        float f=float(i);
        float a=f*.2094+h1(f)*.5, sp=.72+.62*h1(f+9.);
        vec2 dv=vec2(cos(a),sin(a));
        vec2 c=dv*uHole*sp*1.02;
        vec2 l=rel-c; float al=dot(l,dv), ac=dot(l,vec2(-dv.y,dv.x));
        float rad=uRes.y*(.007+.024*h1(f+21.)*h1(f+33.))*uFx;
        float st=1.+2.2*uFx*uFx;
        float dd=length(vec2(al/st,ac))-rad;
        vec3 cc=mix(uMid,uRim,step(.5,h1(f+5.)));
        cc=mix(cc,uBase,step(.75,h1(f+6.)));
        cc+=.35*smoothstep(0.,-rad,dd+length(l-vec2(-rad,rad)*.35)*.6);
        over(o,cc,(1.-smoothstep(-.8,.8,dd))*step(.6,rad));
      }
      // onde de choc secondaire
      float rr=uHole*.74;
      over(o,uRim,(1.-smoothstep(0.,1.+uRes.y*.005*uFx,abs(dist-rr)))*uFx*.8);
    }
  }
  gl_FragColor=o;
}`;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const prog = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const smooth = (x: number) => x * x * (3 - 2 * x);
const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const mix = (a: number, b: number, k: number) => a + (b - a) * k;

export const hexToRgb = (h: string): RGB => {
  const n = parseInt(h.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const mixRgb = (a: string, b: string, k: number): RGB => {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  return [mix(x[0], y[0], k), mix(x[1], y[1], k), mix(x[2], y[2], k)];
};

/** Formes clés : [temps, sphère, gouttes, cube, étoile] */
const SHAPES: number[][] = [
  [0.0, 1, 0, 0, 0],
  [0.42, 1, 0, 0, 0],
  [0.78, 0, 1, 0, 0],
  [0.98, 0, 1, 0, 0],
  [1.18, 0, 0, 1, 0],
  [1.34, 0, 0, 1, 0],
  [1.52, 0, 0, 0, 1],
  [1.7, 0, 0, 0, 1],
  [1.88, 1, 0, 0, 0],
];
const shapeAt = (t: number) => {
  let i = 0;
  while (i < SHAPES.length - 2 && t > SHAPES[i + 1][0]) i++;
  const k = smooth(prog(t, SHAPES[i][0], SHAPES[i + 1][0]));
  return [1, 2, 3, 4].map((j) => mix(SHAPES[i][j], SHAPES[i + 1][j], k));
};

export type FrameOptions = {
  /** secondes depuis le clic ; `null` = orbe au repos (bouton) */
  t: number | null;
  /** horloge continue pour l'animation au repos */
  clock?: number;
  width: number;
  height: number;
  dpr?: number;
  from: Circle;
  a: OrbPalette;
  b: OrbPalette;
};

export function createMorphOrb(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    preserveDrawingBuffer: true,
  });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost())
      throw new Error(gl.getShaderInfoLog(s) ?? "shader");
    return s;
  };
  const program = gl.createProgram()!;
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const cache: Record<string, WebGLUniformLocation | null> = {};
  const u = (name: string, ...v: number[]) => {
    const l = (cache[name] ??= gl.getUniformLocation(program, name));
    if (v.length === 1) gl.uniform1f(l, v[0]);
    else if (v.length === 2) gl.uniform2f(l, v[0], v[1]);
    else if (v.length === 3) gl.uniform3f(l, v[0], v[1], v[2]);
    else gl.uniform4f(l, v[0], v[1], v[2], v[3]);
  };

  function render(o: FrameOptions) {
    const { width, height, from, a, b, dpr = 1 } = o;
    const W = Math.round(width * dpr);
    const H = Math.round(height * dpr);
    if (canvas.width !== W) canvas.width = W;
    if (canvas.height !== H) canvas.height = H;
    gl!.viewport(0, 0, W, H);

    const idle = o.t === null;
    const t = o.t ?? 0;
    const clock = o.clock ?? 0;

    // Trajet : du bouton au centre, sur un arc.
    const center = (time: number) => {
      const k = inOut(prog(time, 0, MORPH.arrive));
      const cx = width / 2;
      const cy = height / 2;
      const arc = Math.sin(k * Math.PI) * 0.16;
      return [
        mix(from.x, cx, k) + (cy - from.y) * arc,
        mix(from.y, cy, k) - (cx - from.x) * arc,
      ];
    };
    const [cx, cy] = center(t);
    const [nx, ny] = center(t + 0.016);
    const vx = nx - cx;
    const vy = ny - cy;
    const speed = Math.hypot(vx, vy);
    const stretch = Math.min(0.5, (speed / Math.max(width, height)) * 9);

    const R = Math.min(width, height) * 0.19;
    const grow = inOut(prog(t, 0.06, 0.72));
    const beat = 1 + 0.07 * Math.sin(prog(t, 0.7, MORPH.implode) * Math.PI * 5);
    const crush = Math.pow(prog(t, MORPH.implode, MORPH.boom), 2.4);
    let r = mix(from.r, R * beat, grow) * (1 - 0.93 * crush);
    if (t >= MORPH.boom + 0.03) r = 0;

    const heat = Math.pow(prog(t, MORPH.implode - 0.12, MORPH.boom), 1.6);
    const maxR = Math.hypot(width, height) / 2;
    const disc = t < MORPH.boom ? 0 : maxR * 1.2 * (1 - Math.pow(1 - prog(t, MORPH.boom, MORPH.covered), 2.6)) + 1;
    const hole = t < MORPH.open ? 0 : maxR * 1.4 * Math.pow(prog(t, MORPH.open, MORPH.end - 0.08), 1.55) + 0.01;
    const fx = t < MORPH.open ? 0 : Math.pow(1 - prog(t, MORPH.open, MORPH.end), 0.7);
    const dim = t >= MORPH.covered ? 0 : 0.78 * smooth(prog(t, 0.1, 0.9));

    // La palette glisse du thème courant vers le suivant pendant le morphing.
    const k = smooth(prog(t, 0.5, 1.5));
    const shape = idle ? [1, 0, 0, 0] : shapeAt(t);

    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
    u("uRes", W, H);
    u("uC", cx * dpr, cy * dpr);
    u("uR", r * dpr);
    u("uT", clock + t);
    u("uW", shape[0], shape[1], shape[2], shape[3]);
    u("uWob", idle ? 0.05 : 0.05 + 0.16 * Math.sin(prog(t, 0.1, 0.9) * Math.PI));
    u("uHeat", heat);
    u("uGlow", idle ? 0 : 0.5 * smooth(prog(t, 0.15, 0.8)) + 0.5 * heat);
    u("uDim", idle ? 0 : dim);
    u("uStretch", speed > 0.01 ? vx / speed : 1, speed > 0.01 ? -vy / speed : 0, idle ? 0 : stretch);
    u("uDisc", disc * dpr);
    u("uHole", hole * dpr);
    u("uFx", fx);
    u("uBt", Math.max(0, t - MORPH.boom));
    u("uBase", ...mixRgb(a.base, b.base, k));
    u("uMid", ...mixRgb(a.mid, b.mid, k));
    u("uRim", ...mixRgb(a.rim, b.rim, k));
    u("uFlash", ...hexToRgb(b.flash));
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }

  return { render, canvas };
}

/* ------------------------------------------------------------------ */
/* Partie navigateur                                                    */
/* ------------------------------------------------------------------ */

/** Marge du canvas dans le bouton : l'orbe occupe 1 / IDLE_PAD de la largeur. */
const IDLE_PAD = 1.2;

/**
 * Installe l'orbe dans un <canvas> de bouton et renvoie `play()`.
 * Un seul contexte WebGL sert au bouton (recopié en 2D) et au plein écran.
 */
export function mountMorphButton(slot: HTMLCanvasElement, initial: OrbPalette) {
  let palette = initial;
  let playing = false;
  let raf = 0;
  let clock = 0;
  let last = 0;
  let dead = false;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const stage = document.createElement("canvas");
  let orb: ReturnType<typeof createMorphOrb> = null;
  try {
    orb = createMorphOrb(stage);
  } catch (e) {
    console.warn("[morph-orb] shader indisponible, repli en fondu", e);
  }
  const ctx = slot.getContext("2d")!;

  const drawIdle = () => {
    const size = slot.clientWidth || 56;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const px = Math.round(size * dpr);
    if (slot.width !== px) slot.width = slot.height = px;
    ctx.clearRect(0, 0, px, px);
    if (!orb) {
      const g = ctx.createRadialGradient(px * 0.38, px * 0.3, 0, px / 2, px / 2, px / 2);
      g.addColorStop(0, palette.rim);
      g.addColorStop(0.5, palette.mid);
      g.addColorStop(1, palette.base);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px / 2, px / 2, px / 2 / IDLE_PAD, 0, 7);
      ctx.fill();
      return;
    }
    orb.render({
      t: null, clock, width: size, height: size, dpr,
      from: { x: size / 2, y: size / 2, r: size / 2 / IDLE_PAD },
      a: palette, b: palette,
    });
    ctx.drawImage(stage, 0, 0);
  };

  const loop = (now: number) => {
    if (dead || playing) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += dt;
    drawIdle();
    if (!reduce.matches && orb) raf = requestAnimationFrame(loop);
  };
  const startIdle = () => {
    cancelAnimationFrame(raf);
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };
  startIdle();

  /** Joue la transition. `onSwap` est appelé sous le flash : change le thème dedans. */
  async function play(next: OrbPalette, onSwap: () => void, speed = 1): Promise<void> {
    if (playing || dead) return;
    playing = true;
    cancelAnimationFrame(raf);

    if (reduce.matches || !orb) {
      const veil = document.createElement("div");
      veil.style.cssText = `position:fixed;inset:0;z-index:2147483000;background:${next.flash}`;
      document.body.append(veil);
      await veil.animate({ opacity: [0, 1] }, { duration: 180, fill: "forwards" }).finished;
      onSwap();
      palette = next;
      await veil.animate({ opacity: [1, 0] }, { duration: 260, fill: "forwards" }).finished;
      veil.remove();
      playing = false;
      startIdle();
      return;
    }

    const box = slot.getBoundingClientRect();
    const from = { x: box.left + box.width / 2, y: box.top + box.height / 2, r: box.width / 2 / IDLE_PAD };
    const prev = palette;
    stage.style.cssText = "position:fixed;inset:0;width:100%;height:100%;z-index:2147483000";
    // Résolution adaptative : on descend si le GPU ne suit pas.
    let dpr = Math.min(devicePixelRatio || 1, 1.5);
    let slow = 0;
    let t = 0;
    let swapped = false;
    let skip = false;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") skip = true;
    };
    addEventListener("keydown", onKey);

    const paint = () =>
      orb!.render({ t, clock, width: innerWidth, height: innerHeight, dpr, from, a: prev, b: next });
    paint();
    document.body.append(stage);
    slot.style.opacity = "0";

    try {
      await new Promise<void>((resolve, reject) => {
        let prevNow = performance.now();
        const tick = (now: number) => {
          try {
            const raw = (now - prevNow) / 1000;
            prevNow = now;
            // dt plafonné : le recalcul de layout du swap ne fait pas sauter l'animation.
            t += Math.min(0.05, Math.max(0, raw)) * speed;
            if (raw > 0.028 && !swapped && ++slow > 4 && dpr > 0.6) {
              dpr *= 0.75;
              slow = 0;
            }
            if (skip) {
              skip = false;
              t = Math.max(t, MORPH.boom);
            }
            if (!swapped) {
              t = Math.min(t, MORPH.swap); // jamais de trou avant le swap
              paint();
              if (t >= MORPH.swap) {
                swapped = true;
                onSwap();
              }
            } else {
              if (t >= MORPH.end) return resolve();
              paint();
            }
            requestAnimationFrame(tick);
          } catch (e) {
            reject(e);
          }
        };
        requestAnimationFrame(tick);
      });
    } finally {
      removeEventListener("keydown", onKey);
      stage.remove();
      palette = next;
      clock += MORPH.end;
      playing = false;
      if (!swapped) onSwap();
      slot.style.opacity = "";
      if (!dead) {
        startIdle();
        slot.animate({ transform: ["scale(0)", "scale(1.15)", "scale(1)"] }, { duration: 380, easing: "ease-out" });
      }
    }
  }

  return {
    play,
    get playing() {
      return playing;
    },
    destroy() {
      dead = true;
      cancelAnimationFrame(raf);
      stage.remove();
    },
  };
}
