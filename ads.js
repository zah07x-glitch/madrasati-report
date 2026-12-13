/* ===== مركز الإعلانات والمبادرات — ads.js (ملف مستقل، لا يغيّر منظومة التقارير) ===== */
(function(){'use strict';
if(window.__adsLoaded)return;window.__adsLoaded=1;
var FBC={apiKey:"AIzaSyCFtUQOaPm5AYkjU0Akomx_Q2rhj0mxgKs",authDomain:"madrasati-reports.firebaseapp.com",projectId:"madrasati-reports",storageBucket:"madrasati-reports.firebasestorage.app",messagingSenderId:"381022297281",appId:"1:381022297281:web:f639f372863e83ef5e8840"};
var BASE='https://www.gstatic.com/firebasejs/10.14.1/',COL={ads:'ini_ads',posts:'ini_posts',wall:'ini_wall',certs:'ini_certs',ev:'ini_events',meta:'ini_meta',adm:'ini_admins'};
var TYPES={banner:'بانر في الواجهة الرئيسية',popup:'إعلان منبثق',ticker:'شريط إعلاني علوي',card:'بطاقة إعلانية',float:'إعلان عائم قابل للإغلاق'};
var FREQ={once:'مرة واحدة فقط',daily:'مرة كل يوم',session:'مرة كل زيارة',always:'في كل مرة'};
var AUD={all:'جميع الزوار',mobile:'مستخدمو الجوال',desktop:'مستخدمو الكمبيوتر'};
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function ar(n){return String(n).replace(/\d/g,function(d){return'٠١٢٣٤٥٦٧٨٩'[d]})}
function say(m){try{if(window.msg)return window.msg(m)}catch(e){}var t=$('#iaToast');if(!t){t=document.createElement('div');t.id='iaToast';t.className='ia-toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(say.t);say.t=setTimeout(function(){t.classList.remove('on')},3200)}
function lsg(k){try{return localStorage.getItem(k)}catch(e){return null}}function lss(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function sg(k){try{return sessionStorage.getItem(k)}catch(e){return null}}function ss(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}
function safeUrl(u){u=String(u||'').trim();if(!u)return'';if(/^(https?:\/\/)/i.test(u))return u;if(/^[a-z][a-z0-9+.-]*:/i.test(u))return'';if(/^\/\//.test(u))return'';return u}
function safeImg(s){return/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+\/=]+$/.test(String(s||''))?s:''}
/* QR encoder (byte mode, ECC M, v1-10) */
var INI_QR=(function(){
var EC=[0,10,16,26,18,24,16,18,22,22,26],NB=[0,1,1,1,2,2,4,4,4,5,5];
function raw(v){var r=(16*v+128)*v+64;if(v>=2){var a=Math.floor(v/7)+2;r-=(25*a-10)*a-55;if(v>=7)r-=36}return r}
var EXP=[],LOG=[];(function(){var x=1;for(var i=0;i<255;i++){EXP[i]=x;LOG[x]=i;x<<=1;if(x&256)x^=0x11D}for(i=255;i<512;i++)EXP[i]=EXP[i-255]})();
function mul(a,b){return a&&b?EXP[LOG[a]+LOG[b]]:0}
function rsGen(d){var r=[1];for(var i=0;i<d;i++){var o=[];for(var j=0;j<=r.length;j++){var t=0;if(j<r.length)t^=r[j];if(j>0)t^=mul(r[j-1],EXP[i]);o[j]=t}r=o}return r}
function rsEnc(data,d){var g=rsGen(d),res=[];for(var i=0;i<d;i++)res[i]=0;
 data.forEach(function(b){var f=b^res.shift();res.push(0);for(var i=0;i<d;i++)res[i]^=mul(g[i+1],f)});return res}
function utf8(s){return Array.prototype.slice.call(new TextEncoder().encode(s))}
function make(text){
 var bytes=utf8(text),v,cap;
 for(v=1;v<=10;v++){var dc=Math.floor(raw(v)/8)-EC[v]*NB[v];if(bytes.length<=dc-2-(v>9?1:0)){cap=dc;break}}
 if(!cap)throw new Error('long');
 var bits=[];function put(val,n){for(var i=n-1;i>=0;i--)bits.push((val>>>i)&1)}
 put(4,4);put(bytes.length,v>9?16:8);bytes.forEach(function(b){put(b,8)});
 put(0,Math.min(4,cap*8-bits.length));while(bits.length%8)bits.push(0);
 var cw=[];for(var i=0;i<bits.length;i+=8){var x=0;for(var j=0;j<8;j++)x=x*2+bits[i+j];cw.push(x)}
 for(var p=0xEC;cw.length<cap;p^=0xEC^0x11)cw.push(p);
 var nb=NB[v],ec=EC[v],tot=Math.floor(raw(v)/8),ns=nb-tot%nb,sl=Math.floor(tot/nb),blocks=[],k=0;
 for(i=0;i<nb;i++){var dl=sl-ec+(i<ns?0:1),d=cw.slice(k,k+dl);k+=dl;var e=rsEnc(d,ec);if(i<ns)d.push(null);blocks.push({d:d,e:e})}
 var out=[];for(i=0;i<blocks[nb-1].d.length;i++)blocks.forEach(function(b,j){if(i!==sl-ec||j>=ns)out.push(b.d[i])});
 for(i=0;i<ec;i++)blocks.forEach(function(b){out.push(b.e[i])});
 var n=v*4+17,M=[],F=[];for(i=0;i<n;i++){M.push(new Array(n).fill(false));F.push(new Array(n).fill(false))}
 function set(x,y,d){if(x>=0&&x<n&&y>=0&&y<n){M[y][x]=d;F[y][x]=true}}
 for(i=0;i<n;i++){set(6,i,i%2==0);set(i,6,i%2==0)}
 function finder(cx,cy){for(var dy=-4;dy<=4;dy++)for(var dx=-4;dx<=4;dx++){var dd=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,dd!=2&&dd!=4)}}
 finder(3,3);finder(n-4,3);finder(3,n-4);
 var ap=[];if(v>1){var na=Math.floor(v/7)+2,st=v==32?26:Math.ceil((v*4+4)/(na*2-2))*2;ap=[6];for(i=na-1,pp=n-7;i>=1;i--,pp-=st)ap.splice(1,0,pp)}
 var pp;for(i=0;i<ap.length;i++)for(var j=0;j<ap.length;j++){if((i==0&&j==0)||(i==0&&j==ap.length-1)||(i==ap.length-1&&j==0))continue;
  for(var dy=-2;dy<=2;dy++)for(var dx=-2;dx<=2;dx++)set(ap[i]+dx,ap[j]+dy,Math.max(Math.abs(dx),Math.abs(dy))!=1)}
 function fmt(mask){var d=(0<<3)|mask,r=d;for(var q=0;q<10;q++)r=(r<<1)^((r>>>9)*0x537);var b=((d<<10)|r)^0x5412;
  function g(q){return((b>>>q)&1)!=0}
  for(q=0;q<=5;q++)set(8,q,g(q));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(q=9;q<15;q++)set(14-q,8,g(q));
  for(q=0;q<8;q++)set(n-1-q,8,g(q));for(q=8;q<15;q++)set(8,n-15+q,g(q));set(8,n-8,true)}
 fmt(0);
 if(v>=7){var r2=v;for(i=0;i<12;i++)r2=(r2<<1)^((r2>>>11)*0x1F25);var vb=(v<<12)|r2;for(i=0;i<18;i++){var bt=((vb>>>i)&1)!=0,a=n-11+i%3,b2=Math.floor(i/3);set(a,b2,bt);set(b2,a,bt)}}
 var bi=0;for(var right=n-1;right>=1;right-=2){if(right==6)right=5;for(var vert=0;vert<n;vert++)for(j=0;j<2;j++){var x=right-j,up=((right+1)&2)==0,y=up?n-1-vert:vert;if(!F[y][x]&&bi<out.length*8){M[y][x]=((out[bi>>>3]>>>(7-(bi&7)))&1)!=0;bi++}}}
 var best=null,bp=1e9;
 function pen(G){var r=0,c,y,x,run;for(y=0;y<n;y++){run=1;for(x=1;x<n;x++){if(G[y][x]==G[y][x-1]){run++;if(run==5)r+=3;else if(run>5)r++}else run=1}}
  for(x=0;x<n;x++){run=1;for(y=1;y<n;y++){if(G[y][x]==G[y-1][x]){run++;if(run==5)r+=3;else if(run>5)r++}else run=1}}
  for(y=0;y<n-1;y++)for(x=0;x<n-1;x++)if(G[y][x]==G[y][x+1]&&G[y][x]==G[y+1][x]&&G[y][x]==G[y+1][x+1])r+=3;
  var dk=0;for(y=0;y<n;y++)for(x=0;x<n;x++)if(G[y][x])dk++;r+=Math.floor(Math.abs(dk*20-n*n*10)/(n*n))*10;return r}
 for(var m=0;m<8;m++){var G=M.map(function(r){return r.slice()});
  for(y=0;y<n;y++)for(x=0;x<n;x++)if(!F[y][x]){var inv;switch(m){case 0:inv=(x+y)%2==0;break;case 1:inv=y%2==0;break;case 2:inv=x%3==0;break;case 3:inv=(x+y)%3==0;break;case 4:inv=(Math.floor(x/3)+Math.floor(y/2))%2==0;break;case 5:inv=x*y%2+x*y%3==0;break;case 6:inv=(x*y%2+x*y%3)%2==0;break;default:inv=((x+y)%2+x*y%3)%2==0}if(inv)G[y][x]=!G[y][x]}
  var save=M;M=G;fmt(m);M=save;
  /* fmt writes into M (current) via set → apply on G */
  var p=pen(G);if(p<bp){bp=p;best=G}}
 return best}
function svg(text,px){var G=make(text),n=G.length,q=4,s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(n+q*2)+' '+(n+q*2)+'" shape-rendering="crispEdges" width="'+(px||160)+'" height="'+(px||160)+'"><rect width="100%" height="100%" fill="#fff"/><path fill="#073C30" d="';
 for(var y=0;y<n;y++)for(var x=0;x<n;x++)if(G[y][x])s+='M'+(x+q)+','+(y+q)+'h1v1h-1z';return s+'"/></svg>'}
return{make:make,svg:svg}})();

/* ---------- Firebase (نسخة مستقلة باسم ini حتى لا تتأثر مزامنة التقارير) ---------- */
var X=null;
function ifb(){if(X)return Promise.resolve(X);
 return Promise.all([import(BASE+'firebase-app.js'),import(BASE+'firebase-firestore.js'),import(BASE+'firebase-auth.js')]).then(function(r){var app=r[0].initializeApp(FBC,'ini');X={db:r[1].getFirestore(app),fs:r[1],au:r[2],auth:r[2].getAuth(app)};return X})}
function fbErr(e){var c=e&&e.code||'';return c.indexOf('permission')>=0?'لا تملك صلاحية. تأكد من نشر قواعد الحماية وإضافة حسابك إلى المديرين.':c.indexOf('invalid-credential')>=0||c.indexOf('wrong-password')>=0||c.indexOf('user-not-found')>=0||c.indexOf('invalid-email')>=0?'البريد أو كلمة المرور غير صحيحة.':c.indexOf('too-many')>=0?'محاولات كثيرة. انتظر قليلًا ثم أعد المحاولة.':c.indexOf('operation-not-allowed')>=0?'فعّل «البريد وكلمة المرور» في Firebase Authentication.':c.indexOf('unavailable')>=0||c.indexOf('network')>=0?'لا يوجد اتصال بالإنترنت.':'تعذّر تنفيذ العملية.'}
function dfmt(ms){try{return new Date(ms).toLocaleString('ar-EG',{dateStyle:'medium',timeStyle:'short'})}catch(e){return''}}
function hmin(ms){var d=new Date(ms),p=function(n){return String(n).padStart(2,'0')};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+'T'+p(d.getHours())+':'+p(d.getMinutes())}
/* ---------- تنسيق الإعلانات (يُستخدم للزوّار وللمعاينة) ---------- */
var CSS='#v-home #adsSlot{order:-100!important;grid-row:1}#adsSlot:empty{display:none}.ia-b{position:relative;overflow:hidden;border-radius:18px;margin:10px 0 14px;color:#fff;background:linear-gradient(120deg,#052b22,#073C30 55%,#0a5a45);border:1px solid rgba(197,164,109,.55);box-shadow:0 6px 22px rgba(7,60,48,.18);isolation:isolate}'+
'.ia-b::before{content:"";position:absolute;inset:0;z-index:-1;opacity:.14;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'80\' height=\'80\' viewBox=\'0 0 96 96\'%3E%3Cg fill=\'none\' stroke=\'%23C5A46D\'%3E%3Cpath d=\'M48 6l11 22 24-4-16 18 16 18-24-4-11 22-11-22-24 4 16-18-16-18 24 4z\'/%3E%3C/g%3E%3C/svg%3E")}'+
'.ia-b .ia-bg{position:absolute;inset-block:0;left:0;width:42%;z-index:-1;background-size:cover;background-position:center;-webkit-mask-image:linear-gradient(to right,#000 35%,transparent);mask-image:linear-gradient(to right,#000 35%,transparent);opacity:.7}'+
'.ia-b .ia-in{padding:20px 54px 20px 22px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}'+
'.ia-b .ia-t{flex:1 1 280px;min-width:0}.ia-b h3{margin:0;font-size:22px;font-weight:900;line-height:1.35;color:#fff}.ia-b h3 em{font-style:normal;color:#C5A46D}.ia-b p{margin:4px 0 0;font-size:15.5px;line-height:1.7;color:#e3ece6}'+
'.ia-btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 22px;border-radius:12px;border:0;background:#C5A46D;color:#1d1708;font:inherit;font-weight:800;font-size:16px;cursor:pointer;text-decoration:none;box-shadow:0 4px 14px rgba(197,164,109,.35);white-space:nowrap}'+
'.ia-btn:hover{filter:brightness(1.06)}.ia-btn.ia-o{background:transparent;color:inherit;border:1.5px solid currentColor;box-shadow:none}'+
'.ia-x{position:absolute;top:8px;inset-inline-end:8px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(255,255,255,.16);color:#fff;font-size:20px;line-height:1;cursor:pointer;z-index:2}.ia-x:hover{background:rgba(255,255,255,.28)}'+
'.ia-tk{display:flex;align-items:center;gap:12px;background:#073C30;color:#fff;border-bottom:2px solid #C5A46D;padding:7px 52px 7px 14px;position:relative;font-size:15px;min-height:44px;overflow:hidden}'+
'.ia-tk .ia-m{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ia-tk b{color:#C5A46D}.ia-tk .ia-btn{min-height:32px;padding:0 14px;font-size:14px;box-shadow:none}.ia-tk .ia-x{top:5px;background:rgba(255,255,255,.14)}'+
'.ia-c{padding-inline-end:54px!important;background:#fff;color:#14271f;border:1px solid #d9d3bd;border-inline-start:5px solid #C5A46D;border-radius:16px;padding:16px 18px;margin:10px 0 14px;display:flex;gap:14px;align-items:center;flex-wrap:wrap;position:relative;box-shadow:0 2px 10px rgba(7,60,48,.08)}'+
'.ia-c img{width:84px;height:84px;object-fit:cover;border-radius:12px}.ia-c .ia-t{flex:1 1 220px}.ia-c h3{margin:0;font-size:19px;color:#073C30}.ia-c p{margin:3px 0 0;font-size:15px;color:#4b5d54}.ia-c .ia-btn{background:#073C30;color:#fff;box-shadow:none}'+
'.ia-c .ia-x{background:#eee;color:#444;top:6px}'+
'.ia-f{position:fixed;bottom:16px;inset-inline-start:16px;z-index:9000;width:min(330px,calc(100vw - 32px));border-radius:18px;overflow:hidden;background:#073C30;color:#fff;border:1px solid #C5A46D;box-shadow:0 12px 34px rgba(0,0,0,.3);animation:iaup .5s cubic-bezier(.2,1.1,.4,1)}'+
'.ia-f img{width:100%;height:120px;object-fit:cover;display:block}.ia-f .ia-in{padding:14px 16px 16px}.ia-f h3{margin:0;font-size:18px}.ia-f p{margin:4px 0 10px;font-size:14.5px;color:#dce8e0}'+
'@keyframes iaup{from{transform:translateY(40px);opacity:0}}'+
'.ia-ov{position:fixed;inset:0;z-index:9500;background:rgba(4,30,24,.55);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;animation:iafi .3s}'+
'.ia-ov.out{animation:iafo .25s forwards}@keyframes iafi{from{opacity:0}}@keyframes iafo{to{opacity:0}}'+
'.ia-pm{position:relative;background:#fff;color:#14271f;border-radius:26px;max-width:460px;width:100%;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.4);animation:iapop .4s cubic-bezier(.2,1.15,.4,1);max-height:92vh;overflow-y:auto}'+
'@keyframes iapop{from{transform:scale(.9) translateY(20px);opacity:0}}.ov-out .ia-pm{transform:scale(.95);opacity:0;transition:.25s}'+
'.ia-pm .ia-ph{height:200px;background:linear-gradient(135deg,#052b22,#0a5a45) center/cover;position:relative}.ia-pm .ia-ph.ia-n::after{content:"";position:absolute;inset:0;opacity:.18;background-image:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'80\' height=\'80\' viewBox=\'0 0 96 96\'%3E%3Cg fill=\'none\' stroke=\'%23C5A46D\'%3E%3Cpath d=\'M48 6l11 22 24-4-16 18 16 18-24-4-11 22-11-22-24 4 16-18-16-18 24 4z\'/%3E%3C/g%3E%3C/svg%3E")}'+
'.ia-pm .ia-ph::before{content:"";position:absolute;inset-inline:0;bottom:0;height:46%;background:linear-gradient(transparent,rgba(5,43,34,.7));z-index:1}'+
'.ia-pm .ia-pb{padding:22px 24px 24px;text-align:center}.ia-pm h3{margin:0;font-size:25px;font-weight:900;color:#073C30;line-height:1.35}.ia-pm p{margin:8px 0 18px;font-size:16.5px;line-height:1.8;color:#4b5d54}'+
'.ia-pm .ia-btn{width:100%;margin-bottom:8px;background:#006C35;color:#fff;box-shadow:none}.ia-pm .ia-btn.ia-o{background:transparent;color:#4b5d54;border-color:#cfc8ae}'+
'.ia-pm .ia-x{background:rgba(0,0,0,.4);z-index:3}'+
'html[data-theme=dark] .ia-c{background:#1b2a25;color:#e7efe9;border-color:#3a4d44}html[data-theme=dark] .ia-c h3{color:#e7efe9}html[data-theme=dark] .ia-c p{color:#b8c8bf}html[data-theme=dark] .ia-c .ia-btn{background:#C5A46D;color:#1d1708}'+
'html[data-theme=dark] .ia-pm{background:#17231f;color:#e7efe9}html[data-theme=dark] .ia-pm h3{color:#e7efe9}html[data-theme=dark] .ia-pm p{color:#b8c8bf}html[data-theme=dark] .ia-pm .ia-btn.ia-o{color:#b8c8bf;border-color:#46594f}'+
'.ia-toast{position:fixed;bottom:20px;inset-inline:0;margin-inline:auto;width:fit-content;max-width:92vw;background:#102b22;color:#fff;padding:11px 18px;border-radius:12px;z-index:99999;opacity:0;transform:translateY(60px);transition:.3s}.ia-toast.on{opacity:1;transform:none}'+
'html body button.ia-x{background:rgba(255,255,255,.18)!important;background-image:none!important;color:#fff!important;border:0!important;box-shadow:none!important;width:34px!important;height:34px!important;min-height:0!important;padding:0!important;border-radius:50%!important;font-size:20px!important;line-height:1!important;transform:none!important}'+
'html body .ia-pm button.ia-x{background:rgba(0,0,0,.45)!important}html body .ia-c button.ia-x{background:#eee!important;color:#444!important}'+
'html body .ia-btn{flex:0 0 auto!important;background:#C5A46D!important;background-image:none!important;color:#1d1708!important;border:0!important;box-shadow:none!important;min-height:44px!important;padding:0 22px!important;border-radius:12px!important;font-size:16px!important;font-weight:800!important;transform:none!important}'+
'html body .ia-btn.ia-o{background:transparent!important;color:inherit!important;border:1.5px solid currentColor!important}'+
'html body .ia-tk .ia-btn{min-height:32px!important;padding:0 14px!important;font-size:14px!important}'+
'html body .ia-pm .ia-btn{background:#006C35!important;color:#fff!important;width:100%!important}html body .ia-pm .ia-btn.ia-o{background:transparent!important;color:#4b5d54!important;border:1.5px solid #cfc8ae!important}'+
'html body .ia-c .ia-btn{background:#073C30!important;color:#fff!important}'+
'html[data-theme=dark] body .ia-c .ia-btn{background:#C5A46D!important;color:#1d1708!important}html[data-theme=dark] body .ia-pm .ia-btn.ia-o{color:#b8c8bf!important;border-color:#46594f!important}'+
'@media(max-width:560px){.ia-b .ia-in{padding:18px 16px}.ia-b h3{font-size:19px}.ia-b .ia-bg{width:100%;opacity:.25}.ia-tk{font-size:14px}.ia-tk .ia-btn{display:none}}'+
'@media(prefers-reduced-motion:reduce){.ia-f,.ia-pm,.ia-ov{animation:none!important}}';
function css(){if($('#iaCss'))return;var s=document.createElement('style');s.id='iaCss';s.textContent=CSS+(window.__iaAdminCss||'');document.head.appendChild(s)}
function titleH(t){t=esc(t);var i=t.indexOf('..');return i>0?t.slice(0,i+2)+' <em>'+t.slice(i+2).trim()+'</em>':t}
function btnH(a,cls){var u=safeUrl(a.url),t=esc(a.btn||'اعرف المزيد');return u?'<a class="ia-btn'+(cls||'')+'" data-ia-go="'+esc(a.id)+'" href="'+esc(u)+'" target="_blank" rel="noopener">'+t+'</a>':''}
function render(a,kind){var img=safeImg(a.img);
 if(kind==='banner')return'<div class="ia-b" role="region" aria-label="إعلان" data-ia="'+esc(a.id)+'">'+(img?'<div class="ia-bg" style="background-image:url('+img+')"></div>':'')+'<button type="button" class="ia-x" data-ia-x="'+esc(a.id)+'" aria-label="إغلاق الإعلان">×</button><div class="ia-in"><div class="ia-t"><h3>'+titleH(a.title)+'</h3>'+(a.desc?'<p>'+esc(a.desc)+'</p>':'')+'</div>'+btnH(a)+'</div></div>';
 if(kind==='ticker')return'<div class="ia-tk" role="region" aria-label="إعلان" data-ia="'+esc(a.id)+'"><span class="ia-m"><b>'+esc(a.title)+'</b>'+(a.desc?' — '+esc(a.desc):'')+'</span>'+btnH(a)+'<button type="button" class="ia-x" data-ia-x="'+esc(a.id)+'" aria-label="إغلاق الإعلان">×</button></div>';
 if(kind==='card')return'<div class="ia-c" role="region" aria-label="إعلان" data-ia="'+esc(a.id)+'">'+(img?'<img src="'+img+'" alt="">':'')+'<div class="ia-t"><h3>'+esc(a.title)+'</h3>'+(a.desc?'<p>'+esc(a.desc)+'</p>':'')+'</div>'+btnH(a)+'<button type="button" class="ia-x" data-ia-x="'+esc(a.id)+'" aria-label="إغلاق الإعلان">×</button></div>';
 if(kind==='float')return'<div class="ia-f" role="region" aria-label="إعلان" data-ia="'+esc(a.id)+'"><button type="button" class="ia-x" data-ia-x="'+esc(a.id)+'" aria-label="إغلاق الإعلان">×</button>'+(img?'<img src="'+img+'" alt="">':'')+'<div class="ia-in"><h3>'+esc(a.title)+'</h3>'+(a.desc?'<p>'+esc(a.desc)+'</p>':'')+btnH(a)+'</div></div>';
 return'<div class="ia-ov" role="dialog" aria-modal="true" aria-label="إعلان" data-ia="'+esc(a.id)+'"><div class="ia-pm"><button type="button" class="ia-x" data-ia-x="'+esc(a.id)+'" aria-label="إغلاق الإعلان">×</button><div class="ia-ph'+(img?'':' ia-n')+'"'+(img?' style="background-image:url('+img+')"':'')+'></div><div class="ia-pb"><h3>'+esc(a.title)+'</h3>'+(a.desc?'<p>'+esc(a.desc)+'</p>':'')+btnH(a).replace('class="ia-btn','class="ia-btn')+'<button type="button" class="ia-btn ia-o" data-ia-x="'+esc(a.id)+'">متابعة تصفح المنظومة</button></div></div></div>'}
window.__iaRender=render;
/* ---------- عرض الإعلانات للزوّار ---------- */
var LIVE=[],SHOWN={},isAdmin=false;
function mobile(){return window.matchMedia&&matchMedia('(max-width:820px)').matches}
function eligible(a,now){if(a.active!==true)return false;if(a.start&&now<a.start)return false;if(a.end&&now>a.end)return false;if(a.aud==='mobile'&&!mobile())return false;if(a.aud==='desktop'&&mobile())return false;return true}
function key(a){return'ia_'+a.id+'_'+(a.upd||0)}
function closed(a){var f=a.freq||'once',k=key(a),v=lsg(k);
 if(a.type==='popup'){if(f==='always')return false;if(f==='session')return!!sg(k);if(f==='daily')return v&&Date.now()-+v<864e5;return!!v}
 if(f==='always')return false;return !!sg(k+'_x')||(f==='once'&&!!lsg(k+'_x'))||(f==='daily'&&lsg(k+'_x')&&Date.now()-+lsg(k+'_x')<864e5)}
function markClosed(a){var k=key(a);if(a.type==='popup'){lss(k,String(Date.now()));ss(k,'1')}else{ss(k+'_x','1');lss(k+'_x',String(Date.now()))}}
function track(a,t){if(isAdmin||!a||!a.id)return;var k='iat_'+t+'_'+a.id+'_'+(a.upd||0);if(sg(k))return;ss(k,'1');
 ifb().then(function(x){var go=function(){return x.fs.addDoc(x.fs.collection(x.db,COL.ev),{ad:String(a.id).slice(0,40),t:t,d:mobile()?'m':'d',ts:x.fs.serverTimestamp()})};
  return x.auth.authStateReady().then(function(){return x.auth.currentUser?go():x.au.signInAnonymously(x.auth).then(go)})}).catch(function(){})}
function quiet(){var h=$('#v-home');if(!h||h.hidden)return false;var e=document.activeElement;if(e&&/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName))return false;
 if(document.body.classList.contains('pr')||$('#expOv,#mntOv,.ia-ov'))return false;if(document.documentElement.style.overflow==='hidden')return false;return true}
function slot(){return $('#adsSlot')}
function place(a){var kind=a.type,html=render(a,kind);
 if(kind==='banner'||kind==='card'){var s=slot();if(!s||s.querySelector('[data-ia="'+a.id+'"]'))return;s.insertAdjacentHTML('beforeend',html);track(a,'v')}
 else if(kind==='ticker'){if($('.ia-tk[data-ia="'+a.id+'"]'))return;var t=$('#iaTk');if(!t){t=document.createElement('div');t.id='iaTk';document.body.insertBefore(t,document.body.firstChild)}t.insertAdjacentHTML('beforeend',html);track(a,'v')}
 else if(kind==='float'){if($('.ia-f[data-ia="'+a.id+'"]'))return;document.body.insertAdjacentHTML('beforeend',html);track(a,'v')}
}
function popup(a,tries){if($('.ia-ov'))return;if(!quiet()){if(tries<8)setTimeout(function(){popup(a,tries+1)},4000);return}
 document.body.insertAdjacentHTML('beforeend',render(a,'popup'));var o=$('.ia-ov[data-ia="'+a.id+'"]');markClosed(a);track(a,'v');var b=o.querySelector('.ia-btn');if(b)b.focus()}
function closeAd(id,out){var el=$$('[data-ia="'+id+'"]').pop();if(!el)return;var a=LIVE.filter(function(z){return z.id===id})[0];
 if(el.classList.contains('ia-ov')){el.classList.add('out','ov-out');setTimeout(function(){el.remove();document.documentElement.style.overflow=''},240)}else{if(a)markClosed(a);el.remove()}}
document.addEventListener('click',function(e){var x=e.target.closest&&e.target.closest('[data-ia-x]');if(x){closeAd(x.getAttribute('data-ia-x'));return}
 var g=e.target.closest&&e.target.closest('[data-ia-go]');if(g){var a=LIVE.filter(function(z){return z.id===g.getAttribute('data-ia-go')})[0];if(a){track(a,'c');if(a.type==='popup')closeAd(a.id)}}
 if(e.target.classList&&e.target.classList.contains('ia-ov')&&e.target.getAttribute('data-ia'))closeAd(e.target.getAttribute('data-ia'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){var o=$('.ia-ov[data-ia]:not(.out)');if(o&&!o.hasAttribute('data-iapv'))closeAd(o.getAttribute('data-ia'))}});
function runLive(){var now=Date.now(),L=LIVE.filter(function(a){return eligible(a,now)&&!closed(a)}).sort(function(a,b){return(b.pri||0)-(a.pri||0)});
 var pop=false;L.forEach(function(a){if(a.type==='popup'){if(!pop){pop=true;setTimeout(function(){popup(a,0)},2500)}}else place(a)})}
function fetchAds(){if(location.protocol==='file:')return;var c=sg('ia_cache');
 if(c){try{var j=JSON.parse(c);if(Date.now()-j.t<3e5){LIVE=j.a;runLive();return}}catch(e){}}
 ifb().then(function(x){return x.fs.getDocs(x.fs.collection(x.db,COL.ads))}).then(function(s){var a=[];s.forEach(function(d){var o=d.data();o.id=d.id;a.push(o)});LIVE=a;ss('ia_cache',JSON.stringify({t:Date.now(),a:a}));runLive()}).catch(function(){})}
window.__iaSetAdmin=function(v){isAdmin=!!v};
window.__iaRefresh=function(){try{sessionStorage.removeItem('ia_cache')}catch(e){}};
function boot(){css();setTimeout(fetchAds,1200)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
window.__ia={ifb:ifb,fbErr:fbErr,esc:esc,ar:ar,$:$,$$:$$,say:say,safeUrl:safeUrl,safeImg:safeImg,COL:COL,TYPES:TYPES,FREQ:FREQ,AUD:AUD,dfmt:dfmt,hmin:hmin,render:render,css:css,QR:INI_QR,lsg:lsg,lss:lss};
/* ---------- مركز الإدارة (يحتاج تسجيل دخول مدير + قواعد الحماية) ---------- */
var A={user:null,ok:false,tab:'ads',ads:[],posts:[],wall:{},certsN:0,ev:[],set:{},edit:null,flt:'pending',q:'',sel:{},loaded:false};
var ACSS='#v-ads .ia-a{font-size:15.5px}#v-ads h2{margin:0 0 4px;color:#15445A;font-size:22px}#v-ads .ia-sub{color:#4F6B77;margin:0 0 14px;font-size:14.5px}'+
'.ia-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 16px;border-bottom:2px solid #dfe7e4;padding-bottom:8px}.ia-tabs button{min-height:42px;padding:0 16px;border-radius:11px;border:1.5px solid #cfdad6;background:#fff;font:inherit;font-weight:700;color:#15445A;cursor:pointer}.ia-tabs button[aria-pressed=true]{background:#073C30;color:#fff;border-color:#073C30}'+
'.ia-g{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px}.ia-g.ia-w{grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}.ia-fl{display:flex;flex-direction:column;gap:5px}.ia-fl.ia-full{grid-column:1/-1}'+
'.ia-fl label{font-weight:700;color:#15445A;font-size:14.5px}.ia-fl input[type=text],.ia-fl input[type=email],.ia-fl input[type=password],.ia-fl input[type=url],.ia-fl input[type=number],.ia-fl input[type=datetime-local],.ia-fl select,.ia-fl textarea{width:100%;min-height:46px;border-radius:11px;border:1.5px solid #cfdad6;background:#fff;padding:9px 12px;font:inherit;color:#14271f;box-sizing:border-box}'+
'.ia-fl textarea{min-height:90px;resize:vertical;line-height:1.8}.ia-fl small{color:#6b7c76}'+
'.ia-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.ia-bt{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 18px;border-radius:12px;border:1.5px solid #cfdad6;background:#fff;color:#15445A;font:inherit;font-weight:800;cursor:pointer}.ia-bt.ia-p{background:#073C30;border-color:#073C30;color:#fff}.ia-bt.ia-gr{background:#006C35;border-color:#006C35;color:#fff}.ia-bt.ia-dn{background:#fff;border-color:#e3b1ad;color:#b3261e}.ia-bt.ia-sm{min-height:38px;padding:0 12px;font-size:14px}.ia-bt[disabled]{opacity:.5;pointer-events:none}'+
'.ia-cd{background:#fff;border:1px solid #dfe7e4;border-radius:14px;padding:14px 16px;margin-bottom:10px}.ia-cd.ia-off{opacity:.72}.ia-cd h4{margin:0 0 3px;font-size:17px;color:#073C30}.ia-tg{display:inline-block;padding:1px 10px;border-radius:999px;font-size:12.5px;font-weight:700;background:#e6efe9;color:#0b5a3b;margin-inline-end:6px}.ia-tg.ia-tw{background:#fff4d6;color:#8a6a1f}.ia-tg.ia-tr{background:#fde8e6;color:#b3261e}.ia-tg.ia-tbl{background:#e3eef8;color:#1f5a8c}'+
'.ia-kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:14px}.ia-kp div{background:#fff;border:1px solid #dfe7e4;border-radius:14px;padding:12px 14px}.ia-kp b{display:block;font-size:28px;color:#073C30;line-height:1.2;font-variant-numeric:tabular-nums}.ia-kp span{font-size:13.5px;color:#4F6B77}'+
'.ia-bar{display:flex;align-items:center;gap:10px;margin:6px 0}.ia-bar i{display:block;height:20px;border-radius:6px;background:linear-gradient(90deg,#006C35,#C5A46D);min-width:3px;transition:filter .15s}.ia-bar:hover i{filter:brightness(1.15)}.ia-bar span{min-width:70px;font-size:14px}.ia-bar em{font-style:normal;font-weight:800;font-size:14px}'+
'.ia-pv{display:flex;justify-content:center;background:repeating-conic-gradient(#eef2f0 0 25%,#f8faf9 0 50%) 0 0/20px 20px;border:1px solid #dfe7e4;border-radius:14px;padding:14px;overflow:hidden}.ia-pf{position:relative;background:#f4f6f5;border-radius:12px;width:390px;max-width:100%;min-height:260px;overflow:hidden;padding:10px;box-sizing:border-box}.ia-pf.ia-d{width:100%}'+
'.ia-pf .ia-ov{position:absolute;padding:8px}.ia-pf .ia-f{position:absolute;bottom:10px}.ia-pf .ia-pm{max-height:none}'+
'.ia-th{position:relative;display:inline-block}.ia-th img{max-height:90px;border-radius:8px;display:block}.ia-tip{position:fixed;z-index:99999;background:#102b22;color:#fff;padding:5px 10px;border-radius:8px;font-size:13px;pointer-events:none;display:none}'+
'.ia-note{background:#fff8e1;border:1px solid #ecd9a0;border-radius:12px;padding:10px 14px;font-size:14.5px;color:#6b5314;margin:10px 0}.ia-ok{background:#e9f6ee;border-color:#b6dec4;color:#0b5a3b}.ia-err{color:#b3261e;min-height:20px;font-size:14px}'+
'#v-ads details{background:#fff;border:1px solid #dfe7e4;border-radius:12px;padding:10px 14px;margin:10px 0}#v-ads summary{cursor:pointer;font-weight:800;color:#15445A}#v-ads details ol{margin:8px 0 0;padding-inline-start:22px;line-height:2}#v-ads code{background:#eef2f0;padding:1px 6px;border-radius:5px;direction:ltr;unicode-bidi:embed;font-size:13px}'+
'html body #v-ads button.ia-bt{flex:0 0 auto!important;width:auto!important;max-width:100%}html body #v-ads label.ia-ck{display:inline-flex!important;flex-direction:row!important;align-items:center!important;gap:8px!important;width:auto!important;font-weight:700}html body #v-ads input[type=checkbox]{width:20px!important;height:20px!important;min-height:0!important;padding:0!important;margin:0!important;flex:none!important;accent-color:#006C35}'+
'html body #v-ads button.ia-bt{background:#fff!important;background-image:none!important;color:#15445A!important;border:1.5px solid #cfdad6!important;box-shadow:none!important;min-height:44px!important;padding:0 18px!important;border-radius:12px!important;font-weight:800!important;transform:none!important}'+
'html body #v-ads button.ia-bt.ia-sm{min-height:38px!important;padding:0 12px!important;font-size:14px!important}html body #v-ads button.ia-bt.ia-p{background:#073C30!important;color:#fff!important;border-color:#073C30!important}html body #v-ads button.ia-bt.ia-gr{background:#006C35!important;color:#fff!important;border-color:#006C35!important}html body #v-ads button.ia-bt.ia-dn{color:#b3261e!important;border-color:#e3b1ad!important}'+
'html body #v-ads .ia-tabs button{background:#fff!important;background-image:none!important;color:#15445A!important;border:1.5px solid #cfdad6!important;box-shadow:none!important;min-height:42px!important;padding:0 16px!important;border-radius:11px!important;font-weight:700!important;transform:none!important}html body #v-ads .ia-tabs button[aria-pressed=true]{background:#073C30!important;color:#fff!important;border-color:#073C30!important}'+
'html[data-theme=dark] body #v-ads button.ia-bt{background:#1b2a25!important;color:#e7efe9!important;border-color:#46594f!important}html[data-theme=dark] body #v-ads button.ia-bt.ia-p{background:#0b6a4a!important}html[data-theme=dark] body #v-ads button.ia-bt.ia-gr{background:#0a7a40!important}html[data-theme=dark] body #v-ads button.ia-bt.ia-dn{color:#ff9a92!important;border-color:#7a3a36!important}html[data-theme=dark] body #v-ads .ia-tabs button{background:#1b2a25!important;color:#e7efe9!important;border-color:#46594f!important}html[data-theme=dark] body #v-ads .ia-tabs button[aria-pressed=true]{background:#0b6a4a!important}'+
'html[data-theme=dark] #v-ads .ia-cd,html[data-theme=dark] #v-ads .ia-kp div,html[data-theme=dark] #v-ads details{background:#1b2a25;border-color:#33463d}html[data-theme=dark] #v-ads h2,html[data-theme=dark] #v-ads .ia-cd h4,html[data-theme=dark] #v-ads .ia-kp b,html[data-theme=dark] #v-ads .ia-fl label,html[data-theme=dark] #v-ads summary{color:#e7efe9}html[data-theme=dark] #v-ads .ia-bt{background:#1b2a25;color:#e7efe9;border-color:#46594f}html[data-theme=dark] #v-ads .ia-bt.ia-p{background:#0b6a4a}html[data-theme=dark] #v-ads .ia-bt.ia-gr{background:#0a7a40}html[data-theme=dark] #v-ads .ia-fl input,html[data-theme=dark] #v-ads .ia-fl select,html[data-theme=dark] #v-ads .ia-fl textarea{background:#14211c;color:#e7efe9;border-color:#46594f}html[data-theme=dark] #v-ads .ia-tabs button{background:#1b2a25;color:#e7efe9;border-color:#46594f}html[data-theme=dark] #v-ads .ia-tabs button[aria-pressed=true]{background:#0b6a4a}html[data-theme=dark] #v-ads .ia-sub,html[data-theme=dark] #v-ads .ia-kp span{color:#a9bbb2}html[data-theme=dark] #v-ads code{background:#14211c}html[data-theme=dark] #v-ads .ia-note{background:#3a3115;border-color:#6b5a22;color:#f0dfa6}html[data-theme=dark] #v-ads .ia-bt.ia-dn{color:#ff9a92;border-color:#7a3a36}';
function acss(){if($('#iaAdm'))return;var s=document.createElement('style');s.id='iaAdm';s.textContent=ACSS;document.head.appendChild(s)}
function crumb(){var b=$('#crumbs b');if(b&&$('#v-ads')&&!$('#v-ads').hidden)b.textContent='مركز الإعلانات والمبادرات'}
function body(){return $('#adsBody')}
var tipEl=null;document.addEventListener('mouseover',function(e){var t=e.target.closest&&e.target.closest('[data-tip]');if(!t){if(tipEl)tipEl.style.display='none';return}if(!tipEl){tipEl=document.createElement('div');tipEl.className='ia-tip';document.body.appendChild(tipEl)}tipEl.textContent=t.getAttribute('data-tip');tipEl.style.display='block';var r=t.getBoundingClientRect();tipEl.style.left=Math.max(6,r.left+r.width/2-tipEl.offsetWidth/2)+'px';tipEl.style.top=Math.max(6,r.top-tipEl.offsetHeight-6)+'px'});
/* ---------- الدخول ---------- */
function loginView(note){var b=body();
 b.innerHTML='<div class="ia-a"><h2>مركز الإعلانات والمبادرات</h2><p class="ia-sub">إدارة الإعلانات والمبادرات المدرسية ومشاركاتها. الدخول للمديرين المصرّح لهم فقط.</p>'+
 '<div class="ia-cd" style="max-width:460px"><div class="ia-fl"><label for="iaE">البريد الإلكتروني</label><input id="iaE" type="email" autocomplete="username" dir="ltr"></div><div class="ia-fl" style="margin-top:10px"><label for="iaP">كلمة المرور</label><input id="iaP" type="password" autocomplete="current-password" dir="ltr"></div><div class="ia-err" id="iaLe">'+esc(note||'')+'</div><div class="ia-row"><button class="ia-bt ia-p" id="iaLg" type="button">تسجيل الدخول</button></div></div>'+
 '<details><summary>الإعداد الأول (مرة واحدة)</summary><ol><li>في <b>Firebase Console ← Authentication ← Sign-in method</b> فعّل <b>Email/Password</b>، ثم أضف مستخدمًا (بريدك وكلمة مرور قوية).</li><li>في <b>Firestore</b> أنشئ مجموعة <code>ini_admins</code> ومستندًا معرّفه هو <b>UID</b> حسابك (يظهر لك هنا بعد تسجيل الدخول) وبداخله حقل <code>role</code> = <code>admin</code>.</li><li>الصق محتوى ملف <code>firestore.rules.add.txt</code> داخل قواعد Firestore (أضفه ولا تحذف قواعدك الحالية) ثم انشر.</li></ol><p class="ia-sub" style="margin-top:8px">لا توجد أي كلمات مرور أو مفاتيح سرية داخل الموقع. الصلاحيات تُفرض من قواعد Firebase وليس من إخفاء الأزرار.</p></details></div>';
 $('#iaLg').onclick=function(){var e=$('#iaE').value.trim(),p=$('#iaP').value;if(!e||!p){$('#iaLe').textContent='أدخل البريد وكلمة المرور.';return}var bt=this;bt.disabled=true;$('#iaLe').textContent='جارٍ التحقق…';
  ifb().then(function(x){return x.au.setPersistence?x.au.setPersistence(x.auth,x.au.browserSessionPersistence).catch(function(){}).then(function(){return x}):x}).then(function(x){return x.au.signInWithEmailAndPassword(x.auth,e,p)}).then(checkAdmin).catch(function(er){bt.disabled=false;$('#iaLe').textContent=fbErr(er)})};
 $('#iaP').onkeydown=function(e){if(e.key==='Enter')$('#iaLg').click()}}
function checkAdmin(){return ifb().then(function(x){var u=x.auth.currentUser;if(!u||u.isAnonymous){A.ok=false;return loginView()}A.user=u;return x.fs.getDoc(x.fs.doc(x.db,COL.adm,u.uid)).then(function(d){if(!d.exists()){A.ok=false;window.__iaSetAdmin(false);var b=body();b.innerHTML='<div class="ia-a"><h2>الحساب غير مصرّح له</h2><div class="ia-note">تم تسجيل الدخول، لكن هذا الحساب ليس في قائمة المديرين. أضف مستندًا في <code>ini_admins</code> معرّفه:<br><b dir="ltr" style="user-select:all">'+esc(u.uid)+'</b></div><button class="ia-bt" id="iaOut">تسجيل الخروج</button></div>';$('#iaOut').onclick=signOut;return}
  A.ok=true;window.__iaSetAdmin(true);return loadAll().then(shell)}).catch(function(er){loginView(fbErr(er))})})}
function signOut(){ifb().then(function(x){return x.au.signOut(x.auth)}).catch(function(){}).then(function(){A.ok=false;A.loaded=false;window.__iaSetAdmin(false);loginView()})}
/* ---------- تحميل البيانات ---------- */
function loadAll(){return ifb().then(function(x){var f=x.fs,c=function(n,q){return f.getDocs(q?f.query(f.collection(x.db,n),f.limit(q)):f.collection(x.db,n))};
 return Promise.all([c(COL.ads),c(COL.posts,800),c(COL.wall,800),c(COL.certs,2000),c(COL.ev,5000),f.getDoc(f.doc(x.db,COL.meta,'settings'))]).then(function(r){
  A.ads=[];r[0].forEach(function(d){var o=d.data();o.id=d.id;A.ads.push(o)});A.ads.sort(function(a,b){return(b.upd||0)-(a.upd||0)});
  A.posts=[];r[1].forEach(function(d){var o=d.data();o.id=d.id;if(o.img&&!safeImg(o.img))delete o.img;A.posts.push(o)});A.posts.sort(function(a,b){return tms(b)-tms(a)});
  A.wall={};r[2].forEach(function(d){A.wall[d.id]=d.data()});A.certsN=r[3].size;A.ev=[];r[4].forEach(function(d){A.ev.push(d.data())});A.set=r[5].exists()?r[5].data():{};A.loaded=true})})}
function tms(o){var t=o&&o.ts;return t&&t.toMillis?t.toMillis():(t&&t.t)||0}
function shell(){loadBg();var T=[['ads','الإعلانات'],['posts','المشاركات'],['stats','الإحصائيات'],['set','إعدادات المبادرة'],['rep','التقرير الختامي']];
 body().innerHTML='<div class="ia-a"><div class="ia-row" style="justify-content:space-between"><div><h2>مركز الإعلانات والمبادرات</h2><p class="ia-sub" style="margin:0">'+esc(A.user&&A.user.email||'')+'</p></div><div class="ia-row"><button class="ia-bt ia-sm" id="iaRf">تحديث</button><button class="ia-bt ia-sm" id="iaOut">خروج</button></div></div><div class="ia-tabs" role="tablist" id="iaT">'+T.map(function(t){return'<button type="button" role="tab" data-t="'+t[0]+'" aria-pressed="'+(A.tab===t[0])+'">'+t[1]+(t[0]==='posts'?pendBadge():'')+'</button>'}).join('')+'</div><div id="iaV"></div></div>';
 $('#iaT').onclick=function(e){var b=e.target.closest('button');if(!b)return;A.tab=b.dataset.t;A.edit=null;shell()};
 $('#iaOut').onclick=signOut;$('#iaRf').onclick=function(){this.disabled=true;loadAll().then(function(){window.__iaRefresh();shell();say('تم تحديث البيانات')}).catch(function(e){say(fbErr(e))})};
 ({ads:vAds,posts:vPosts,stats:vStats,set:vSet,rep:vRep})[A.tab]()}
function pendBadge(){var n=A.posts.filter(function(p){return p.status==='pending'}).length;return n?' <span class="ia-tg ia-tw" style="margin:0">'+ar(n)+'</span>':''}
/* ---------- الإعلانات ---------- */
function evStat(id){var v=0,c=0;A.ev.forEach(function(e){if(e.ad===id){if(e.t==='v')v++;else if(e.t==='c')c++}});return{v:v,c:c}}
function vAds(){var v=$('#iaV');if(A.edit)return editor();
 v.innerHTML='<div class="ia-row" style="margin-bottom:12px"><button class="ia-bt ia-p" id="iaNew">+ إعلان جديد</button><button class="ia-bt" id="iaTpl">قالب: إعلان مبادرة وطنية</button></div>'+(A.ads.length?A.ads.map(function(a){var s=evStat(a.id),now=Date.now(),st=a.active!==true?'<span class="ia-tg ia-tr">موقوف</span>':a.end&&now>a.end?'<span class="ia-tg ia-tr">منتهٍ</span>':a.start&&now<a.start?'<span class="ia-tg ia-tbl">مجدول</span>':'<span class="ia-tg">يعمل الآن</span>';
  return'<div class="ia-cd'+(a.active!==true?' ia-off':'')+'">'+st+'<span class="ia-tg ia-tbl">'+esc(TYPES[a.type]||a.type)+'</span><h4>'+esc(a.title)+'</h4><div class="ia-sub" style="margin:0 0 8px">'+(a.start?'من '+dfmt(a.start):'بلا بداية')+' — '+(a.end?'إلى '+dfmt(a.end):'بلا نهاية')+' · '+esc(AUD[a.aud]||'')+' · أولوية '+ar(a.pri||0)+' · '+esc(FREQ[a.freq]||'')+'</div><div class="ia-sub" style="margin:0 0 10px">مشاهدات: <b>'+ar(s.v)+'</b> · نقرات: <b>'+ar(s.c)+'</b> · تفاعل: <b>'+(s.v?ar(Math.round(s.c/s.v*100)):'٠')+'٪</b></div><div class="ia-row"><button class="ia-bt ia-sm" data-a="edit" data-i="'+esc(a.id)+'">تعديل</button><button class="ia-bt ia-sm" data-a="dup" data-i="'+esc(a.id)+'">نسخ</button><button class="ia-bt ia-sm" data-a="tog" data-i="'+esc(a.id)+'">'+(a.active===true?'إيقاف':'تفعيل')+'</button><button class="ia-bt ia-sm ia-dn" data-a="del" data-i="'+esc(a.id)+'">حذف</button></div></div>'}).join(''):'<div class="ia-note">لا توجد إعلانات بعد. أنشئ إعلانًا جديدًا أو استخدم القالب الجاهز.</div>');
 $('#iaNew').onclick=function(){A.edit=blank();shell()};
 $('#iaTpl').onclick=function(){fetch('watani-config.json?_='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():{}}).catch(function(){return{}}).then(function(c){var b=blank();b.type='banner';b.title=c.title||A.set.title||'';b.desc='شارك برسالة وفاء لجنود الوطن، وتصفّح جدار الوفاء، واحصل على شهادة شكر إلكترونية.';b.btn='شارك في المبادرة';b.url='watani.html';A.edit=b;shell()})};
 v.onclick=function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=A.ads.filter(function(z){return z.id===b.dataset.i})[0];if(!a)return;var k=b.dataset.a;
  if(k==='edit'){A.edit=Object.assign({},a);shell()}
  else if(k==='dup'){var c=Object.assign({},a);c.id='';c.title=a.title+' (نسخة)';c.active=false;A.edit=c;shell()}
  else if(k==='tog'){saveAd(Object.assign({},a,{active:a.active!==true}),true)}
  else if(k==='del'){if(confirm('حذف الإعلان «'+a.title+'» نهائيًا؟'))ifb().then(function(x){return x.fs.deleteDoc(x.fs.doc(x.db,COL.ads,a.id))}).then(function(){A.ads=A.ads.filter(function(z){return z.id!==a.id});window.__iaRefresh();say('تم الحذف');shell()}).catch(function(er){say(fbErr(er))})}}}
function blank(){return{id:'',type:'banner',title:'',desc:'',btn:'اعرف المزيد',url:'',img:'',start:0,end:0,aud:'all',freq:'daily',pri:5,active:true}}
function sel(id,o,cur){return'<select id="'+id+'">'+Object.keys(o).map(function(k){return'<option value="'+k+'"'+(k===cur?' selected':'')+'>'+esc(o[k])+'</option>'}).join('')+'</select>'}
function editor(){var e=A.edit,v=$('#iaV');try{$('#iaT').scrollIntoView({block:'start'})}catch(x){}
 v.innerHTML='<h3 style="margin:0 0 10px;color:#15445A">'+(e.id?'تعديل إعلان':'إعلان جديد')+'</h3><div class="ia-g ia-w"><div><div class="ia-g">'+
 '<div class="ia-fl ia-full"><label for="ia_eTy">نوع الإعلان</label>'+sel('ia_eTy',TYPES,e.type)+'</div>'+
 '<div class="ia-fl ia-full"><label for="ia_eTi">عنوان الإعلان</label><input id="ia_eTi" type="text" maxlength="90" value="'+esc(e.title)+'"></div>'+
 '<div class="ia-fl ia-full"><label for="ia_eD">وصف الإعلان</label><textarea id="ia_eD" maxlength="240">'+esc(e.desc)+'</textarea></div>'+
 '<div class="ia-fl"><label for="ia_eB">نص الزر</label><input id="ia_eB" type="text" maxlength="30" value="'+esc(e.btn)+'"></div>'+
 '<div class="ia-fl"><label for="ia_eU">رابط الانتقال</label><input id="ia_eU" type="text" dir="ltr" maxlength="300" placeholder="watani.html أو https://…" value="'+esc(e.url)+'"></div>'+
 '<div class="ia-fl ia-full"><label>صورة الإعلان <small>(اختيارية)</small></label><input id="ia_eI" type="file" accept="image/*"><div id="ia_eIp">'+(safeImg(e.img)?'<div class="ia-th"><img src="'+e.img+'" alt=""></div> <button class="ia-bt ia-sm ia-dn" id="ia_eIr" type="button">إزالة</button>':'')+'</div></div>'+
 '<div class="ia-fl"><label for="ia_eS">بداية الإعلان</label><input id="ia_eS" type="datetime-local" value="'+(e.start?hmin(e.start):'')+'"></div><div class="ia-fl"><label for="ia_eN">نهاية الإعلان</label><input id="ia_eN" type="datetime-local" value="'+(e.end?hmin(e.end):'')+'"></div>'+
 '<div class="ia-fl"><label for="ia_eA">الجمهور المستهدف</label>'+sel('ia_eA',AUD,e.aud)+'</div><div class="ia-fl"><label for="ia_eF">عدد مرات الظهور للزائر</label>'+sel('ia_eF',FREQ,e.freq)+'</div>'+
 '<div class="ia-fl"><label for="ia_eP">أولوية الظهور <small>(الأكبر أولًا)</small></label><input id="ia_eP" type="number" min="0" max="99" value="'+(e.pri||0)+'"></div><div class="ia-fl"><label for="ia_eAc">الحالة</label><select id="ia_eAc"><option value="1"'+(e.active?' selected':'')+'>مفعّل</option><option value="0"'+(e.active?'':' selected')+'>موقوف</option></select></div>'+
 '</div><div class="ia-err" id="ia_eErr"></div><div class="ia-row" style="margin-top:10px"><button class="ia-bt ia-gr" id="ia_eSave">حفظ ونشر</button><button class="ia-bt" id="ia_eCancel">إلغاء</button></div></div>'+
 '<div><div class="ia-row" style="margin-bottom:8px"><b style="color:#15445A">المعاينة</b><button class="ia-bt ia-sm" data-pv="m" aria-pressed="true">جوال</button><button class="ia-bt ia-sm" data-pv="d">كمبيوتر</button></div><div class="ia-pv"><div class="ia-pf" id="ia_ePv"></div></div></div></div>';
 var pvm='m';function cur(){return{id:e.id||'preview',type:$('#ia_eTy').value,title:$('#ia_eTi').value||'عنوان الإعلان',desc:$('#ia_eD').value,btn:$('#ia_eB').value,url:$('#ia_eU').value,img:e.img}}
 function pv(){var a=cur(),f=$('#ia_ePv');f.className='ia-pf'+(pvm==='d'?' ia-d':'');f.innerHTML='<div style="color:#8aa097;font-size:13px;padding:6px 4px 12px">'+(pvm==='m'?'عرض الجوال':'عرض الكمبيوتر')+' — الصفحة الرئيسية</div>'+render(a,a.type);var ov=f.querySelector('.ia-ov');if(ov){ov.setAttribute('data-iapv','1');ov.style.position='absolute';f.style.minHeight='480px'}}
 $('#iaV').oninput=pv;$('#iaV').onchange=pv;pv();
 $('#ia_ePv').onclick=function(ev){ev.stopPropagation();ev.preventDefault()};
 $$('[data-pv]').forEach(function(b){b.onclick=function(){pvm=b.dataset.pv;$$('[data-pv]').forEach(function(z){z.setAttribute('aria-pressed',String(z===b))});pv()}});
 $('#ia_eI').onchange=function(){var f=this.files[0];if(!f)return;if(!/^image\//.test(f.type)){$('#ia_eErr').textContent='اختر صورة.';return}shrink(f,900,function(d){if(!d){$('#ia_eErr').textContent='تعذّر قراءة الصورة أو حجمها كبير.';return}e.img=d;$('#ia_eErr').textContent='';$('#ia_eIp').innerHTML='<div class="ia-th"><img src="'+d+'" alt=""></div>';pv()})};
 var r=$('#ia_eIr');if(r)r.onclick=function(){e.img='';$('#ia_eIp').innerHTML='';pv()};
 $('#ia_eCancel').onclick=function(){A.edit=null;shell()};
 $('#ia_eSave').onclick=function(){var a=cur(),t=a.title.trim(),er=$('#ia_eErr');er.textContent='';
  if($('#ia_eTi').value.trim().length<3){er.textContent='اكتب عنوانًا للإعلان.';return}
  if($('#ia_eU').value.trim()&&!safeUrl($('#ia_eU').value)){er.textContent='الرابط غير مسموح. استخدم https:// أو مسارًا نسبيًا مثل watani.html.';return}
  var s=$('#ia_eS').value?new Date($('#ia_eS').value).getTime():0,n=$('#ia_eN').value?new Date($('#ia_eN').value).getTime():0;if(s&&n&&n<=s){er.textContent='يجب أن تكون النهاية بعد البداية.';return}
  saveAd({id:e.id,type:a.type,title:$('#ia_eTi').value.trim(),desc:$('#ia_eD').value.trim(),btn:$('#ia_eB').value.trim()||'اعرف المزيد',url:safeUrl($('#ia_eU').value),img:e.img||'',start:s,end:n,aud:$('#ia_eA').value,freq:$('#ia_eF').value,pri:Math.max(0,Math.min(99,+$('#ia_eP').value||0)),active:$('#ia_eAc').value==='1'},false)}}
function shrink(f,m,cb){var u=URL.createObjectURL(f),im=new Image();im.onload=function(){var k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*k);c.height=Math.round(im.height*k);var g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(im,0,0,c.width,c.height);var q=.8,d=c.toDataURL('image/jpeg',q);while(d.length>200000&&q>.35){q-=.07;d=c.toDataURL('image/jpeg',q)}URL.revokeObjectURL(u);cb(d.length>200000?'':d)};im.onerror=function(){cb('')};im.src=u}
function saveAd(a,inList){var id=a.id||('ad'+Date.now().toString(36)+Math.random().toString(36).slice(2,5)),o={type:a.type,title:a.title,desc:a.desc||'',btn:a.btn||'',url:a.url||'',img:a.img||'',start:a.start||0,end:a.end||0,aud:a.aud||'all',freq:a.freq||'daily',pri:a.pri||0,active:a.active===true,upd:Date.now(),created:a.created||Date.now()};
 ifb().then(function(x){return x.fs.setDoc(x.fs.doc(x.db,COL.ads,id),o)}).then(function(){o.id=id;var i=A.ads.findIndex(function(z){return z.id===id});if(i>=0)A.ads[i]=o;else A.ads.unshift(o);window.__iaRefresh();A.edit=null;say(inList?'تم تحديث الحالة':'تم حفظ الإعلان ونشره لجميع الأجهزة');shell()}).catch(function(er){var e=$('#ia_eErr');if(e)e.textContent=fbErr(er);else say(fbErr(er))})}
/* ---------- المشاركات ---------- */
var RL=['طالب','معلم','إداري','ولي أمر','مواطن','أخرى'];
function shortN(n,role){return String(n).trim().replace(/\s+/g,' ')}
function genNo(){var a='ABCDEFGHJKLMNPQRSTUVWXYZ23456789',r=crypto.getRandomValues(new Uint8Array(6));return'AW-'+new Date().getFullYear()+'-'+Array.prototype.map.call(r,function(x){return a[x%a.length]}).join('')}
function hij(d){try{var s=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long',year:'numeric'}).format(d);return/هـ/.test(s)?s:s+' هـ'}catch(e){return''}}
function gre(d){return d.toLocaleDateString('ar-EG',{day:'numeric',month:'long',year:'numeric'})}
function vPosts(){var v=$('#iaV'),F=[['pending','قيد المراجعة'],['approved','المعتمدة'],['rejected','المرفوضة'],['all','الكل']];
 var L=A.posts.filter(function(p){return(A.flt==='all'||p.status===A.flt)&&(!A.q||(p.name+' '+p.msg).indexOf(A.q)>=0)});
 v.innerHTML='<div class="ia-row" style="margin-bottom:10px">'+F.map(function(f){var n=f[0]==='all'?A.posts.length:A.posts.filter(function(p){return p.status===f[0]}).length;return'<button class="ia-bt ia-sm" data-f="'+f[0]+'" aria-pressed="'+(A.flt===f[0])+'" style="'+(A.flt===f[0]?'background:#073C30;color:#fff':'')+'">'+f[1]+' ('+ar(n)+')</button>'}).join('')+'<input id="ia_pq" type="text" placeholder="بحث بالاسم أو الرسالة" value="'+esc(A.q)+'" style="flex:1;min-width:180px;min-height:38px;border-radius:10px;border:1.5px solid #cfdad6;padding:0 12px;font:inherit"></div>'+
 (A.flt==='pending'&&L.length?'<div class="ia-row" style="margin-bottom:10px"><button class="ia-bt ia-sm" id="ia_pAll">تحديد الكل</button><button class="ia-bt ia-sm ia-gr" id="ia_pBulk">اعتماد المحدد</button><button class="ia-bt ia-sm ia-dn" id="ia_pBulkR">رفض المحدد</button></div>':'')+
 (L.length?L.map(function(p){var w=A.wall[p.id],st=p.status==='approved'?'<span class="ia-tg">معتمدة</span>':p.status==='rejected'?'<span class="ia-tg ia-tr">مرفوضة</span>':'<span class="ia-tg ia-tw">قيد المراجعة</span>';
  return'<div class="ia-cd" data-p="'+esc(p.id)+'"><div class="ia-row" style="justify-content:space-between;margin-bottom:6px">'+(p.status==='pending'?'<label class="ia-ck"><input type="checkbox" data-s="'+esc(p.id)+'"'+(A.sel[p.id]?' checked':'')+'> تحديد</label>':'<span></span>')+'<span>'+st+(p.cert?'<span class="ia-tg ia-tbl" dir="ltr">'+esc(p.cert)+'</span>':'')+'</span></div>'+
  '<h4>'+esc(p.name)+' <small style="font-weight:500;color:#6b7c76">— '+esc(p.role)+(p.grade?' · '+esc(p.grade):'')+' · '+esc(tms(p)?dfmt(tms(p)):'')+'</small></h4>'+
  '<div class="ia-fl" style="margin:8px 0"><label>نص الرسالة (يمكن تحريره قبل الاعتماد)</label><textarea data-m="'+esc(p.id)+'" maxlength="600"'+(p.status==='approved'?' readonly':'')+'>'+esc(p.msg)+'</textarea></div>'+
  (p.img?'<div class="ia-th" style="margin-bottom:8px"><img src="'+esc(p.img)+'" alt=""></div> '+(p.status!=='approved'?'<button class="ia-bt ia-sm ia-dn" data-a="noimg" data-i="'+esc(p.id)+'">حذف الصورة</button>':''):'')+
  '<div class="ia-fl" style="margin:8px 0"><label>الاسم المعتمد للنشر</label><input type="text" data-n="'+esc(p.id)+'" maxlength="60" value="'+esc(p.display||(w&&w.display)||shortN(p.name,p.role))+'"'+(p.status==='approved'?' readonly':'')+'></div>'+
  '<div class="ia-row">'+(p.status!=='approved'?'<button class="ia-bt ia-sm ia-gr" data-a="ok" data-i="'+esc(p.id)+'">اعتماد ونشر</button>':'<button class="ia-bt ia-sm" data-a="re" data-i="'+esc(p.id)+'">إعادة إصدار الشهادة</button><button class="ia-bt ia-sm" data-a="un" data-i="'+esc(p.id)+'">إلغاء النشر</button>')+(p.status==='pending'?'<button class="ia-bt ia-sm ia-dn" data-a="no" data-i="'+esc(p.id)+'">رفض</button>':'')+'<button class="ia-bt ia-sm ia-dn" data-a="rm" data-i="'+esc(p.id)+'">حذف نهائي</button></div></div>'}).join(''):'<div class="ia-note">لا توجد مشاركات في هذه القائمة.</div>');
 v.onclick=function(e){var f=e.target.closest('[data-f]');if(f){A.flt=f.dataset.f;vPosts();return}var s=e.target.closest('[data-s]');if(s){A.sel[s.dataset.s]=s.checked;return}
  if(e.target.id==='ia_pAll'){L.forEach(function(p){A.sel[p.id]=true});vPosts();return}
  if(e.target.id==='ia_pBulk'){var ids=L.filter(function(p){return A.sel[p.id]});if(!ids.length){say('حدّد مشاركات أولًا');return}if(confirm('اعتماد '+ids.length+' مشاركة ونشرها؟'))seq(ids,approve).then(function(){A.sel={};say('تم الاعتماد');shell()}).catch(function(er){say(fbErr(er));shell()});return}
  if(e.target.id==='ia_pBulkR'){var ids2=L.filter(function(p){return A.sel[p.id]});if(!ids2.length){say('حدّد مشاركات أولًا');return}if(confirm('رفض '+ids2.length+' مشاركة؟'))seq(ids2,reject).then(function(){A.sel={};shell()}).catch(function(er){say(fbErr(er))});return}
  var b=e.target.closest('[data-a]');if(!b)return;var p=A.posts.filter(function(z){return z.id===b.dataset.i})[0];if(!p)return;var k=b.dataset.a;
  if(k==='noimg'){delete p.img;ifb().then(function(x){return x.fs.updateDoc(x.fs.doc(x.db,COL.posts,p.id),{img:x.fs.deleteField()})}).then(function(){vPosts();say('تم حذف الصورة')}).catch(function(er){say(fbErr(er))})}
  else if(k==='ok'){approve(p).then(function(){say('تم الاعتماد والنشر وإصدار الشهادة');shell()}).catch(function(er){say(fbErr(er))})}
  else if(k==='re'){approve(p,true).then(function(){say('أُعيد إصدار الشهادة');shell()}).catch(function(er){say(fbErr(er))})}
  else if(k==='no'){reject(p).then(function(){shell()}).catch(function(er){say(fbErr(er))})}
  else if(k==='un'){unpub(p).then(function(){say('أُلغي النشر وعادت المشاركة للمراجعة');shell()}).catch(function(er){say(fbErr(er))})}
  else if(k==='rm'){if(confirm('حذف المشاركة نهائيًا مع نسختها المنشورة وشهادتها؟'))remove(p).then(function(){shell()}).catch(function(er){say(fbErr(er))})}};
 $('#ia_pq').oninput=function(){A.q=this.value;var c=this.selectionStart;vPosts();var q=$('#ia_pq');q.focus();q.setSelectionRange(c,c)}}
function seq(a,fn){return a.reduce(function(p,x){return p.then(function(){return fn(x)})},Promise.resolve())}
function cardVals(p){var m=$('[data-m="'+p.id+'"]'),n=$('[data-n="'+p.id+'"]');return{msg:(m?m.value:p.msg).trim(),display:(n?n.value:p.display||shortN(p.name,p.role)).trim()}}
function approve(p,re){var vv=cardVals(p);if(vv.msg.length<10||!vv.display)return Promise.reject({code:'x',message:'نص الرسالة أو الاسم غير صالح'});
 return ifb().then(function(x){var f=x.fs,no=p.cert||genNo(),now=new Date(),b=f.writeBatch(x.db);
  var wall={display:vv.display,role:p.role,grade:p.grade||'',msg:vv.msg,img:p.img||'',cert:no,ts:(A.wall[p.id]&&A.wall[p.id].ts)||p.ts||f.serverTimestamp()};
  b.set(f.doc(x.db,COL.wall,p.id),wall);b.set(f.doc(x.db,COL.certs,no),{display:vv.display,date:gre(now),hdate:hij(now),post:p.id,ts:f.serverTimestamp()});
  b.update(f.doc(x.db,COL.posts,p.id),{status:'approved',cert:no,display:vv.display,msg:vv.msg});
  return b.commit().then(function(){p.status='approved';p.cert=no;p.display=vv.display;p.msg=vv.msg;A.wall[p.id]=wall;if(!re)A.certsN++})})}
function reject(p){return ifb().then(function(x){return x.fs.updateDoc(x.fs.doc(x.db,COL.posts,p.id),{status:'rejected'})}).then(function(){p.status='rejected'})}
function unpub(p){return ifb().then(function(x){var b=x.fs.writeBatch(x.db);b.delete(x.fs.doc(x.db,COL.wall,p.id));if(p.cert)b.delete(x.fs.doc(x.db,COL.certs,p.cert));b.update(x.fs.doc(x.db,COL.posts,p.id),{status:'pending',cert:x.fs.deleteField()});return b.commit().then(function(){delete A.wall[p.id];if(p.cert)A.certsN=Math.max(0,A.certsN-1);p.status='pending';delete p.cert})})}
function remove(p){return ifb().then(function(x){var b=x.fs.writeBatch(x.db);b.delete(x.fs.doc(x.db,COL.posts,p.id));if(A.wall[p.id])b.delete(x.fs.doc(x.db,COL.wall,p.id));if(p.cert)b.delete(x.fs.doc(x.db,COL.certs,p.cert));return b.commit().then(function(){A.posts=A.posts.filter(function(z){return z.id!==p.id});delete A.wall[p.id]})})}
/* ---------- الإحصائيات والتصدير ---------- */
function stats(){var P=A.posts,by={};RL.forEach(function(r){by[r]=0});P.forEach(function(p){by[p.role]=(by[p.role]||0)+1});var v=0,c=0;A.ev.forEach(function(e){if(e.t==='v')v++;else if(e.t==='c')c++});
 var days=[],now=new Date();for(var i=13;i>=0;i--){var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i);days.push({k:d.getTime(),n:0,l:d.toLocaleDateString('ar-EG',{day:'numeric',month:'short'})})}
 P.forEach(function(p){var t=tms(p);if(!t)return;var d=new Date(t),k=new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime();days.forEach(function(z){if(z.k===k)z.n++})});
 return{total:P.length,ok:P.filter(function(p){return p.status==='approved'}).length,pend:P.filter(function(p){return p.status==='pending'}).length,rej:P.filter(function(p){return p.status==='rejected'}).length,certs:A.certsN,views:v,clicks:c,ctr:v?Math.round(c/v*1000)/10:0,by:by,days:days}}
function vStats(){var s=stats(),mx=Math.max.apply(null,Object.keys(s.by).map(function(k){return s.by[k]}).concat([1])),dm=Math.max.apply(null,s.days.map(function(d){return d.n}).concat([1]));
 $('#iaV').innerHTML='<div class="ia-kp"><div><b>'+ar(s.total)+'</b><span>إجمالي المشاركات</span></div><div><b>'+ar(s.ok)+'</b><span>المعتمدة</span></div><div><b>'+ar(s.pend)+'</b><span>قيد المراجعة</span></div><div><b>'+ar(s.rej)+'</b><span>المرفوضة</span></div><div><b>'+ar(s.certs)+'</b><span>الشهادات الصادرة</span></div><div><b>'+ar(s.views)+'</b><span>مشاهدات الإعلانات</span></div><div><b>'+ar(s.clicks)+'</b><span>نقرات الإعلانات</span></div><div><b>'+ar(s.ctr)+'٪</b><span>نسبة التفاعل</span></div></div>'+
 '<div class="ia-g ia-w"><div class="ia-cd"><h4>توزيع المشاركين حسب الصفة</h4>'+RL.map(function(r){var n=s.by[r]||0;return'<div class="ia-bar" data-tip="'+esc(r)+': '+ar(n)+(s.total?' ('+ar(Math.round(n/s.total*100))+'٪)':'')+'"><span>'+esc(r)+'</span><i style="width:'+Math.round(n/mx*100)+'%"></i><em>'+ar(n)+'</em></div>'}).join('')+'</div>'+
 '<div class="ia-cd"><h4>المشاركات في آخر ١٤ يومًا</h4><svg viewBox="0 0 420 140" style="width:100%;height:auto" role="img" aria-label="مشاركات آخر ١٤ يومًا">'+s.days.map(function(d,i){var h=Math.round(d.n/dm*90);return'<rect data-tip="'+esc(d.l)+': '+ar(d.n)+'" x="'+(i*30+6)+'" y="'+(100-h)+'" width="22" height="'+Math.max(h,2)+'" rx="4" fill="#006C35" opacity="'+(d.n?1:.25)+'"/><text x="'+(i*30+17)+'" y="116" font-size="8" text-anchor="middle" fill="#6b7c76">'+ar(new Date(d.k).getDate())+'</text>'}).join('')+'</svg></div></div>'+
 '<div class="ia-row" style="margin-top:12px"><button class="ia-bt ia-p" id="ia_xPdf">تصدير الإحصائيات PDF</button><button class="ia-bt ia-gr" id="ia_xXls">تصدير Excel (المشاركات والإحصائيات)</button></div><p class="ia-sub" style="margin-top:8px">تحتوي ملفات التصدير على بيانات المشاركين الكاملة، فاحتفظ بها لدى الإدارة ولا تنشرها.</p>';
 $('#ia_xPdf').onclick=function(){printHTML(reportHTML(s,false))};$('#ia_xXls').onclick=function(){xlsxExport(s)}}
/* ---------- Excel (xlsx حقيقي بدون مكتبات) ---------- */
var CT;function crc(u){if(!CT){CT=[];for(var n=0,c,k;n<256;n++){c=n;for(k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;CT[n]=c>>>0}}var c2=0xFFFFFFFF;for(var i=0;i<u.length;i++)c2=CT[(c2^u[i])&255]^(c2>>>8);return(c2^0xFFFFFFFF)>>>0}
function zip(files){var enc=new TextEncoder(),parts=[],cd=[],off=0;files.forEach(function(f){var n=enc.encode(f.n),d=enc.encode(f.d),c=crc(d),h=new DataView(new ArrayBuffer(30));h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(12,0x21,true);h.setUint32(14,c,true);h.setUint32(18,d.length,true);h.setUint32(22,d.length,true);h.setUint16(26,n.length,true);parts.push(new Uint8Array(h.buffer),n,d);
 var e=new DataView(new ArrayBuffer(46));e.setUint32(0,0x02014b50,true);e.setUint16(4,20,true);e.setUint16(6,20,true);e.setUint16(8,0x0800,true);e.setUint16(14,0x21,true);e.setUint32(16,c,true);e.setUint32(20,d.length,true);e.setUint32(24,d.length,true);e.setUint16(28,n.length,true);e.setUint32(42,off,true);cd.push(new Uint8Array(e.buffer),n);off+=30+n.length+d.length});
 var cs=0;cd.forEach(function(p){cs+=p.length});var en=new DataView(new ArrayBuffer(22));en.setUint32(0,0x06054b50,true);en.setUint16(8,files.length,true);en.setUint16(10,files.length,true);en.setUint32(12,cs,true);en.setUint32(16,off,true);
 return new Blob(parts.concat(cd,[new Uint8Array(en.buffer)]),{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
function xe(s){return String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'').replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function colL(i){return String.fromCharCode(65+i)}
function sheetXml(rows,w){return'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView rightToLeft="1" workbookViewId="0"/></sheetViews><cols>'+w.map(function(x,i){return'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+x+'" customWidth="1"/>'}).join('')+'</cols><sheetData>'+rows.map(function(r,ri){return'<row r="'+(ri+1)+'">'+r.map(function(c,ci){var ref=colL(ci)+(ri+1);return typeof c==='number'?'<c r="'+ref+'"><v>'+c+'</v></c>':'<c r="'+ref+'" t="inlineStr"><is><t xml:space="preserve">'+xe(c)+'</t></is></c>'}).join('')+'</row>'}).join('')+'</sheetData></worksheet>'}
function makeXlsx(sheets){var f=[{n:'[Content_Types].xml',d:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>'+sheets.map(function(s,i){return'<Override PartName="/xl/worksheets/sheet'+(i+1)+'.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'}).join('')+'</Types>'},
 {n:'_rels/.rels',d:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'},
 {n:'xl/workbook.xml',d:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>'+sheets.map(function(s,i){return'<sheet name="'+xe(s.name)+'" sheetId="'+(i+1)+'" r:id="rId'+(i+1)+'"/>'}).join('')+'</sheets></workbook>'},
 {n:'xl/_rels/workbook.xml.rels',d:'<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+sheets.map(function(s,i){return'<Relationship Id="rId'+(i+1)+'" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet'+(i+1)+'.xml"/>'}).join('')+'</Relationships>'}];
 sheets.forEach(function(s,i){f.push({n:'xl/worksheets/sheet'+(i+1)+'.xml',d:sheetXml(s.rows,s.w)})});return zip(f)}
function dl(blob,name){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(a.href)},2000)}
function xlsxExport(s){var st={pending:'قيد المراجعة',approved:'معتمدة',rejected:'مرفوضة'};
 var r1=[['#','الاسم الكامل','الصفة','الصف','الرسالة','الحالة','الاسم المنشور','رقم الشهادة','تاريخ المشاركة']].concat(A.posts.map(function(p,i){return[i+1,p.name||'',p.role||'',p.grade||'',p.msg||'',st[p.status]||p.status,p.display||'',p.cert||'',tms(p)?dfmt(tms(p)):'']}));
 var r2=[['المؤشر','القيمة'],['إجمالي المشاركات',s.total],['المعتمدة',s.ok],['قيد المراجعة',s.pend],['المرفوضة',s.rej],['الشهادات الصادرة',s.certs],['مشاهدات الإعلانات',s.views],['نقرات الإعلانات',s.clicks],['نسبة التفاعل ٪',s.ctr],['',''],['الصفة','العدد']].concat(RL.map(function(r){return[r,s.by[r]||0]}));
 dl(makeXlsx([{name:'المشاركات',rows:r1,w:[6,26,12,18,60,14,20,18,22]},{name:'الإحصائيات',rows:r2,w:[28,14]}]),'initiative-participations-'+new Date().toISOString().slice(0,10)+'.xlsx');say('تم تجهيز ملف Excel')}
/* ---------- إعدادات المبادرة + QR ---------- */
var SF=[['title','اسم المبادرة','text'],['dept','الإدارة التعليمية','text'],['school','اسم المدرسة','text'],['principal','مدير المدرسة','text'],['designer','تصميم وتطوير','text'],['prep','المُعِدّ (يظهر في التقارير)','text'],['siteUrl','رابط صفحة المبادرة النهائي','url'],['quote','العبارة الافتتاحية','area'],['word','كلمة مدير المدرسة (مسودة قابلة للتعديل)','area']];
function vSet(){var s=A.set;$('#iaV').innerHTML='<div class="ia-note">هذه البيانات تظهر في صفحة المبادرة والشهادات. تُحفظ في قاعدة البيانات وتتقدّم على ما في ملف <code>watani-config.json</code>.</div><div class="ia-g ia-w">'+SF.map(function(f){return'<div class="ia-fl'+(f[2]==='area'?' ia-full':'')+'"><label for="ia_s_'+f[0]+'">'+f[1]+'</label>'+(f[2]==='area'?'<textarea id="ia_s_'+f[0]+'" rows="'+(f[0]==='word'?9:3)+'" maxlength="2500">'+esc(s[f[0]]||'')+'</textarea>':'<input id="ia_s_'+f[0]+'" type="'+(f[2]==='url'?'text':'text')+'" '+(f[2]==='url'?'dir="ltr" ':'')+'maxlength="200" value="'+esc(s[f[0]]||'')+'">')+'</div>'}).join('')+'<div class="ia-fl ia-full"><label class="ia-ck"><input type="checkbox" id="ia_s_wordApproved"'+(s.wordApproved?' checked':'')+'> اعتمدتُ كلمة المدير (تختفي عبارة «مسودة»)</label></div></div><div class="ia-err" id="ia_sErr"></div><div class="ia-row" style="margin-top:10px"><button class="ia-bt ia-gr" id="ia_sSave">حفظ الإعدادات</button><button class="ia-bt" id="ia_sImp">تعبئة من watani-config.json</button></div>'+
 '<div class="ia-cd" style="margin-top:16px"><h4>رمز QR للرابط النهائي</h4><div class="ia-row"><div id="ia_sQr" style="background:#fff;padding:6px;border-radius:10px;line-height:0;border:1px solid #dfe7e4"></div><div class="ia-row" style="flex-direction:column;align-items:flex-start"><span class="ia-sub" style="margin:0" dir="ltr" id="ia_sUrl"></span><button class="ia-bt ia-sm" id="ia_qSvg">تنزيل SVG</button><button class="ia-bt ia-sm" id="ia_qPng">تنزيل PNG</button><button class="ia-bt ia-sm" id="ia_qCp">نسخ الرابط</button></div></div></div>';
 function url(){return($('#ia_s_siteUrl').value||location.href.split('#')[0].replace(/[^\/]*$/,'')+'watani.html').trim()}
 function qr(){try{$('#ia_sQr').innerHTML=INI_QR.svg(url(),150);$('#ia_sUrl').textContent=url()}catch(e){$('#ia_sQr').textContent='الرابط طويل جدًا'}}qr();$('#ia_s_siteUrl').oninput=qr;
 $('#ia_qSvg').onclick=function(){dl(new Blob([INI_QR.svg(url(),512)],{type:'image/svg+xml'}),'qr-watani.svg')};
 $('#ia_qPng').onclick=function(){var im=new Image();im.onload=function(){var c=document.createElement('canvas');c.width=c.height=768;var g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(im,0,0,768,768);c.toBlob(function(b){dl(b,'qr-watani.png')})};im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(INI_QR.svg(url(),768))};
 $('#ia_qCp').onclick=function(){(navigator.clipboard?navigator.clipboard.writeText(url()):Promise.reject()).then(function(){say('تم نسخ الرابط')}).catch(function(){say('تعذّر النسخ')})};
 $('#ia_sImp').onclick=function(){fetch('watani-config.json?_='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():Promise.reject()}).then(function(c){SF.forEach(function(f){if(c[f[0]]!=null)$('#ia_s_'+f[0]).value=c[f[0]]});say('تمت التعبئة، اضغط حفظ')}).catch(function(){say('لم أجد ملف watani-config.json بجانب الموقع')})};
 $('#ia_sSave').onclick=function(){var o={wordApproved:$('#ia_s_wordApproved').checked,upd:Date.now()};SF.forEach(function(f){o[f[0]]=$('#ia_s_'+f[0]).value.trim()});if(o.siteUrl&&!/^https:\/\//.test(o.siteUrl)){$('#ia_sErr').textContent='الرابط النهائي يجب أن يبدأ بـ https://';return}
  ifb().then(function(x){return x.fs.setDoc(x.fs.doc(x.db,COL.meta,'settings'),o)}).then(function(){A.set=o;say('تم حفظ إعدادات المبادرة')}).catch(function(e){$('#ia_sErr').textContent=fbErr(e)})}}
/* ---------- التقرير الختامي ---------- */
var GOALS='ترسيخ قيم الوفاء والانتماء الوطني لدى الطلاب والمعلمين وأولياء الأمور.\nتعزيز التقدير لجهود رجال الأمن والجنود وتضحياتهم.\nتشجيع الطلاب على التعبير الكتابي والفني عن مشاعرهم الوطنية.\nإشراك المجتمع المدرسي في مبادرة وطنية موثّقة.';
function vRep(){$('#iaV').innerHTML='<div class="ia-note">يُنشأ التقرير من بيانات المبادرة الفعلية فقط، ولا تُضاف إليه أرقام غير موجودة. عدّل الأهداف والملاحظات ثم اطبع أو احفظ PDF.</div><div class="ia-g ia-w"><div class="ia-fl ia-full"><label for="ia_rG">أهداف المبادرة (سطر لكل هدف)</label><textarea id="ia_rG" rows="5">'+esc(A.set.goals||GOALS)+'</textarea></div><div class="ia-fl ia-full"><label for="ia_rN">ملاحظات ونتائج إضافية <small>(اختياري)</small></label><textarea id="ia_rN" rows="4">'+esc(A.set.notes||'')+'</textarea></div></div><div class="ia-row" style="margin-top:10px"><button class="ia-bt ia-p" id="ia_rGo">إنشاء التقرير وطباعته / حفظه PDF</button></div>';
 $('#ia_rGo').onclick=function(){A.set.goals=$('#ia_rG').value;A.set.notes=$('#ia_rN').value;printHTML(reportHTML(stats(),true))}}
var BGD='',BGL=0;function loadBg(){if(BGD||BGL)return;BGL=1;try{fetch('cover-bg.jpg').then(function(r){if(!r.ok)throw 0;return r.blob()}).then(function(b){var f=new FileReader();f.onload=function(){if(/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(f.result))BGD=f.result};f.readAsDataURL(b)}).catch(function(){BGL=0})}catch(e){BGL=0}}
function __iaPaginate(){
 var done=0;function ar(x){return String(x).replace(/\d/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.charAt(d)})}
 function go(){if(done)return;done=1;var src=document.getElementById('src'),wrap=document.getElementById('pages');if(!src||!wrap)return;
  var blocks=[].slice.call(src.children),pages=[];
  function mk(){var first=pages.length===0,pg=document.createElement('div');pg.className='pg';
   var h=document.getElementById(first?'hd1':'hd2').cloneNode(true);h.removeAttribute('id');pg.appendChild(h);
   var c=document.createElement('div');c.className='pgc';pg.appendChild(c);
   var f=document.getElementById('pf').cloneNode(true);f.removeAttribute('id');pg.appendChild(f);
   wrap.appendChild(pg);pages.push(pg);return c}
  var c=mk();
  blocks.forEach(function(b){c.appendChild(b);
   if(c.scrollHeight>c.clientHeight+1&&c.children.length>1){var mv=[b],p=b.previousElementSibling;
    while(p&&p.classList.contains('hk')&&c.children.length>mv.length){mv.unshift(p);p=p.previousElementSibling}
    c=mk();mv.forEach(function(x){c.appendChild(x)})}});
  var n=pages.length;pages.forEach(function(pg,i){var s=pg.querySelector('.pn');if(s)s.textContent='الصفحة '+ar(i+1)+' من '+ar(n)});
  document.body.setAttribute('data-ready','1')}
 var im=[].slice.call(document.images).filter(function(i){return!i.complete});
 var imgs=Promise.all(im.map(function(i){return new Promise(function(r){i.onload=i.onerror=r})}));
 var fonts=(document.fonts&&document.fonts.ready)?document.fonts.ready:Promise.resolve();
 Promise.all([imgs,fonts]).then(go);setTimeout(go,3500)}
function reportHTML(s,full){var S=A.set,T=esc(S.title||'المبادرة'),now=new Date(),dt=gre(now)+' م — '+hij(now);
 var prep=esc(S.prep||S.designer||''),pr=esc(S.principal||''),sc=esc(S.school||''),dp=esc(S.dept||'');
 var lg=(typeof LOGO==='string'&&LOGO.indexOf('data:image/')===0)?LOGO:'';
 var cov=!(typeof CFG!=='undefined'&&CFG&&(CFG.cover===0||CFG.cover==='0'));
 var ok=A.posts.filter(function(p){return p.status==='approved'}),imgs=ok.filter(function(p){return safeImg(p.img)}).slice(0,6),smp=ok.slice(0,10);
 var kind=full?'التقرير الختامي لمبادرة وطنية':'إحصائيات المبادرة الوطنية';
 var lgi=lg?'<span class="lgb"><img src="'+lg+'" alt=""></span>':'';
 var css='<style>@page{size:A4;margin:0}*{box-sizing:border-box}html,body{margin:0;padding:0}body{background:#e6ede9;font-family:Tajawal,Tahoma,sans-serif;color:#14271f;-webkit-print-color-adjust:exact;print-color-adjust:exact;direction:rtl;padding:12px 0}'
 +'.pg{width:794px;height:1123px;margin:0 auto 14px;background:#fff;position:relative;overflow:hidden;display:flex;flex-direction:column;gap:14px;padding:42px 46px 34px;box-shadow:0 2px 14px rgba(0,0,0,.18);page-break-after:always;break-after:page}'
 +'.pgc{flex:1;min-height:0;display:flex;flex-direction:column;gap:14px;overflow:hidden}'
 +'.hd{position:relative;overflow:hidden;background:linear-gradient(120deg,#052B22 0%,#073C30 40%,#0A5A45 74%,#12805F 100%);border-radius:22px;padding:16px 22px;min-height:132px;display:flex;align-items:center;gap:18px;color:#fff;flex:none}'
 +'.hd>*{position:relative;z-index:2}.hd i{position:absolute;z-index:1;display:block}.hd .d1{left:-34px;top:-30px;width:110px;height:110px;border-radius:18px;transform:rotate(28deg);background:linear-gradient(135deg,rgba(200,168,98,.85),rgba(255,255,255,.12))}.hd .d2{left:-52px;bottom:-62px;width:130px;height:130px;border-radius:18px;transform:rotate(28deg);background:rgba(255,255,255,.12)}'
 +'.hd:after{content:"";position:absolute;z-index:2;right:22px;left:22px;bottom:0;height:4px;border-radius:4px 4px 0 0;background:linear-gradient(90deg,#C8A862,#E8D9A8)}'
 +'.lgb{width:112px;height:80px;background:#fff;border-radius:18px;box-shadow:0 4px 14px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;flex:none}.lgb img{width:76%;height:76%;object-fit:contain}'
 +'.hd .dv{width:2px;align-self:stretch;background:#fff;opacity:.9;margin:4px 0}.hd small{display:block;color:#E4F6EE;font-size:14px;font-weight:500}.hd h1{margin:2px 0 0;font-size:25px;line-height:1.4;font-weight:800;color:#fff}.hd.s2{min-height:72px;padding:10px 18px}.hd.s2 .lgb{width:62px;height:46px;border-radius:12px}.hd.s2 h1{font-size:18px}'
 +'.card{background:#fff;border:1px solid #D5E0DE;border-radius:16px;padding:14px 16px;flex:none}.sec{font-size:21px;font-weight:800;color:#073C30;margin:0 0 10px;padding-right:12px;position:relative}.sec:before{content:"";position:absolute;right:0;top:5px;bottom:5px;width:5px;border-radius:4px;background:#C8A862}'
 +'ol,ul{margin:0;padding:0 22px 0 0;line-height:1.9;font-size:16px}'
 +'.k{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}.k div{background:#F1F7F4;border:1px solid #D5E0DE;border-top:4px solid #C8A862;border-radius:12px;padding:10px 6px;text-align:center;font-size:13.5px;color:#4F6B77;font-weight:700}.k b{display:block;font-size:27px;color:#073C30;line-height:1.3}'
 +'table{width:100%;border-collapse:collapse;font-size:15px;background:#fff}th{background:#073C30;color:#fff;padding:8px 6px;font-weight:700;font-size:14px}td{padding:8px 10px;border-bottom:1px solid #D5E0DE;text-align:center}tr:nth-child(even) td{background:#F6FAF8}'
 +'.m{background:#F6FAF8;border:1px solid #D5E0DE;border-right:5px solid #C8A862;border-radius:12px;padding:10px 14px;font-size:15px;line-height:1.8;flex:none}.m b{color:#073C30}'
 +'.im{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.im img{width:100%;height:170px;object-fit:cover;border-radius:12px;border:1px solid #D5E0DE}'
 +'.sg{display:flex;gap:30px;margin-top:6px;flex:none}.sg div{flex:1;text-align:center;border-top:3px solid #D5E0DE;padding-top:10px;font-size:15px;color:#4F6B77;font-weight:700}.sg b{display:block;color:#073C30;font-size:19px;margin-top:4px}'
 +'.pf{margin-top:0;border-top:2px solid #073C30;padding-top:9px;display:grid;grid-template-columns:1fr auto 1fr;column-gap:16px;white-space:nowrap;font-size:15px;font-weight:700;color:#073C30;flex:none}.pf span:first-child{text-align:right}.pf span:last-child{text-align:left}.au{grid-column:1/-1;text-align:center;font-size:11px;font-weight:500;color:#7a8b85;margin-top:4px}'
 +'.cv{padding:0;gap:0;color:#fff;background-color:#052B22;background-image:linear-gradient(160deg,#052B22 0%,#073C30 45%,#0A5A45 100%)}'
 +'.cv.bg{background-image:var(--bg);background-size:cover;background-position:center}'
 +'.cv .ov{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,43,34,.62) 0%,rgba(5,43,34,.22) 38%,rgba(5,43,34,.30) 60%,rgba(5,43,34,.93) 100%)}'
 +'.cv .lgb{position:absolute;top:58px;left:50%;margin-left:-95px;width:190px;height:120px;border-radius:26px;box-shadow:0 8px 24px rgba(0,0,0,.28)}'
 +'.cv .tt{position:absolute;top:214px;left:40px;right:40px;text-align:center;color:#fff}.cv .k1{font-size:23px;font-weight:500;color:#E4F6EE}.cv h1{margin:12px 0 0;font-size:58px;line-height:1.3;font-weight:800;color:#fff;text-shadow:0 2px 14px rgba(0,0,0,.35)}.cv .bar{width:150px;height:6px;border-radius:6px;margin:18px auto 0;background:linear-gradient(90deg,#C8A862,#E8D9A8)}'
 +'.cv .dtl{display:inline-block;margin-top:18px;padding:8px 22px;border-radius:999px;background:rgba(5,43,34,.55);border:1px solid rgba(232,217,168,.7);font-size:20px;font-weight:700;color:#fff;white-space:nowrap}'
 +'.cv .sc{position:absolute;top:868px;left:60px;right:60px;text-align:center}.cv .dp{font-size:21px;color:#E8D9A8;font-weight:700;line-height:1.7;margin-bottom:4px}.cv .sn{display:block;font-size:30px;font-weight:800;color:#fff}'
 +'.cv .nm{position:absolute;left:60px;right:60px;bottom:64px;display:flex;gap:30px}.cv .nm div{flex:1;text-align:center;border-top:3px solid rgba(232,217,168,.75);padding-top:12px}.cv .nm span{display:block;font-size:16px;color:#E8D9A8;font-weight:700}.cv .nm b{display:block;font-size:22px;color:#fff;margin-top:4px}.cv .bt{position:absolute;left:0;right:0;bottom:0;height:12px;background:linear-gradient(90deg,#073C30 0 50%,#C8A862 50% 100%)}'
 +'#tpl{display:none}@media print{body{background:#fff;padding:0}.pg{margin:0;box-shadow:none;height:1090px}#pages>.pg:last-child{page-break-after:auto;break-after:auto}.np{display:none!important}}</style>';
 var hdr=function(c,sub){return'<div class="hd'+c+'"><i class="d1"></i><i class="d2"></i>'+lgi+'<div class="dv"></div><div><small>'+sub+'</small><h1>'+T+'</h1></div></div>'};
 var by=RL.map(function(r){return'<tr><td>'+esc(r)+'</td><td>'+ar(s.by[r]||0)+'</td></tr>'}).join('');
 var kp='<div class="k"><div><b>'+ar(s.total)+'</b>إجمالي المشاركات</div><div><b>'+ar(s.ok)+'</b>المعتمدة</div><div><b>'+ar(s.pend)+'</b>قيد المراجعة</div><div><b>'+ar(s.rej)+'</b>المرفوضة</div><div><b>'+ar(s.certs)+'</b>الشهادات الصادرة</div><div><b>'+ar(s.views)+'</b>مشاهدات الإعلانات</div><div><b>'+ar(s.clicks)+'</b>النقرات</div><div><b>'+ar(s.ctr)+'٪</b>نسبة التفاعل</div></div>';
 var b='';
 if(full)b+='<div class="card"><div class="sec">أهداف المبادرة</div><ol>'+String(S.goals||GOALS).split('\n').filter(Boolean).map(function(g){return'<li>'+esc(g)+'</li>'}).join('')+'</ol></div>';
 b+='<div class="card"><div class="sec">النتائج والإحصائيات</div>'+kp+'</div><div class="card"><div class="sec">توزيع المشاركين حسب الصفة</div><table><tr><th>الصفة</th><th>العدد</th></tr>'+by+'</table></div>';
 if(full){if(S.notes)b+='<div class="card"><div class="sec">ملاحظات ونتائج إضافية</div><p style="white-space:pre-line;margin:0;line-height:1.9;font-size:16px">'+esc(S.notes)+'</p></div>';
  if(smp.length)b+='<div class="sec hk" style="margin-top:4px">نماذج من المشاركات المعتمدة</div>'+smp.map(function(p){return'<div class="m">'+esc(p.msg)+'<br><b>'+esc(p.display||p.name)+'</b> — '+esc(p.role)+'</div>'}).join('');
  if(imgs.length)b+='<div class="sec hk" style="margin-top:4px">شواهد: أعمال ورسومات مرفقة</div><div class="im">'+imgs.map(function(p){return'<img src="'+esc(safeImg(p.img))+'" alt="">'}).join('')+'</div>';
  b+='<div class="sg"><div>المُعِدّ<b>'+prep+'</b></div><div>مدير المدرسة<b>'+pr+'</b></div></div>'}
 var h='<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=820"><title>'+T+'</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap">'+css+'</head><body>';
 if(cov)h+='<div class="pg cv'+(BGD?' bg" style="--bg:url('+BGD+')':'')+'"><div class="ov"></div>'+lgi+'<div class="tt"><div class="k1">'+kind+'</div><h1>'+T+'</h1><div class="bar"></div><div class="dtl">'+esc(dt)+'</div></div><div class="sc"><div class="dp">'+dp+'</div><span class="sn">'+sc+'</span></div><div class="nm"><div><span>المُعِدّ</span><b>'+prep+'</b></div><div><span>مدير المدرسة</span><b>'+pr+'</b></div></div><div class="bt"></div></div>';
 h+='<div id="pages"></div><div id="tpl"><div id="hd1">'+hdr('',kind+' — '+esc(dt))+'</div><div id="hd2">'+hdr(' s2',kind)+'</div><div id="pf" class="pf"><span>إعداد: '+prep+'</span><span class="pn"></span><span>مدير المدرسة: '+pr+'</span><div class="au">Abdullah Alzahrani · منظومة التقارير</div></div></div><div id="src" style="display:none">'+b+'</div>';
 return h+'<script>('+__iaPaginate.toString()+')()<\/script></body></html>'}
function __iaPdf(btn){var st=document.getElementById('pdfSt');function say(t){st.textContent=t}
 function ld(u){return new Promise(function(res,rej){window.__ld=window.__ld||{};if(window.__ld[u])return res();var e=document.createElement('script');e.src=u;e.onload=function(){window.__ld[u]=1;res()};e.onerror=function(){rej(new Error('load'))};document.head.appendChild(e)})}
 btn.disabled=true;say('جارٍ التحضير…');
 ld('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js').then(function(){return ld('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js')}).then(function(){
  var pgs=[].slice.call(document.querySelectorAll('.pg')),J=window.jspdf.jsPDF,d=new J({unit:'mm',format:'a4',orientation:'portrait'}),i=0;
  function fin(){var blob=d.output('blob'),url=URL.createObjectURL(blob);st.innerHTML='';
   var a=document.createElement('a');a.href=url;a.download='initiative-report.pdf';a.target='_blank';a.textContent='اضغط هنا لحفظ / فتح ملف PDF';a.style.cssText='background:#fff;color:#073C30;font-weight:800;border-radius:10px;padding:9px 16px;text-decoration:none;display:inline-block';st.appendChild(a);
   try{var f=new File([blob],'initiative-report.pdf',{type:'application/pdf'});if(navigator.canShare&&navigator.canShare({files:[f]})){var b=document.createElement('button');b.type='button';b.textContent='مشاركة الملف';b.style.cssText='margin-inline-start:8px;background:#C8A862;color:#14271f;border:0;border-radius:10px;padding:9px 16px;font:800 14px Tajawal,sans-serif;cursor:pointer';b.onclick=function(){navigator.share({files:[f],title:document.title}).catch(function(){})};st.appendChild(b)}}catch(e){}
   btn.disabled=false}
  function next(){if(i>=pgs.length)return fin();say('جارٍ إنشاء الصفحة '+(i+1)+' من '+pgs.length+'…');
   return window.html2canvas(pgs[i],{scale:2,backgroundColor:'#ffffff',useCORS:true,logging:false}).then(function(cv){if(i>0)d.addPage('a4','portrait');d.addImage(cv.toDataURL('image/jpeg',0.92),'JPEG',0,0,210,297);i++;return new Promise(function(r){setTimeout(r,30)}).then(next)})}
  return next()}).catch(function(){say('تعذّر إنشاء الملف. استخدم زر الطباعة.');btn.disabled=false})}
function printHTML(html){window.__iaLastReport=html;
 var bar='<div class="np" style="position:sticky;top:0;z-index:9;background:#073C30;padding:10px 12px;display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center;direction:rtl;font-family:Tajawal,Tahoma,sans-serif"><button type="button" id="pdfB" onclick="__iaPdf(this)" style="background:#C8A862;color:#14271f;border:0;border-radius:10px;padding:10px 20px;font:800 15px Tajawal,Tahoma,sans-serif;cursor:pointer">حفظ PDF مباشرة</button><button type="button" onclick="window.print()" style="background:transparent;color:#fff;border:1.5px solid #C8A862;border-radius:10px;padding:9px 18px;font:700 14px Tajawal,Tahoma,sans-serif;cursor:pointer">طباعة</button><span id="pdfSt" style="color:#fff;font-size:13px;line-height:1.6"></span></div><style>@media print{.np{display:none!important}}</style>';
 var doc=html.replace(/<body[^>]*>/,function(m){return m+bar}).replace('</body>',function(){return'<script>'+__iaPdf.toString()+'<\/script></body>'});
 var w=null;try{w=window.open(URL.createObjectURL(new Blob([doc],{type:'text/html;charset=utf-8'})),'_blank')}catch(e){}
 if(w)return;
 var ov=document.createElement('div');ov.style.cssText='position:fixed;inset:0;z-index:100000;background:#073C30;display:flex;flex-direction:column;direction:rtl';
 ov.innerHTML='<div style="display:flex;gap:8px;padding:10px"><button class="ia-bt ia-gr" id="ia_pvX" type="button">إغلاق</button></div><iframe id="ia_pvF" style="flex:1;border:0;background:#fff;width:100%"></iframe>';
 document.body.appendChild(ov);ov.querySelector('iframe').srcdoc=doc;
 ov.querySelector('#ia_pvX').onclick=function(){ov.remove()}}
/* ---------- نقطة الدخول من الموقع ---------- */
window.adsInit=function(){acss();css();crumb();setTimeout(crumb,0);setTimeout(crumb,120);var b=body();if(!b)return;
 if(location.protocol==='file:'){b.innerHTML='<div class="ia-a"><h2>مركز الإعلانات والمبادرات</h2><div class="ia-note">يعمل هذا القسم عند فتح الموقع من رابطه على الإنترنت، ولا يعمل من الملف المحلي.</div></div>';return}
 if(A.ok&&A.loaded){shell();return}
 b.innerHTML='<div class="ia-a"><p class="ia-sub">جارٍ التحقق من الجلسة…</p></div>';
 ifb().then(function(x){return x.auth.authStateReady().then(function(){return x})}).then(function(x){var u=x.auth.currentUser;if(u&&!u.isAnonymous)return checkAdmin();loginView()}).catch(function(e){loginView(fbErr(e))})};
window.__iaAdm={A:A,approve:approve,makeXlsx:makeXlsx,reportHTML:reportHTML,stats:stats};
})();
