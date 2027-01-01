// Reader for the modern chat font, with automatic and manual chat area finding
(function(){
let workers={},lastPix="",busy=false,queue=[],prev=null,found=[],lastFind=0,lastScan=0;
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,"");
// the chat area is only ever the box you draw
function findBoxes(){const m=localStorage.getItem("nwChatBox");return m?[JSON.parse(m)]:[]}
// hide or show the white outlines drawn on the game
window.nwOutline=(...a)=>{if(window.alt1&&localStorage.getItem("nwHideBoxes")==="0")alt1.overLayRect(...a)};
function apply(reader){found=findBoxes();if(!found.length)return false;
 const boxes=found.map((b,i)=>({rect:new A1lib.Rect(b.x,b.y,b.w,b.h),type:i?"unknown":"main",timestamp:false,leftfound:true,line0x:0,line0y:0}));
 reader.pos={mainbox:boxes[0],boxes,nw:true};prev=null;return true}
// chat has its own reader so XP and familiar reads never hold it up
function engine(n){return workers[n]||(workers[n]=Tesseract.createWorker("eng",1,{workerPath:new URL("vendor/ocr/worker.min.js",document.baseURI).href,
 corePath:new URL("vendor/ocr/",document.baseURI).href.replace(/\/$/,""),langPath:new URL("vendor/ocr",document.baseURI).href,workerBlobURL:false}))}
// coloured text on a dark panel becomes black text on white, 3x larger
function prepare(d){const a=document.createElement("canvas");a.width=d.width;a.height=d.height;const g=a.getContext("2d"),o=g.createImageData(d.width,d.height);
 for(let i=0;i<d.data.length;i+=4){const v=Math.max(d.data[i],d.data[i+1],d.data[i+2]),w=255-Math.max(0,Math.min(255,(v-60)*1.6));o.data[i]=o.data[i+1]=o.data[i+2]=w;o.data[i+3]=255}
 g.putImageData(o,0,0);const b=document.createElement("canvas");b.width=d.width*3;b.height=d.height*3;b.getContext("2d").drawImage(a,0,0,b.width,b.height);return b}
async function lines(data){const{data:r}=await(await engine("chat")).recognize(prepare(data));return r.text.split("\n").map(s=>s.trim()).filter(s=>norm(s).length>3)}
// true when two readings are the same line, allowing for a few misread letters
function same(a,b){const max=Math.floor(Math.max(a.length,b.length)*.2);if(Math.abs(a.length-b.length)>max)return false;
 let row=Array.from({length:b.length+1},(_,j)=>j);
 for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next}
 return row[b.length]<=max}
// chat only grows at the bottom: find how far it scrolled, and only the lines below that are new
function fresh(old,now){const a=old.map(norm),b=now.map(norm);
 for(let k=0;k<b.length;k++){const n=Math.min(a.length,b.length-k);let hit=0;
  for(let i=1;i<=n;i++)if(same(a[a.length-i],b[b.length-k-i]))hit++;
  if(n&&hit/n>=.6)return now.slice(now.length-k)}
 return now}
async function scan(rect){busy=true;try{const d=A1lib.capture(rect.x,rect.y,rect.width,rect.height);if(!d)return;
 // skip the slow read when the bright text pixels haven't changed
 let pix="";for(let i=0;i<d.data.length;i+=4)pix+=Math.max(d.data[i],d.data[i+1],d.data[i+2])>140?1:0;
 if(prev&&pix===lastPix)return;
 const now=await lines(d);lastPix=pix;if(!now.length)return;
 if(prev)for(const l of fresh(prev,now))queue.push({text:l,fragments:[{text:l,color:[255,255,255]}]});
 prev=now
 }catch(e){console.log("chat read failed",e)}finally{busy=false}}
window.nwChat={lines,findBoxes,raw:async c=>(await(await engine("digits")).recognize(c)).data.text.trim(),
 tryFind(reader,force){if(reader.pos||(!force&&Date.now()-lastFind<3000))return;lastFind=Date.now();apply(reader)},
 read(reader){const b=reader.pos&&reader.pos.mainbox;if(!b)return[];if(!busy&&Date.now()-lastScan>600){lastScan=Date.now();scan(b.rect)}return queue.splice(0)}};
window.nwChatT={};
for(const[k,u]of Object.entries(window.nwChatImg||{})){const i=new Image();i.onload=()=>{const c=document.createElement("canvas");c.width=i.width;c.height=i.height;const g=c.getContext("2d");g.drawImage(i,0,0);nwChatT[k]=g.getImageData(0,0,i.width,i.height)};i.src=u}
// manual selection: drag a box over a picture of the game screen
function rescan(){for(const k of Object.keys(localStorage))if(/nightra.*chat/i.test(k))localStorage.removeItem(k);
 prev=null;queue=[];window.NightraChatSelect?.refresh(true,true)}
function draw(owner,done){
 const shot=window.alt1&&A1lib.captureHoldFullRs();if(!shot){done("Couldn't capture RuneScape.");return}
 const data=shot.toData();
 const w=(owner||window).open("","nwdraw",`width=${Math.min(1400,screen.availWidth-40)},height=${Math.min(800,screen.availHeight-60)}`);
 if(!w){done("The drawing window was blocked.");return}
 const doc=w.document;doc.title="Draw chat box";doc.body.textContent="";
 doc.body.style.cssText="margin:0;background:#181513;color:#e6dac3;font:13px 'Segoe UI',Arial,sans-serif;user-select:none";
 const tip=doc.createElement("div");tip.style.padding="6px";tip.textContent="Drag around the chat messages only (leave out the tabs and typing line). Esc cancels.";
 const c=doc.createElement("canvas");c.width=data.width;c.height=data.height;c.style.cssText="display:block;width:100%;cursor:crosshair";
 doc.body.append(tip,c);const g=c.getContext("2d");
 const pic=document.createElement("canvas");pic.width=data.width;pic.height=data.height;pic.getContext("2d").putImageData(data,0,0);g.drawImage(pic,0,0);
 let a=null;
 const at=e=>{const r=c.getBoundingClientRect(),f=(v,m)=>Math.round(Math.max(0,Math.min(m,v)));
  return{x:f((e.clientX-r.left)*c.width/r.width,c.width),y:f((e.clientY-r.top)*c.height/r.height,c.height)}};
 const outline=(b,ms)=>alt1.overLayRect(A1lib.mixColor(255,255,255),b.x,b.y,b.w,b.h,ms,2);
 const old=findBoxes()[0];
 const paint=()=>{g.drawImage(pic,0,0);if(old){g.strokeStyle="#f1ae41";g.lineWidth=2;g.strokeRect(old.x,old.y,old.w,old.h)}};
 paint();if(old){outline(old,700);const t=setInterval(()=>w.closed||findBoxes()[0]?.x!==old.x||findBoxes()[0]?.y!==old.y?clearInterval(t):outline(old,700),600)}
 const area=(p,q)=>({x:Math.min(p.x,q.x),y:Math.min(p.y,q.y),w:Math.abs(p.x-q.x),h:Math.abs(p.y-q.y)});
 c.onmousedown=e=>{if(e.button===0)a=at(e)};
 doc.onmousemove=e=>{if(!a)return;const b=area(a,at(e));g.drawImage(pic,0,0);g.strokeStyle="#fff";g.lineWidth=3;g.strokeRect(b.x,b.y,b.w,b.h)};
 doc.onmouseup=e=>{if(!a)return;const b=area(a,at(e));a=null;
  if(b.w<100||b.h<30){g.drawImage(pic,0,0);tip.textContent="That box is too small. Drag again.";return}
  localStorage.setItem("nwChatBox",JSON.stringify(b));w.close();rescan();outline(b,4000);done()};
 doc.onkeydown=e=>{if(e.key==="Escape")w.close()}}
window.nwChat.draw=draw;
window.nwChat.controls=function(){
 const wrap=document.createElement("div"),note=document.createElement("div");wrap.style.margin="2px 5px 6px";
 const button=document.createElement("input");button.type="button";button.value="Draw Box";button.className="pb2-button";button.style.cssText="display:inline-block;margin:0";
 const show=msg=>{note.textContent=msg||(localStorage.getItem("nwChatBox")?"Using your drawn box.":"Draw a box around your chat to use chat alerts.")};
 button.onclick=e=>draw(e.target.ownerDocument.defaultView,show);
 const row=document.createElement("label"),hide=document.createElement("input");row.style.display="block";hide.type="checkbox";hide.checked=localStorage.getItem("nwHideBoxes")!=="0";
 hide.onchange=()=>localStorage.setItem("nwHideBoxes",hide.checked?"1":"0");row.append(hide," Hide box outlines");
 wrap.append(button,note,row);show();return wrap};
})();
