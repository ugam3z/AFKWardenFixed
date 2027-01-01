(function(){
const el=(t,p={},...k)=>{const e=Object.assign(document.createElement(t),p);e.append(...k);return e};
const btn=(t,f)=>el("button",{type:"button",textContent:t,onclick:f});
function box(title,...body){document.querySelector(".nw-box")?.remove();
 const d=el("div",{className:"nw-box"},el("b",{textContent:title}),...body);d.append(el("div",{},btn("Close",()=>d.remove())));document.body.append(d)}

// audio output device
const play=HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play=function(){const id=localStorage.getItem("nwSink");
 if(!id||!this.setSinkId)return play.call(this);
 return this.setSinkId(id).catch(()=>{}).then(()=>play.call(this))};
window.nwAudioPicker=function(){
 const sel=el("select"),note=el("div"),wrap=el("div",{},el("div",{textContent:"Alert audio output"}),sel,note);
 async function fill(){const list=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==="audiooutput"&&d.deviceId!=="default");
  sel.replaceChildren(el("option",{value:"",textContent:"System default"}),...list.map((d,i)=>el("option",{value:d.deviceId,textContent:d.label||"Output "+(i+1)})));
  sel.value=localStorage.getItem("nwSink")||""}
 sel.onchange=()=>localStorage.setItem("nwSink",sel.value);
 if(!HTMLMediaElement.prototype.setSinkId||!navigator.mediaDevices){sel.disabled=true;note.textContent="This Alt1 browser can't switch outputs. Set Alt1's output in the Windows volume mixer.";return wrap}
 wrap.append(btn("Show device names",async()=>{try{(await navigator.mediaDevices.getUserMedia({audio:true})).getTracks().forEach(t=>t.stop());await fill()}catch(e){note.textContent="Device access was blocked."}}));
 fill().catch(()=>note.textContent="Couldn't list devices.");return wrap};

// XP box editor
function editor(key,live,title,size){
 const get=()=>JSON.parse(localStorage.getItem(key)||"null")||window[live];
 const set=b=>localStorage.setItem(key,JSON.stringify(b));
 const info=el("div"),show=()=>{const b=get();info.textContent=b?`X ${b.x}, Y ${b.y}, ${b.w} × ${b.h}`:"Box not found yet. Use Place at mouse."};
 const step=(k,n)=>()=>{const b=get();if(!b)return;b[k]=Math.max(k==="w"||k==="h"?2:0,b[k]+n);set(b);show()};
 const row=(t,k)=>el("div",{},t+" ",btn("−5",step(k,-5)),btn("−1",step(k,-1)),btn("+1",step(k,1)),btn("+5",step(k,5)));
 const place=btn("Place at mouse (3 s)",()=>{info.textContent="Hover over the middle of the area to watch…";setTimeout(()=>{
  const m=window.alt1?alt1.mousePosition:-1;if(m<0){info.textContent="Mouse wasn't over RuneScape. Try again.";return}
  const b=get()||size;set({x:Math.max(0,(m>>16)-(b.w>>1)),y:Math.max(0,(m&65535)-(b.h>>1)),w:b.w,h:b.h});show()},3000)});
 box(title,info,row("Left / right","x"),row("Up / down","y"),row("Width","w"),row("Height","h"),place,
  btn("Reset to automatic",()=>{localStorage.removeItem(key);window[live]=null;setTimeout(show,1000)}));show();
 // keep the outline on screen while this menu is open, whatever the hide setting says
 const panel=document.querySelector(".nw-box"),timer=setInterval(()=>{if(!panel.isConnected)return clearInterval(timer);
  const b=get();if(b&&window.alt1)alt1.overLayRect(A1lib.mixColor(255,255,255),b.x,b.y,b.w,b.h,500,1)},400)}

// info and box buttons on alert rows
const why={familiar:"No familiar time found. Show the familiar window with its hourglass timer, or the wolf buff icon.",xpcounter:"The XP counter wasn't found. Show the XP panel with its total XP icon, or use Box to place the area over your skill's XP number.",
 actionbar:"The icon for this stat wasn't found. Keep the stat bars visible and unobstructed, at 100% interface scaling.",
 chat:"No chat box is set. Press Draw Box and drag around your chat messages.",
 buffs:"The buff bar wasn't found. Make sure it's visible and has at least one buff."};
function decorate(){for(const a of document.querySelectorAll("#alertroot .alerter:not([data-nw])")){a.dataset.nw=1;
 const type=(a.className.match(/alerter-(\w+)/)||[])[1],name=a.querySelector(".al-name");
 const i=el("button",{type:"button",className:"nw-btn nw-info",textContent:"i",title:"Why isn't this working?",onclick:()=>box("Why this alert isn't working",el("p",{textContent:why[/familiar/i.test(name.textContent)?"familiar":type]||"The interface this alert watches wasn't found. Open it and keep it unobstructed."}))});
 name.before(i);
 if(type==="xpcounter")name.before(el("button",{type:"button",className:"nw-btn",textContent:"Box",title:"Move or resize the XP area",onclick:()=>editor("nwXp","nwXpBox","Adjust XP box",{w:80,h:16})}))}}
addEventListener("DOMContentLoaded",()=>{new MutationObserver(decorate).observe(document.getElementById("alertroot"),{childList:true,subtree:true});decorate()});
})();
