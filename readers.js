(function(){
const img={};
for(const[k,t]of Object.entries(window.NWT)){const i=new Image();i.onload=()=>{const c=document.createElement("canvas");c.width=i.width;c.height=i.height;const g=c.getContext("2d");g.drawImage(i,0,0);img[k]=g.getImageData(0,0,i.width,i.height)};i.src=t.u}
const pos={},tried={};
let shot=null,at=0;
function screen(){if(Date.now()-at>300){shot=A1lib.captureHoldFullRs();at=Date.now()}return shot}
function still(k){const t=img[k],p=pos[k],d=A1lib.capture(p.x,p.y,t.width,t.height);if(!d)return false;
 let sum=0;for(let i=0;i<t.data.length;i+=4)for(let c=0;c<3;c++)sum+=Math.abs(d.data[i+c]-t.data[i+c]);
 return sum/(t.width*t.height*3)<20}
function locate(k){if(!img[k])return null;if(pos[k]&&still(k))return pos[k];pos[k]=null;
 if(Date.now()-(tried[k]||0)<3000)return null;tried[k]=Date.now();
 const s=screen();if(!s)return null;return pos[k]=s.findSubimage(img[k])[0]||null}
// fraction of the 90px bar that is filled with a bright colour
function fill(k){const p=locate(k);if(!p)return null;const t=NWT[k],d=A1lib.capture(p.x+t.dx,p.y+t.dy,90,1);if(!d)return null;
 let n=0,gap=0;for(let x=0;x<90&&gap<2;x++){const[r,g,b]=d.data.slice(x*4,x*4+3),hi=Math.max(r,g,b),lo=Math.min(r,g,b);
 if(hi>100&&(hi-lo)/hi>.3){n=x+1;gap=0}else gap++}return n/90}
window.nwStats=function(a){const s=a.vars.stat;let v=fill(s);if(s==="dren"&&v===null)v=fill("dren2");
 a.functional=v!==null;if(v===null)return a.setTriggered(false);
 const up=a.vars.higherlower==="higher",lim=a.vars.treshold/100;a.bar=up?v:1-v;a.setTriggered(up?v>=lim:v<=lim)};
// XP: read the total as a number; only an increase counts, so a moving background (transparent panel) is ignored
let prev=null,last_=null,changed=Date.now(),last=0,okAt=0,seen=false,busy=false,lastKey="",lastVal=null,usedAt=0,drawn=0;
function xpBox(){const m=localStorage.getItem("nwXp");if(m)return JSON.parse(m);const p=locate("xp");return p&&{x:p.x+14,y:p.y+22,w:80,h:16}}
// keep only white text that has its dark drop shadow, drawn black on white and enlarged for reading
function clean(d){const w=d.width,h=d.height,a=document.createElement("canvas");a.width=w;a.height=h;const g=a.getContext("2d"),o=g.createImageData(w,h);o.data.fill(255);
 const lum=(x,y)=>{const i=(y*w+x)*4;return[Math.min(d.data[i],d.data[i+1],d.data[i+2]),Math.max(d.data[i],d.data[i+1],d.data[i+2])]};
 for(let y=0;y<h-1;y++)for(let x=0;x<w-1;x++){if(lum(x,y)[0]<=150)continue;
  if([[1,1],[1,0],[0,1],[2,2]].some(([p,q])=>x+p<w&&y+q<h&&lum(x+p,y+q)[1]<80))o.data.fill(0,(y*w+x)*4,(y*w+x)*4+3)}
 g.putImageData(o,0,0);const b=document.createElement("canvas");b.width=w*6+40;b.height=h*6+40;const c=b.getContext("2d");c.fillStyle="#fff";c.fillRect(0,0,b.width,b.height);c.drawImage(a,20,20,w*6,h*6);return b}
// two reads that agree (equal, or a normal step up) confirm the lower one, so one bad read can't get stuck
function take(v){const r=last_;last_=v;if(r===null||v<r||v-r>=100000)return;
 if(prev!==null&&r>prev)changed=Date.now();prev=r}
async function sample(){if(busy||Date.now()-last<140)return;last=Date.now();const B=xpBox();window.nwXpBox=B;if(!B||!window.nwChat){okAt=0;return}
 const d=A1lib.capture(B.x,B.y,B.w,B.h);if(!d)return;busy=true;
 try{const pic=clean(d),key=pic.toDataURL();
   if(key!==lastKey){const t=((await nwChat.raw(pic)).match(/\d[\d.,]*/g)||[""]).sort((a,b)=>b.length-a.length)[0].replace(/\D/g,"");
    lastKey=key;lastVal=t.length>=1&&t.length<=10?+t:null}
   if(lastVal!==null){okAt=Date.now();take(lastVal);
    if(Date.now()-drawn>900){drawn=Date.now();window.nwOutline?.(A1lib.mixColor(255,255,255),B.x,B.y,B.w,B.h,1000,1)}}}
 catch(e){console.log("xp read failed",e)}finally{busy=false}}
// read on its own fast timer while an XP alert is running
setInterval(()=>{if(Date.now()-usedAt<3000)sample()},150);
window.nwXp=function(a){usedAt=Date.now();sample();seen=Date.now()-okAt<6000;a.functional=seen;if(!seen){changed=Date.now();a.bar=0;return a.setTriggered(false)}
 a.bar=Math.min(1,(Date.now()-changed)/(1000*a.vars.delay));a.setTriggered(a.bar>=1)};
})();
