"use client";

import { useEffect, useRef, useState } from "react";
import { Shuffle } from "lucide-react";

const forms = ["Trefoil knot", "Cinquefoil knot", "Torus"];
const { sin, cos, hypot, PI } = Math;

function draw(canvas: HTMLCanvasElement, index: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const [p, q, radius] = [[2, 3, .78], [2, 5, .48], [1, 3, .88]][index];

  // Sweep a circular cross-section along a closed space curve.
  function center(t: number) {
    const a = p * t + .48;
    const r = 2.05 + (index === 2 ? .27 : .94) * cos(q * t);
    return [r * cos(a), r * sin(a), 1.12 * sin(q * t)];
  }
  const steps = index === 1 ? 288 : 216;
  const sides = 48;
  const grid = Array.from({ length: steps }, (_, i) => {
    const t = 2 * PI * i / steps;
    const pos = center(t);
    const v = center(t + .0001).map((n, k) => n - pos[k]);
    const [x,y,z] = v.map(n => n / hypot(...v));
    const d = hypot(x,y);
    const u = [-y/d, x/d, 0];
    const w = [-z*x/d, -z*y/d, d];
    return Array.from({ length: sides }, (_, j) => {
      const a = 2 * PI * j / sides;
      const [X,Y,Z] = pos.map((n,k) => n + radius * (cos(a)*u[k] + sin(a)*w[k]));
      return [X, .93*Y - .367*Z, .367*Y + .93*Z];
    });
  });
  const points = grid.flat();
  const bounds = [0,1].map(k => {
    const values = points.map(v => v[k]);
    return [Math.min(...values), Math.max(...values)];
  });
  const scale = Math.min(...bounds.map(([lo,hi],k) => (k ? 446 : 518)/(hi-lo)));
  const [cx,cy] = bounds.map(([lo,hi]) => (lo+hi)/2);
  ctx.setTransform(3,0,0,3,0,0);
  ctx.clearRect(0,0,530,460);
  ctx.translate(265,230);
  ctx.scale(scale,scale);
  ctx.translate(-cx,-cy);
  const faces = grid.flatMap((row,i) => row.map((a,j) => {
    const next = grid[(i+1)%steps];
    const k = (j+1)%sides;
    const corners = [a,row[k],next[k],next[j]];
    return { corners, depth: corners.reduce((s,v) => s+v[2],0) };
  }));
  const styles = getComputedStyle(canvas);
  ctx.fillStyle = styles.getPropertyValue("--paper");
  const ink = styles.getPropertyValue("--ink");
  ctx.lineJoin = "round";
  for (const { corners: [a,b,c,d] } of faces.sort((a,b) => a.depth-b.depth)) {
    ctx.beginPath();
    ctx.moveTo(a[0],a[1]);
    for (const v of [b,c,d]) ctx.lineTo(v[0],v[1]);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = .84/scale;
    ctx.stroke();
  }
}

export default function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [index,setIndex] = useState(0);
  useEffect(() => {
    const paint = () => draw(ref.current!,index);
    paint();
    const observer = new MutationObserver(paint);
    observer.observe(document.documentElement,{ attributes:true, attributeFilter:["class"] });
    return () => observer.disconnect();
  },[index]);
  return (
    <figure>
      <div className="plate">
        <i /><i /><i /><i />
        <canvas ref={ref} width="1590" height="1380" role="img" aria-label={forms[index]} />
      </div>
      <figcaption className="mono">
        <span aria-live="polite">Fig. 0{index+1} &nbsp; / &nbsp; {forms[index]}</span>
        <button aria-label="Change sculpture" title="Change sculpture" onClick={() => setIndex((index+1)%forms.length)}>
          <Shuffle size={16}/>
        </button>
      </figcaption>
    </figure>
  );
}
