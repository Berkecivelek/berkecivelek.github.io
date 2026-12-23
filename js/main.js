/* Tek nokta, bütün site: parçacıklar kaydırdıkça sahneden sahneye dönüşür. Kütüphane yok, saf WebGL. */
(()=>{
const root=document.documentElement, $=(q,e=document)=>e.querySelector(q), $$=(q,e=document)=>[...e.querySelectorAll(q)];
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), mix=(a,b,t)=>a+(b-a)*t, smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const sw=$('.motion'); if(sw) sw.onclick=()=>{localStorage.still=root.classList.contains('fx')?'1':'0';location.reload()};

/* ---------- Market Runner: oklarla yürünen dünya (hareket kapalıyken de çalışır) ---------- */
const gm=$('.game');
if(gm){
  const wv=$('.wv',gm),sv=$('svg',wv),man=$('.man',gm),bd=$('.bd',gm),its=$$('.it',gm),say=$('.say',gm),cart=$('.cart b',gm),pads=$$('.pad',gm),[la,lb]=$$('.lg',gm);
  const FL=404,WW=2050;let x=130,dir=0,face=1,goal=null,take=null,jump=-1,cam=0,run=0,last=0,step=0,n=0,near=null,seen=false,live=false;
  const word=i=>{say.textContent=i.dataset.tr+' = '+i.dataset.en};
  const draw=()=>{const k=wv.clientHeight/420||1,vw=wv.clientWidth/k,ml=vw<900?0:70;cam=clamp(x-vw*.5,-ml,Math.max(-ml,WW-vw+ml));sv.style.transform=`translateX(${-cam*k}px)`;
    const jy=jump>=0?-Math.sin(jump*Math.PI)*70:0,mv=dir||goal!==null,sw=mv?Math.sin(step*.055)*26:0;man.setAttribute('transform',`translate(${x} ${FL+jy})`);bd.setAttribute('transform',`scale(${face} 1) translate(0 ${mv?-Math.abs(Math.sin(step*.055))*4:0})`);la.setAttribute('transform',`rotate(${sw} -12 -28)`);lb.setAttribute('transform',`rotate(${-sw} 12 -28)`);
    let b=null;its.forEach(i=>{const d=Math.abs(+i.dataset.x-x);if(d<95&&(!b||d<Math.abs(+b.dataset.x-x)))b=i});const col=b&&b.dataset.x;if(col!==near){near=col;its.forEach(i=>{const on=i.dataset.x===col;i.classList.toggle('near',on);$('text',i).textContent=on||i.classList.contains('got')?i.dataset.en:i.dataset.tr})}};
  const tick=t=>{const dt=Math.min(.05,(t-last)/1000||.016);last=t;const v=380*dt;
    if(dir){goal=take=null;face=dir;x=clamp(x+dir*v,40,WW-40);step+=v}
    else if(goal!==null){const d=goal-x;if(Math.abs(d)<=v){x=goal;goal=null;if(take)jump=0}else{face=Math.sign(d);x+=face*v;step+=v}}
    if(jump>=0){const a=jump;jump+=dt*1.9;if(a<.5&&jump>=.5&&take){if(!take.classList.contains('got')){take.classList.add('got');n++;cart.textContent=Math.min(n,9)+'/9'}word(take);if(n===9)setTimeout(()=>say.textContent=gm.dataset.w,1600);take=null}if(jump>=1)jump=-1}
    draw();run=dir||goal!==null||jump>=0?requestAnimationFrame(tick):0};
  const go=()=>{if(!run){last=performance.now();run=requestAnimationFrame(tick)}};
  pads.forEach((b,i)=>{const d=i?1:-1,off=()=>{if(dir===d)dir=0;b.classList.remove('on')};b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);dir=d;b.classList.add('on');go()});['pointerup','pointercancel','lostpointercapture'].forEach(q=>b.addEventListener(q,off));b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('click',e=>{if(!e.detail){goal=clamp(x+d*205,40,WW-40);take=null;go()}})});
  its.forEach(i=>{const f=()=>{goal=+i.dataset.x;take=i;go()};i.addEventListener('click',f);i.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})});
  addEventListener('keydown',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!d||!live||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();dir=d;pads[d>0?1:0].classList.add('on');go()});
  addEventListener('keyup',e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){if(dir===d)dir=0;pads[d>0?1:0].classList.remove('on')}});
  addEventListener('blur',()=>{dir=0;pads.forEach(b=>b.classList.remove('on'))});
  new IntersectionObserver(es=>{live=es[0].isIntersecting;if(!live)dir=0;else if(!seen){seen=true;if(root.classList.contains('fx')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){x=-60;goal=innerWidth<900?417:210;go()}}},{threshold:.55}).observe(gm);
  new ResizeObserver(draw).observe(wv);draw();
}
if(!root.classList.contains('fx')) return;
const cv=document.createElement('canvas'); cv.className='sky'; cv.setAttribute('aria-hidden','true');
const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});
if(!gl){root.classList.remove('fx');return}
document.body.prepend(cv);

/* ---------- gölgelendirici ---------- */
const VS=`
attribute vec4 a,b,r;
uniform float act,T,M,mA,mB,pA,pB,vA,vB,asp,px,veil,style,K;
uniform vec3 cA,cB; uniform vec2 mouse,click; uniform vec2 N[16];
varying float al; varying float hot;
const float PI=3.14159;
float gate(float i,float P){return smoothstep(i/16.*.42,i/16.*.42+.07,P+.05);}
vec2 node(float i){return N[int(i+.5)];}
vec3 place(float m,vec4 p,vec3 c,float P,float V,out float s,out float o){
  vec2 ml=(mouse-c.xy)/c.z, kl=(click-c.xy)/c.z; vec3 q=vec3(p.xyz); s=p.w; o=1.;
  float near=exp(-dot(q.xy-ml,q.xy-ml)*14.);
  if(m<.5){
    q.xy+=vec2(sin(T*1.1+r.x*20.),cos(T*.9+r.y*20.))*.004;
    vec2 d=q.xy-ml; q.xy+=normalize(d+.0001)*near*act*.16*(.3+r.z); s+=near*act*.7;
    float dk=length(q.xy-kl), w=exp(-pow((dk-K*1.7)*4.5,2.))*exp(-K*1.1);
    q.xy+=normalize(q.xy-kl+.0001)*w*.34; s+=w; o=mix(1.,clamp(near*1.6*act+w*1.5,0.,1.),veil);
  }else if(m<1.5){
    float sc=mix(1.1,-1.15,clamp(P*1.9,0.,1.)); if(K<1.5) sc=max(sc,mix(1.1,-1.15,K/1.5));
    float ch=smoothstep(-.02,.3,sc-p.y);
    q.xy+=(r.xy-.5)*vec2(1.5,1.)*ch+vec2(sin(T+r.x*40.),cos(T*.8+r.y*40.))*.05*ch;
    q.z=(r.z-.5)*ch; s+=exp(-abs(p.y-sc)*26.)*1.5+near*.5; o=mix(1.,.55,ch);
  }else if(m<2.5){
    float g=gate(p.x,P); vec2 A=node(p.x);
    if(p.y<0.){float R=(p.x<.5?.15:.082)*(1.-.7*V); float th=r.x*2.*PI+T*(.3+r.z*.4), rr=sqrt(r.y)*R; if(r.w>.72) rr=R*1.28;
      q=vec3(A+vec2(cos(th),sin(th))*rr*g,0.); o=g;}
    else{float g2=gate(p.y,P); vec2 B2=node(p.y); float t=fract(T*(.05+.12*r.z)+r.x); vec2 mm=mix(A,B2,t);
      mm+=vec2(-(B2-A).y,(B2-A).x)*sin(t*PI)*.14; q=vec3(mm+(r.yw-.5)*.012,0.); s=.25; o=min(g,g2)*.85*(1.-smoothstep(0.,.5,V));}
    float w=exp(-pow((length(q.xy-kl)-K*1.5)*7.,2.))*step(K,2.); s+=w*2.2; q.y+=w*.07;
  }else if(m<3.5){
    float bx=floor(p.x*26.)/26.; float env=1.-pow(abs(bx)/1.35,2.);
    float A=.08+.75*abs(sin(bx*7.+T*1.25)*sin(bx*3.3-T*.7)); A*=env; A+=.42*exp(-pow((bx-ml.x)*4.5,2.))*step(abs(ml.y),1.6)*env;
    q=vec3(bx+(r.x)*.021,p.y*A,0.);
    float ck=mix(-1.35,1.5,clamp(P*1.9,0.,1.));
    float bad=smoothstep(.35,.6,sin(bx*8.+1.2))*smoothstep(-.02,.14,bx-ck);
    float hit=exp(-pow((bx-kl.x)*3.6,2.))*(1.-smoothstep(.35,1.6,K)); bad=max(bad,hit);
    q.xy+=(r.yz-.5)*vec2(.5,1.5)*bad; q.xy+=vec2(sin(T*2.+r.w*30.),cos(T*1.7+r.x*30.))*.05*bad;
    s+=exp(-abs(bx-ck)*22.)*1.2; o=mix(1.,.75,bad);
  }else if(m<4.5){
    float f=p.z; q.z=0.; vec2 to=clamp(ml,-1.6,1.6)-q.xy; if(length(ml)<4.) q.xy+=to*f*f*.24;
    q.x+=sin(T*1.3+p.x*2.)*.045*f; q.y+=cos(T*1.1+p.x*3.)*.03*f;
    float h=K<1.1?sin(K/1.1*PI):0.; q.xy=mix(q.xy,vec2(.02,-.28)+q.xy*.16,h*f*.9); s+=h*.4;
    q.xy+=vec2(cos(r.x*50.+T),sin(r.y*50.+T))*.004;
  }else if(m<5.5){
    float x=mod(p.x+T*(.12+.3*r.x),6.)-3.; float y=p.y+sin(x*1.7+p.y*3.+T*.6)*.16;
    float j=K<1.2?sin(K/1.2*PI):0.; y+=j*.7*exp(-pow((x-kl.x)*1.3,2.)); vec2 d=vec2(x,y)-ml; y+=d.y*exp(-dot(d,d)*5.)*.9;
    q=vec3(x,y,p.z); o=.6;
  }else if(m<6.5){
    float y=mod(p.y-T*(.02+.05*r.z)+1.1,2.2)-1.1; float x=p.x;
    x+=sin(y*8.-K*15.)*.075*exp(-K*1.9)*step(K,3.); x+=.05*exp(-pow((y-ml.y)*5.,2.))*exp(-abs(ml.x)*3.);
    q=vec3(x,y,0.); o=.6; if(p.w>1.){q.xy=vec2(p.x,p.z*.7+.12)*1.; o=1.; s=.4;}
  }else if(m<7.5){
    float d=1.+p.y*6.; float wx=p.x*5.; float h=sin(wx*1.5+T*.9)*.13+sin(d*2.2-T*1.1)*.11;
    vec2 sp=vec2(wx/d*1.0,-.08-(1.05)/d); float kd=length(vec2((sp.x-kl.x),(sp.y-kl.y)*2.2)); h+=sin(kd*9.-K*11.)*.42*exp(-K*1.3)*exp(-kd*.7)*step(K,4.);
    h+=.4*exp(-dot((sp-ml)*vec2(1.,2.),(sp-ml)*vec2(1.,2.))*6.);
    q=vec3(sp.x,sp.y+h/d,0.); s=mix(1.,.0,p.y); o=mix(1.,.35,p.y);
  }else{
    float th=atan(p.y,p.x)+T*(.15+r.z*.5)*step(1.02,length(p.xy)), R=length(p.xy);
    q=vec3(cos(th)*R,sin(th)*R*(R>1.02?.42:1.),0.);
    float e=(1.-exp(-K*7.))*exp(-K*K*.9); vec2 dir=vec2(cos(r.x*2.*PI),sin(r.x*2.*PI)); q.xy+=dir*e*(4.+42.*r.y*r.y);
    s=R>1.02?.1:.5; s+=e*.6; o=R>1.02?.6:1.;
  }
  float two=step(1.5,m)*step(m,2.5),one=step(.5,m)*step(m,1.5),oth=step(2.5,m)*step(m,3.5); q.xy*=1.+V*.04*oth; o*=1.-V*.35*oth; o*=1.-V*one*(1.-.8*(1.-smoothstep(.9,1.7,K))); o*=1.-smoothstep(.75,1.,V)*two;
  float z=1./(1.+q.z*.5); return vec3((c.xy+q.xy*c.z)*z+(mouse.x<8.?mouse*q.z*.04:vec2(0.)),q.z);
}
void main(){
  float s1,s2,o1,o2; vec3 A=place(mA,a,cA,pA,vA,s1,o1); vec3 B=place(mB,b,cB,pB,vB,s2,o2);
  float t=clamp(M*1.55-r.w*.55,0.,1.); t=t*t*(3.-2.*t); float k=4.*t*(1.-t);
  vec3 P=mix(A,B,t);
  if(style<.5){float an=k*2.4*(r.y-.2); vec2 c=mix(cA.xy,cB.xy,t); vec2 d=P.xy-c; P.xy=c+mat2(cos(an),-sin(an),sin(an),cos(an))*d*(1.+k*.5*r.x);}
  else if(style<1.5){P.xy+=(r.xy-.5)*k*vec2(2.6*asp,2.4);}
  else if(style<2.5){P.y-=k*(.2+r.x*1.1); P.x+=sin(r.y*30.+T)*k*.3;}
  else if(style<3.5){P.x+=k*(.3+r.x*2.2)*asp*.5; P.y+=sin(P.x*3.+r.y*6.)*k*.35;}
  else{float an=k*(3.+r.x*3.); vec2 d=vec2(cos(an+r.y*6.28),sin(an+r.y*6.28)); P.xy+=d*k*(.2+.8*r.z);}
  gl_Position=vec4(P.x/asp,P.y,0.,1.);
  float s=mix(s1,s2,t); hot=clamp(s-1.,0.,1.);
  gl_PointSize=max(1.,px*(.75+s*1.25)*(1.+k*.4)); al=mix(o1,o2,t)*(.45+.55*clamp(s,0.,1.));
}`;
const FS=`precision mediump float; varying float al; varying float hot; uniform vec3 col,hi;
void main(){float d=length(gl_PointCoord-.5); float a=smoothstep(.5,.3,d)*al; gl_FragColor=vec4(mix(col,hi,hot),a);}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o};
const pr=gl.createProgram();
try{gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));['a','b','r'].forEach((n,i)=>gl.bindAttribLocation(pr,i,n));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr))}
catch(e){console.error(e);cv.remove();root.classList.remove('fx');return}
gl.useProgram(pr); const U={}; for(let i=0,n=gl.getProgramParameter(pr,gl.ACTIVE_UNIFORMS);i<n;i++){const u=gl.getActiveUniform(pr,i).name;U[u.replace('[0]','')]=gl.getUniformLocation(pr,u)}
gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);

/* ---------- şekiller ---------- */
const small=innerWidth<900, COUNT=small?9000:18000, R=Math.random;
const buf=d=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b};
const make=f=>{const d=new Float32Array(COUNT*4);for(let i=0;i<COUNT;i++)d.set(f(i/COUNT,i),i*4);return buf(d)};
const disc=(x,y,r)=>{const a=R()*6.283,q=Math.sqrt(R())*r;return[x+Math.cos(a)*q,y+Math.sin(a)*q]};
const pick=l=>{let s=0;const c=l.map(e=>s+=e[0]);return()=>{const v=R()*s;return l[c.findIndex(x=>x>=v)]}};
function doc(){ // özgeçmiş sayfası
  const L=[],bar=(x,y,w,h,b,k=1)=>L.push([w*h*k*100,x,y,w,h,b]);
  bar(-.68,.93,1.36,.008,.5,5);bar(-.68,-.93,1.36,.008,.5,5);bar(-.68,-.93,.008,1.86,.5,5);bar(.672,-.93,.008,1.86,.5,5);
  bar(-.54,.7,.62,.075,1,1.6);bar(-.54,.6,.4,.03,.6);
  let y=.42;[[.3,[1.05,.98,.8]],[.42,[.9,1.06,.7,1]],[.36,[1.02,.86,.94]]].forEach(([h,rows])=>{bar(-.54,y,h,.045,1,1.6);y-=.09;rows.forEach(w=>{bar(-.54,y,w,.02,.45,1.3);y-=.065});y-=.075});
  const p=pick(L);return make(i=>{if(i<.07){const[x,q]=disc(.4,.67,.15);return[x,q,0,.8]}const l=p();return[l[1]+R()*l[3],l[2]+R()*l[4],0,l[5]*(.6+R()*.5)]})}
function agents(){return make(i=>{if(i<.12)return[0,-1,0,.75];if(i<.62)return[1+Math.floor(R()*15),-1,0,.6];const a=1+Math.floor(R()*15);return R()<.55?[a,0,0,.3]:[a,a%15+1,0,.3]})}
const HP=[[205,470],[140,425],[95,365],[62,312],[34,268],[135,255],[112,178],[98,124],[86,76],[188,238],[184,150],[181,92],[179,42],[240,248],[256,166],[266,112],[275,64],[288,276],[318,214],[338,174],[356,136]].map(([x,y])=>[(x-195)/250,(256-y)/250]);
const HB=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[9,10],[10,11],[11,12],[13,14],[14,15],[15,16],[0,17],[17,18],[18,19],[19,20],[5,9],[9,13],[13,17]], HF=i=>i?[.05,.4,.7,1][(i-1)%4]:0;
function hand(){return make(i=>{if(i<.4){const j=Math.floor(R()*21),tip=j%4==0&&j,[x,y]=disc(...HP[j],tip?.062:.036);return[x,y,HF(j),1]}const[a,b]=HB[Math.floor(R()*HB.length)],t=R(),w=(R()-.5)*.03;return[mix(HP[a][0],HP[b][0],t)+w,mix(HP[a][1],HP[b][1],t)+w,mix(HF(a),HF(b),t),.35]})}
const S={1:doc,2:agents,3:()=>make(()=>[(R()*2-1)*1.3,R()*2-1,0,.35+R()*.4]),4:hand,
 5:()=>make(()=>[R()*6,(Math.floor(R()*9)-4)*.24+(R()-.5)*.05,(R()-.5)*1.4,R()*.6]),
 6:()=>make(i=>{if(i<.1){const[x,y]=disc(0,0,.014);return[x,0,y*1.4,1.5]}return[(R()-.5)*.006*(R()<.2?5:1),R()*2.2-1.1,0,R()*.4]}),
 7:()=>{const w=Math.round(Math.sqrt(COUNT*2)),h=Math.floor(COUNT/w);return make((_,i)=>[(i%w)/w*2-1,Math.min(1,Math.floor(i/w)/h),0,.5])},
 8:()=>make(i=>{if(i<.72){const[x,y]=disc(0,0,1);return[x,y,0,1]}const a=R()*6.283,q=[4,7,11,16,22][Math.floor(Math.sqrt(R())*5)]+(R()-.5)*.25;return[Math.cos(a)*q,Math.sin(a)*q,0,.2]})};
const face=$('.face'); let faceBuf=null;
function portrait(){
  const r=face.getBoundingClientRect(),w=Math.max(60,Math.round(r.width/3)),h=Math.round(r.height/3),c=document.createElement('canvas');c.width=w;c.height=h;
  const x=c.getContext('2d',{willReadFrequently:true}),s=Math.max(w/face.naturalWidth,h/face.naturalHeight),iw=face.naturalWidth*s,ih=face.naturalHeight*s,oy=small?.2:.18;
  x.drawImage(face,(w-iw)*.5,(h-ih)*oy,iw,ih);const d=x.getImageData(0,0,w,h).data,l=(i,j)=>d[(clamp(j,0,h-1)*w+clamp(i,0,w-1))*4]/255;
  const W=new Float32Array(w*h);let sum=0;for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=l(i,j),g=Math.abs(l(i+1,j)-l(i-1,j))+Math.abs(l(i,j+1)-l(i,j-1));const m=small?1-smooth(.45,.98,j/h):smooth(0,.16,i/w);sum+=W[j*w+i]=(v*v*.55+Math.min(g,.4)*3.4+.03)*m}
  const cum=new Float32Array(w*h);let q=0;for(let i=0;i<w*h;i++)cum[i]=q+=W[i]/sum;
  if(faceBuf)gl.deleteBuffer(faceBuf);
  faceBuf=make(()=>{const v=R();let a=0,b=w*h-1;while(a<b){const m=a+b>>1;cum[m]<v?a=m+1:b=m}const i=a%w,j=a/w|0,v2=l(i,j);return[((i+R())/w*2-1)*w/h,1-(j+R())/h*2,(R()-.5)*.12,v2*v2*1.15]});
}
const seed=make(()=>[R(),R(),R(),R()]), B={}; const shape=m=>m==0?faceBuf||shape(8):B[m]||(B[m]=S[m]());

/* ---------- sahneler ---------- */
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
const secs=$$('[data-m]').map((el,i)=>({el,i,m:+el.dataset.m,bg:hex(el.dataset.bg),pt:hex(el.dataset.pt),hi:hex(el.dataset.hi||el.dataset.pt),dark:el.dataset.fg==='#fff',auto:'auto' in el.dataset,an:$('.stop',el)&&+el.dataset.m==8?$('.stop',el):$('.anchor',el)||$('.paper',el)||$('.vis',el),rev:+el.dataset.m==2?null:$('.vis img',el),of:$('.office',el),pp:$('.paper',el),wp:$('.wavepic',el),t0:0,on:false}));
let W,H,asp,dpr;
function layout(){
  W=cv.clientWidth;H=cv.clientHeight;asp=W/H;dpr=Math.min(devicePixelRatio||1,small?2:1.5);cv.width=W*dpr;cv.height=H*dpr;gl.viewport(0,0,cv.width,cv.height);
  const sy=scrollY;
  secs.forEach((s,i)=>{
    const r=s.el.getBoundingClientRect();s.a=r.top+sy;s.b=Math.max(s.a,s.a+r.height-H);
    if(s.m==7||s.m==5){s.c=[0,0,1];return}
    if(s.m==6){const q=s.an.getBoundingClientRect();s.c=[((q.left+q.width/2)/W*2-1)*asp,0,1];return}
    const p0=$('.pin',s.el),pin=p0&&getComputedStyle(p0).position==='sticky'?p0:s.el,pr=pin.getBoundingClientRect(),e=s.m==0?face:s.an,q=e.getBoundingClientRect();
    if(s.of){const o=s.of,vr=q,w=o.offsetWidth,h=o.offsetHeight,l=vr.left+o.offsetLeft,tp=vr.top-pr.top+o.offsetTop;s.ow=w;s.oh=h;
      const z=Math.min(w*.62,vr.height*.86)/H,cx=((l+w/2)/W*2-1)*asp,cyy=1-(tp+h/2)/H*2;s.c=[cx,cyy,z];
      s.loc=[[O.exit[0],O.exit[1]],...O.agents].map(([x,y])=>[(x/1600-.5)*w/H*2/z,-(y/982-.5)*h/H*2/z]);return}
    if(s.pp){s.c=[((q.left+q.width/2)/W*2-1)*asp,1-(q.top-pr.top+q.height/2)/H*2,q.height/H/.93];return}
    let cy=q.top-pr.top+q.height/2; if(s.m==8)cy-=r.top+sy-Math.min(s.a,document.documentElement.scrollHeight-H);
    const X=((q.left+q.width/2)/W*2-1)*asp,Y=1-cy/H*2;
    s.c=[X,Y,s.m==8?q.width/H:s.m==0?q.height/H:Math.min(q.height,q.width*(s.m==1?1.1:.86))/H*(s.m==4?1.12:s.m==1?1.05:.98)];
  });
  if(face&&face.complete&&face.naturalWidth)portrait();
}
const mo={act:0,mv:-1e4,x:9,y:9,tx:9,ty:9,cx:0,cy:0,k:99}, nodes=new Float32Array(32);
addEventListener('pointermove',e=>{mo.mv=performance.now();mo.tx=(e.clientX/W*2-1)*asp;mo.ty=1-e.clientY/H*2;if(mo.x>8){mo.x=mo.tx;mo.y=mo.ty}ring.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;ring.classList.add('live')},{passive:true});
document.addEventListener('pointerleave',()=>{mo.tx=mo.ty=mo.x=mo.y=9;ring.classList.remove('live')});
const ring=document.createElement('i');ring.className='ring';ring.setAttribute('aria-hidden','true');ring.innerHTML='<b></b>';document.body.append(ring);
const hint=document.createElement('p');hint.className='hint';hint.setAttribute('aria-hidden','true');document.body.append(hint);
addEventListener('click',e=>{if(!e.detail)return;mo.cx=(e.clientX/W*2-1)*asp;mo.cy=1-e.clientY/H*2;mo.k=0;ring.classList.remove('hit');void ring.offsetWidth;ring.classList.add('hit');hint.classList.add('done')});
document.addEventListener('pointerover',e=>ring.classList.toggle('big',!!e.target.closest('a,button')));

/* ---------- harfler ---------- */
$$('[data-e]').forEach(h=>{
  const txt=h.textContent.trim().replace(/\s+/g,' ');h.setAttribute('aria-label',txt);let n=0;
  const walk=nd=>[...nd.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const s=document.createElement('span');s.className='wd';s.setAttribute('aria-hidden','true');[...w].forEach(ch=>{const o=document.createElement('span');o.className='ch';o.textContent=ch;o.dataset.c=ch;o.style.cssText=`--i:${n++};--x:${(R()-.5).toFixed(2)};--y:${(R()-.5).toFixed(2)}`;s.append(o)});f.append(s)});c.replaceWith(f)}else if(c.nodeType==1&&!c.classList.contains('stop'))walk(c)});
  walk(h);
});
const touch=matchMedia('(hover:none)').matches, GL='ABCDEFGHKLMNPRSTUVYZ0123456789';
function scramble(h){const c=$$('.ch',h);let f=0;clearInterval(h._t);h._t=setInterval(()=>{f++;c.forEach((o,i)=>o.textContent=f>6+i*2.4?o.dataset.c:GL[Math.random()*GL.length|0]);if(f>8+c.length*2.4)clearInterval(h._t)},38)}
function count(b){const m=b.dataset.v||(b.dataset.v=b.textContent),z=+m.match(/\d+/)[0],t=performance.now(),d=1300;cancelAnimationFrame(b._r);(function g(n){const k=clamp((n-t)/d);b.textContent=m.replace(/\d+/,Math.round(z*(1-Math.pow(1-k,3))));if(k<1)b._r=requestAnimationFrame(g)})(t)}
function enter(s){s.on=true;s.t0=performance.now();s.el.classList.add('in');const h=$('[data-e=scramble]',s.el);if(h)scramble(h);const b=$('.num b',s.el);if(b)count(b);
  if(s.el.dataset.hint){hint.classList.remove('done');hint.textContent=touch?s.el.dataset.hint.replace('Tıkla','Dokun').replace('tıkla','dokun').replace('Click','Tap').replace('click','tap'):s.el.dataset.hint;clearTimeout(hint._t);hint._t=setTimeout(()=>hint.classList.add('done'),4500);hint.style.color=s.dark?'#fff':'#0E1730'}}
function leave(s){s.on=false;s.el.classList.remove('in')}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');$$('b',e.target.closest('.facts')||document.createElement('i')).forEach(b=>/^\D*\d+\D*$/.test(b.dataset.v||b.textContent)&&count(b));io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
$$('.rv').forEach(e=>io.observe(e));

/* ---------- dönen yıl ---------- */
const ex=$('.exp'), times=ex?$$('time',ex).map(e=>({e:e.closest('article')||e,y:(e.textContent.match(/\d{4}/)||[''])[0]})).filter(o=>o.y):[]; let yr=null,yNow='';
if(times.length){yr=document.createElement('div');yr.className='yr';yr.setAttribute('aria-hidden','true');yr.innerHTML='<div>'+[0,1,2,3].map(()=>'<span>'+[0,1,2,3,4,5,6,7,8,9].map(n=>`<i>${n}</i>`).join('')+'</span>').join('')+'</div>';ex.append(yr)}
function year(){let y=times[0].y;times.forEach(o=>{if(o.e.getBoundingClientRect().top<H*.62)y=o.y});if(y!==yNow){yNow=y;$$('span',yr).forEach((s,i)=>s.style.setProperty('--d',y[i]))}}

/* ---------- eğilen görseller, mıknatıs düğmeler, beceriler ---------- */
if(matchMedia('(hover:hover)').matches){
  $$('.vis,.shot').forEach(v=>{const im=$('img',v);if(!im||$('.office',v)||$('.wavepic',v)||v.classList.contains('night'))return;v.addEventListener('pointermove',e=>{const r=v.getBoundingClientRect();im.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*14+'deg');im.style.setProperty('--rx',-((e.clientY-r.top)/r.height-.5)*12+'deg')});v.addEventListener('pointerleave',()=>{im.style.setProperty('--ry','0deg');im.style.setProperty('--rx','0deg')})});
  $$('.btn,.go,.nav a,.links a,.mail').forEach(a=>{a.classList.add('mag');a.addEventListener('pointermove',e=>{const r=a.getBoundingClientRect();a.style.translate=`${(e.clientX-r.left-r.width/2)*.22}px ${(e.clientY-r.top-r.height/2)*.35}px`});a.addEventListener('pointerleave',()=>a.style.translate='0 0')});
}
const skills=$$('.sk'), used=$('.used');
if(used){const base=used.textContent;skills.forEach(k=>k.addEventListener('click',()=>{skills.forEach(o=>o.setAttribute('aria-pressed',o===k));used.textContent=k.textContent+': '+k.dataset.u}));}

/* ---------- sayfa geçişi: nokta büyür, ekranı kaplar ---------- */
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download')||a.origin!==location.origin||(a.pathname===location.pathname&&a.hash))return;
  e.preventDefault();const w=document.createElement('div');w.className='wipe';w.style.setProperty('--cx',(e.detail?e.clientX:W/2)+'px');w.style.setProperty('--cy',(e.detail?e.clientY:H/2)+'px');document.body.append(w);try{sessionStorage.w=1}catch(_){}
  setTimeout(()=>location.href=a.href,620)});
addEventListener('pageshow',e=>{if(e.persisted){$$('.wipe').forEach(w=>w.remove());try{delete sessionStorage.w}catch(_){}}});

/* ---------- denetimli üretim hattı ---------- */
const oe=$('.office'),O=oe&&JSON.parse(oe.dataset.o);let line=null;
if(oe){
  const sec=oe.closest('.sc'),legs=$$('.leg',oe),sts=$$('.st',oe),ags=$$('.ag',oe),prod=$('.prod',oe),beam=$('.beam',oe),tg=$$('.tag',oe),lis=$$('.flow li',sec),state=$('.state',sec),steps=$$('.steps button',sec);
  const cam={x:800,y:491,z:1},len=legs.map(l=>l.getTotalLength()),at=(i,t)=>{const p=legs[i].getPointAtLength(clamp(t)*len[i]);return[p.x,p.y]},ease=t=>t*t*(3-2*t);let cur=-9,st0='';
  const Q0=.32,Q1=.985;
  steps.forEach((b,i)=>b.addEventListener('click',()=>{const s=secs.find(s=>s.of);scrollTo({top:s.a+(s.b-s.a)*mix(Q0,Q1,(i+.93)/9),behavior:'smooth'})}));
  oe.closest('.vis').addEventListener('click',e=>{if(!sec.classList.contains('land'))return;const r=oe.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1600,y=(e.clientY-r.top)/r.height*982;ags.forEach((a,i)=>a.animate([{r:'6px',fill:'#fff'},{r:'20px',fill:'#fff'},{r:'6px'}],{duration:650,delay:Math.hypot(O.agents[i][0]-x,O.agents[i][1]-y)*1.1,easing:'ease-out'}))});
  line=(s,dt)=>{
    const p=s.p,land=smooth(.2,.3,p);s.v=land;sec.classList.toggle('land',land>.9);oe.style.opacity=smooth(.25,1,land);
    const q=clamp((p-Q0)/(Q1-Q0))*9,k=p<Q0?-1:Math.min(8,Math.floor(q)),u=k<0?0:clamp(q-k);
    if(k!==cur){cur=k;sec.classList.toggle('line',k>=0);lis.forEach((l,i)=>{l.classList.toggle('now',i===k);l.classList.toggle('past',i<k)});steps.forEach((b,i)=>{b.classList.toggle('now',i===k);b.classList.toggle('past',i<k)})}
    let pos=O.st[0],chk=0,ok=false,ret=false,tr=1;
    if(k>=0){
      if(k===2){tr=u<.28?ease(u/.28):u<.46?1:u<.58?1-.45*ease((u-.46)/.12):u<.7?.55+.45*ease((u-.58)/.12):1;ret=u>=.46&&u<.62;chk=u<.28?0:u<.46?(u-.28)/.18*.7:u<.7?0:clamp((u-.7)/.13);ok=u>=.83}
      else{tr=k?ease(clamp(u/.42)):1;const c0=k?.44:.3;chk=clamp((u-c0)/.34);ok=chk>=1}
      if(k)pos=at(k-1,tr);
    }
    legs.forEach((l,i)=>l.style.strokeDashoffset=1-(i<k-1?1:i===k-1?tr:0));
    const mob=W<=900,far=k>=0&&k<8&&chk>0&&!ok?O.agents[O.aud[k]]:null,gap=far?Math.abs(far[0]-pos[0])*s.ow/1600:0,zt=k<0||(k===8&&u>.5)?1:Math.max(1.02,Math.min(mob?2.1:1.42,W*(mob?.62:.4)/(gap+1))),tx=zt>1?(far?(far[0]+pos[0])/2:pos[0]):800,ty=zt>1?(far?(far[1]+pos[1])/2:pos[1]):491,f=1-Math.pow(.02,dt);cam.x=mix(cam.x,tx,f);cam.y=mix(cam.y,ty,f);cam.z=mix(cam.z,zt,f);
    const px=s.ow/1600,fol=mob?.95:.7;oe.style.transform=`translate(${((800-cam.x)*px*cam.z*fol*(cam.z-1)/Math.max(.01,(mob?1.1:.42))).toFixed(1)}px,${((491-cam.y)*px*cam.z*fol*(cam.z-1)/Math.max(.01,(mob?1.1:.42))).toFixed(1)}px) scale(${cam.z.toFixed(4)})`;
    const g=1/(px*cam.z);oe.style.setProperty('--lx',pos[0]/16+'%');oe.style.setProperty('--ly',(pos[1]-55)/9.82+'%');oe.style.setProperty('--lr',k<0?'0px':(k===8&&u>.45?mix(150,1500,ease(clamp((u-.45)/.4))):150)*px+'px');
    sts.forEach((e,i)=>{e.setAttribute('transform',`translate(${O.st[i][0]} ${O.st[i][1]}) scale(${(g*(mob?.8:1)).toFixed(3)})`);e.classList.toggle('done',i<k||(i===k&&ok));e.classList.toggle('now',i===k);e.classList.toggle('ret',i===k&&ret);e.lastElementChild.textContent=i<k||(i===k&&ok)?'✓':i+1;e.children[1].style.strokeDashoffset=1-(i===k?chk:i<k?1:0)});
    prod.setAttribute('transform',`translate(${pos[0]} ${pos[1]-(k>=0&&k<8&&tr===1?22*g:0)}) scale(${g.toFixed(3)})`);prod.style.opacity=k<0?0:1;
    const on=k>=0&&k<8,bm=on&&chk>0&&!ok;beam.style.opacity=bm?1:0;if(on){const A=O.agents[O.aud[k]];beam.setAttribute('x1',A[0]);beam.setAttribute('y1',A[1]);beam.setAttribute('x2',O.st[k][0]);beam.setAttribute('y2',O.st[k][1]);beam.style.strokeWidth=2*g}
    ags.forEach((e,i)=>e.classList.toggle('on',on&&(i===O.aud[k]&&bm||i===O.prod[k]&&!bm)));
    const pa=on?(O.prod[k]<0?[O.st[k][0],O.st[k][1]]:O.agents[O.prod[k]]):0,au=on?O.agents[O.aud[k]]:0;
    [[pa,on&&!bm&&!ok,O.prod[k]<0?O.tag[2]:O.tag[0]],[au,bm,O.tag[1]]].forEach(([c,v,t],i)=>{tg[i].style.opacity=v?1:0;if(c){tg[i].setAttribute('transform',`translate(${c[0]} ${c[1]-56-(O.prod[k]<0&&!i?26*g:0)}) scale(${g.toFixed(3)})`);tg[i].firstChild.textContent=t}});
    const w=k<0?'':k===8?O.state[4]:ret?O.state[2]:ok?O.state[3]:bm?O.state[1]:O.state[0];if(w!==st0){st0=w;state.textContent=w;state.classList.remove('pop');void state.offsetWidth;state.classList.add('pop')}
  };
}

/* ---------- CareerAI: nokta kalem olur, sayfayı yazar ---------- */
let write=null;const pe=$('.paper');
if(pe){
  const sec=pe.closest('.sc'),sh=$('.sheet',pe),pen=$('.pen',pe),bl=$('.bld',sec),txt=JSON.parse(bl.dataset.s),bt=$$('ol button',bl),pct=$('.done b',bl),bar=$('.bar i',bl),st=$('.state',bl),parts=$$('.part',pe).map(p=>{const l=$$('.ln',p);return{p,l,w:l.map(e=>Math.max(8,e.textContent.length)),r:l.map(()=>-1)}}),AI=[1,2,4],Q0=.38,Q1=.94;let cur=-2,sv0='',cx=0,cy=0,cz=1,lp='';
  parts.forEach(o=>o.t=o.w.reduce((a,b)=>a+b,0));
  bt.forEach((b,i)=>b.addEventListener('click',()=>{const s=secs.find(s=>s.pp);scrollTo({top:s.a+(s.b-s.a)*mix(Q0,Q1,(i+.96)/6),behavior:'smooth'})}));
  write=(s,dt)=>{
    s.v=smooth(.28,.37,s.p);sh.style.opacity=s.v;const q=clamp((s.p-Q0)/(Q1-Q0))*6,k=s.p<Q0?-1:q>=6?6:Math.floor(q);let px=null;
    parts.forEach((o,i)=>{let left=(k<0?0:i<k?1:i>k?0:clamp((q-k)/.9))*o.t;o.l.forEach((e,j)=>{const r=clamp(left/o.w[j]);left-=o.w[j];if(i===k&&(r>0||!j)&&(r<1||j===o.l.length-1||left<=0)&&(!px||r>0))px=[e,r];if(r!==o.r[j]){o.r[j]=r;e.style.clipPath=r>=1?'none':`inset(-20% ${((1-r)*100).toFixed(1)}% -20% 0)`}})});
    if(k!==cur){cur=k;sec.classList.toggle('line',k>=0);bt.forEach((b,i)=>{b.classList.toggle('now',i===k);b.classList.toggle('past',i<k)});parts.forEach((o,i)=>o.p.classList.toggle('now',i===k));sec.classList.toggle('full',k===6)}
    const pc='%'+Math.round(clamp(q/6)*100);if(pc!==lp){lp=pc;pct.textContent=root.lang==='en'?pc.slice(1)+'%':pc;bar.style.transform=`scaleX(${clamp(q/6)})`}
    pen.style.opacity=px?1:0;if(px)pen.style.transform=`translate(${px[0].offsetLeft+px[0].offsetWidth*px[1]}px,${px[0].offsetTop+px[0].offsetHeight*.5}px)`;
    const mob=W<=900,zz=k>=0&&k<6?(mob?Math.min(1.75,W/(pe.offsetWidth*.88)):1):1,o=k>=0&&k<6?parts[k].p:null,f=1-Math.pow(.02,dt),h=pe.offsetHeight,w=pe.offsetWidth;
    cz=mix(cz,zz,f);cy=mix(cy,o?clamp((o.offsetTop+o.offsetHeight/2)/h,.5/zz,1-.5/zz)-.5:0,f);sh.style.transform=`translate(${(-cx*w*cz).toFixed(1)}px,${(-cy*h*cz).toFixed(1)}px) scale(${cz.toFixed(4)})`;
    const t=k<0?'':k===6?txt[2]:AI.includes(k)?txt[0]:txt[1];if(t!==sv0){sv0=t;st.textContent=t;st.classList.remove('pop');void st.offsetWidth;st.classList.add('pop')}
  };
}

/* ---------- ses ve video: kare, ses çubuklarının içinde yaşar ---------- */
let wave=null;const we=$('.wavepic');
if(we){
  const sec=we.closest('.sc'),im=$('img',we),cn=$('canvas',we),x=cn.getContext('2d'),st=$('.state',sec),txt=JSON.parse(st.dataset.s);let cw=0,ch=0,s0='',hx=9,ht=9;im.loading='eager';
  const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);cw=cn.width=Math.round(we.clientWidth*d);ch=cn.height=Math.round(we.clientHeight*d)};new ResizeObserver(size).observe(we);size();
  we.addEventListener('click',e=>{const r=we.getBoundingClientRect();hx=(e.clientX-r.left)/r.width;ht=0});
  wave=(s,dt,T)=>{
    ht+=dt;x.clearRect(0,0,cw,ch);if(s.v<=0||!im.naturalWidth)return;
    const n=W<=900?44:76,b=cw/n,iw=im.naturalWidth,ih=im.naturalHeight,sc=Math.max(cw/iw,ch/ih),ox=(cw/sc-iw)*.5,oy=(ch/sc-ih)*.5,r=cn.getBoundingClientRect(),mx=mo.x>8?9:((mo.x/asp*.5+.5)*W-r.left)/r.width,p=s.p,scan=clamp((p-.5)/.16),err=p>.6?1-smooth(.76,.86,p):0;let tx=0,ty=0;
    for(let i=0;i<n;i++){
      const u=(i+.5)/n,e=Math.pow(Math.max(0,1-Math.pow(Math.abs(u*2-1),6)),.7),beat=.5+.5*Math.sin(i*.9+T*2.6)*Math.sin(i*.37-T*1.7),g=Math.exp(-Math.pow((u-mx)*9,2))*mo.act;
      const kk=smooth(0,1,clamp(s.v*1.7-Math.abs(u*2-1)*.7));let h=e*(.8+.14*beat+.06*g)*kk;
      const hb=Math.exp(-Math.pow((u-hx)*7,2))*(1-smooth(.5,1.9,ht)),eb=u>.38&&u<.54&&scan>=u?err:0,bad=Math.max(hb>.05?hb:0,eb),j=Math.sin(i*12.9)*bad;
      h*=1-bad*.35*Math.abs(Math.sin(i*7.1+T*9));const hh=h*ch;if(hh<1)continue;const y=(ch-hh)/2,dx=i*b;x.globalAlpha=1-bad*.45;
      const sx=clamp((dx+j*b*5)/sc-ox,0,iw-b/sc),sy=y/sc-oy+j*ih*.16,sh2=hh/sc;x.save();x.beginPath();x.roundRect(dx+b*.045,y,b*.91,hh,b*.45);x.clip();x.drawImage(im,sx,sy,b/sc,sh2,dx,y,b+.6,hh);x.restore();
      if(scan>0&&scan<1&&Math.abs(u-scan)<=.5/n+.001){tx=dx+b/2;ty=y}}
    x.globalAlpha=1;if(tx){x.fillStyle='#fff';x.fillRect(tx-b*.06,ty,b*.12,ch-2*ty);x.beginPath();x.arc(tx,ty-b*.7,b*.5,0,7);x.fill()}
    const t=p<.45?'':err>.02&&scan>.38?txt[1]:p>.76||ht<1.9&&ht>1?txt[2]:txt[0];if(t!==s0){s0=t;st.textContent=t;st.classList.remove('pop');void st.offsetWidth;st.classList.add('pop')}
  };
}

/* ---------- döngü ---------- */
const intro=secs[0].m==0&&scrollY<50&&!location.hash; let sy=scrollY,t0=performance.now(),last=t0,born=t0,raf;
const fm=(n,v)=>gl.uniform1f(U[n],v);
function bind(loc,b){gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,4,gl.FLOAT,false,0,0)}
function frame(now){
  raf=requestAnimationFrame(frame);const dt=Math.min(.05,(now-last)/1000);last=now;const T=(now-t0)/1000;
  sy=Math.abs(scrollY-sy)>H*3?scrollY:mix(sy,scrollY,1-Math.pow(.0006,dt)); mo.x=mix(mo.x,mo.tx,1-Math.pow(.0004,dt));mo.y=mix(mo.y,mo.ty,1-Math.pow(.0004,dt));mo.k+=dt;mo.act=mix(mo.act,now-mo.mv<700?1:0,1-Math.pow(.02,dt));
  let i=0;while(i<secs.length-1&&sy>=secs[i+1].a)i++;
  let A=secs[i],Bn=secs[Math.min(i+1,secs.length-1)],M=A===Bn?0:clamp((sy-A.b)/Math.max(1,Bn.a-A.b)),sv=i+M;
  let st=i%5, it=1;
  if(intro){it=clamp((now-born-250)/2100);if(it<1&&sv<.2){st=4}else it=1}
  secs.forEach(s=>{const on=Math.abs(sv-s.i)<.34&&(s.i>0||it>.45);if(on!==s.on)on?enter(s):leave(s);
    s.p=s.auto?clamp((now-s.t0)/3200)*.6:clamp((sy-s.a)/Math.max(1,s.b-s.a)); if(s.rev){const from=s.wp?.2:.52;s.v=smooth(from,from+.3,s.p);if(s.v!==s.lv){s.lv=s.v;s.el.style.setProperty('--v',s.v.toFixed(4))}}else s.v=0;if(Math.abs(sv-s.i)<1.2){if(s.of)line(s,dt);if(s.pp)write(s,dt);if(s.wp)wave(s,dt,T)}});
  let mA=A.m,cA=A.c,bufA=shape(A.m),mB=Bn.m,cB=Bn.c,bufB=shape(Bn.m),ph=0;
  if(face){ph=clamp(smooth(.72,1,it)*(1-smooth(.12,.75,secs[0].p))*(1-smooth(0,.2,sv)));face.style.setProperty('--ph',ph.toFixed(3));if(ph&&mo.x<8){const c=secs[0].c;face.style.setProperty('--lr',(mo.act*130).toFixed(1)+'px');face.style.setProperty('--mx',(mo.x/asp*.5+.5)*W+'px');face.style.setProperty('--my',(1-(mo.y*.5+.5))*H+'px')}}
  if(it<1){mB=0;cB=secs[0].c;bufB=shape(0);mA=8;bufA=shape(8);const q=$('.hero .stop').getBoundingClientRect();cA=[((q.left+q.width/2)/W*2-1)*asp,1-(q.top+q.height/2)/H*2,q.width/H];M=it}
  const cm=it<1?0:smooth(.25,.75,M),c3=k=>A[k].map((v,j)=>mix(v,Bn[k][j],cm)),flip=A.dark!==Bn.dark,VIA=[.13,.25,.6],bg=flip?(cm<.5?A.bg.map((v,j)=>mix(v,VIA[j],cm*2)):VIA.map((v,j)=>mix(v,Bn.bg[j],cm*2-1))):c3('bg'),pt=k=>{if(!flip)return c3(k);const g=A.dark?smooth(.6,.74,cm):smooth(.26,.4,cm);return A[k].map((v,j)=>mix(v,Bn[k][j],g))};
  const dark=(cm<.5?A:Bn).dark;if(root.dataset.dark!==String(dark))root.dataset.dark=dark;
  for(let n=0;n<16;n++){if(!n){nodes[0]=0;nodes[1]=0;continue}const an=(n-1)/15*6.283+T*.05,rr=n%2?1:.72;let x=Math.cos(an)*1.02*rr,y=Math.sin(an)*.78*rr+Math.sin(T*.9+n)*.025;const S2=A.m==2?A:Bn;const mx=(mo.x-S2.c[0])/S2.c[2],my=(mo.y-S2.c[1])/S2.c[2],d=Math.hypot(mx-x,my-y),f=Math.exp(-d*d*5)*.3;nodes[n*2]=x+(mx-x)*f;nodes[n*2+1]=y+(my-y)*f}
  {const s=A.of?A:Bn.of?Bn:null;if(s&&s.loc&&s.v)for(let n=0;n<16;n++){const e=smooth(0,1,clamp(s.v*1.6-n/16*.6));nodes[n*2]=mix(nodes[n*2],s.loc[n][0],e);nodes[n*2+1]=mix(nodes[n*2+1],s.loc[n][1],e)}}
  if(yr&&(A.m==6||Bn.m==6))year();
  gl.clearColor(...bg,1);gl.clear(gl.COLOR_BUFFER_BIT);
  bind(0,bufA);bind(1,bufB);bind(2,seed);
  fm('T',T);fm('M',M);fm('mA',mA);fm('mB',mB);const np=s=>s.of?clamp(s.p*3.2):s.pp?clamp(s.p*2.1):s.p;fm('pA',it<1?0:np(A));fm('pB',it<1?0:np(Bn));fm('vA',A.v);fm('vB',Bn.v);fm('asp',asp);fm('px',dpr*clamp(H/900,.75,1.3)*1.75);fm('veil',ph);fm('style',st);fm('K',mo.k);
  gl.uniform3fv(U.cA,cA);gl.uniform3fv(U.cB,cB);gl.uniform2f(U.mouse,mo.x,mo.y);gl.uniform2f(U.click,mo.cx,mo.cy);gl.uniform2fv(U.N,nodes);gl.uniform3fv(U.col,pt('pt'));gl.uniform3fv(U.hi,pt('hi'));fm('act',mo.act);
  gl.drawArrays(gl.POINTS,0,COUNT);
}
let rt;const re=()=>{clearTimeout(rt);rt=setTimeout(layout,120)};
new ResizeObserver(re).observe(document.body);addEventListener('resize',re);
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden){last=performance.now();raf=requestAnimationFrame(frame)}});
cv.addEventListener('webglcontextlost',()=>{cancelAnimationFrame(raf);cv.remove();root.classList.remove('fx')});
const go=()=>{layout();if(location.hash){const e=document.getElementById(location.hash.slice(1));if(e){e.scrollIntoView({behavior:'instant'});sy=scrollY}}born=last=performance.now();raf=requestAnimationFrame(frame);if(window.requestIdleCallback)secs.forEach(s=>requestIdleCallback(()=>shape(s.m)))};
face&&!face.complete?(face.onload=face.onerror=()=>{face.onload=face.onerror=null;go()}):go();
})();
