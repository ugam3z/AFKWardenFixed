// Familiar timer: reads the familiar window (hourglass, m:ss) or the wolf buff icon (110m)
(function(){
const img={};
for(const[k,u]of Object.entries(window.nwFamImg)){const i=new Image();i.onload=()=>{const c=document.createElement("canvas");c.width=i.width;c.height=i.height;const g=c.getContext("2d");g.drawImage(i,0,0);const d=g.getImageData(0,0,i.width,i.height);
 // right side of the hourglass picture is the familiar behind it, which differs per familiar: ignore it
 if(k==="hour")for(let y=0;y<i.height;y++)for(let x=9;x<i.width;x++)d.data[(y*i.width+x)*4+3]=0;
 img[k]=d};i.src=u}
// where the time sits, relative to each icon
const spots=[{k:"hour",x:16,y:0,w:52,h:16},{k:"wolf",x:-3,y:12,w:29,h:13}];
function digits(d){const a=document.createElement("canvas");a.width=d.width;a.height=d.height;const g=a.getContext("2d"),o=g.createImageData(d.width,d.height);
 for(let i=0;i<d.data.length;i+=4){const v=Math.min(d.data[i],d.data[i+1],d.data[i+2]),w=Math.max(0,Math.min(255,255-(v-170)*3.2));o.data[i]=o.data[i+1]=o.data[i+2]=w;o.data[i+3]=255}
 g.putImageData(o,0,0);const b=document.createElement("canvas");b.width=d.width*8+40;b.height=d.height*8+40;const h=b.getContext("2d");h.fillStyle="#fff";h.fillRect(0,0,b.width,b.height);h.imageSmoothingQuality="high";h.drawImage(a,20,20,d.width*8,d.height*8);return b}
// returns seconds, or null when the text can't be trusted. The wolf icon clips the "m", so it may read as r, 1 or nothing
function parse(t,from,expect){t=t.replace(/\s/g,"");let m=t.match(/(\d{1,3})[:.;](\d\d)/);if(m)return +m[1]*60+ +m[2];
 if(from!=="wolf")return null;
 m=t.match(/^\D?(\d+)(\D*)$/);if(!m)return null;let d=m[1],unit=m[2];
 if(d.length>3)d=d.slice(0,3);const n=+d;
 if(/^[mrn]/i.test(unit)||n>59)return n*60+59;
 // a small bare number is only seconds if the timer was already nearly out
 if(/^s/i.test(unit)||(expect!==null&&expect<120))return n;
 return null}
async function readFrom(ref,crop){for(const s of spots){if(!img[s.k])continue;const p=ref.findSubimage(img[s.k])[0];if(!p)continue;
  const t=await nwChat.raw(digits(crop(p.x+s.x,p.y+s.y,s.w,s.h))),v=parse(t,s.k,null);if(v!==null)return{secs:v,from:s.k}}
 return null}
let busy=false,last=0,got=null,at=0,low=null,gone=false,locks=0;
const expected=()=>got===null?null:Math.max(0,got-(Date.now()-at)/1000);
function accept(v){const e=expected();
 // a sudden big drop (or a low first reading) has to be read twice before it counts
 if(v<(e===null?300:e-90)){if(low===null||Math.abs(low-v)>90){low=v;return}}
 low=null;got=v;at=Date.now();gone=false}
async function scan(){busy=true;try{const ref=A1lib.captureHoldFullRs();if(!ref)return;
  // padlock twice in a row after a familiar was being tracked: it died, was dismissed or ran out
  if(img.lock&&ref.findSubimage(img.lock)[0]){if(got!==null&&++locks>=2){gone=true;got=null;low=null}return}
  locks=0;
  // find the icons in the held capture before any await
  const found=spots.map(s=>img[s.k]&&ref.findSubimage(img[s.k])[0]);
  for(let n=0;n<spots.length;n++){const p=found[n],s=spots[n];if(!p)continue;const d=A1lib.capture(p.x+s.x,p.y+s.y,s.w,s.h);
   const v=parse(await nwChat.raw(digits(d)),s.k,expected());if(v!==null){accept(v);return}}
 }catch(e){console.log("familiar read failed",e)}finally{busy=false}}
// show the time being tracked on the alert row
function label(t){for(const n of document.querySelectorAll("#alertroot .al-name"))if(/familiar/i.test(n.textContent))n.dataset.time=t}
const style=document.createElement("style");style.textContent='.al-name[data-time]::after{content:" " attr(data-time)}';document.head.appendChild(style);
// alerts when the time runs down or the padlock shows; just losing sight of the icon never triggers it
window.nwFamiliar=function(a){if(!busy&&Date.now()-last>2000){last=Date.now();scan()}
 if(gone){a.functional=true;label("gone");a.bar=1;return a.setTriggered(true)}
 a.functional=got!==null;if(got===null){label("");return a.setTriggered(false)}
 const left=expected(),warn=a.vars.endtime>0?a.vars.endtime:60,s=Math.ceil(left);
 label(Math.floor(s/60)+":"+String(s%60).padStart(2,"0"));
 a.bar=Math.max(0,Math.min(1,1-left/a.vars.starttime));a.setTriggered(left<=warn)};
window.nwFamiliarTest=readFrom;
})();
