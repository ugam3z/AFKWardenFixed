// finds chat boxes in the current interface, used when the old finder gets nothing
(function(){
const img={};
for(const k of ["cmin","cbub","clog"]){const i=new Image();i.onload=()=>{const c=document.createElement("canvas");c.width=i.width;c.height=i.height;const g=c.getContext("2d");g.drawImage(i,0,0);img[k]=g.getImageData(0,0,i.width,i.height)};i.src=NWT[k].u}
function boxes(ref){if(!img.clog)return[];const by=(a,b)=>a.x-b.x;
 const mins=ref.findSubimage(img.cmin).sort(by),bubs=ref.findSubimage(img.cbub),logs=ref.findSubimage(img.clog);
 return mins.map(m=>{const near=p=>p.x<m.x&&m.x-p.x<900&&!mins.some(o=>o!==m&&o.x>p.x&&o.x<m.x&&Math.abs(o.y-m.y)<8);
  const b=bubs.filter(p=>near(p)&&p.y>m.y).sort((a,c)=>a.y-c.y)[0];if(!b)return null;
  const prev=mins.filter(o=>o.x<m.x&&Math.abs(o.y-m.y)<8).pop(),log=logs.filter(p=>near(p)&&Math.abs(p.y-m.y)<8)[0];
  const x=log?log.x-3:prev?prev.x+21:null;if(x===null)return null;
  const y=m.y+17,w=m.x-10-x,h=b.y-9-y;
  return w>100&&h>15?{rect:{x,y,width:w,height:h},type:"unknown",leftfound:true,timestamp:false}:null}).filter(Boolean)}
const timer=setInterval(()=>{const r=window.AfkScripts&&AfkScripts.sharedChatboxReader&&AfkScripts.sharedChatboxReader.reader;if(!r||!r.find)return;clearInterval(timer);
 const old=r.find.bind(r);
 r.find=function(ref){if(localStorage.getItem("nwChatBox")&&window.nwChat){r.pos=null;nwChat.tryFind(r,true);return r.pos}ref=ref||A1lib.captureHoldFullRs();if(!ref)return null;const res=old(ref);if(res&&res.boxes&&res.boxes.length)return res;
  const list=boxes(ref);if(!list.length)return res;return r.pos={mainbox:list[0],boxes:list}}},100);
})();
