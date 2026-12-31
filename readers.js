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
// XP: any change in the white digits of the total counts as a gain
let prev="",changed=Date.now(),last=0,seen=false;
function xpBox(){const m=localStorage.getItem("nwXp");if(m)return JSON.parse(m);const p=locate("xp");return p&&{x:p.x+14,y:p.y+22,w:80,h:16}}
function sample(){if(Date.now()-last<300)return;last=Date.now();const B=xpBox();window.nwXpBox=B;seen=false;if(!B)return;
 const d=A1lib.capture(B.x,B.y,B.w,B.h);if(!d)return;let mask="",on=0;
 for(let i=0;i<d.data.length;i+=4){const w=Math.min(d.data[i],d.data[i+1],d.data[i+2])>150;on+=w;mask+=w?1:0}
 seen=on>10;if(!seen)return;if(prev&&mask!==prev)changed=Date.now();prev=mask;
 if(window.alt1)alt1.overLayRect(A1lib.mixColor(255,255,255),B.x,B.y,B.w,B.h,700,1)}
window.nwXp=function(a){sample();a.functional=seen;if(!seen){changed=Date.now();a.bar=0;return a.setTriggered(false)}
 a.bar=Math.min(1,(Date.now()-changed)/(1000*a.vars.delay));a.setTriggered(a.bar>=1)};
})();
