// Reader for the modern chat font, with automatic and manual chat area finding
(function(){
let worker,busy=false,queue=[],prev=null,found=[],lastFind=0,lastScan=0;
const norm=s=>s.toLowerCase().replace(/[^a-z0-9]/g,"");
function findBoxes(img){const m=localStorage.getItem("nwChatBox");if(m)return[JSON.parse(m)];
 const s=img||A1lib.captureHoldFullRs(),t=window.nwChatT;if(!s||!t.doc||!t.minus||!t.bubble)return[];
 const docs=s.findSubimage(t.doc),minus=s.findSubimage(t.minus),bubbles=s.findSubimage(t.bubble),out=[];
 for(const d of docs){const r=minus.filter(p=>p.x>d.x&&Math.abs(p.y-d.y)<4).sort((a,b)=>a.x-b.x)[0];if(!r)continue;
  const b=bubbles.filter(p=>p.x>d.x&&p.x<r.x&&p.y>d.y+40).sort((a,b)=>a.y-b.y)[0];if(!b)continue;
  out.push({x:d.x-4,y:d.y+15,w:r.x-d.x+2,h:b.y-d.y-24})}
 return out}
function apply(reader){found=findBoxes();if(!found.length)return false;
 const boxes=found.map((b,i)=>({rect:new A1lib.Rect(b.x,b.y,b.w,b.h),type:i?"unknown":"main",timestamp:false,leftfound:true,line0x:0,line0y:0}));
 reader.pos={mainbox:boxes[0],boxes,nw:true};prev=null;return true}
function engine(){return worker||(worker=Tesseract.createWorker("eng",1,{workerPath:new URL("vendor/ocr/worker.min.js",document.baseURI).href,
 corePath:new URL("vendor/ocr/",document.baseURI).href.replace(/\/$/,""),langPath:new URL("vendor/ocr",document.baseURI).href,workerBlobURL:false}))}
// coloured text on a dark panel becomes black text on white, 3x larger
function prepare(d){const a=document.createElement("canvas");a.width=d.width;a.height=d.height;const g=a.getContext("2d"),o=g.createImageData(d.width,d.height);
 for(let i=0;i<d.data.length;i+=4){const v=Math.max(d.data[i],d.data[i+1],d.data[i+2]),w=255-Math.max(0,Math.min(255,(v-60)*1.6));o.data[i]=o.data[i+1]=o.data[i+2]=w;o.data[i+3]=255}
 g.putImageData(o,0,0);const b=document.createElement("canvas");b.width=d.width*3;b.height=d.height*3;b.getContext("2d").drawImage(a,0,0,b.width,b.height);return b}
async function lines(data){const{data:r}=await(await engine()).recognize(prepare(data));return r.text.split("\n").map(s=>s.trim()).filter(s=>norm(s).length>3)}
async function scan(rect){busy=true;try{const d=A1lib.capture(rect.x,rect.y,rect.width,rect.height);if(!d)return;
 const now=await lines(d);if(prev){const left=prev.map(norm);for(const l of now){const i=left.indexOf(norm(l));if(i<0)queue.push({text:l,fragments:[{text:l,color:[255,255,255]}]});else left.splice(i,1)}}prev=now
 }catch(e){console.log("chat read failed",e)}finally{busy=false}}
window.nwChat={lines,findBoxes,raw:async c=>(await(await engine()).recognize(c)).data.text.trim(),
 tryFind(reader,force){if(reader.pos||(!force&&Date.now()-lastFind<3000))return;lastFind=Date.now();apply(reader)},
 read(reader){const b=reader.pos&&reader.pos.mainbox;if(!b)return[];if(!busy&&Date.now()-lastScan>1200){lastScan=Date.now();scan(b.rect)}return queue.splice(0)}};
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
 const area=(p,q)=>({x:Math.min(p.x,q.x),y:Math.min(p.y,q.y),w:Math.abs(p.x-q.x),h:Math.abs(p.y-q.y)});
 c.onmousedown=e=>{if(e.button===0)a=at(e)};
 doc.onmousemove=e=>{if(!a)return;const b=area(a,at(e));g.drawImage(pic,0,0);g.strokeStyle="#fff";g.lineWidth=3;g.strokeRect(b.x,b.y,b.w,b.h)};
 doc.onmouseup=e=>{if(!a)return;const b=area(a,at(e));a=null;
  if(b.w<100||b.h<30){g.drawImage(pic,0,0);tip.textContent="That box is too small. Drag again.";return}
  localStorage.setItem("nwChatBox",JSON.stringify(b));w.close();rescan();done()};
 doc.onkeydown=e=>{if(e.key==="Escape")w.close()}}
window.nwChat.controls=function(){
 const wrap=document.createElement("div"),note=document.createElement("div");wrap.style.margin="2px 5px 6px";
 const button=(t,f)=>{const b=document.createElement("input");b.type="button";b.value=t;b.className="pb2-button";b.style.cssText="display:inline-block;margin:0 4px 0 0";b.onclick=f;return b};
 const show=msg=>{const m=localStorage.getItem("nwChatBox");auto.disabled=!m;
  note.textContent=msg||(m?"Using your drawn box.":"Finding chat automatically.")};
 const auto=button("Use automatic",()=>{localStorage.removeItem("nwChatBox");rescan();show()});
 wrap.append(button("Draw box",e=>draw(e.target.ownerDocument.defaultView,show)),auto,note);show();return wrap};
})();
