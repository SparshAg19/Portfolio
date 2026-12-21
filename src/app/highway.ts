// All motion follows page position. No animation loop runs while the visitor is parked.
export const highway = String.raw`
  function bindDrive(signal) {
    const work = byId('work');
    const frame = work.querySelector('.route-frame');
    const canvas = byId('road');
    const ctx = canvas.getContext('2d');

    const stops = [...work.querySelectorAll('[data-stop]')];
    const sign = work.querySelector('.signpost');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let selected=-1, last, stride;
    const clamp = n => Math.max(0,Math.min(1,n));
    const smooth = n => n*n*(3-2*n);

    function paint(t,w,h,night,index) {
      const works=stops[index].hasAttribute('data-works');
      // Continue along the coast past the last project.
      const zone=works ? index-1 : index;
      const dpr = Math.min(2,devicePixelRatio);
      if (canvas.width !== Math.round(w*dpr) || canvas.height !== Math.round(h*dpr)) {
        canvas.width = Math.round(w*dpr);
        canvas.height = Math.round(h*dpr);
      }
      ctx.setTransform(dpr,0,0,dpr,0,0);
      const mobile = w < 725 && h>w*.72;
      const horizon = h*(mobile?.7:.606);
      const center = w*(mobile?.46:.296);
      const vp = center + w*.045*Math.sin(t*2);
      const poly = (color,...points) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        for(let i=0;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);
        ctx.closePath(); ctx.fill();
      };
      const rect = (c,x,y,a,b) => {ctx.fillStyle=c;ctx.fillRect(x,y,a,b)};
      const circle = (c,x,y,r) => {ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()};
      const sky = ctx.createLinearGradient(0,0,0,horizon);
      const colors = (night ? [
        ['#121333','#523b64','#ea8164'],['#081e33','#20485a','#88a572'],
        ['#0d1737','#354f8e','#a0caff'],['#091539','#363d83','#ef8895']
      ] : [
        ['#71b7cb','#ffdfac','#ff9260'],['#4eadd8','#9fd8eb','#fff3bd'],
        ['#6198d0','#c2e9fa','#fffafa'],['#36accf','#93e2ea','#ffdb97']
      ])[zone];
      if(root.dataset.phase==='dawn') colors[1]='#ffd2ad';
      if(root.dataset.phase==='dusk') colors[1]='#ad5265';
      colors.forEach((c,i)=>sky.addColorStop(i/2,c));
      rect(sky,0,0,w,h);
      if(night) for(let i=0;i<126;i++)circle('#fff9dfad',(w+i*317-t*2)%w,(i*167)%(horizon*.77),i%3*.45+.35);
      const sunX=w*(mobile?.4-.012*t:.22-.012*t), sunY=h*(mobile?.51:.25);
      for(let i=4;i>0;i--)circle('#ffeab018',sunX,sunY,h*(.081+.023*i));
      circle(night?'#fff2d6':'#fff6ce',sunX,sunY,h*.081);
      if(!night) for(let i=1;i<=4;i++)rect('#ffd499',sunX-.09*h,sunY+i*h*.015,h*.18,i*.65);

      const land=(night?['#563345','#28483d','#849dc8','#926677']:['#e19c58','#96bc51','#edf7ff','#f7cf8a'])[zone];
      rect(land,0,horizon,w,h);
      if(zone===3){
        const sea=horizon-h*.105;
        rect(night?'#24456d':'#138fa8',0,sea,w,h*.15);
        for(let i=0;i<85;i++){
          const x=(i*.38197%1)*w,y=sea+h*.14*((i*23)%85)/85;
          rect('#dafdfb77',x,y,w*.029,1.2);
        }
        for(let i=1;i<19;i++)rect('#fff9ce99',sunX+Math.sin(i)*w*.021,sea+i*h*.006,w*.035,2);
        for(let i=0;i<w;i+=3)rect('#fff6d5bb',i,horizon+h*(.04+.006*Math.sin(i*.05+t*3)),4,4);
        for(const x of [.095,.35,.86]){
          const base=sea+h*.043;
          poly('#fff1da',w*x,base,w*x+h*.024,base,w*x+h*.024,base-h*.053);
          poly('#8d4055',w*x,base+2,w*x+h*.04,base+2,w*x+h*.032,base+6,w*x+5,base+6);
        }
      }else{
        const shades=(night?[
          ['#774665','#623957','#402c46'],['#40605a','#2f544b','#193834'],['#778bb6','#53689a','#324772']
        ]:[
          ['#de8053','#b65035','#903f33'],['#aec259','#85a942','#547e38'],['#bdd3eb','#91b3d5','#658bb5']
        ])[zone];
        for(let layer=0;layer<3;layer++){
          ctx.fillStyle=shades[layer];ctx.beginPath();ctx.moveTo(0,horizon);
          const peaks=[];
          for(let x=0;x<=w+4;x+=3){
            const k=x/w*14+t*(.16+layer*.18)+layer*7;
            const a=Math.sin(k)+.44*Math.sin(k*2.6);
            const ridge=zone===0?.08+.37*clamp(a*4)+.018*Math.sin(17*k):
              zone===1?.22+.105*a:.64+.36*Math.asin(Math.sin(k*1.9))+.075*Math.sin(13*k);
            const y=horizon-h*(.31-.085*layer)*ridge*(mobile && zone===2?.44:1);
            ctx.lineTo(x,y);peaks.push([x,y]);
          }
          ctx.lineTo(w,horizon);ctx.fill();
          if(zone===2){
            ctx.beginPath();for(const [x,y] of peaks)ctx.lineTo(x,y);
            for(const [x,y] of peaks.reverse())ctx.lineTo(x,y+Math.max(0,horizon-y-h*(.22-.067*layer))*.6);
            ctx.fillStyle=night?'#b4caeb':'#f7fcff';ctx.fill();
          }
        }
        if(zone===0)for(let i=0;i<5;i++){
          ctx.beginPath();ctx.moveTo(0,horizon+h*.21);
          for(let x=0;x<=w+4;x+=4)ctx.lineTo(x,horizon+h*(.026*i+.028*Math.sin(x/w*12+i+t)));
          ctx.lineTo(w,horizon+h*.21);ctx.fillStyle=(night?['#482b40','#563345']:['#de8449','#f2b361'])[i%2];ctx.fill();
        }
      }
      if(works){
        // Lattice crane and suspended girder on the coast.
        ctx.save();
        const u=Math.min(w*.41,h*(mobile?.35:.48));
        ctx.translate(w*(mobile?.19:.115),horizon);
        ctx.scale(u,u);
        const steel=night?'#cc8954':'#80422a', gold='#ffb62e';
        rect(steel,-.035,-.84,.07,.84);
        for(let i=0;i<10;i++){
          const y=-.08*i;
          poly(gold,-.03,y,.03,y-.08,.03,y-.06,-.03,y+.02);
        }
        poly(steel,-.22,-.68,0,-.94,.6,-.68,.57,-.68,0,-.91,-.2,-.68);
        rect(steel,-.23,-.7,.85,.05);
        rect(gold,-.23,-.7,.85,.022);
        rect('#34333e',-.21,-.65,.14,.09);
        rect(gold,.02,-.65,.1,.11);
        rect('#364656',.04,-.64,.07,.06);
        for(const x of [.44,.47])rect('#373440',x,-.65,.007,.34);
        rect(steel,.32,-.31,.27,.04);
        circle('#ff5832',0,-.94,.015);
        ctx.restore();
      }
      const roadW = w*(mobile?.68:.41);
      const xAt=(depth,side)=>vp+(center-vp)*depth*depth+roadW*depth*side;
      const yAt=depth=>horizon+(h-horizon)*depth;
      function strip(col,left,right,start,end){
        const pts=[];
        for(let i=0;i<=12;i++){const d=start+(end-start)*i/12;pts.push(xAt(d,left),yAt(d))}
        for(let i=12;i>=0;i--){const d=start+(end-start)*i/12;pts.push(xAt(d,right),yAt(d))}
        poly(col,...pts);
      }
      strip(night?'#161927':'#38373d',-1.09,1.09,0,1);
      for(const side of [-1,1]){
        strip('#fff1c4',side*.955,side*.975,0,1);
        strip('#b2a99c',side*1.15,side*1.2,0,1);
      }
      const travel=t*8;
      for(let i=29;i>=1;i--){
        const z=i-travel%1;
        const d=1/z;
        if(d>1.6)continue;
        strip('#f9c04e',-.013,.013,1/(z+.52),d);
        for(const side of [-1,1]){
          const x=xAt(d,side*1.17),y=yAt(d),size=h*d;
          rect('#35313a',x,y-size*.115,size*.015,size*.12);
          rect('#ffc462',x,y-size*.11,size*.016,size*.025);
          if(!works && (i+Math.floor(travel))%2===0){
            const px=xAt(d,side*1.89);
            ctx.save();ctx.translate(px,y);ctx.scale(size,size);
            const green=night?'#102437':'#215344';
            if(zone===0){
              ctx.strokeStyle=green;ctx.lineWidth=.055;ctx.lineCap='round';
              ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-.52);
              ctx.moveTo(-.13,-.41);ctx.lineTo(-.13,-.29);ctx.quadraticCurveTo(-.13,-.23,0,-.23);
              ctx.moveTo(.12,-.32);ctx.lineTo(.12,-.22);ctx.quadraticCurveTo(.12,-.15,0,-.15);ctx.stroke();
            }else if(zone===1){
              rect('#483935',-.025,-.37,.05,.37);
              circle(green,0,-.41,.22);circle(green,-.13,-.31,.15);circle(green,.13,-.33,.17);
              circle(night?'#284544':'#579642',-.06,-.47,.145);
            }else if(zone===2){
              rect('#3c3a49',-.026,-.25,.052,.25);
              for(let j=0;j<3;j++){
                const r=.21-j*.04,b=-.1-j*.17;
                poly(green,-r,b,0,b-.38,r,b);
                poly(night?'#95aed4':'#f6fcff',-.7*r,b-.11,0,b-.38,.7*r,b-.11,0,b-.18);
              }
            }else{
              poly('#513443',-.04,0,.03,0,.1,-.41,.08,-.82,.05,-.82,.045,-.42);
              ctx.translate(.065,-.81);
              for(let j=0;j<8;j++){
                ctx.rotate(Math.PI/4);
                ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(.14,-.18,.36,.035);
                ctx.quadraticCurveTo(.16,-.025,0,.035);ctx.fillStyle=j%2?green:night?'#15273b':'#387855';ctx.fill();
              }
            }
            ctx.restore();
          }
        }
      }
      for(const side of [-1,1]){
        poly('#73696b',vp,horizon,xAt(1,side*1.16),h-h*.12,xAt(1,side*1.16),h-h*.084);
        poly('#e5c7a5',vp,horizon,xAt(1,side*1.16),h-h*.12,xAt(1,side*1.16),h-h*.113);
      }
      if(works){
        // Road closure with alternating stripes, amber beacons and reflective cones.
        const depth=.32, width=roadW*depth*1.74;
        ctx.save();
        ctx.translate(xAt(depth,0),yAt(depth));
        const unit=Math.min(width,h*.42);
        for(const side of [-1,1]){
          const x=side*width*.39;
          rect('#272533',x-unit*.026,-unit*.29,unit*.052,unit*.3);
          rect('#191924',x-unit*.085,-unit*.02,unit*.17,unit*.04);
          circle('#ffad3050',x,-unit*.31,unit*.09);
          circle('#ff9914',x,-unit*.31,unit*.045);
          circle('#ffe6a2',x,-unit*.31,unit*.022);
        }
        rect('#282433',-width*.51,-unit*.26,width*1.02,unit*.19);
        rect('#fff1d0',-width/2,-unit*.245,width,unit*.16);
        for(let i=0;i<7;i++){
          const x=width*(i/7-.5),a=width/14;
          poly('#f5561a',x,-unit*.085,x+a,-unit*.085,x+2*a,-unit*.245,x+a,-unit*.245);
        }
        ctx.restore();
        for(const d of [.41,.53,.65])for(const side of [-1,1]){
          const x=xAt(d,side*.64),y=yAt(d),r=Math.min(h,w)*d*.19;
          rect('#22202b',x-r*.4,y-r*.06,r*.8,r*.13);
          poly('#ff581d',x-r*.32,y,x-r*.055,y-r,x+r*.055,y-r,x+r*.32,y);
          poly('#fff7d7',x-r*.22,y-r*.38,x-r*.155,y-r*.62,x+r*.155,y-r*.62,x+r*.22,y-r*.38);
        }
      }
      // Windscreen, bonnet, dash and rim, drawn from the driver's seat.
      ctx.beginPath();ctx.moveTo(0,h);ctx.lineTo(0,h*.885);
      ctx.quadraticCurveTo(w*.45,h*.795,w,h*.887);ctx.lineTo(w,h);ctx.fillStyle=night?'#803b34':'#d75732';ctx.fill();
      ctx.beginPath();ctx.moveTo(0,h);ctx.lineTo(0,h*.91);
      ctx.quadraticCurveTo(w*.53,h*.848,w,h*.91);ctx.lineTo(w,h);ctx.fillStyle='#1d1e23';ctx.fill();
      ctx.save();ctx.translate(center,h*1.14);ctx.rotate(.09*Math.cos(t*2));
      for(const [color,width] of [['#111217',.052],['#37353c',.038],['#16161a',.026]]){
        ctx.strokeStyle=color;ctx.lineWidth=h*width;ctx.beginPath();ctx.arc(0,0,h*.255,Math.PI,2*Math.PI);ctx.stroke();
      }
      rect('#ff905f',-h*.009,-h*.28,h*.018,h*.05);
      ctx.restore();
    }


    function render(){
      const bounds=work.getBoundingClientRect();
      if(bounds.bottom<0 || bounds.top>innerHeight)return;
      const start=parseFloat(getComputedStyle(frame).top);
      const t=clamp((start-bounds.top)/(stride*(stops.length-1)))*(stops.length-1);
      const index=Math.round(t);
      const night=root.classList.contains('dark');
      const w=canvas.clientWidth,h=canvas.clientHeight;
      const position=reduced.matches?index:t;
      const key=[position,w,h,night,root.dataset.phase].join('/');
      if(key===last || !w || !h)return;
      last=key;
      if(index!==selected){
        selected=index;
        const project=byId('work-'+index);
        const num=String(index+1).padStart(2,'0');
        const works=stops[index].hasAttribute('data-works');
        sign.classList.toggle('roadworks',works);
        byId('exit-name').textContent=works ? 'More Projects coming soon' : byId('title-'+index).textContent;
        const notes=byId('exit-notes');
        const source=byId('exit-source');
        if(works){
          byId('exit-field').textContent='Road under construction';
          notes.removeAttribute('data-open');
          source.removeAttribute('href');
        }else{
          byId('exit-field').textContent=project.dataset.field;
          byId('exit-notes').dataset.open=project.id;
          source.hidden=!project.dataset.repo;
          if(project.dataset.repo)source.href=project.dataset.repo;
          else source.removeAttribute('href');
        }
        byId('exit-number').textContent=num;
        byId('mileage').textContent=num+' / '+String(stops.length).padStart(2,'0');
        stops.forEach((stop,i)=>stop.setAttribute('aria-pressed',String(index===i)));
        byId('prev-sign').disabled=index===0;
        byId('next-sign').disabled=index===stops.length-1;
      }
      const delta=position-index;
      const a=smooth(clamp((Math.abs(delta)-.17)/.33));
      const scale=delta>0?1+a*1.2:1-a*.92;
      const mobile=w<725 && h>w*.72;
      sign.style.transform='translate('+(delta>0?a*215:-a*(mobile?6:85))+'%,'+(delta>0?-a*50:a*110)+'%) scale('+scale+')';
      sign.style.opacity=String(clamp((1-a)*8));
      if(ctx)paint(position,w,h,night,index);
    }
    function layout(){
      stride=Math.max(480,frame.offsetHeight*.96);
      work.style.setProperty('--distance',stride*(stops.length-1)+'px');
      last=null;
      render();
    }
    function go(index){
      if(index<0 || index>=stops.length)return;
      const top=work.getBoundingClientRect().top+scrollY-parseFloat(getComputedStyle(frame).top);
      window.scrollTo({top:top+stride*index,behavior:reduced.matches?'instant':'smooth'});
    }
    frame.addEventListener('click',e=>{
      const button=e.target.closest('button');
      if(!button)return;
      if(button.dataset.stop!==undefined)go(Number(button.dataset.stop));
      if(button.id==='prev-sign')go(selected-1);
      if(button.id==='next-sign')go(selected+1);
    },{signal});
    work.addEventListener('keydown',e=>{
      if(!e.target.closest('dialog') && ['ArrowLeft','ArrowRight'].includes(e.key)){
        e.preventDefault();
        go(selected+(e.key==='ArrowRight'?1:-1));
      }
    },{signal});
    window.addEventListener('resize',layout,{signal});
    reduced.addEventListener('change',layout,{signal});
    layout();
    return render;
  }
`;
