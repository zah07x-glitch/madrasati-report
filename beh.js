/* ===== السلوك والمواظبة — ملف خارجي beh.js ===== */
(function(){
'use strict';
if(window.__behLoaded)return;window.__behLoaded=1;
const $=id=>document.getElementById(id);
const E=s=>esc(s==null?'':s);
const A=v=>ar(v);
const L2=v=>String(v==null?'':v).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const nz=s=>String(s||'').replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim().toLowerCase();
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const today=()=>{try{return todayG()}catch(e){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}};
const DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const dayOf=g=>{if(!g)return'';const d=new Date(g+'T12:00:00');return isNaN(d)?'':DAYS[d.getDay()]};
const hj=g=>{try{return g?hij(g):''}catch(e){return''}};
const gf=g=>{if(!g)return'';try{return gfmt(g)}catch(e){return g}};
const addDays=(g,n)=>{const d=new Date(g+'T12:00:00');d.setDate(d.getDate()+n);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const pct=(a,b)=>b?Math.round(a*1000/b)/10:null;
const fp=v=>v==null?'—':A(String(v).replace(/\.0$/,''))+'٪';
const cp=o=>JSON.parse(JSON.stringify(o));
const curYear=()=>{const m=L2(hj(today())).match(/1[3-5]\d\d/);return m?m[0]:''};
/* ---------- نمط الحفظ ----------
 المنظومة تعمل على GitHub Pages بلا خادم يفرض الصلاحيات، لذلك لا تُحفظ بيانات الطلاب أبدًا:
 كل السجلات في ذاكرة الصفحة فقط وتُمحى عند الإغلاق. يُحفظ فقط إعداد القوائم (غير حساس). */
const SECURE_BACKEND=false;
const CKEY='madrasati_beh_cfg_v1';
const cfg0=()=>({types:'',degrees:'',rules:[],scoring:false,year:'',term:'الأول',grades:'الأول الابتدائي\nالثاني الابتدائي\nالثالث الابتدائي\nالرابع الابتدائي\nالخامس الابتدائي\nالسادس الابتدائي',classes:'أ\nب',stage:'المرحلة الابتدائية',stationMode:'total'});
let CFG0=cfg0();
try{const o=JSON.parse(LS.getItem(CKEY)||'null');if(o)CFG0=Object.assign(cfg0(),o)}catch(e){}
const saveCfg=()=>{try{LS.setItem(CKEY,JSON.stringify(CFG0))}catch(e){}};
const blank=()=>({students:[],cases:[],pos:[],recs:[],att:[],tx:[],ev:{},comm:[],stations:[],audit:[],seq:{},demo:0});
let D=blank();
/* ---------- الصلاحيات (واجهة فقط؛ الإلزام الحقيقي لا يتوفر دون خادم) ---------- */
const ROLE=()=>{try{return PE.D().set.role||'مدير المدرسة'}catch(e){return'مدير المدرسة'}};
const USERN=()=>{try{return PE.D().set.user||''}catch(e){return''}};
const WHO=()=>USERN()||S.principal||'المستخدم';
const RMAP={'مدير المدرسة':{all:1,ap:1,cfg:1,restr:1},'وكيل شؤون الطلاب':{all:1,ap:1,restr:1},'الموجه الطلابي':{all:1,restr:1},'معلم':{own:1},'مستخدم مخول بالاطلاع':{view:1}};
const PM=()=>{const r=ROLE();return RMAP[r]||(/مدير/.test(r)?RMAP['مدير المدرسة']:/وكيل/.test(r)?RMAP['وكيل شؤون الطلاب']:/موجه/.test(r)?RMAP['الموجه الطلابي']:/معلم/.test(r)?RMAP['معلم']:{view:1})};
const audit=(a,x)=>{D.audit.unshift({t:Date.now(),u:WHO(),r:ROLE(),a:a,x:x||''});if(D.audit.length>400)D.audit.length=400};
const nextNo=(p)=>{D.seq[p]=(D.seq[p]||0)+1;return p+'-'+A(String(D.seq[p]).padStart(4,'0'))};
const lines=s=>String(s||'').split('\n').map(x=>x.trim()).filter(Boolean);
const grades=()=>lines(CFG0.grades),classes=()=>lines(CFG0.classes);
const stu=id=>D.students.find(s=>s.id===id);
const cse=id=>D.cases.find(c=>c.id===id);

/* ---------- النماذج الـ17 (النصوص الواردة في الملفات الأصلية) ---------- */
const F=(k,l,o)=>Object.assign({k:k,l:l},o||{});
const PR={w:'مدير/مديرة المدرسة',pr:1,d:1};
const SIG3=(a,b)=>({g:[Object.assign({w:'الطالب/الطالبة',n:1,s:1,d:1,k:'sg1'}),{w:'ولي الأمر',n:1,s:1,d:1,k:'sg2'},Object.assign({},PR,{k:'sg3'})]});
const STU=[{s:'بيانات الطالب/الطالبة'},{r:[F('name','اسم الطالب/الطالبة'),F('stage','المرحلة')]},{r:[F('grade','الصف')]}];
const FORMS=[
{n:1,id:'commit',t:'نموذج الالتزام المدرسي',ic:'check',cat:'الالتزام',b:[
{s:'خاص بالطالب/الطالبة'},
{p:'نعم أنا الطالب/الطالبة الموضح اسمه وبياناته أعلاه. قد اطلعت على محتوى قواعد السلوك والمواظبة. وبناء عليه أتعهد أن ألتزم بالأنظمة والتعليمات الخاصة بقواعد السلوك والمواظبة.'},
{r:[F('name','الاسم'),F('stage','المرحلة')]},{r:[F('grade','الصف')]},
{s:'خاص بولي الأمر'},
{p:'نعم أنا ولي أمر الطالب/الطالبة الموضح اسمه وبياناته أعلاه. قد اطلعت على محتوى قواعد السلوك والمواظبة. وبناء عليه أتعهد أن أتعاون مع إدارة المدرسة في سبيل مصلحة ابني/ابنتي، ليكون ملتزما بالأنظمة والتعليمات الخاصة بقواعد السلوك والمواظبة، وأتحمل مسؤولية صحة أرقام التواصل التالية:'},
{r:[F('gname','الاسم'),F('gwork','العمل')]},{r:[F('gwph','هاتف العمل'),F('ghph','هاتف المنزل')]},{r:[F('gmob','رقم الجوال'),F('gother','رقم آخر')]},
{note:['ملحوظة:','1. يؤخذ توقيع الطالب وولي الأمر في بداية العام الدراسي.','2. تحفظ النماذج في ملف خاص لدى وكيل/وكيلة شؤون الطلبة.']},
{g:[{w:'خاص بولي الأمر',n:1,s:1,d:1,k:'sg2'},{w:'خاص بالطالب/الطالبة',n:1,s:1,d:1,k:'sg1'}]}]},
{n:2,id:'pos',t:'نموذج رصد درجات السلوك المتميز',ic:'award',cat:'التعزيز',b:STU.concat([
{s:'رصد الممارسات'},
{t:{k:'rows',cols:['موضوع ممارسة السلوك المتميز','نوع ممارسة السلوك المتميز','تاريخ التنفيذ','شواهد السلوك المتميز','الدرجة المكتسبة','اسم راصد السلوك','توقيع راصد السلوك'],n:8,sg:[6]}},
{g:[Object.assign({},PR,{k:'sg3'})]}])},
{n:3,id:'plan',t:'نموذج خطة تعديل السلوك',ic:'target',cat:'المعالجة',b:[
{s:'أولا: البيانات الأولية:'},
{r:[F('name','اسم الطالب'),F('grade','الصف')]},{r:[F('cls','الفصل'),F('dob','تاريخ الميلاد',{t:'d'})]},{r:[F('age','العمر الزمني'),F('start','تاريخ البداية',{t:'d'})]},{r:[F('end','تاريخ النهاية',{t:'d'})]},
{s:'ثانيا: تحديد المشكلة السلوكية:'},
{r:[F('problem','المشكلة السلوكية'),F('degree','درجتها')]},
{a:{k:'pdesc',l:'وصف المشكلة السلوكية',n:2}},{a:{k:'pmanif',l:'المظاهر السلوكية التي تبدو عند الطالب',n:2}},{a:{k:'pdef',l:'تعريف السلوك المرغوب في إكسابه للطالب/الطالبة إجرائيا.',n:2}},
{s:'ثالثا: قياس شدة أو تكرار السلوك:'},
{t:{k:'m1',cols:['اليوم','التاريخ','فترة الملاحظة','التكرار','المجموع'],n:5,sum:1}},
{pb:1},
{s:'رابعا: تحديد المشكلة السلوكية:'},
{a:{k:'a1',l:'المثيرات القبلية للسلوك: اذكر الأسباب التي تسبب السلوك غير المرغوب فيه من خلال ملاحظتك للسلوك؟',n:2}},
{a:{k:'a2',l:'المثيرات البعدية: ماذا يحدث بعد السلوك غير المرغوب فيه؟',n:2}},
{a:{k:'a3',l:'ما الذي يحققه الطالب/الطالبة من خلال السلوك غير المرغوب فيه؟',n:2}},
{a:{k:'a4',l:'الإجراءات السابقة التي تم استخدامها للحد من السلوك من قبل المعلم/المعلمة؟',n:2}},
{s:'خامسا: تصميم خطة تعديل السلوك'},
{p:'الإجراءات المستخدمة للحد من السلوك غير المرغوب فيه وتساعد على تحقيق السلوك المرغوب:'},
{r:[F('i1','الإجراء الأول'),F('i2','الإجراء الثاني')]},{r:[F('i3','الإجراء الثالث'),F('i4','الإجراء الرابع')]},{r:[F('i5','الإجراء الخامس'),F('i6','الإجراء السادس')]},
{s:'سادسا: تقييم فاعلية الخطة أو البرنامج:'},
{t:{k:'m2',cols:['اليوم','التاريخ','فترة الملاحظة','التكرار','المجموع'],n:5,sum:1}},
{r:[F('opV','رأي وكيل/وكيلة المدرسة'),F('opT','رأي معلم/معلمة الفصل')]},{r:[F('opG','رأي ولي الأمر')]},
{g:[{w:'القائم بتعديل السلوك (معلم/معلمة – موجه طلابي/موجهة طلابية)',n:1,s:1,d:1,k:'sg1',wide:1}]}]},
{n:4,id:'tobs',t:'نموذج رصد المعلم لمشكلة سلوكية',ic:'eye',cat:'الرصد',ls:1,b:[
{s:'البيانات'},{r:[F('subject','المادة'),F('grade','الصف')]},
{s:'المشكلات المرصودة'},
{t:{k:'rows',cols:['م','اسم الطالب/الطالبة','المشكلة السلوكية','درجة المشكلة','الإجراء المتخذ','مدى الاستجابة','عدد مرات تكرار المشكلة السلوكية','التاريخ','الحصة'],n:5,m:1,sid:1}},
{g:[{w:'المعلم/المعلمة',n:1,s:1,d:1,k:'sg1'}]}]},
{n:5,id:'case',t:'نموذج رصد مشكلة سلوكية',ic:'list',cat:'الرصد',ls:1,b:[
{s:'بيانات الطالب/الطالبة'},{r:[F('name','اسم الطالب/الطالبة'),F('grade','الصف')]},{r:[F('cls','الفصل')]},
{s:'المشكلات والإجراءات'},
{t:{k:'rows',cols:['المشكلة السلوكية','نوعها ودرجتها','تاريخها','درجات السلوك المحسومة','الإجراءات المتخذة','تاريخ الإجراء','توقيع الطالب','توقيع ولي الأمر'],n:4,sg:[6,7]}},
{g:[Object.assign({},PR,{k:'sg3'})]}]},
{n:6,id:'comp',t:'نموذج فرص تعويض درجات السلوك الإيجابي',ic:'refresh',cat:'التعزيز',b:STU.concat([
{s:'فرص التعويض'},
{t:{k:'rows',cols:['المشكلة السلوكية','نوعها ودرجتها','درجات السلوك المحسومة','فرص التعويض','الدرجات المكتسبة','توقيع الطالب'],n:5,sg:[5]}},
{g:[Object.assign({},PR,{k:'sg3'})]}])},
{n:7,id:'refer',t:'إحالة طالب/طالبة',ic:'arrow',cat:'الإحالة',cls:'سري',sens:1,b:[
{s:'نص الإحالة'},{p:'المكرم الموجه الطلابي/الموجهة الطلابية'},{p:'السلام عليكم ورحمة الله وبركاته'},
{i:'نحيل إليكم الطالب/الطالبة {name|اسم الطالب} بالصف {grade|الصف} ذي المشكلة السلوكية من الدرجة {degree|الدرجة} وهي {problem|المشكلة السلوكية}'},
{a:{k:'desc',l:'',n:2,nolbl:1}},
{p:'يرجى منكم متابعة الطالب/الطالبة ودراسة حالته/حالتها، ووضع الحلول التربوية والعلاجية المناسبة.'},
{g:[{w:'وكيل/وكيلة شؤون الطلبة',n:1,s:1,d:1,st:1,k:'sg1'}]}]},
{n:8,id:'pledge',t:'تعهد سلوكي',ic:'pen',cat:'الالتزام',b:[
{s:'نص التعهد'},
{r:[F('name','أنا الطالب/الطالبة'),F('grade','بالصف')]},{r:[F('day','أنني قمت في يوم'),F('date','الموافق',{t:'d'})]},{r:[F('degree','بمشكلة سلوكية من الدرجة')]},
{a:{k:'problem',l:'وهي',n:2}},
{p:'وأتعهد بعدم تكرار أي مشكلة سلوكية مستقبلا وعلى ذلك جرى التوقيع.'},SIG3()]},
{n:9,id:'notice',t:'إشعار ولي أمر الطالب/الطالبة بمشكلة سلوكية',ic:'mail',cat:'التواصل',cls:'سري',sens:1,b:[
{s:'نص الإشعار'},{p:'السلام عليكم ورحمة الله وبركاته'},
{r:[F('gname','المكرم ولي أمر الطالب/الطالبة'),F('grade','بالصف')]},
{i:'نشعركم بأن الطالب/الطالبة {name|اسم الطالب} قام/قامت بمشكلة سلوكية من الدرجة {degree|الدرجة}'},
{a:{k:'problem',l:'وهي',n:2}},
{s:'الإجراءات المقررة'},{p:'وقد قررت الإجراءات التالية حياله/حيالها وفق ما ورد في قواعد السلوك والمواظبة:'},
{r:[F('p1','1.'),F('p2','2.')]},{r:[F('p3','3.')]},
{p:'لذا يرجى منكم المتابعة والتعاون مع المدرسة بما يسهم في انضباط سلوك ابنكم/ابنتكم.'},
{g:[Object.assign({},PR,{st:1,k:'sg3'})]}]},
{n:10,id:'invite',t:'خطاب دعوة ولي الأمر',ic:'cal',cat:'التواصل',b:[
{s:'نص الدعوة'},{p:'السلام عليكم ورحمة الله وبركاته'},
{r:[F('gname','المكرم ولي أمر الطالب/الطالبة'),F('grade','بالصف')]},
{i:'نأمل منكم الحضور إلى المدرسة في يوم {day|اليوم} الموافق {date|التاريخ} '},
{a:{k:'purpose',l:'لمقابلة مدير/مديرة المدرسة، وذلك بهدف',n:2}},
{p:'شاكرين لكم تعاونكم معنا لتحقيق مصلحة الطالب.'},
{s:'رد ولي الأمر:'},{c:{k:'reply',o:['أقر بالعلم، وسأحضر في الموعد المحدد.','أقر بالعلم، وأرغب بتغيير الموعد (خلال نفس الأسبوع)'],one:1}},
{g:[{w:'ولي الأمر',n:1,s:1,d:1,k:'sg2'},Object.assign({},PR,{st:1,k:'sg3'})]}]},
{n:11,id:'incident',t:'محضر ضبط واقعة',ic:'doc',cat:'الإجراءات',cls:'سري',sens:1,b:[
{s:'بيانات الواقعة'},{r:[F('name','اسم الطالب/الطالبة'),F('stage','المرحلة')]},{r:[F('problem','المشكلة السلوكية'),F('grade','الصف')]},{r:[F('place','مكان ضبط الواقعة'),F('degree','درجتها')]},
{c:{k:'kind',l:'نوع المشاهدة المضبوطة:',o:['صور','مقاطع فيديو','محادثات','أخرى']}},
{p:'شهود الواقعة:',b:1},
{t:{k:'wit',cols:['م','الاسم','الوظيفة','العمل المسند إليه','التوقيع'],n:7,m:1,sg:[4],more:1}},
{g:[{w:'الطالب/الطالبة',n:1,s:1,d:1,k:'sg1'},{w:'ولي الأمر',n:1,s:1,d:1,k:'sg2'},Object.assign({},PR,{k:'sg3'})]}]},
{n:12,id:'meet',t:'محضر اجتماع لجنة التوجيه الطلابي بالمدرسة',ic:'users',cat:'اللجنة',b:[
{s:'موضوع الاجتماع'},
{a:{k:'items',l:'عناصر الاجتماع:',n:2}},{a:{k:'pdesc',l:'وصف المشكلة السلوكية:',n:2}},{a:{k:'pclass',l:'تصنيف المشكلة السلوكية درجة ونوعا:',n:2}},
{s:'أعضاء لجنة التوجيه الطلابي'},
{t:{k:'mem',cols:['م','اسم العضو المشارك','الوظيفة','العمل المسند إليه','التوقيع'],n:6,m:1,sg:[4],pre:[['','وكيل/وكيلة المدرسة لشؤون الطلبة','رئيس/رئيسة'],['','وكيل/وكيلة المدرسة للشؤون التعليمية','عضو'],['','الموجه/الموجهة الطلابي/الطلابية','مقرر/مقررة'],['','معلم متميز/معلمة متميزة','عضو'],['','معلم متميز/معلمة متميزة','عضو'],['','معلم متميز/معلمة متميزة','عضو']],fx:[1,2]}},
{pb:1},
{a:{k:'decisions',l:'قرارات اللجنة:',n:6}},
{g:[Object.assign({},PR,{k:'sg3',nost:1})]}]},
{n:13,id:'abuse',t:'نموذج إبلاغ عن حالة إيذاء لمركز البلاغات بوزارة الموارد البشرية والتنمية الاجتماعية',ic:'shield',cat:'الحالات الحرجة',cls:'سري للغاية',sens:2,b:[
{s:'وقت البلاغ'},{r:[F('day','اليوم'),F('hour','الساعة')]},{r:[F('date','التاريخ',{t:'d'})]},
{s:'بيانات الحالة المتعرضة للعنف'},{r:[F('vn','الاسم'),F('va','العمر')]},{r:[F('vms','الحالة الاجتماعية'),F('vg','الجنس')]},{r:[F('vid','رقم السجل المدني'),F('vnat','الجنسية')]},{r:[F('vph','رقم الهاتف'),F('vmob','رقم الجوال')]},{r:[F('vaddr','العنوان')]},
{s:'اسم الجهة المبلغة'},{r:[F('rn','اسم المبلغ'),F('rid','رقم السجل المدني')]},{r:[F('rnat','الجنسية'),F('rph','رقم الهاتف')]},{r:[F('rmob','رقم الجوال'),F('raddr','العنوان')]},
{pb:1},
{s:'ملخص البلاغ'},{a:{k:'sum',l:'ملخص المشكلة:',n:4}},{a:{k:'acts',l:'أبرز الإجراءات المتخذة:',n:4}},
{g:[Object.assign({},PR,{st:1,k:'sg3'})]}]},
{n:14,id:'hirisk',t:'نموذج إبلاغ عن حالة عالية الخطورة',ic:'alert',cat:'الحالات الحرجة',cls:'سري للغاية',sens:2,b:[
{s:'بيانات الحالة'},{r:[F('name','اسم الطالب/الطالبة'),F('grade','الصف الدراسي')]},{r:[F('obs','اسم راصد الحالة'),F('date','تاريخ الرصد',{t:'d'})]},{r:[F('time','وقت الرصد')]},
{a:{k:'desc',l:'وصف الحالة:',n:5}},
{s:'الإجراءات المتخذة مع الحالة:'},
{c:{k:'acts',o:['تبليغ إدارة التعليم.','تبليغ الجهات الأمنية.','تبليغ الحماية من العنف الأسري وحماية الطفل.','تبليغ وزارة الصحة.','التواصل مع الأسرة لإخطارها بوضع الحالة.','عقد اجتماع طارئ للجنة التوجيه الطلابي لدراسة الحالة ووضع خطة لمعالجتها بالتكامل مع الجهات ذات العلاقة.','رفع بلاغ عن الحالة في الأنظمة التقنية الخاصة بالبلاغات.']}},
{g:[Object.assign({},PR,{k:'sg3'})]}]},
{n:15,id:'attex',t:'نموذج إجراءات الغياب بعذر',ic:'clock',cat:'المواظبة',b:[
{s:'بيانات الطالب/الطالبة'},{r:[F('name','اسم الطالب/الطالبة'),F('stage','المرحلة')]},{r:[F('grade','الصف')]},
{s:'محطات المتابعة'},
{t:{k:'st',cols:['عدد أيام الغياب','الإجراء المتخذ','تاريخ الإجراء','توقيع الطالب','توقيع ولي الأمر'],fxr:['٣ أيام','٥ أيام','١٠ أيام'],sg:[3,4]}},
{g:[Object.assign({},PR,{k:'sg3'})]}]},
{n:16,id:'attun',t:'نموذج إجراءات الغياب بدون عذر',ic:'x',cat:'المواظبة',b:[
{s:'بيانات الطالب/الطالبة'},{r:[F('name','اسم الطالب/الطالبة'),F('stage','المرحلة')]},{r:[F('grade','الصف')]},
{s:'محطات المتابعة'},
{t:{k:'st',cols:['عدد أيام الغياب','الإجراء المتخذ','تاريخ الإجراء','توقيع الطالب','توقيع ولي الأمر','عدد درجات المواظبة المحسومة'],fxr:['٣ أيام','٣ أيام متصلة','٥ أيام','١٠ أيام'],sg:[3,4]}},
{g:[Object.assign({},PR,{k:'sg3'})]}]},
{n:17,id:'attpl',t:'تعهد الالتزام بالحضور',ic:'pen',cat:'المواظبة',b:[
{s:'نص التعهد'},
{r:[F('name','أنا الطالب/الطالبة'),F('grade','بالصف')]},
{i:'أنني تغيبت عن الحضور للمدرسة بدون عذر لمدة (أيام) {days|عدد الأيام} بتاريخ {date|التاريخ}'},
{p:'وأتعهد بالالتزام بالخطة التربوية والعلاجية المقدمة لتحسين الحضور، وعلى ذلك جرى التوقيع.'},SIG3()]}
];
const FM=n=>FORMS.find(f=>f.n===n);

/* ---------- مولّد صفحات النماذج ---------- */
const GRN='#0B6B4F';
const fdate=g=>g?(gf(g)+(hj(g)?' — '+hj(g):'')):'';
function fval(spec,d,f){const v=d[f.k];if(v==null||v==='')return'';return f.t==='d'?E(fdate(v)):E(v)}
function fhdr(spec){const lg=(typeof LOGO==='string'&&LOGO)?'<img class="bf-lg" src="'+LOGO+'" alt="">':'';
return'<div class="bf-hd"><div class="bf-cl">'+(spec.cls?'<span class="bf-cls'+(spec.sens===2?' x':'')+'">'+E(spec.cls)+'</span>':'')+'</div><div class="bf-lgw">'+lg+'</div><div class="bf-mt"><b>المملكة العربية السعودية</b><span>وزارة التعليم</span><span>'+E(S.dept||'')+'</span><span>'+E(S.school||'')+'</span></div></div>'+
'<div class="bf-tt"><h1>'+E(spec.t)+'</h1><small>نموذج رقم '+A(spec.n)+' — قواعد السلوك والمواظبة</small></div>'}
const fld=(spec,d,f)=>'<div class="bf-f"><b>'+E(f.l)+':</b><i>'+fval(spec,d,f)+'</i></div>';
function inlRaw(d,txt){return'<div class="bf-i">'+txt.split(/(\{[a-z0-9]+\|[^}]*\})/i).map(p=>{const m=p.match(/^\{([a-z0-9]+)\|/i);return m?'<i class="bf-iv">'+(d[m[1]]!=null&&d[m[1]]!==''?(m[1]==='date'?E(fdate(d[m[1]])):E(d[m[1]])):'')+'</i>':E(p)}).join('')+'</div>'}
function tbl(spec,d,t){const rows=d[t.k]||[];let n=t.n||(t.fxr?t.fxr.length:0);const cnt=Math.max(n,rows.length);
const hd='<tr>'+t.cols.map(c=>'<th>'+E(c)+'</th>').join('')+'</tr>';let body='';
for(let i=0;i<cnt;i++){const r=rows[i]||[];body+='<tr>'+t.cols.map((c,j)=>{
 if(t.m&&j===0)return'<td class="c">'+A(i+1)+'</td>';
 if(t.fxr&&j===0)return'<td class="c b">'+E(t.fxr[i]||'')+'</td>';
 if(t.pre&&(j===2||j===3)&&t.pre[i])return'<td>'+E(t.pre[i][j-1])+'</td>';
 if(t.sg&&t.sg.includes(j))return'<td></td>';
 return'<td>'+E(r[j]==null?'':r[j])+'</td>'}).join('')+'</tr>'}
return'<table class="bf-t">'+hd+body+'</table>'}
function sigs(spec,d,items){return'<div class="bf-gs" style="grid-template-columns:repeat('+Math.min(3,items.length)+',1fr)">'+items.map(g=>{const nm=g.pr?(S.principal||''):(d[g.k+'n']||'');
return'<div class="bf-g'+(g.wide?' wide':'')+'"><b>'+E(g.w)+'</b>'+(g.n||g.pr?'<div class="bf-gl"><span>الاسم:</span><i>'+E(nm)+'</i></div>':'')+(g.s?'<div class="bf-gl"><span>التوقيع:</span><i></i></div>':'')+(g.d||g.pr?'<div class="bf-gl"><span>التاريخ:</span><i>'+(d[g.k+'d']?E(fdate(d[g.k+'d'])):'')+'</i></div>':'')+(g.st?'<div class="bf-stamp">الختم</div>':'')+'</div>'}).join('')+'</div>'}
function itemHTML(spec,d,it){
if(it.s)return'<div class="bf-s">'+E(it.s)+'</div>';
if(it.p)return'<p class="bf-p'+(it.b?' b':'')+'">'+E(it.p)+'</p>';
if(it.note)return'<div class="bf-n">'+it.note.map((x,i)=>'<div'+(i?'':' class="b"')+'>'+E(x)+'</div>').join('')+'</div>';
if(it.r)return'<div class="bf-r" style="grid-template-columns:repeat(2,1fr)">'+it.r.map(f=>fld(spec,d,f)).join('')+'</div>';
if(it.i)return inlRaw(d,it.i);
if(it.a){const a=it.a;return'<div class="bf-a">'+(a.nolbl?'':'<b>'+E(a.l)+'</b>')+'<div class="bf-ab" style="min-height:'+(a.n*30)+'px">'+(d[a.k]?'<span>'+E(d[a.k])+'</span>':'')+'</div></div>'}
if(it.c){const c=it.c,cur=d[c.k]||(c.one?'':[]);return'<div class="bf-c">'+(c.l?'<b>'+E(c.l)+'</b>':'')+c.o.map(o=>{const on=c.one?cur===o:(cur||[]).includes(o);return'<div class="bf-ck"><span class="bx'+(on?' on':'')+'">'+(on?'✓':'')+'</span>'+E(o)+'</div>'}).join('')+'</div>'}
if(it.t)return tbl(spec,d,it.t);
if(it.g)return sigs(spec,d,it.g);
return''}
function formPages(spec,d){d=d||{};const pages=[[]];spec.b.forEach(it=>{if(it.pb)pages.push([]);else pages[pages.length-1].push(itemHTML(spec,d,it))});
return pages.map((p,i)=>'<div class="bf'+(spec.ls?' ls':'')+'">'+fhdr(spec)+p.join('')+'</div>')}

/* ---------- أدوات الواجهة ---------- */
const ico=d=>'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';
const IC={check:'<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.8 2.8L16.5 9"/>',award:'<circle cx="12" cy="9" r="5.5"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',refresh:'<path d="M20 11a8 8 0 10-2.3 5.7M20 4v7h-7"/>',arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',pen:'<path d="M4 20l1-4L17 4l3 3L8 19z"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',doc:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h7M9 17h7"/>',users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-5.5 6-5.5s6 2 6 5.5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14.6c2.8 0 5 1.6 5 4.4"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',alert:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',x:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',chart:'<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',plus:'<path d="M12 5v14M5 12h14"/>',home:'<path d="M3 11l9-7 9 7v9H3zM9 20v-6h6v6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',bell:'<path d="M6 17V11a6 6 0 1112 0v6l2 2H4zM10 21h4"/>',arch:'<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10h14V9M10 13h4"/>',up:'<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>'};
const IX=n=>ico(IC[n]||IC.doc);
const V={tab:'dash',pv:null,ed:null,sid:'',fn:0,q:'',fl:{year:'',term:'',grade:'',cls:'',from:'',to:''},rp:'daily',step:0,cal:'',attDate:null,attCls:'',busy:0,imp:null,mob:0};
const VIEW={},ACT={};
const TABS=[['dash','لوحة القيادة','chart'],['stu','الملف السلوكي للطالب','user'],['commit','الالتزام المدرسي','check'],['cases','رصد المشكلات السلوكية','list'],['pos','تعزيز السلوك الإيجابي','award'],['plans','خطط تعديل السلوك','target'],['att','المواظبة والغياب','clock'],['comm','التواصل مع أولياء الأمور','mail'],['refs','الإحالات الطلابية','arrow'],['cmt','لجنة التوجيه الطلابي','users'],['restr','الحالات عالية الخطورة والبلاغات','shield'],['forms','مركز النماذج','doc'],['rep','التقارير والإحصائيات','chart'],['arch','الأرشيف والشواهد','arch'],['alr','التنبيهات والمتابعة','bell'],['set','الإعدادات','gear']];
const B=(a,t,c,d)=>'<button type="button" class="bh-b '+(c||'')+'" data-a="'+a+'"'+(d?' '+d:'')+'>'+t+'</button>';
const empty=(t,m,btn)=>'<div class="bh-emp"><div class="bh-ei">'+IX('doc')+'</div><b>'+t+'</b><p>'+m+'</p>'+(btn||'')+'</div>';
const skel=()=>'<div class="bh-sk"><i></i><i></i><i></i><i></i></div>';
const opt=(arr,cur,ph)=>(ph!=null?'<option value="">'+E(ph)+'</option>':'')+arr.map(o=>{const v=Array.isArray(o)?o[0]:o,l=Array.isArray(o)?o[1]:o;return'<option value="'+E(v)+'"'+(String(cur)===String(v)?' selected':'')+'>'+E(l)+'</option>'}).join('');
const sOpts=cur=>opt(D.students.map(s=>[s.id,s.name+' — '+s.grade+' / '+s.cls]),cur,'— اختر الطالب —');
const demoTag=()=>D.demo?'<span class="bh-tag w">بيانات تجريبية اصطناعية</span>':'';
const warnBox=()=>'<div class="bh-warn">'+IX('shield')+'<div><b>وضع التجربة الآمن:</b> لا يوجد في هذه المنظومة خادم يفرض الصلاحيات ويحمي بيانات الطلاب، لذلك لا يُحفظ أي سجل طلاب: كل ما تدخله يبقى في ذاكرة الصفحة فقط ويُمحى عند إغلاقها أو تحديثها. <b>لا تُدخل بيانات طلاب حقيقية</b> ولا أرقام سجل مدني. نماذج الإبلاغ (١٣ و١٤) للطباعة الفارغة فقط.</div></div>';
function shell(){
const tabs=TABS.filter(t=>!V.q||nz(t[1]).includes(nz(V.q)));
return'<div class="bh-hero"><div class="bh-row"><div class="bh-sp"><h2>السلوك والمواظبة</h2><p>رصد وتوثيق ومعالجة وتحفيز ومتابعة وتحليل — وفق قواعد السلوك والمواظبة.</p></div>'+demoTag()+'</div></div>'+
'<div class="bh-search"><input type="search" data-q="1" data-keep="q" placeholder="ابحث عن خدمة أو نموذج…" value="'+E(V.q)+'" aria-label="بحث"></div>'+
'<nav class="bh-nav" aria-label="أقسام السلوك والمواظبة">'+tabs.map(t=>'<button type="button" data-a="tab" data-t="'+t[0]+'" class="'+(V.tab===t[0]&&!V.ed&&!V.pv?'on':'')+'">'+ico(IC[t[2]])+'<span>'+t[1]+'</span></button>').join('')+'</nav>'+
(V.q?qres():'')+(V.busy?skel():(V.pv?pvView():V.ed?edView():(VIEW[V.tab]?VIEW[V.tab]():'')))}
function qres(){const q=nz(V.q),fs=FORMS.filter(f=>nz(f.t).includes(q)||String(f.n)===q);if(!fs.length)return'';return'<div class="bh-card"><h3>نماذج مطابقة</h3><div class="bh-chips">'+fs.map(f=>'<button type="button" class="bh-chip" data-a="newf" data-n="'+f.n+'">'+A(f.n)+' — '+E(f.t)+'</button>').join('')+'</div></div>'}
function draw(keepScroll){const b=$('behBody');if(!b)return;const y=window.scrollY;let h;try{h=shell()}catch(e){console.error(e);h='<div class="bh-warn">تعذّر عرض هذا القسم: '+E(e.message)+'</div>'}
const ae=document.activeElement,id=ae&&ae.getAttribute&&ae.getAttribute('data-keep');b.innerHTML=h;if(id){const n=b.querySelector('[data-keep="'+id+'"]');if(n){n.focus();try{n.setSelectionRange(n.value.length,n.value.length)}catch(e){}}}
window.scrollTo(0,keepScroll===false?0:y);afterDraw()}
const go=(t)=>{if(V.ed&&V.ed.dirty&&!confirm('لديك تعديلات غير محفوظة (ستُفقد). هل تريد الخروج؟'))return;V.tab=t;V.ed=null;V.pv=null;V.step=0;V.busy=1;draw(false);setTimeout(()=>{V.busy=0;draw(false)},160)};
/* ---------- الحسابات ---------- */
const yf=()=>true;
const caseRows=()=>D.cases.filter(c=>fOK(c));
function fOK(x){const f=V.fl;if(f.term&&x.term&&x.term!==f.term)return false;if(f.from&&x.date&&x.date<f.from)return false;if(f.to&&x.date&&x.date>f.to)return false;const s=stu(x.sid);if(f.grade&&s&&s.grade!==f.grade)return false;if(f.cls&&s&&s.cls!==f.cls)return false;return true}
const absOf=sid=>D.att.filter(a=>a.sid===sid&&(a.st==='e'||a.st==='u'));
function absCount(sid,kind){return D.att.filter(a=>a.sid===sid&&a.st===kind).length}
function consec(sid){const ds=D.att.filter(a=>a.sid===sid&&a.st==='u').map(a=>a.date).sort();let best=0,run=0,prev=null;ds.forEach(d=>{run=prev&&addDays(prev,1)===d?run+1:(prev&&new Date(d+'T12:00:00').getDay()===0&&addDays(prev,2)===d?run+1:1);if(run>best)best=run;prev=d});return best}
const ST_E=[3,5,10],ST_U=[3,'3c',5,10];
function stationAlerts(){const o=[];D.students.forEach(s=>{const e=absCount(s.id,'e'),u=absCount(s.id,'u'),c=consec(s.id);
ST_E.forEach(n=>{if(e>=n&&!D.stations.find(x=>x.sid===s.id&&x.k==='e'+n))o.push({sid:s.id,k:'e'+n,f:15,t:'غياب بعذر بلغ '+A(n)+' أيام',n:e})});
ST_U.forEach(n=>{const m=n==='3c';const hit=m?c>=3:u>=n;const key='u'+n;if(hit&&!D.stations.find(x=>x.sid===s.id&&x.k===key))o.push({sid:s.id,k:key,f:16,t:'غياب بدون عذر: '+(m?'٣ أيام متصلة':A(n)+' أيام'),n:u})})});return o}
function K(){const T=D.students.length,att=D.att.length,pr=D.att.filter(a=>a.st==='p').length,ex=D.att.filter(a=>a.st==='e').length,un=D.att.filter(a=>a.st==='u').length,lt=D.att.filter(a=>a.st==='l').length;
const cs=D.cases,open=cs.filter(c=>c.st!=='مغلقة'),clo=cs.filter(c=>c.st==='مغلقة'),pl=D.recs.filter(r=>r.f===3),plD=pl.filter(r=>r.st==='مكتملة'),pos=D.pos||[],posOk=pos.filter(p=>p.st==='معتمد');
const sum=t=>D.tx.filter(x=>x.type===t).reduce((a,b)=>a+(+b.pts||0),0);
const cm=D.recs.filter(r=>r.f===1),cmOk=cm.filter(r=>r.st==='مكتمل'||r.st==='مؤرشف');
const al=alertsAll(),late=al.filter(a=>a.late);
return{T,att,pr,ex,un,lt,cs,open,clo,pl,plD,pos,posOk,earn:sum('earn'),ded:sum('deduct'),comp:sum('comp'),cm,cmOk,al,late}}

/* ---------- الرسوم ---------- */
const COL=['#0B6B4F','#1E8E7E','#C98A1B','#C0392B','#15445A','#6B7FD1'];
function hbars(rows,unit){if(!rows.length)return'<div class="bh-mut">لا بيانات.</div>';const mx=Math.max.apply(null,rows.map(r=>r[1]).concat([1]));return rows.map(r=>'<div class="bh-hb"><span>'+E(r[0])+'</span><div><i style="width:'+Math.max(r[1]?3:0,r[1]/mx*100)+'%"></i></div><b>'+A(r[1])+(unit||'')+'</b></div>').join('')}
function cols(labels,vals,max,col){const W=340,H=140,n=vals.length;if(!n)return'<div class="bh-mut">لا بيانات.</div>';const mx=max||Math.max.apply(null,vals.concat([1])),bw=Math.min(22,(W-10)/n-4);let g='';vals.forEach((v,i)=>{const h=v?Math.max(3,v/mx*92):2,x=W-((W-6)/n)*(i+.5)-bw/2;g+='<rect x="'+x.toFixed(1)+'" y="'+(108-h)+'" width="'+bw+'" height="'+h+'" rx="3" fill="'+(v?(col||COL[0]):'#DCE6E4')+'"/>'+(v?'<text x="'+(x+bw/2).toFixed(1)+'" y="'+(104-h)+'" text-anchor="middle" font-size="9" font-weight="700" fill="#15445A">'+A(Math.round(v*10)/10)+'</text>':'')+(n<=16||i%2===0?'<text x="'+(x+bw/2).toFixed(1)+'" y="124" text-anchor="middle" font-size="8" fill="#4F6B77">'+E(labels[i]||'')+'</text>':'')});
return'<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img"><line x1="0" x2="'+W+'" y1="108" y2="108" stroke="#9DB1AB"/>'+g+'</svg>'}
function donut(parts){const tot=parts.reduce((a,b)=>a+b[1],0);if(!tot)return'<div class="bh-mut">لا بيانات.</div>';const R=44,pt=a=>(60+R*Math.cos(a)).toFixed(2)+' '+(60+R*Math.sin(a)).toFixed(2);let a0=-Math.PI/2,g='';const ps=parts.filter(p=>p[1]>0);
ps.forEach((p,i)=>{if(ps.length===1){g+='<circle cx="60" cy="60" r="'+R+'" fill="none" stroke="'+COL[i]+'" stroke-width="15"/>';return}const a1=a0+p[1]/tot*2*Math.PI;g+='<path d="M'+pt(a0)+' A'+R+' '+R+' 0 '+((a1-a0)>Math.PI?1:0)+' 1 '+pt(a1)+'" fill="none" stroke="'+COL[i%6]+'" stroke-width="15"/>';a0=a1});
return'<div class="bh-dn"><svg viewBox="0 0 120 120" width="130" height="130"><circle cx="60" cy="60" r="'+R+'" fill="none" stroke="#E9F0EE" stroke-width="15"/>'+g+'<text x="60" y="66" text-anchor="middle" font-size="20" font-weight="800" fill="#15445A">'+A(tot)+'</text></svg><div>'+ps.map((p,i)=>'<div class="bh-lg"><i style="background:'+COL[i%6]+'"></i>'+E(p[0])+' ('+A(p[1])+')</div>').join('')+'</div></div>'}
function line(vals,labels){const W=340,H=130,n=vals.length;if(n<2)return'<div class="bh-mut">يلزم نقطتان على الأقل.</div>';const mx=Math.max.apply(null,vals.concat([1]));const p=vals.map((v,i)=>[W-10-(W-20)*i/(n-1),104-v/mx*86]);let d='M'+p.map(x=>x[0].toFixed(1)+' '+x[1].toFixed(1)).join(' L');
return'<svg viewBox="0 0 '+W+' '+H+'" width="100%"><line x1="0" x2="'+W+'" y1="104" y2="104" stroke="#9DB1AB"/><path d="'+d+'" fill="none" stroke="'+COL[1]+'" stroke-width="2.2"/>'+p.map((x,i)=>'<circle cx="'+x[0].toFixed(1)+'" cy="'+x[1].toFixed(1)+'" r="3" fill="'+COL[0]+'"/><text x="'+x[0].toFixed(1)+'" y="'+(x[1]-7).toFixed(1)+'" text-anchor="middle" font-size="8.5" fill="#15445A">'+A(vals[i])+'</text>'+(labels?'<text x="'+x[0].toFixed(1)+'" y="120" text-anchor="middle" font-size="8" fill="#4F6B77">'+E(labels[i]||'')+'</text>':'')).join('')+'</svg>'}
/* ---------- لوحة القيادة ---------- */
const QS=[['رصد مشكلة سلوكية','list','cases'],['رصد سلوك متميز','award','pos'],['تسجيل غياب','clock','att'],['إنشاء تعهد','pen','newf8'],['إشعار ولي أمر','mail','newf9'],['إنشاء خطة تعديل سلوك','target','newf3'],['إنشاء إحالة','arrow','newf7'],['إنشاء نموذج','doc','forms']];
VIEW.dash=function(){const k=K();const quick='<div class="bh-q">'+QS.map(q=>'<button type="button" data-a="'+(q[2].startsWith('newf')?'newf':'tab')+'" data-t="'+q[2]+'" data-n="'+q[2].replace('newf','')+'">'+ico(IC[q[1]])+'<span>'+q[0]+'</span></button>').join('')+'</div>';
if(!D.students.length)return warnBox()+quick+empty('لا توجد بيانات بعد','لن تُعرض أرقام افتراضية على أنها حقيقية. يمكنك تحميل بيانات تجريبية اصطناعية لتجربة القسم، أو إضافة طلاب من «الإعدادات».','<div class="bh-row" style="justify-content:center">'+B('demo','تحميل بيانات تجريبية اصطناعية')+B('tab','الإعدادات','s','data-t="set"')+'</div>');
const kp=(l,v,s,c)=>'<div class="bh-k'+(c?' '+c:'')+'"><small>'+l+'</small><b>'+v+'</b><i>'+(s||'')+'</i></div>';
const days=[];for(let i=13;i>=0;i--)days.push(addDays(today(),-i));
const dayVals=days.map(d=>{const r=D.att.filter(a=>a.date===d);return r.length?Math.round(r.filter(a=>a.st==='p'||a.st==='l').length*1000/r.length)/10:0});
const byType={},byDeg={},byCls={};D.cases.forEach(c=>{byType[c.type||'غير محدد']=(byType[c.type||'غير محدد']||0)+1;byDeg[c.degree||'غير محددة']=(byDeg[c.degree||'غير محددة']||0)+1;const s=stu(c.sid);const kk=s?s.grade+' / '+s.cls:'—';byCls[kk]=(byCls[kk]||0)+1});
const wk={};(D.pos||[]).forEach(p=>{const d=new Date(p.date+'T12:00:00');d.setDate(d.getDate()-d.getDay());const kk=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');wk[kk]=(wk[kk]||0)+1});const wks=Object.keys(wk).sort();
const pe=D.recs.filter(r=>r.f===3).map(r=>{const a=(r.d.m1||[]).map(x=>+L2(x[3])||0),b=(r.d.m2||[]).map(x=>+L2(x[3])||0),av=x=>x.length?x.reduce((p,c)=>p+c,0)/x.length:0;return{n:(stu(r.sid)||{}).name||'—',a:av(a),b:av(b),ok:a.length&&b.length}}).filter(x=>x.ok);
const byTerm={};D.cases.forEach(c=>{byTerm[c.term||'—']=(byTerm[c.term||'—']||0)+1});
return warnBox()+quick+'<div class="bh-kp">'+kp('إجمالي الطلاب',A(k.T))+kp('نسبة الحضور',k.att?fp(pct(k.pr+k.lt,k.att)):'—',A(k.att)+' سجل حضور')+kp('الغياب بعذر',k.att?fp(pct(k.ex,k.att)):'—')+kp('الغياب بدون عذر',k.att?fp(pct(k.un,k.att)):'—','','r')+kp('التأخر الصباحي',A(k.lt),'حالة')+kp('المشكلات السلوكية',A(k.cs.length),'','w')+kp('قيد المتابعة',A(k.open.length))+kp('الحالات المغلقة',A(k.clo.length))+kp('خطط تعديل السلوك',A(k.pl.length),A(k.plD.length)+' مكتملة')+kp('ممارسات متميزة',A(k.posOk.length),'معتمدة')+kp('الدرجات المكتسبة',D.tx.length||CFG0.scoring?A(k.earn):'—',CFG0.scoring?'':'غير مفعّل: بانتظار دليل القواعد')+kp('الدرجات المحسومة',CFG0.scoring?A(k.ded):'—','','r')+kp('الدرجات المعوّضة',CFG0.scoring?A(k.comp):'—')+kp('اكتمال الالتزام المدرسي',k.T?fp(pct(k.cmOk.length,k.T)):'—',A(k.cmOk.length)+' من '+A(k.T))+kp('إجراءات متأخرة',A(k.late.length),'','r')+'</div>'+
'<div class="bh-two"><div class="bh-card"><h3>المواظبة اليومية — نسبة الحضور (آخر ١٤ يومًا)</h3>'+cols(days.map(d=>L2(gf(d)).split(' ')[0]),dayVals,100)+'</div><div class="bh-card"><h3>توزيع المشكلات حسب النوع</h3>'+hbars(Object.entries(byType))+'</div>'+
'<div class="bh-card"><h3>توزيع المشكلات حسب الدرجة</h3>'+donut(Object.entries(byDeg))+'</div><div class="bh-card"><h3>مقارنة الانضباط بين الصفوف (عدد المشكلات)</h3>'+hbars(Object.entries(byCls))+'</div>'+
'<div class="bh-card"><h3>تطور السلوك الإيجابي (أسبوعيًا)</h3>'+(wks.length>1?line(wks.map(w=>wk[w]),wks.map(w=>L2(gf(w)).split(' ').slice(0,2).join(' '))):'<div class="bh-mut">يلزم أسبوعان فأكثر من الرصد.</div>')+'</div><div class="bh-card"><h3>أثر خطط تعديل السلوك (متوسط التكرار قبل وبعد)</h3>'+(pe.length?pe.map(x=>'<div class="bh-cmp"><b>'+E(x.n)+'</b><div><span>قبل</span><i style="width:'+Math.max(3,x.a/Math.max(x.a,x.b,1)*100)+'%"></i><em>'+A(Math.round(x.a*10)/10)+'</em></div><div><span>بعد</span><i class="g" style="width:'+Math.max(3,x.b/Math.max(x.a,x.b,1)*100)+'%"></i><em>'+A(Math.round(x.b*10)/10)+'</em></div></div>').join(''):'<div class="bh-mut">تظهر عند إدخال جدولي القياس والتقييم في الخطة.</div>')+'</div>'+
'<div class="bh-card"><h3>مقارنة المؤشرات بين الفصول الدراسية (المشكلات)</h3>'+hbars(Object.entries(byTerm))+'</div></div>'};
/* ---------- الملف السلوكي ---------- */
VIEW.stu=function(){const s=stu(V.sid);let body='';
if(!D.students.length)return warnBox()+empty('لا يوجد طلاب','أضف طلابًا من «الإعدادات» أو حمّل بيانات تجريبية.',B('demo','تحميل بيانات تجريبية اصطناعية'));
if(s){const cs=D.cases.filter(c=>c.sid===s.id),rc=D.recs.filter(r=>r.sid===s.id),ps=(D.pos||[]).filter(p=>p.sid===s.id),ab=D.att.filter(a=>a.sid===s.id&&a.st!=='p'),R=PM().restr;
const tl=[];cs.forEach(c=>tl.push({d:c.date,t:'مشكلة سلوكية: '+c.problem,s:(c.degree||'')+' — '+c.st,k:'c'}));ps.forEach(p=>tl.push({d:p.date,t:'سلوك متميز: '+p.topic,s:p.st,k:'p'}));ab.forEach(a=>tl.push({d:a.date,t:'غياب/تأخر: '+({e:'بعذر',u:'بدون عذر',l:'تأخر'}[a.st]),s:'',k:'a'}));
rc.filter(r=>!FM(r.f).sens||R).forEach(r=>tl.push({d:r.d.date||r.d.sg3d||r.ts.slice(0,10),t:'نموذج '+A(r.f)+' — '+FM(r.f).t,s:r.st,k:'f',id:r.id}));tl.sort((a,b)=>(b.d||'').localeCompare(a.d||''));
const hid=rc.filter(r=>FM(r.f).sens).length;
body='<div class="bh-card"><div class="bh-row"><div class="bh-sp"><h3 style="margin:0">'+E(s.name)+'</h3><div class="bh-mut">'+E(s.stage)+' — '+E(s.grade)+' / '+E(s.cls)+' — رقم تعريفي داخلي: '+E(s.code)+'</div></div>'+(s.demo?'<span class="bh-tag w">تجريبي</span>':'')+'</div></div>'+
'<div class="bh-kp"><div class="bh-k"><small>غياب بعذر</small><b>'+A(absCount(s.id,'e'))+'</b></div><div class="bh-k r"><small>غياب بدون عذر</small><b>'+A(absCount(s.id,'u'))+'</b></div><div class="bh-k"><small>تأخر</small><b>'+A(absCount(s.id,'l'))+'</b></div><div class="bh-k w"><small>مشكلات سلوكية</small><b>'+A(cs.length)+'</b></div><div class="bh-k"><small>ممارسات متميزة</small><b>'+A(ps.length)+'</b></div></div>'+
'<div class="bh-card"><h3>إنشاء نموذج من ملف الطالب (تُعبّأ البيانات المشتركة تلقائيًا)</h3><div class="bh-chips">'+FORMS.filter(f=>!f.sens||f.sens<2).map(f=>'<button type="button" class="bh-chip" data-a="newf" data-n="'+f.n+'" data-s="'+s.id+'">'+A(f.n)+' — '+E(f.t)+'</button>').join('')+'</div></div>'+
'<div class="bh-card"><h3>التسلسل الزمني</h3>'+(tl.length?'<div class="bh-tl">'+tl.map(x=>'<div class="bh-ti '+x.k+'"><i></i><div><b>'+E(x.t)+'</b><small>'+(x.d?E(gf(x.d)):'')+(x.s?' — '+E(x.s):'')+'</small>'+(x.id?' '+B('open','فتح','s','data-id="'+x.id+'"'):'')+'</div></div>').join('')+'</div>':'<div class="bh-mut">لا سجلات لهذا الطالب بعد.</div>')+(hid&&!R?'<div class="bh-note">توجد سجلات سرية مرتبطة بالطالب لا تظهر في الملف العام إلا للمخوّلين.</div>':'')+'</div>'+evCard('s:'+s.id,'شواهد ومرفقات الطالب')}
return'<div class="bh-card"><div class="bh-f"><label class="bh-full">اختر الطالب<select data-v="sid">'+sOpts(V.sid)+'</select></label></div></div>'+body};

/* ---------- الشواهد (في الذاكرة فقط) ---------- */
function evCard(key,title){const L=D.ev[key]||[];return'<div class="bh-card"><h3>'+E(title||'الشواهد والمرفقات')+'</h3><label class="bh-drop" data-drop="'+E(key)+'">'+IX('up')+' اسحب الملفات هنا أو اضغط للاختيار<input type="file" multiple accept="image/*,application/pdf" data-ev="'+E(key)+'" hidden></label><div class="bh-evs">'+(L.length?L.map((x,i)=>'<div class="bh-evi">'+(x.img?'<img src="'+x.url+'" alt="">':'<span>'+IX('doc')+'</span>')+'<small>'+E(x.name)+'</small>'+B('evrm','حذف','s dn','data-k="'+E(key)+'" data-i="'+i+'"')+(x.img?'':' <a href="'+x.url+'" target="_blank" rel="noopener">معاينة</a>')+'</div>').join(''):'<div class="bh-mut">لا مرفقات. تُحفظ في ذاكرة الصفحة فقط ولا تُرفع إلى أي مكان.</div>')+'</div></div>'}
function addFiles(key,files){const ok=[...files].filter(f=>/^image\/|application\/pdf/.test(f.type)&&f.size<=8*1048576);if(ok.length<files.length)toast('تم تجاهل ملفات غير مدعومة أو أكبر من ٨ ميجا.');(D.ev[key]=D.ev[key]||[]);ok.forEach(f=>D.ev[key].push({name:f.name,img:/^image\//.test(f.type),url:URL.createObjectURL(f),ts:Date.now()}));audit('إرفاق شاهد',key);draw()}
/* ---------- الالتزام المدرسي ---------- */
const CST=['لم يصدر','بانتظار التوقيع','مكتمل','مؤرشف'];
const recFor=(f,sid)=>D.recs.find(r=>r.f===f&&r.sid===sid&&r.st!=='مؤرشف'||r.f===f&&r.sid===sid);
VIEW.commit=function(){if(!D.students.length)return warnBox()+empty('لا يوجد طلاب','أضف طلابًا أو حمّل البيانات التجريبية أولًا.',B('demo','تحميل بيانات تجريبية اصطناعية'));
const g=V.fl.grade,c=V.fl.cls,list=D.students.filter(s=>(!g||s.grade===g)&&(!c||s.cls===c));
const st=s=>{const r=D.recs.find(r=>r.f===1&&r.sid===s.id);return r?r.st:'لم يصدر'};
const cnt=n=>list.filter(s=>st(s)===n).length;
return warnBox()+'<div class="bh-card"><h3>الالتزام المدرسي — النموذج ١</h3><div class="bh-f"><label>الصف<select data-fl="grade">'+opt(grades(),g,'الكل')+'</select></label><label>الفصل<select data-fl="cls">'+opt(classes(),c,'الكل')+'</select></label></div>'+
'<div class="bh-row" style="margin-top:8px">'+B('batch','إنشاء نماذج لجميع طلاب القائمة ('+A(list.length)+')')+'</div><div class="bh-kp" style="margin-top:10px">'+CST.map(n=>'<div class="bh-k"><small>'+n+'</small><b>'+A(cnt(n))+'</b></div>').join('')+'</div></div>'+
'<div class="bh-card"><div class="bh-tw"><table class="bh-tb"><tr><th>الطالب</th><th>الصف</th><th>الحالة</th><th></th></tr>'+list.map(s=>{const r=D.recs.find(r=>r.f===1&&r.sid===s.id);return'<tr><td>'+E(s.name)+'</td><td>'+E(s.grade)+' / '+E(s.cls)+'</td><td>'+(r?'<select data-rst="'+r.id+'">'+opt(CST,r.st)+'</select>':'<span class="bh-tag">لم يصدر</span>')+'</td><td>'+(r?B('open','فتح','s','data-id="'+r.id+'"'):B('newf','إنشاء','s','data-n="1" data-s="'+s.id+'"'))+'</td></tr>'}).join('')+'</table></div></div>'};
ACT.batch=()=>{const g=V.fl.grade,c=V.fl.cls;let n=0;D.students.filter(s=>(!g||s.grade===g)&&(!c||s.cls===c)).forEach(s=>{if(!D.recs.find(r=>r.f===1&&r.sid===s.id)){mkRec(1,s.id,{});n++}});audit('إنشاء دفعة التزام',A(n));toast('تم إنشاء '+A(n)+' نموذجًا (بحالة: لم يصدر).');draw()};
/* ---------- السجلات والمحرك ---------- */
function mkRec(f,sid,extra,cid){const s=stu(sid),d=Object.assign(prefill(f,s,cid?cse(cid):null),extra||{});const r={id:uid('r'),f:f,sid:sid||'',cid:cid||'',d:d,x:{},st:f===1?'لم يصدر':'مسودة',ts:new Date().toISOString(),by:WHO(),no:nextNo('ن'+f),demo:s&&s.demo?1:0};D.recs.push(r);audit('إنشاء نموذج '+f,r.no);return r}
function prefill(f,s,c){const d={};if(s){d.name=s.name;d.stage=s.stage;d.grade=s.grade;d.cls=s.cls;d.dob=s.dob||'';d.gname=s.guardian||''}
if(c){d.problem=c.problem;d.degree=c.degree;d.date=c.date;d.place=c.place||'';if(f===8){d.day=dayOf(c.date)}if(f===3){d.pdesc=c.desc||''}if(f===9||f===10){d.p1=(c.actions||[])[0]||'';d.p2=(c.actions||[])[1]||'';d.p3=(c.actions||[])[2]||''}}
if(f===5||f===6){const cs=D.cases.filter(x=>s&&x.sid===s.id);d.rows=cs.map(x=>f===5?[x.problem,(x.type||'')+(x.degree?' — '+x.degree:''),x.date?gf(x.date):'',x.ded?A(x.ded):'',(x.actions||[]).join('، '),'','','']:[x.problem,(x.type||'')+(x.degree?' — '+x.degree:''),x.ded?A(x.ded):'','','',''])}
if(f===17&&s){const u=D.att.filter(a=>a.sid===s.id&&a.st==='u').sort((a,b)=>a.date<b.date?-1:1);d.days=A(u.length);d.date=u.length?u[u.length-1].date:''}
if(f===12){const nm=commitMembers();d.mem=FM(12).b.find(x=>x.t).t.pre.map((p,i)=>['',nm[i]||'','','','']) }
return d}
function commitMembers(){try{const C=window.CMT&&CMT.D();if(!C)return[];const TP=(CMT.TPL||[]).concat(C.customTpl||[]);const c=(C.committees||[]).find(c=>{const t=TP.find(x=>x.id===c.tid);return t&&/توجيه|سلوك|انضباط/.test(t.n||'')});if(!c)return[];return C.committeeMembers.filter(m=>m.cid===c.id).sort((a,b)=>a.ord-b.ord).map(m=>m.name||'')}catch(e){return[]}}
ACT.newf=(el)=>{const n=+el.dataset.n,sid=el.dataset.s||'',cid=el.dataset.c||'';const sp=FM(n);if(!sp)return;
if(sp.sens===2){V.ed=null;V.pv={spec:sp,blank:1};V.tab='forms';draw(false);return}
let r=null;if(cid)r=D.recs.find(x=>x.f===n&&x.cid===cid&&x.st!=='مؤرشف');if(r){toast('يوجد نموذج لهذه الحالة بالفعل — تم فتحه لمنع الازدواجية.');return openRec(r.id)}
if(n===1&&sid){r=D.recs.find(x=>x.f===1&&x.sid===sid);if(r)return openRec(r.id)}r=mkRec(n,sid,null,cid);
openRec(r.id)};
function openRec(id){const r=D.recs.find(x=>x.id===id);if(!r)return;V.ed={id:id,dirty:0};V.step=0;V.mob=0;audit('فتح سجل',r.no);draw(false)}
ACT.open=el=>openRec(el.dataset.id);
ACT.demo=()=>{V.busy=1;draw();setTimeout(()=>{seedDemo();V.busy=0;toast('تم تحميل بيانات اصطناعية للتجربة فقط.');draw()},350)};
VIEW.recs=function(){const n=V.fn,sp=FM(n),L=D.recs.filter(r=>r.f===n&&(!sp.sens||PM().restr));
return'<div class="bh-card"><div class="bh-row"><h3 class="bh-sp" style="margin:0">'+IX(sp.ic)+' سجلات النموذج '+A(n)+' — '+E(sp.t)+'</h3>'+B('newf','إنشاء','','data-n="'+n+'"')+B('tab','رجوع','s','data-t="forms"')+'</div>'+(L.length?'<div class="bh-tw"><table class="bh-tb"><tr><th>الرقم</th><th>الطالب</th><th>الحالة</th><th>التاريخ</th><th></th></tr>'+L.map(r=>'<tr><td>'+E(r.no)+'</td><td>'+E((stu(r.sid)||{}).name||r.d.name||'—')+'</td><td><span class="bh-tag">'+E(r.st)+'</span></td><td>'+E(gf(r.ts.slice(0,10)))+'</td><td class="bh-act">'+B('open','فتح/تعديل','s','data-id="'+r.id+'"')+B('pvrec','معاينة','s','data-id="'+r.id+'"')+(r.st!=='مؤرشف'?B('arc','أرشفة','s','data-id="'+r.id+'"'):'')+'</td></tr>').join('')+'</table></div>':empty('لا سجلات','لم يُنشأ أي نموذج من هذا النوع بعد.'))+'</div>'};
ACT.recs=el=>{V.fn=+el.dataset.n;V.tab='recs';V.ed=null;V.pv=null;draw(false)};
ACT.arc=el=>{const r=D.recs.find(x=>x.id===el.dataset.id);if(!r)return;r.st='مؤرشف';audit('أرشفة',r.no);toast('تمت الأرشفة.');draw()};
ACT.pvrec=el=>{const r=D.recs.find(x=>x.id===el.dataset.id);if(!r)return;V.pv={spec:FM(r.f),d:r.d,name:FM(r.f).t+'-'+r.no};draw(false)};
/* ---------- مركز النماذج ---------- */
VIEW.forms=function(){const cnt=n=>D.recs.filter(r=>r.f===n).length;
return warnBox()+'<div class="bh-card"><h3>مركز النماذج الإلكترونية (١٧ نموذجًا)</h3><div class="bh-mut">النصوص والحقول والجداول مطابقة للملفات الأصلية. اسم المدرسة والإدارة والمدير تُستدعى من إعدادات المنظومة، ولا يُنسخ أي توقيع أو ختم.</div></div><div class="bh-fg">'+FORMS.map(f=>'<div class="bh-fc"><div class="bh-row"><span class="bh-fi">'+IX(f.ic)+'</span><div class="bh-sp"><b>'+A(f.n)+' — '+E(f.t)+'</b><small>'+E(f.cat)+(f.cls?' — <span class="bh-tag r">'+E(f.cls)+'</span>':'')+'</small></div></div><div class="bh-mut">'+(f.sens===2?'للطباعة الفارغة فقط (لا إدخال بيانات في هذا الوضع)':A(cnt(f.n))+' سجلًا محفوظًا في الجلسة')+'</div><div class="bh-row">'+(f.sens===2?'':B('newf','إنشاء','','data-n="'+f.n+'"'))+B('pvblank','معاينة / طباعة فارغ','s','data-n="'+f.n+'"')+(f.sens===2?'':B('recs','السجلات','s','data-n="'+f.n+'"'))+'</div></div>').join('')+'</div>'};
ACT.pvblank=el=>{const sp=FM(+el.dataset.n);V.ed=null;V.pv={spec:sp,blank:1,d:{},name:sp.t+' (فارغ)'};draw(false)};

/* ---------- المحرر والمعاينة ---------- */
const EXTRA={7:[['refno','رقم الإحالة الداخلي'],['rdate','تاريخ الإحالة','d'],['referrer','المسؤول المحيل'],['receipt','حالة الاستلام','s',['لم تُستلم','استُلمت']],['follow','متابعة الإحالة','a'],['result','نتيجة المعالجة','a'],['review','موعد المراجعة','d']],
9:[['cdate','تاريخ التواصل','d'],['cmeth','طريقة التواصل','s',['اتصال هاتفي','رسالة','حضور ولي الأمر','تسليم يدوي']],['receipt','حالة الاستلام','s',['لم يُستلم','استُلم']],['reply','الرد','a']],
10:[['appt','موعد اللقاء','d'],['atime','الوقت'],['confirm','تأكيد الحضور','s',['بانتظار التأكيد','مؤكد','معتذر']],['resched','طلب تغيير الموعد','a'],['attended','حضور ولي الأمر','s',['لم يُوثّق','حضر','لم يحضر']],['outcome','نتيجة اللقاء','a'],['next','موعد المتابعة','d']],
12:[['mdate','تاريخ الاجتماع','d'],['mtime','الوقت'],['mplace','المكان']],
3:[['xact','إجراءات متابعة إضافية (خارج القالب الرسمي)','a'],['fu1','موعد متابعة أول','d'],['fu2','موعد متابعة ثانٍ','d'],['outcome','توثيق نتيجة الخطة','a']],
17:[['cfollow','متابعة الالتزام بالحضور بعد التعهد','a'],['cnext','موعد المراجعة','d']],
11:[['evnote','ملاحظات على الشواهد المحمية','a']]};
const PSTAT=['مسودة','بانتظار المراجعة','معتمد داخليًا','مؤرشف'];
const dis=()=>0;
function inp(k,l,v,o){o=o||{};const t=o.t,id='f'+k;let c;
if(t==='a')c='<textarea data-k="'+k+'" rows="2">'+E(v)+'</textarea>';
else if(t==='s')c='<select data-k="'+k+'">'+opt(o.o||[],v,'—')+'</select>';
else if(k==='grade')c='<select data-k="grade">'+opt(grades(),v,'—')+'</select>';
else if(k==='cls')c='<select data-k="cls">'+opt(classes(),v,'—')+'</select>';
else if(k==='degree'&&lines(CFG0.degrees).length)c='<select data-k="degree">'+opt(lines(CFG0.degrees),v,'—')+'</select>';
else if(k==='problem'&&lines(CFG0.types).length)c='<select data-k="problem">'+opt(lines(CFG0.types),v,'—')+'</select>';
else c='<input data-k="'+k+'" data-keep="'+k+'" type="'+(t==='d'?'date':'text')+'" value="'+E(v)+'"'+(t==='d'?'':' autocomplete="off"')+'>';
return'<label'+(t==='a'?' class="bh-full"':'')+'>'+E(l)+c+(t==='d'&&v?'<em class="bh-hj">'+E(hj(v))+' هـ</em>':'')+'</label>'}
function edGroups(r,spec){const d=r.d,G=[{t:'بيانات عامة',h:''}];let cur=G[0];
const stuSel=(spec.b.some(it=>it.r&&it.r.some(f=>f.k==='name'))||spec.b.some(it=>it.i&&/\{name\|/.test(it.i)))?'<label class="bh-full">اختيار الطالب من القائمة (تعبئة تلقائية)<select data-pick="1">'+sOpts(r.sid)+'</select></label>':'';cur.h+=stuSel;
const seen={};
spec.b.forEach(it=>{if(it.s){cur={t:it.s,h:''};G.push(cur);return}
if(it.r)it.r.forEach(f=>{if(!seen[f.k]){seen[f.k]=1;cur.h+=inp(f.k,f.l,d[f.k]||'',{t:f.t})}});
if(it.i)it.i.replace(/\{([a-z0-9]+)\|([^}]*)\}/gi,(m,k,l)=>{if(!seen[k]){seen[k]=1;cur.h+=inp(k,l,d[k]||'',{t:k==='date'?'d':''})}return''});
if(it.a)cur.h+=inp(it.a.k,it.a.l||'النص',d[it.a.k]||'',{t:'a'});
if(it.c){const c=it.c,v=d[c.k]||(c.one?'':[]);cur.h+='<div class="bh-full"><b>'+E(c.l||'الخيارات')+'</b>'+c.o.map(o=>'<label class="bh-ck"><input type="'+(c.one?'radio':'checkbox')+'" name="ck'+c.k+'" data-ck="'+c.k+'" data-o="'+E(o)+'"'+(c.one?(v===o):(v||[]).includes(o))+'>'.replace(/(\w+)(?=>$)/,'$1')+E(o)+'</label>').join('')+'</div>'}
if(it.t)cur.h+=tblEd(r,it.t);
if(it.g)it.g.forEach(g=>{if(g.n&&!g.pr)cur.h+=inp(g.k+'n','الاسم — '+g.w,d[g.k+'n']||'');if(g.d||g.pr)cur.h+=inp(g.k+'d','التاريخ — '+g.w,d[g.k+'d']||'',{t:'d'})});
if(it.note&&0)cur.h+=''});
return G.filter(g=>g.h)}
function tblEd(r,t){const d=r.d,rows=d[t.k]||[],n=Math.max(t.n||(t.fxr?t.fxr.length:0),rows.length);let h='<div class="bh-full bh-tw"><table class="bh-tb bh-ei2"><tr>'+t.cols.map((c,j)=>t.sg&&t.sg.includes(j)||(t.m&&j===0)?'':'<th>'+E(c)+'</th>').join('')+'<th></th></tr>';
for(let i=0;i<n;i++){h+='<tr>'+t.cols.map((c,j)=>{if(t.sg&&t.sg.includes(j)||(t.m&&j===0))return'';if(t.fxr&&j===0)return'<td><b>'+E(t.fxr[i])+'</b></td>';if(t.pre&&(j===2||j===3)&&t.pre[i])return'<td class="bh-mut">'+E(t.pre[i][j-1])+'</td>';
const v=(rows[i]||[])[j]||'';if(t.sid&&j===1)return'<td><select data-t="'+t.k+'" data-r="'+i+'" data-c="'+j+'">'+opt(D.students.map(s=>[s.name,s.name]),v,'—')+'</select></td>';
const dt=/تاريخ|التاريخ/.test(c)&&!/توقيع/.test(c);return'<td><input data-t="'+t.k+'" data-r="'+i+'" data-c="'+j+'" data-keep="'+t.k+i+'_'+j+'" type="text" value="'+E(v)+'" aria-label="'+E(c)+'"></td>'}).join('')+'<td>'+((t.n&&!t.fxr&&!t.pre)?B('rowrm','×','s dn','data-t="'+t.k+'" data-r="'+i+'"'):'')+'</td></tr>'}
h+='</table>'+((t.n&&!t.fxr&&!t.pre)?B('rowadd','إضافة صف','s','data-t="'+t.k+'"'):'')+'</div>';return h}
function xEd(r){const ex=EXTRA[r.f];if(!ex)return'';let h='<div class="bh-card"><h3>بيانات المتابعة الداخلية <small>(لا تُطبع ضمن النموذج الرسمي)</small></h3><div class="bh-f">'+ex.map(e=>{const k=e[0];return'<label'+(e[2]==='a'?' class="bh-full"':'')+'>'+E(e[1])+(e[2]==='a'?'<textarea data-x="'+k+'" rows="2">'+E(r.x[k]||'')+'</textarea>':e[2]==='s'?'<select data-x="'+k+'">'+opt(e[3],r.x[k],'—')+'</select>':'<input data-x="'+k+'" data-keep="x'+k+'" type="'+(e[2]==='d'?'date':'text')+'" value="'+E(r.x[k]||'')+'">')+'</label>'}).join('')+'</div>'+(r.f===12?decEd(r):'')+'</div>';return h}
function decEd(r){const L=r.x.dec||[];return'<h4>قرارات اللجنة ومتابعة التنفيذ</h4><div class="bh-tw"><table class="bh-tb"><tr><th>القرار</th><th>مسؤول التنفيذ</th><th>المدة المحددة (موعد)</th><th>حالة المتابعة</th><th></th></tr>'+L.map((x,i)=>'<tr><td><input data-dec="'+i+':0" value="'+E(x[0])+'"></td><td><input data-dec="'+i+':1" value="'+E(x[1])+'"></td><td><input type="date" data-dec="'+i+':2" value="'+E(x[2])+'"></td><td><select data-dec="'+i+':3">'+opt(['لم يُنفّذ','قيد التنفيذ','نُفّذ'],x[3])+'</select></td><td>'+B('decrm','×','s dn','data-i="'+i+'"')+'</td></tr>').join('')+'</table></div>'+B('decadd','إضافة قرار','s')}
function edView(){const r=D.recs.find(x=>x.id===V.ed.id);if(!r){V.ed=null;return''}const sp=FM(r.f);
if(sp.sens&&!PM().restr)return'<div class="bh-warn">'+IX('shield')+'<div>هذا النموذج مصنّف «'+E(sp.cls)+'» ولا يتاح إلا للمخوّلين (مدير المدرسة أو وكيل شؤون الطلاب أو الموجه الطلابي).</div></div>'+B('back','رجوع','s');
const G=edGroups(r,sp),plan=r.f===3,stp=plan?Math.min(V.step,G.length-1):0,show=plan?[G[stp]]:G;
const heads=plan?'<div class="bh-steps">'+G.map((g,i)=>'<button type="button" class="'+(i===stp?'on':i<stp?'dn':'')+'" data-a="step" data-i="'+i+'"><i>'+A(i+1)+'</i><span>'+E(g.t.replace(/^[^:]*:/,'')||g.t)+'</span></button>').join('')+'</div>':'';
const fm=r.f===3?'<label>حالة الخطة<select data-st="1">'+opt(PLST,r.st)+'</select></label>':r.f===1?'<label>حالة المتابعة<select data-st="1">'+opt(CST,r.st)+'</select></label>':'<label>الحالة<select data-st="1">'+opt(PSTAT.filter(x=>x!=='معتمد داخليًا'||PM().ap),r.st)+'</select></label>';
const btns=B('save','حفظ مسودة','s')+B('submit','حفظ وإرسال للمراجعة')+B('pvmob','معاينة','s mob')+(PM().ap?B('approve','اعتماد داخلي','g'):'')+B('print','طباعة / تحميل PDF','s')+B('back','رجوع','s');
return warnBox()+'<div class="bh-card"><div class="bh-row"><div class="bh-sp"><h3 style="margin:0">'+IX(sp.ic)+' '+A(sp.n)+' — '+E(sp.t)+'</h3><small class="bh-mut">'+E(r.no)+(sp.cls?' — <span class="bh-tag r">'+E(sp.cls)+'</span>':'')+(V.ed.dirty?' — <b style="color:#C98A1B">تعديلات غير محفوظة</b>':'')+'</small></div>'+fm+'</div><div class="bh-btns">'+btns+'</div><div class="bh-mut">الاعتماد الإلكتروني الداخلي ليس توقيعًا رقميًا موثقًا، ولا يُنسخ أي توقيع أو ختم تلقائيًا؛ تبقى مساحات التوقيع والختم فارغة.</div></div>'+heads+
'<div class="bh-ed'+(V.mob?' mob':'')+'"><div class="bh-edl">'+show.map(g=>'<div class="bh-card"><h3>'+E(g.t)+'</h3><div class="bh-f">'+g.h+'</div></div>').join('')+(plan?'<div class="bh-row">'+(stp>0?B('step','السابق','s','data-i="'+(stp-1)+'"'):'')+(stp<G.length-1?B('step','التالي','','data-i="'+(stp+1)+'"'):'')+'</div>'+planChart(r):'')+xEd(r)+(r.f===2||r.f===6||r.f===11||r.f===3||r.f===16||r.f===15||r.f===17||r.f===5?evCard('r:'+r.id,'شواهد هذا السجل'):'')+'</div><div class="bh-edr">'+sheetBlock(sp,r.d)+'</div></div>'}
function planChart(r){const a=(r.d.m1||[]).map(x=>+L2(x[3])||0).filter(x=>x),b=(r.d.m2||[]).map(x=>+L2(x[3])||0).filter(x=>x);const av=x=>x.length?x.reduce((p,c)=>p+c,0)/x.length:0;if(!a.length&&!b.length)return'';return'<div class="bh-card"><h3>معدل تكرار السلوك قبل الخطة وبعدها</h3>'+cols(['قبل الخطة','بعد الخطة'],[Math.round(av(a)*10)/10,Math.round(av(b)*10)/10],0,COL[1])+'<div class="bh-mut">المقارنة صحيحة عند تساوي فترات الملاحظة في الجدولين.</div></div>'}
function sheetBlock(sp,d){const ls=!!sp.ls,W=ls?1123:794,pages=formPages(sp,d);window.__beh={t:sp.t,sub:'السلوك والمواظبة',per:'',co:S.prep||WHO(),nocv:true};
return'<div id="behBox" style="position:relative;margin:0 auto"><div class="p multi'+(ls?' ls':'')+'" id="behSheet" data-w="'+W+'" style="transform-origin:0 0">'+pgWrapG(pages,S.school||'',(S.principal?'مدير المدرسة: '+S.principal:''))+'</div></div>'}
function pvView(){const pv=V.pv,nm=(pv.name||pv.spec.t).replace(/[\\/:*?"<>|]/g,' ').trim();
let body;if(pv.rp){window.__beh={t:pv.title,sub:'السلوك والمواظبة',per:pv.per||'',co:S.prep||WHO(),nocv:false};let pages;try{pages=repPages(pv)}catch(e){console.error(e);return'<div class="bh-warn">تعذّر بناء التقرير: '+E(e.message)+'</div>'}pv.cur=pages;body='<div id="behBox" style="position:relative;margin:0 auto"><div class="p multi" id="behSheet" data-w="794" style="transform-origin:0 0">'+pgWrapG(pages,'السلوك والمواظبة',(S.principal?'مدير المدرسة: '+S.principal:''))+'</div></div>'}
else if(pv.pages){window.__beh={t:pv.name,sub:'السلوك والمواظبة',per:'',co:S.prep||WHO(),nocv:true};body='<div id="behBox" style="position:relative;margin:0 auto"><div class="p multi" id="behSheet" data-w="794" style="transform-origin:0 0">'+pgWrapG(pv.pages,S.school||'',(S.principal?'مدير المدرسة: '+S.principal:''))+'</div></div>'}
else body=sheetBlock(pv.spec,pv.d||{});
return'<div class="bh-card"><div class="bh-row"><h3 class="bh-sp" style="margin:0">'+E(pv.title||pv.spec.t)+'</h3></div><div class="bh-btns">'+B('pvback','رجوع','s')+B('pvpdf','حفظ PDF / طباعة')+B('pvpng','حفظ PNG','s')+(pv.rp?B('pvxls','Excel','s')+B('pvdoc','Word','s'):'')+'</div><div class="bh-mut" id="behMsg" role="status"></div></div>'+body}
const dlf=(name,mime,txt)=>{const u=URL.createObjectURL(new Blob([txt],{type:mime})),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)};
const pvName=()=>(V.pv.name||V.pv.title||V.pv.spec.t).replace(/[\\/:*?"<>|]/g,' ').trim();
ACT.pvback=()=>{if(V.edKeep){V.ed=V.edKeep;V.edKeep=null}V.pv=null;draw(false)};
ACT.pvpdf=()=>exportPgs($('behSheet'),'pdf',pvName(),'behMsg');
ACT.pvpng=()=>exportPgs($('behSheet'),'png',pvName(),'behMsg');
ACT.pvdoc=()=>{try{dlf(pvName()+'.doc','application/msword',window.__sigDoc?window.__sigDoc(window.LTX.wordDoc(V.pv.cur,V.pv.title)):window.LTX.wordDoc(V.pv.cur,V.pv.title))}catch(e){toast('تعذّر تصدير Word: '+e.message)}};
ACT.print=()=>{const r=D.recs.find(x=>x.id===V.ed.id);audit('طباعة/تصدير',r.no);V.pv={spec:FM(r.f),d:r.d,name:FM(r.f).t+'-'+r.no,back:'ed'};V.edKeep=V.ed;V.ed=null;draw(false)};
ACT.back=()=>{if(V.ed&&V.ed.dirty&&!confirm('لديك تعديلات غير محفوظة (ستُفقد). هل تريد الخروج؟'))return;V.ed=null;V.pv=null;draw(false)};
ACT.save=()=>{V.ed.dirty=0;toast('تم حفظ المسودة في ذاكرة الجلسة فقط — لا يُحفظ شيء بعد إغلاق الصفحة.');draw()};
ACT.submit=()=>{const r=D.recs.find(x=>x.id===V.ed.id);if(r.f!==1)r.st='بانتظار المراجعة';else r.st='بانتظار التوقيع';V.ed.dirty=0;audit('إرسال للمراجعة',r.no);toast('أُرسل للمراجعة (داخل الجلسة).');draw()};
ACT.approve=()=>{const r=D.recs.find(x=>x.id===V.ed.id);if(!PM().ap)return toast('الاعتماد لمدير المدرسة أو وكيل شؤون الطلاب.');r.st=r.f===1?'مكتمل':'معتمد داخليًا';r.ap=WHO();V.ed.dirty=0;audit('اعتماد داخلي',r.no);toast('تم الاعتماد الداخلي (ليس توقيعًا رقميًا موثقًا).');draw()};
ACT.pvmob=()=>{V.mob=V.mob?0:1;draw()};
ACT.step=el=>{V.step=+el.dataset.i;draw(false)};
ACT.rowadd=el=>{const r=D.recs.find(x=>x.id===V.ed.id),k=el.dataset.t;(r.d[k]=r.d[k]||[]).push([]);const spec=FM(r.f),t=spec.b.find(i=>i.t&&i.t.k===k).t;while(r.d[k].length<(t.n||0)&&0)r.d[k].push([]);V.ed.dirty=1;draw()};
ACT.rowrm=el=>{const r=D.recs.find(x=>x.id===V.ed.id),k=el.dataset.t,i=+el.dataset.r;r.d[k]=r.d[k]||[];r.d[k].splice(i,1);V.ed.dirty=1;draw()};
ACT.decadd=()=>{const r=D.recs.find(x=>x.id===V.ed.id);(r.x.dec=r.x.dec||[]).push(['','','','لم يُنفّذ']);draw()};
ACT.decrm=el=>{const r=D.recs.find(x=>x.id===V.ed.id);r.x.dec.splice(+el.dataset.i,1);draw()};
ACT.evrm=el=>{const L=D.ev[el.dataset.k];if(L){try{URL.revokeObjectURL(L[+el.dataset.i].url)}catch(e){}L.splice(+el.dataset.i,1)}draw()};
let pvT=null;function refreshPrev(){clearTimeout(pvT);pvT=setTimeout(()=>{const r=V.ed&&D.recs.find(x=>x.id===V.ed.id);if(!r)return;const w=document.querySelector('.bh-edr');if(!w)return;w.innerHTML=sheetBlock(FM(r.f),r.d);afterDraw()},220)}
function pickStudent(id){const r=D.recs.find(x=>x.id===V.ed.id),s=stu(id);if(!s){r.sid='';return}r.sid=id;Object.assign(r.d,prefill(r.f,s,r.cid?cse(r.cid):null),{});if(r.f===5||r.f===6){}V.ed.dirty=1;draw()}

/* ---------- رصد المشكلات السلوكية ---------- */
const CS=['مرصودة','قيد المتابعة','مغلقة'];
const ruleOf=n=>(CFG0.rules||[]).find(r=>r.n===n);
VIEW.cases=function(){if(!D.students.length)return warnBox()+empty('لا يوجد طلاب','أضف طلابًا أو حمّل البيانات التجريبية أولًا.',B('demo','تحميل بيانات تجريبية اصطناعية'));
const types=lines(CFG0.types),degs=lines(CFG0.degrees),f=V.cf||{};
const form='<div class="bh-card"><h3>رصد مشكلة سلوكية جديدة</h3><div class="bh-f"><label class="bh-full">الطالب<select data-cf="sid">'+sOpts(f.sid)+'</select></label><label>المشكلة السلوكية'+(types.length?'<select data-cf="problem">'+opt(types,f.problem,'— اختر —')+'</select>':'<input data-cf="problem" data-keep="cfp" value="'+E(f.problem||'')+'">')+'</label><label>النوع<input data-cf="type" data-keep="cft" value="'+E(f.type||'')+'"></label><label>الدرجة'+(degs.length?'<select data-cf="degree">'+opt(degs,f.degree,'— اختر —')+'</select>':'<input data-cf="degree" data-keep="cfd" value="'+E(f.degree||'')+'">')+'</label><label>التاريخ<input type="date" data-cf="date" value="'+E(f.date||today())+'"></label><label>المكان<input data-cf="place" data-keep="cfpl" value="'+E(f.place||'')+'"></label><label class="bh-full">وصف المشكلة<textarea data-cf="desc" rows="2">'+E(f.desc||'')+'</textarea></label><label class="bh-full">الإجراء المتخذ<input data-cf="act" data-keep="cfa" value="'+E(f.act||'')+'"></label>'+
(CFG0.scoring&&(CFG0.rules||[]).length?'<label class="bh-full">قاعدة الحسم المعتمدة (بمرجعها)<select data-cf="rule">'+opt((CFG0.rules||[]).map(r=>[r.n,r.n+' — حسم '+A(r.p)+' — '+r.ref]),f.rule,'— دون حسم —')+'</select></label>':'<div class="bh-note bh-full">الحسم غير مفعّل: لم تُدخل قواعد دليل السلوك والمواظبة المعتمد بعد، لذلك لا تُحتسب أي درجة محسومة.</div>')+'</div><div class="bh-btns">'+B('cadd','تسجيل المشكلة')+'</div></div>';
const L=D.cases.filter(fOK);
return warnBox()+form+'<div class="bh-card"><h3>سجل المشكلات ('+A(L.length)+')</h3>'+(L.length?'<div class="bh-tw"><table class="bh-tb"><tr><th>التاريخ</th><th>الطالب</th><th>المشكلة</th><th>الدرجة</th><th>الحالة</th><th>إنشاء نموذج مرتبط</th></tr>'+L.map(c=>{const s=stu(c.sid)||{};return'<tr><td>'+E(gf(c.date))+'</td><td>'+E(s.name)+'</td><td>'+E(c.problem)+'</td><td>'+E(c.degree||'—')+'</td><td><select data-cst="'+c.id+'">'+opt(CS,c.st)+'</select></td><td class="bh-act">'+[9,8,7,3,11,5].map(n=>{const ex=D.recs.find(r=>r.cid===c.id&&r.f===n);return B('newf',(ex?'✓ ':'')+A(n),'s'+(ex?' on':''),'data-n="'+n+'" data-s="'+c.sid+'" data-c="'+c.id+'" title="'+E(FM(n).t)+'"')}).join('')+'</td></tr>'}).join('')+'</table></div><div class="bh-mut">الأرقام: ٩ إشعار ولي الأمر — ٨ تعهد — ٧ إحالة — ٣ خطة تعديل — ١١ محضر ضبط — ٥ سجل المشكلات. لا يُعاد إدخال البيانات المشتركة، ولا يُنشأ نموذج مكرر للحالة نفسها.</div>':empty('لا مشكلات مسجلة','لم تُسجَّل أي مشكلة سلوكية بعد.'))+'</div>'+tobsCard()};
function tobsCard(){const L=D.recs.filter(r=>r.f===4);return'<div class="bh-card"><h3>بوابة رصد المعلم (النموذج ٤)</h3><div class="bh-mut">يرصد المعلم عدة طلاب في سجل واحد ويرسله للمراجعة، ثم يُسجَّل في السجل المركزي دون إعادة إدخال.</div><div class="bh-btns">'+B('newf','رصد جديد','','data-n="4"')+B('recs','عرض السجلات ('+A(L.length)+')','s','data-n="4"')+'</div>'+(L.filter(r=>r.st==='بانتظار المراجعة').map(r=>'<div class="bh-row" style="margin-top:6px"><span class="bh-sp">'+E(r.no)+' — '+E(r.d.subject||'')+' — '+E(r.d.grade||'')+'</span>'+B('reg','مراجعة وتسجيل في السجل المركزي','','data-id="'+r.id+'"')+'</div>').join(''))+'</div>'}
ACT.cadd=()=>{const f=V.cf||{};if(!f.sid||!f.problem)return toast('اختر الطالب واكتب المشكلة السلوكية.');
const dup=D.cases.find(c=>c.sid===f.sid&&c.problem===f.problem&&c.date===(f.date||today()));if(dup)return toast('هذه المشكلة مسجلة لنفس الطالب في اليوم نفسه — لا يُسمح بالازدواج.');
const c={id:uid('c'),sid:f.sid,problem:f.problem,type:f.type||'',degree:f.degree||'',date:f.date||today(),place:f.place||'',desc:f.desc||'',actions:f.act?[f.act]:[],st:'مرصودة',term:CFG0.term,by:WHO(),ded:0,demo:(stu(f.sid)||{}).demo?1:0};
if(CFG0.scoring&&f.rule){const ru=ruleOf(f.rule);if(ru){if(D.tx.find(x=>x.cid===c.id&&x.type==='deduct'))return;c.ded=+ru.p;D.tx.push({id:uid('t'),type:'deduct',pts:+ru.p,reason:ru.n,cid:c.id,date:c.date,by:WHO(),appr:'',ref:ru.ref})}}
D.cases.push(c);audit('تسجيل مشكلة',c.problem);V.cf={};toast('تم تسجيل المشكلة.');draw()};
ACT.reg=el=>{const r=D.recs.find(x=>x.id===el.dataset.id);if(!r)return;let n=0,sk=0;(r.d.rows||[]).forEach(row=>{const s=D.students.find(x=>x.name===row[1]);if(!s||!row[2])return sk++;const date=row[7]?(/^\d{4}-/.test(row[7])?row[7]:today()):today();if(D.cases.find(c=>c.sid===s.id&&c.problem===row[2]&&c.date===date))return sk++;D.cases.push({id:uid('c'),sid:s.id,problem:row[2],type:'',degree:row[3]||'',date:date,place:'',desc:'',actions:row[4]?[row[4]]:[],st:'مرصودة',term:CFG0.term,by:r.by,ded:0,tobs:r.id,demo:s.demo?1:0});n++});r.st='معتمد داخليًا';audit('تسجيل رصد المعلم',r.no);toast('سُجّلت '+A(n)+' مشكلة'+(sk?' وتخطي '+A(sk)+' (مكرر/غير مكتمل).':'.'));draw()};
/* ---------- السلوك الإيجابي ---------- */
VIEW.pos=function(){if(!D.students.length)return warnBox()+empty('لا يوجد طلاب','أضف طلابًا أو حمّل البيانات التجريبية أولًا.',B('demo','تحميل بيانات تجريبية اصطناعية'));const f=V.pf||{};
const L=D.pos;
return warnBox()+'<div class="bh-card"><h3>رصد ممارسة سلوك متميز</h3><div class="bh-f"><label class="bh-full">الطالب<select data-pf="sid">'+sOpts(f.sid)+'</select></label><label>موضوع الممارسة<input data-pf="topic" data-keep="pft" value="'+E(f.topic||'')+'"></label><label>نوع الممارسة<input data-pf="type" data-keep="pfy" value="'+E(f.type||'')+'"></label><label>تاريخ التنفيذ<input type="date" data-pf="date" value="'+E(f.date||today())+'"></label><label>شواهد السلوك المتميز<input data-pf="ev" data-keep="pfe" value="'+E(f.ev||'')+'"></label><label>الدرجة المكتسبة'+(CFG0.scoring?'<input data-pf="pts" inputmode="numeric" value="'+E(f.pts||'')+'">':'<input disabled value="غير مفعّل" title="لا تُحتسب درجة قبل إدخال الدليل المعتمد">')+'</label></div><div class="bh-btns">'+B('padd','تسجيل (بانتظار المراجعة)')+B('newf','طباعة النموذج ٢','s','data-n="2" data-s="'+(f.sid||'')+'"')+'</div></div>'+
'<div class="bh-card"><h3>الممارسات المسجلة ('+A(L.length)+')</h3>'+(L.length?'<div class="bh-tw"><table class="bh-tb"><tr><th>التاريخ</th><th>الطالب</th><th>الموضوع</th><th>النوع</th><th>الدرجة</th><th>الحالة</th><th></th></tr>'+L.map(p=>'<tr><td>'+E(gf(p.date))+'</td><td>'+E((stu(p.sid)||{}).name)+'</td><td>'+E(p.topic)+'</td><td>'+E(p.type||'—')+'</td><td>'+(p.pts?A(p.pts):'—')+'</td><td><span class="bh-tag '+(p.st==='معتمد'?'g':'')+'">'+E(p.st)+'</span></td><td>'+(p.st!=='معتمد'&&PM().ap?B('papp','مراجعة واعتماد','s','data-id="'+p.id+'"'):'')+'</td></tr>').join('')+'</table></div>':empty('لا ممارسات بعد','سجّل أول ممارسة سلوك متميز.'))+'</div>'+
'<div class="bh-card"><h3>فرص تعويض الدرجات (النموذج ٦) وشهادات الشكر</h3><div class="bh-mut">فرص التعويض تُسجَّل من «نموذج ٦» بعد اعتماد القاعدة المنظِّمة؛ لا تُحتسب درجات ما لم يُفعَّل محرك الدرجات من الإعدادات.</div><div class="bh-btns">'+B('newf','نموذج ٦ — فرص التعويض','s','data-n="6" data-s="'+(f.sid||'')+'"')+B('cert','شهادة شكر وتقدير','s')+'</div></div>'};
ACT.padd=()=>{const f=V.pf||{};if(!f.sid||!f.topic)return toast('اختر الطالب واكتب موضوع الممارسة.');const d=f.date||today();if(D.pos.find(p=>p.sid===f.sid&&p.topic===f.topic&&p.date===d))return toast('الممارسة نفسها مسجلة لنفس الطالب في اليوم نفسه — لا تُحتسب مرتين.');
D.pos.push({id:uid('p'),sid:f.sid,topic:f.topic,type:f.type||'',date:d,ev:f.ev||'',pts:CFG0.scoring?(+f.pts||0):0,st:'بانتظار المراجعة',by:WHO(),demo:(stu(f.sid)||{}).demo?1:0});audit('رصد سلوك متميز',f.topic);V.pf={};toast('سُجّلت الممارسة بانتظار المراجعة.');draw()};
ACT.papp=el=>{const p=D.pos.find(x=>x.id===el.dataset.id);if(!p||p.st==='معتمد')return;p.st='معتمد';if(CFG0.scoring&&p.pts&&!D.tx.find(x=>x.pid===p.id)){D.tx.push({id:uid('t'),type:'earn',pts:+p.pts,reason:p.topic,pid:p.id,date:p.date,by:p.by,appr:WHO(),ref:'—'})}audit('اعتماد ممارسة',p.topic);draw()};
ACT.cert=()=>{const f=V.pf||{},s=stu(f.sid);if(!s)return toast('اختر الطالب أولًا من نموذج الرصد.');
const pg='<div class="bf cert"><div class="bf-hd"><div class="bf-cl"></div><div class="bf-lgw">'+((typeof LOGO==='string'&&LOGO)?'<img class="bf-lg" src="'+LOGO+'" alt="">':'')+'</div><div class="bf-mt"><b>المملكة العربية السعودية</b><span>وزارة التعليم</span><span>'+E(S.dept||'')+'</span><span>'+E(S.school||'')+'</span></div></div><div class="bf-tt"><h1>شهادة شكر وتقدير</h1></div><p class="bf-big">تتقدم '+E(S.school||'المدرسة')+' بخالص الشكر والتقدير للطالب/ة</p><p class="bf-big nm">'+E(s.name)+'</p><p class="bf-big">'+E(s.grade)+' — '+E(s.cls)+'</p><p class="bf-big">وذلك لتميزه في السلوك: '+E(f.topic||'………………')+'</p><div class="bf-gs" style="grid-template-columns:1fr 1fr;margin-top:40px"><div class="bf-g"><b>مدير/مديرة المدرسة</b><div class="bf-gl"><span>الاسم:</span><i>'+E(S.principal||'')+'</i></div><div class="bf-gl"><span>التوقيع:</span><i></i></div></div><div class="bf-g"><b>التاريخ</b><div class="bf-gl"><i>'+E(fdate(today()))+'</i></div></div></div></div>';
V.pv={spec:{t:'شهادة شكر وتقدير',n:0,b:[]},pages:[pg],name:'شهادة-شكر-'+s.name};draw(false)};

/* ---------- خطط تعديل السلوك ---------- */
const PLST=['مسودة','قيد التنفيذ','مكتملة','مؤرشف'];
VIEW.plans=function(){const L=D.recs.filter(r=>r.f===3);if(!D.students.length)return warnBox()+empty('لا يوجد طلاب','أضف طلابًا أو حمّل البيانات التجريبية أولًا.',B('demo','تحميل بيانات تجريبية اصطناعية'));
return warnBox()+'<div class="bh-card"><h3>خطط تعديل السلوك (النموذج ٣ — معالج من ست مراحل)</h3><div class="bh-f"><label class="bh-full">إنشاء خطة لطالب<select data-v="psid">'+sOpts(V.psid)+'</select></label></div><div class="bh-btns">'+B('newf','بدء خطة جديدة','','data-n="3" data-s="'+(V.psid||'')+'"')+'</div></div><div class="bh-card"><h3>الخطط ('+A(L.length)+')</h3>'+(L.length?'<div class="bh-tw"><table class="bh-tb"><tr><th>الرقم</th><th>الطالب</th><th>المشكلة</th><th>الحالة</th><th>المتابعة القادمة</th><th></th></tr>'+L.map(r=>'<tr><td>'+E(r.no)+'</td><td>'+E((stu(r.sid)||{}).name||r.d.name||'—')+'</td><td>'+E(r.d.problem||'—')+'</td><td><select data-pst="'+r.id+'">'+opt(PLST,r.st)+'</select></td><td>'+E([r.x.fu1,r.x.fu2].filter(x=>x&&x>=today()).sort()[0]?gf([r.x.fu1,r.x.fu2].filter(x=>x&&x>=today()).sort()[0]):'—')+'</td><td class="bh-act">'+B('open','فتح','s','data-id="'+r.id+'"')+B('pvrec','معاينة','s','data-id="'+r.id+'"')+'</td></tr>').join('')+'</table></div>':empty('لا خطط','لم تُنشأ أي خطة تعديل سلوك بعد.'))+'</div>'};
/* ---------- المواظبة والغياب ---------- */
const AST=[['p','حاضر'],['e','غائب بعذر'],['u','غائب بدون عذر'],['l','متأخر']];
const ASTN={p:'حاضر',e:'غائب بعذر',u:'غائب بدون عذر',l:'متأخر'};
VIEW.att=function(){if(!D.students.length)return warnBox()+empty('لا يوجد طلاب','أضف طلابًا (من الإعدادات أو بالاستيراد) أو حمّل البيانات التجريبية.',B('demo','تحميل بيانات تجريبية اصطناعية')+B('tab','الإعدادات','s','data-t="set"'));
const dt=V.attDate||today(),cl=V.attCls,list=D.students.filter(s=>!cl||(s.grade+' / '+s.cls)===cl),cls=[...new Set(D.students.map(s=>s.grade+' / '+s.cls))];
const rec=(sid)=>D.att.find(a=>a.sid===sid&&a.date===dt);
const al=stationAlerts();
return warnBox()+'<div class="bh-card"><h3>تسجيل الحضور والغياب اليومي</h3><div class="bh-f"><label>التاريخ<input type="date" data-av="date" value="'+E(dt)+'"><em class="bh-hj">'+E(dayOf(dt))+' — '+E(hj(dt))+' هـ</em></label><label>الفصل<select data-av="cls">'+opt(cls,cl,'كل الطلاب')+'</select></label></div><div class="bh-btns">'+B('allp','تحضير الجميع (حاضر)','s')+'</div>'+
'<div class="bh-tw"><table class="bh-tb"><tr><th>الطالب</th>'+AST.map(a=>'<th>'+a[1]+'</th>').join('')+'</tr>'+list.map(s=>{const r=rec(s.id);return'<tr><td>'+E(s.name)+'</td>'+AST.map(a=>'<td><button type="button" class="bh-st '+a[0]+(r&&r.st===a[0]?' on':'')+'" data-a="mark" data-s="'+s.id+'" data-v="'+a[0]+'" aria-label="'+a[1]+' — '+E(s.name)+'" aria-pressed="'+(r&&r.st===a[0]?'true':'false')+'">'+(r&&r.st===a[0]?'✓':'')+'</button></td>').join('')+'</tr>'}).join('')+'</table></div></div>'+
'<div class="bh-card"><h3>محطات المتابعة المستحقة'+(CFG0.stationMode==='total'?'':'')+'</h3><div class="bh-mut">يُحتسب إجمالي أيام الغياب المسجّلة للطالب (الآلية الافتراضية). محطات الغياب بعذر: ٣ و٥ و١٠ أيام، وبدون عذر: ٣ و٣ متصلة و٥ و١٠ أيام. لا يُنفَّذ أي حسم أو إجراء تلقائي.</div>'+(al.length?'<div class="bh-tw"><table class="bh-tb"><tr><th>الطالب</th><th>المحطة</th><th></th></tr>'+al.map(a=>'<tr><td>'+E((stu(a.sid)||{}).name)+'</td><td>'+E(a.t)+'</td><td class="bh-act">'+B('stn','إنشاء النموذج '+A(a.f),'s','data-s="'+a.sid+'" data-k="'+a.k+'" data-f="'+a.f+'"')+B('stdone','تمت المعالجة','s','data-s="'+a.sid+'" data-k="'+a.k+'"')+'</td></tr>').join('')+'</table></div>':'<div class="bh-mut">لا محطات مستحقة حاليًا.</div>')+'</div>'+
'<div class="bh-card"><h3>سجل المواظبة لكل طالب</h3><div class="bh-tw"><table class="bh-tb"><tr><th>الطالب</th><th>بعذر</th><th>بدون عذر</th><th>متصلة (أقصى)</th><th>تأخر</th><th>المسار</th></tr>'+D.students.map(s=>{const e=absCount(s.id,'e'),u=absCount(s.id,'u');return'<tr><td>'+E(s.name)+'</td><td>'+A(e)+'</td><td>'+A(u)+'</td><td>'+A(consec(s.id))+'</td><td>'+A(absCount(s.id,'l'))+'</td><td>'+tline(e,ST_E)+'</td></tr>'}).join('')+'</table></div></div>'+impCard()+'<div class="bh-card"><h3>توثيق الأعذار وإرفاق المستندات</h3><div class="bh-f"><label class="bh-full">الطالب<select data-v="esid">'+sOpts(V.esid)+'</select></label></div></div>'+(V.esid?evCard('e:'+V.esid,'مستندات العذر'):'')};
const tline=(n,st)=>'<span class="bh-tlb">'+st.map(x=>'<i class="'+(n>=x?'on':'')+'" title="'+A(x)+' أيام">'+A(x)+'</i>').join('')+'</span>';
ACT.mark=el=>{const sid=el.dataset.s,v=el.dataset.v,dt=V.attDate||today();let r=D.att.find(a=>a.sid===sid&&a.date===dt);if(r)r.st=v;else D.att.push({id:uid('a'),sid:sid,date:dt,st:v,by:WHO(),demo:(stu(sid)||{}).demo?1:0});audit('تسجيل حضور',sid);draw()};
ACT.allp=()=>{const dt=V.attDate||today(),cl=V.attCls;D.students.filter(s=>!cl||(s.grade+' / '+s.cls)===cl).forEach(s=>{if(!D.att.find(a=>a.sid===s.id&&a.date===dt))D.att.push({id:uid('a'),sid:s.id,date:dt,st:'p',by:WHO(),demo:s.demo?1:0})});draw()};
ACT.stn=el=>{const sid=el.dataset.s,f=+el.dataset.f,r=mkRec(f,sid,{});r.x.station=el.dataset.k;openRec(r.id)};
ACT.stdone=el=>{D.stations.push({sid:el.dataset.s,k:el.dataset.k,t:Date.now()});audit('معالجة محطة',el.dataset.k);draw()};
function impCard(){const I=V.imp;return'<div class="bh-card"><h3>استيراد من Excel / CSV</h3><div class="bh-mut">لا يوجد ربط مباشر مع نظام نور أو منصة مدرستي؛ هذا استيراد ملف يدويًا. تُعرض المعاينة قبل الاعتماد مع كشف التكرار والأخطاء.</div><div class="bh-f"><label>نوع البيانات<select data-v="imode"><option value="att"'+(V.imode!=='stu'?' selected':'')+'>الحضور والغياب</option><option value="stu"'+(V.imode==='stu'?' selected':'')+'>قائمة الطلاب</option></select></label><label>الملف<input type="file" accept=".csv,.txt,.xlsx,.xls" data-imp="1"></label></div><div class="bh-btns">'+B('tpl','تنزيل القالب (CSV يفتح في Excel)','s')+'</div>'+
(I?'<div class="bh-note">'+A(I.ok.length)+' صف سليم — '+A(I.dup.length)+' مكرر — '+A(I.err.length)+' بأخطاء</div><div class="bh-tw"><table class="bh-tb"><tr><th>الصف</th><th>البيانات</th><th>الحالة</th></tr>'+I.all.slice(0,40).map(x=>'<tr><td>'+A(x.i)+'</td><td>'+E(x.r.join(' | '))+'</td><td><span class="bh-tag '+(x.s==='ok'?'g':x.s==='dup'?'w':'r')+'">'+({ok:'سليم',dup:'مكرر',err:'خطأ: '+(x.m||'')}[x.s])+'</span></td></tr>').join('')+'</table></div><div class="bh-btns">'+B('impok','اعتماد الصفوف السليمة','',I.ok.length?'':'disabled')+B('impno','إلغاء','s')+'</div>':'')+'</div>'}
ACT.tpl=()=>{const st=V.imode==='stu';dlf(st?'قالب-قائمة-الطلاب.csv':'قالب-الحضور-والغياب.csv','text/csv;charset=utf-8','﻿'+(st?'اسم الطالب,الصف,الفصل\r\n':'اسم الطالب,التاريخ (YYYY-MM-DD),الحالة (حاضر / غائب بعذر / غائب بدون عذر / متأخر)\r\n'))};
const csvParse=t=>{const rows=[];let r=[],c='',q=0;t=t.replace(/^﻿/,'');for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'&&t[i+1]==='"'){c+='"';i++}else if(ch==='"')q=0;else c+=ch}else if(ch==='"')q=1;else if(ch===','||ch===';'||ch==='\t'){r.push(c.trim());c=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;r.push(c.trim());c='';if(r.some(x=>x))rows.push(r);r=[]}else c+=ch}r.push(c.trim());if(r.some(x=>x))rows.push(r);return rows};
async function readRows(f){if(/\.xlsx?$/i.test(f.name)){if(!window.XLSX)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});const wb=XLSX.read(await f.arrayBuffer(),{type:'array'});return XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]],{header:1,defval:'',raw:false}).map(r=>r.map(c=>String(c).trim()))}return csvParse(await f.text())}
function buildImp(rows){const stm=V.imode==='stu',all=[],seen=new Set();rows=rows.filter(r=>r.some(x=>x));if(rows.length&&/اسم|name/i.test(rows[0][0]||''))rows=rows.slice(1);
rows.forEach((r,i)=>{const o={i:i+1,r:r,s:'ok'};if(stm){if(!r[0]){o.s='err';o.m='الاسم ناقص'}else{const k=nz(r[0])+'|'+nz(r[1]||'')+'|'+nz(r[2]||'');if(seen.has(k)||D.students.find(s=>nz(s.name)===nz(r[0])&&nz(s.grade)===nz(r[1]||s.grade)&&nz(s.cls)===nz(r[2]||s.cls)))o.s='dup';seen.add(k)}}
else{const s=D.students.find(x=>nz(x.name)===nz(r[0]));const dt=L2(r[1]||'').replace(/\//g,'-');const code=({'حاضر':'p','غائب بعذر':'e','غائب بدون عذر':'u','متأخر':'l'})[(r[2]||'').trim()];if(!s){o.s='err';o.m='الطالب غير موجود في القائمة'}else if(!/^\d{4}-\d{2}-\d{2}$/.test(dt)){o.s='err';o.m='التاريخ غير صالح'}else if(!code){o.s='err';o.m='الحالة غير معروفة'}else{o.sid=s.id;o.dt=dt;o.code=code;const k=s.id+dt;if(seen.has(k)||D.att.find(a=>a.sid===s.id&&a.date===dt))o.s='dup';seen.add(k)}}all.push(o)});
return{all:all,ok:all.filter(x=>x.s==='ok'),dup:all.filter(x=>x.s==='dup'),err:all.filter(x=>x.s==='err')}}
ACT.impok=()=>{const I=V.imp;if(!I)return;if(V.imode==='stu'){I.ok.forEach(x=>D.students.push({id:uid('s'),code:'S'+String(D.students.length+1).padStart(4,'0'),name:x.r[0],stage:CFG0.stage,grade:x.r[1]||grades()[0]||'',cls:x.r[2]||classes()[0]||'',demo:0}))}else I.ok.forEach(x=>D.att.push({id:uid('a'),sid:x.sid,date:x.dt,st:x.code,by:WHO(),demo:0}));audit('استيراد',A(I.ok.length));toast('تم اعتماد '+A(I.ok.length)+' صفًا (في ذاكرة الجلسة).');V.imp=null;draw()};
ACT.impno=()=>{V.imp=null;draw()};
/* ---------- التواصل والإحالات واللجنة ---------- */
VIEW.comm=function(){const L=D.recs.filter(r=>r.f===9||r.f===10),R=PM().restr,f=V.mf||{};
return warnBox()+'<div class="bh-card"><h3>إشعارات ودعوات أولياء الأمور</h3><div class="bh-btns">'+B('tab','اختر المشكلة لإنشاء إشعار (٩)','s','data-t="cases"')+B('newf','دعوة ولي أمر (١٠)','','data-n="10"')+B('recs','سجلات ٩','s','data-n="9"')+B('recs','سجلات ١٠','s','data-n="10"')+'</div></div>'+
'<div class="bh-card"><h3>سجل التواصل (تاريخ وطريقة واستلام ورد)</h3><div class="bh-f"><label>الطالب<select data-mf="sid">'+sOpts(f.sid)+'</select></label><label>التاريخ<input type="date" data-mf="date" value="'+E(f.date||today())+'"></label><label>الطريقة<select data-mf="m">'+opt(['اتصال هاتفي','رسالة','حضور ولي الأمر','تسليم يدوي'],f.m,'—')+'</select></label><label>الحالة<select data-mf="s">'+opt(['لم يُستلم','استُلم','تم الرد'],f.s,'—')+'</select></label><label class="bh-full">الرد / الملاحظة<input data-mf="r" data-keep="mfr" value="'+E(f.r||'')+'"></label></div><div class="bh-btns">'+B('madd','إضافة للسجل')+'</div><div class="bh-tw"><table class="bh-tb"><tr><th>التاريخ</th><th>الطالب</th><th>الطريقة</th><th>الحالة</th><th>الرد</th></tr>'+D.comm.map(c=>'<tr><td>'+E(gf(c.date))+'</td><td>'+E((stu(c.sid)||{}).name||'—')+'</td><td>'+E(c.m)+'</td><td>'+E(c.s)+'</td><td>'+E(c.r)+'</td></tr>').join('')+'</table></div>'+(D.comm.length?'':'<div class="bh-mut">لا سجلات تواصل.</div>')+'</div>'+
'<div class="bh-card"><h3>الدعوات والإشعارات ('+A(L.length)+')</h3>'+(L.length?'<div class="bh-tw"><table class="bh-tb"><tr><th>الرقم</th><th>النوع</th><th>الطالب</th><th>الحالة</th><th></th></tr>'+L.map(r=>'<tr><td>'+E(r.no)+'</td><td>'+(r.f===9?'إشعار':'دعوة')+'</td><td>'+(r.f===9&&!R?'<span class="bh-mut">سري</span>':E((stu(r.sid)||{}).name||'—'))+'</td><td>'+E(r.st)+'</td><td>'+(r.f===9&&!R?'':B('open','فتح','s','data-id="'+r.id+'"'))+'</td></tr>').join('')+'</table></div>':'<div class="bh-mut">لا سجلات.</div>')+'</div>'};
ACT.madd=()=>{const f=V.mf||{};if(!f.sid||!f.m)return toast('اختر الطالب وطريقة التواصل.');D.comm.unshift({sid:f.sid,date:f.date||today(),m:f.m,s:f.s||'',r:f.r||''});audit('سجل تواصل',f.sid);V.mf={};draw()};
VIEW.refs=function(){const L=D.recs.filter(r=>r.f===7),R=PM().restr;if(!R)return'<div class="bh-warn">'+IX('shield')+'<div>الإحالات مصنّفة «سري» ولا تُعرض إلا للمخوّلين.</div></div>';
return warnBox()+'<div class="bh-card"><h3>الإحالات الطلابية إلى الموجه الطلابي (النموذج ٧)</h3><div class="bh-btns">'+B('tab','إنشاء إحالة من مشكلة','s','data-t="cases"')+B('newf','إحالة جديدة','','data-n="7"')+'</div></div><div class="bh-card">'+(L.length?'<div class="bh-tw"><table class="bh-tb"><tr><th>الرقم</th><th>الطالب</th><th>الاستلام</th><th>المراجعة</th><th>النتيجة</th><th></th></tr>'+L.map(r=>'<tr><td>'+E(r.x.refno||r.no)+'</td><td>'+E((stu(r.sid)||{}).name||r.d.name||'—')+'</td><td><span class="bh-tag '+(r.x.receipt==='استُلمت'?'g':'w')+'">'+E(r.x.receipt||'لم تُستلم')+'</span></td><td>'+E(r.x.review?gf(r.x.review):'—')+'</td><td>'+E(r.x.result||'—')+'</td><td>'+B('open','فتح','s','data-id="'+r.id+'"')+'</td></tr>').join('')+'</table></div>':empty('لا إحالات','لم تُنشأ أي إحالة بعد.'))+'</div>'};
VIEW.cmt=function(){const L=D.recs.filter(r=>r.f===12),nm=commitMembers();
return warnBox()+'<div class="bh-card"><h3>لجنة التوجيه الطلابي (النموذج ١٢)</h3><div class="bh-mut">التشكيل وفق النموذج: وكيل شؤون الطلاب رئيسًا، ووكيل الشؤون التعليمية عضوًا، والموجه الطلابي مقررًا، وثلاثة معلمين متميزين أعضاء. '+(nm.length?'تُستدعى الأسماء من قسم «اللجان والفرق» ('+A(nm.length)+' عضوًا).':'لم تُعثر على لجنة توجيه طلابي في قسم «اللجان والفرق»؛ أدخل الأسماء يدويًا أو أنشئ اللجنة هناك لتُستدعى تلقائيًا.')+'</div><div class="bh-btns">'+B('newf','محضر اجتماع جديد','','data-n="12"')+'</div></div><div class="bh-card"><h3>المحاضر ('+A(L.length)+')</h3>'+(L.length?'<div class="bh-tw"><table class="bh-tb"><tr><th>الرقم</th><th>التاريخ</th><th>القرارات المنفذة</th><th></th></tr>'+L.map(r=>{const d=r.x.dec||[],ok=d.filter(x=>x[3]==='نُفّذ').length;return'<tr><td>'+E(r.no)+'</td><td>'+E(r.x.mdate?gf(r.x.mdate):'—')+'</td><td>'+A(ok)+' من '+A(d.length)+'</td><td>'+B('open','فتح','s','data-id="'+r.id+'"')+'</td></tr>'}).join('')+'</table></div>':empty('لا محاضر','لم يُنشأ أي محضر بعد.'))+'</div>'};
VIEW.restr=function(){return warnBox()+'<div class="bh-card"><h3>الحالات عالية الخطورة والبلاغات</h3><div class="bh-note" style="background:#FBEAE8;border-color:#E5B7B2;color:#7a241c"><b>«سري للغاية».</b> لا يُحفظ أي بلاغ أو إدخال بيانات حساسة (أسماء حالات أو أرقام سجل مدني) في هذه النسخة لأنها بلا خادم آمن. النموذجان متاحان للمعاينة والطباعة الفارغة وتعبئتهما يدويًا بعد الطباعة. إنشاء النموذج أو حفظه ليس إرسالًا فعليًا للبلاغ، ولا يُؤخَّر الإبلاغ العاجل للجهات المختصة بانتظار أي اعتماد إلكتروني. لا يُرسَل أي شيء إلى جهة خارجية، ولا يُستخدم الذكاء الاصطناعي لتشخيص الحالة أو تحديد خطورتها.</div><div class="bh-btns">'+B('pvblank','نموذج ١٣ — إبلاغ عن حالة إيذاء (فارغ)','','data-n="13"')+B('pvblank','نموذج ١٤ — إبلاغ عن حالة عالية الخطورة (فارغ)','','data-n="14"')+'</div></div><div class="bh-card"><h3>متابعة البلاغات (رقم مرجعي وإجراءات لاحقة)</h3>'+empty('معطّلة في هذه النسخة','تُفعَّل عند توفير خادم آمن بصلاحيات مفروضة وتسجيل اطلاع كامل.')+'</div>'};

/* ---------- الأرشيف والشواهد ---------- */
VIEW.arch=function(){const q=nz(V.aq||''),R=PM().restr;let L=D.recs.filter(r=>r.st==='مؤرشف'&&(!FM(r.f).sens||R)&&(!q||nz(r.no+' '+FM(r.f).t+' '+((stu(r.sid)||{}).name||'')).includes(q)));
const evk=Object.keys(D.ev).filter(k=>D.ev[k].length);
return warnBox()+'<div class="bh-card"><h3>الأرشيف المتقدم</h3><div class="bh-f"><label class="bh-full">بحث (رقم السجل أو اسم النموذج أو الطالب)<input type="search" data-v="aq" data-keep="aq" value="'+E(V.aq||'')+'"></label></div>'+(L.length?'<div class="bh-tw"><table class="bh-tb"><tr><th>الرقم</th><th>النموذج</th><th>الطالب</th><th>تاريخ الإنشاء</th><th>المستخدم</th><th></th></tr>'+L.map(r=>'<tr><td>'+E(r.no)+'</td><td>'+E(FM(r.f).t)+'</td><td>'+E((stu(r.sid)||{}).name||'—')+'</td><td>'+E(gf(r.ts.slice(0,10)))+'</td><td>'+E(r.by)+'</td><td class="bh-act">'+B('pvrec','معاينة','s','data-id="'+r.id+'"')+B('unarc','استعادة','s','data-id="'+r.id+'"')+'</td></tr>').join('')+'</table></div>':empty('لا سجلات مؤرشفة','تظهر هنا السجلات بعد أرشفتها من «مركز النماذج».'))+'</div>'+
'<div class="bh-card"><h3>الشواهد والمرفقات في هذه الجلسة</h3>'+(evk.length?evk.map(k=>'<div class="bh-mut">'+E(k.startsWith('s:')?'ملف طالب: '+((stu(k.slice(2))||{}).name||''):k.startsWith('e:')?'عذر: '+((stu(k.slice(2))||{}).name||''):'سجل')+' — '+A(D.ev[k].length)+' مرفقًا</div>').join(''):'<div class="bh-mut">لا مرفقات. الشواهد تُرفق من ملف الطالب أو المواظبة أو محرر النموذج، وتبقى في الذاكرة فقط.</div>')+'</div>'};
ACT.unarc=el=>{const r=D.recs.find(x=>x.id===el.dataset.id);if(r){r.st='مسودة';audit('استعادة من الأرشيف',r.no)}draw()};
/* ---------- التنبيهات والتقويم ---------- */
function alertsAll(){const o=[],t=today(),R=PM().restr;
stationAlerts().forEach(a=>o.push({t:((stu(a.sid)||{}).name||'')+' — '+a.t,d:t,late:0,go:{a:'stn',s:a.sid,k:a.k,f:a.f}}));
D.recs.filter(r=>r.f===7&&r.st!=='مؤرشف'&&r.x.receipt!=='استُلمت').forEach(r=>o.push({t:'إحالة غير مستلمة'+(R?' — '+((stu(r.sid)||{}).name||r.no):''),d:(r.x.rdate||r.ts.slice(0,10)),late:(r.x.rdate||r.ts.slice(0,10))<addDays(t,-2)?1:0,go:R?{a:'open',id:r.id}:null}));
D.recs.filter(r=>r.f===3&&r.st!=='مكتملة'&&r.st!=='مؤرشف').forEach(r=>[r.x.fu1,r.x.fu2].forEach(d=>{if(d)o.push({t:'موعد متابعة خطة تعديل السلوك — '+((stu(r.sid)||{}).name||r.no),d:d,late:d<t?1:0,go:{a:'open',id:r.id}})}));
D.recs.filter(r=>r.f===10&&r.st!=='مؤرشف'&&r.x.appt).forEach(r=>o.push({t:'لقاء ولي أمر — '+((stu(r.sid)||{}).name||r.no)+(r.x.confirm?' ('+r.x.confirm+')':''),d:r.x.appt,late:r.x.appt<t&&r.x.attended!=='حضر'?1:0,go:{a:'open',id:r.id}}));
D.recs.filter(r=>r.f===12).forEach(r=>(r.x.dec||[]).forEach(x=>{if(x[3]!=='نُفّذ')o.push({t:'قرار لجنة غير منفّذ: '+x[0],d:x[2]||t,late:x[2]&&x[2]<t?1:0,go:{a:'open',id:r.id}})}));
const dr=D.recs.filter(r=>r.st==='مسودة'&&r.f!==1);if(dr.length)o.push({t:A(dr.length)+' نموذجًا غير مكتمل (مسودة)',d:t,late:0,go:{a:'tab',t:'forms'}});
const nc=D.students.filter(s=>!D.recs.find(r=>r.f===1&&r.sid===s.id&&(r.st==='مكتمل'||r.st==='مؤرشف'))).length;if(D.students.length&&nc)o.push({t:A(nc)+' طالبًا لم يكتمل التزامهم المدرسي',d:t,late:0,go:{a:'tab',t:'commit'}});
D.cases.filter(c=>c.st==='مرصودة'&&c.date<addDays(t,-7)).forEach(c=>o.push({t:'حالة تحتاج متابعة عاجلة: '+c.problem+(R?' — '+((stu(c.sid)||{}).name||''):''),d:c.date,late:1,go:{a:'tab',t:'cases'}}));
return o.sort((a,b)=>(a.d||'').localeCompare(b.d||''))}
VIEW.alr=function(){const L=alertsAll(),cm=V.cal||today().slice(0,7),[y,m]=cm.split('-').map(Number),first=new Date(y,m-1,1),n=new Date(y,m,0).getDate(),ev={};L.forEach(a=>{if(a.d&&a.d.startsWith(cm)){(ev[a.d]=ev[a.d]||[]).push(a)}});
let g='';for(let i=0;i<first.getDay();i++)g+='<div class="bh-cd e"></div>';for(let d=1;d<=n;d++){const ds=cm+'-'+String(d).padStart(2,'0'),e=ev[ds]||[];g+='<div class="bh-cd'+(ds===today()?' t':'')+(e.length?' h':'')+'"><b>'+A(d)+'</b><small>'+E((L2(hj(ds)).split(' ')[0]?ar(L2(hj(ds)).split(' ')[0]):''))+'</small>'+(e.length?'<i>'+A(e.length)+'</i>':'')+'</div>'}
const pm=new Date(y,m-2,1),nm=new Date(y,m,1),key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
return warnBox()+'<div class="bh-card"><h3>مركز التنبيهات والمتابعة ('+A(L.length)+')</h3>'+(L.length?L.map(a=>'<div class="bh-al'+(a.late?' late':'')+'"><div class="bh-sp"><b>'+E(a.t)+'</b><small>'+(a.d?E(gf(a.d))+' — '+E(hj(a.d))+' هـ':'')+(a.late?' — متأخر':'')+'</small></div>'+(a.go?B(a.go.a,'فتح','s','data-id="'+(a.go.id||'')+'" data-t="'+(a.go.t||'')+'" data-s="'+(a.go.s||'')+'" data-k="'+(a.go.k||'')+'" data-f="'+(a.go.f||'')+'"'):'')+'</div>').join(''):empty('لا تنبيهات','لا توجد إجراءات أو مواعيد تحتاج إلى متابعة الآن. لا تُعرض معلومات الحالات السرية في هذه القائمة لغير المخوّلين.'))+'</div>'+
'<div class="bh-card"><div class="bh-row"><h3 class="bh-sp" style="margin:0">التقويم — '+E(gf(cm+'-01').split(' ').slice(1).join(' '))+'</h3>'+B('cal','◀ السابق','s','data-v="'+key(pm)+'"')+B('cal','التالي ▶','s','data-v="'+key(nm)+'"')+'</div><div class="bh-cal">'+DAYS.map(d=>'<div class="bh-ch">'+d+'</div>').join('')+g+'</div><div class="bh-mut">الرقم الكبير: التاريخ الميلادي، والصغير: اليوم الهجري. الأيام المظللة فيها مواعيد.</div></div>'};
ACT.cal=el=>{V.cal=el.dataset.v;draw()};
/* ---------- الإعدادات ---------- */
VIEW.set=function(){const C=CFG0;return warnBox()+
'<div class="bh-card"><h3>بيانات تجريبية</h3><div class="bh-btns">'+B('demo','تحميل بيانات اصطناعية للتجربة','',D.demo?'disabled':'')+B('clear','مسح كل البيانات من الذاكرة','s dn')+'</div><div class="bh-mut">كل السجلات (طلاب وغياب ومشكلات ونماذج وشواهد) في ذاكرة الصفحة فقط.</div></div>'+
'<div class="bh-card"><h3>السنة والفصل والبنية</h3><div class="bh-f"><label>العام الدراسي (هـ)<input data-cfg="year" data-keep="cy" value="'+E(C.year||curYear())+'"></label><label>الفصل الدراسي<select data-cfg="term">'+opt(['الأول','الثاني','الثالث'],C.term)+'</select></label><label>المرحلة<input data-cfg="stage" data-keep="cs" value="'+E(C.stage)+'"></label><label class="bh-full">الصفوف (كل صف في سطر)<textarea data-cfg="grades" rows="4">'+E(C.grades)+'</textarea></label><label class="bh-full">الفصول (كل فصل في سطر)<textarea data-cfg="classes" rows="2">'+E(C.classes)+'</textarea></label></div></div>'+
'<div class="bh-card"><h3>قوائم المشكلات والدرجات (من دليل قواعد السلوك والمواظبة المعتمد)</h3><div class="bh-note">لا تُضاف أنواع أو درجات أو مقادير حسم افتراضية. أدخلها كما وردت في الدليل المعتمد للمرحلة؛ وإن تُركت فارغة تُكتب القيم يدويًا في النماذج.</div><div class="bh-f"><label class="bh-full">أنواع المشكلات السلوكية (سطر لكل نوع)<textarea data-cfg="types" rows="3">'+E(C.types)+'</textarea></label><label class="bh-full">درجات المشكلات (سطر لكل درجة)<textarea data-cfg="degrees" rows="3">'+E(C.degrees)+'</textarea></label></div></div>'+
'<div class="bh-card"><h3>محرك الدرجات</h3><div class="bh-mut">الحالة: <b>'+(C.scoring?'مفعّل':'غير مفعّل')+'</b>. لا يُفعَّل إلا بوجود قاعدة واحدة على الأقل مع مرجعها النظامي، ولا يُسمح بحسم مكرر لحالة واحدة.</div><div class="bh-f"><label>اسم القاعدة<input data-rf="n" data-keep="rn" value="'+E((V.rf||{}).n||'')+'"></label><label>مقدار الحسم<input data-rf="p" data-keep="rp" inputmode="numeric" value="'+E((V.rf||{}).p||'')+'"></label><label>المرجع النظامي (مادة/بند)<input data-rf="ref" data-keep="rr" value="'+E((V.rf||{}).ref||'')+'"></label></div><div class="bh-btns">'+B('radd','إضافة قاعدة','s')+B('score',C.scoring?'إيقاف المحرك':'تفعيل المحرك','',(!C.scoring&&!(C.rules||[]).length)?'disabled':'')+'</div>'+((C.rules||[]).length?'<div class="bh-tw"><table class="bh-tb"><tr><th>القاعدة</th><th>الحسم</th><th>المرجع</th><th></th></tr>'+C.rules.map((r,i)=>'<tr><td>'+E(r.n)+'</td><td>'+A(r.p)+'</td><td>'+E(r.ref)+'</td><td>'+B('rrm','حذف','s dn','data-i="'+i+'"')+'</td></tr>').join('')+'</table></div>':'')+'<div class="bh-mut" style="margin-top:6px">سجل العمليات ('+A(D.tx.length)+'): نوع العملية والدرجة والسبب والنموذج والتاريخ والمنفذ والمعتمد والمرجع.</div></div>'+
'<div class="bh-card"><h3>الصلاحيات</h3><div class="bh-mut">الدور الحالي من إعدادات المنظومة: <b>'+E(ROLE())+'</b>. الأدوار: مدير المدرسة، وكيل شؤون الطلاب، الموجه الطلابي، المعلم، المستخدم المخوّل بالاطلاع. <b>تنبيه:</b> هذه الصلاحيات تُخفي الأزرار والسجلات في الواجهة فقط؛ فرضها الحقيقي على مستوى الخادم وقاعدة البيانات يتطلب ربط القسم بخلفية آمنة، وهو غير متاح في هذه النسخة.</div></div>'+
'<div class="bh-card"><h3>سجل العمليات (الجلسة الحالية)</h3>'+(D.audit.length?'<div class="bh-tw"><table class="bh-tb"><tr><th>الوقت</th><th>المستخدم</th><th>العملية</th></tr>'+D.audit.slice(0,30).map(a=>'<tr><td>'+E(new Date(a.t).toLocaleTimeString('ar-SA'))+'</td><td>'+E(a.u)+'</td><td>'+E(a.a)+' '+E(a.x)+'</td></tr>').join('')+'</table></div>':'<div class="bh-mut">لا عمليات.</div>')+'</div>'};
ACT.clear=()=>{if(!confirm('مسح جميع بيانات القسم من الذاكرة؟'))return;Object.values(D.ev).forEach(L=>L.forEach(x=>{try{URL.revokeObjectURL(x.url)}catch(e){}}));D=blank();V.ed=null;V.pv=null;audit('مسح البيانات');draw()};
ACT.radd=()=>{const f=V.rf||{};if(!f.n||!f.p||!f.ref)return toast('أدخل اسم القاعدة والمقدار والمرجع النظامي.');if(isNaN(+L2(f.p)))return toast('المقدار رقم.');CFG0.rules=(CFG0.rules||[]).concat([{n:f.n,p:+L2(f.p),ref:f.ref}]);V.rf={};saveCfg();draw()};
ACT.rrm=el=>{CFG0.rules.splice(+el.dataset.i,1);if(!CFG0.rules.length)CFG0.scoring=false;saveCfg();draw()};
ACT.score=()=>{if(!CFG0.scoring&&!(CFG0.rules||[]).length)return;CFG0.scoring=!CFG0.scoring;saveCfg();audit('محرك الدرجات',CFG0.scoring?'تفعيل':'إيقاف');draw()};
/* ---------- بيانات تجريبية اصطناعية ---------- */
function seedDemo(){if(D.demo)return;D.demo=1;let sd=7;const rnd=()=>(sd=(sd*9301+49297)%233280)/233280;const gs=grades().slice(0,3),cs=classes(),ar1=['أ','ب'];
let k=0;gs.forEach(g=>cs.forEach(c=>{for(let i=0;i<4;i++){k++;D.students.push({id:uid('s')+k,code:'S'+String(k).padStart(4,'0'),name:'طالب تجريبي '+A(k),stage:CFG0.stage,grade:g,cls:c,demo:1,guardian:'ولي أمر تجريبي '+A(k)})}}));
const t=today();for(let d=0;d<14;d++){const dt=addDays(t,-d);if(new Date(dt+'T12:00:00').getDay()===5||new Date(dt+'T12:00:00').getDay()===6)continue;D.students.forEach(s=>{const x=rnd();D.att.push({id:uid('a'),sid:s.id,date:dt,st:x<.86?'p':x<.92?'e':x<.96?'u':'l',by:'تجريبي',demo:1})})}
for(let i=0;i<10;i++){const s=D.students[Math.floor(rnd()*D.students.length)];D.cases.push({id:uid('c'),sid:s.id,problem:'مشكلة تجريبية '+A(i%3+1),type:'نوع تجريبي '+A(i%2+1),degree:'درجة تجريبية '+A(i%3+1),date:addDays(t,-Math.floor(rnd()*20)),place:'',desc:'',actions:['إجراء تجريبي'],st:CS[i%3],term:CFG0.term,by:'تجريبي',ded:0,demo:1})}
for(let i=0;i<8;i++){const s=D.students[Math.floor(rnd()*D.students.length)];D.pos.push({id:uid('p'),sid:s.id,topic:'ممارسة تجريبية '+A(i+1),type:'نوع تجريبي',date:addDays(t,-i*3),ev:'',pts:0,st:i%2?'معتمد':'بانتظار المراجعة',by:'تجريبي',demo:1})}
D.students.slice(0,12).forEach((s,i)=>{const r=mkRec(1,s.id,{});r.st=CST[i%4]});
const s3=D.students[2],pr=mkRec(3,s3.id,{problem:'مشكلة تجريبية ١',degree:'درجة تجريبية ١',m1:[['الأحد','','الحصة الأولى','٥','٥'],['الاثنين','','الحصة الأولى','٤','٩']],m2:[['الأحد','','الحصة الأولى','٢','٢'],['الاثنين','','الحصة الأولى','١','٣']]});pr.st='قيد التنفيذ';pr.x.fu1=addDays(t,3);
const r10=mkRec(10,D.students[4].id,{});r10.x.appt=addDays(t,2);r10.x.confirm='بانتظار التأكيد';
const r7=mkRec(7,D.students[5].id,{});r7.x.receipt='لم تُستلم';r7.x.rdate=addDays(t,-4);
audit('تحميل بيانات تجريبية')}

/* ---------- التقارير والإحصائيات ---------- */
const kvR=(head,rows)=>({kv:rows.map(r=>[r[0],r[1]==null||r[1]===''?'—':r[1]]),head:head});
const tbR=(head,cols,rows)=>({tab:{head:head,cols:cols,rows:rows.length?rows:[['لا بيانات'].concat(cols.slice(1).map(()=>''))]}});
const REPS=[
['daily','تقرير السلوك والمواظبة اليومي','سجلات الحضور والمشكلات في اليوم المحدد (حقل «إلى»، وإلا اليوم)'],
['weekly','التقرير الأسبوعي','سبعة أيام تنتهي بالتاريخ المحدد في «إلى»'],
['monthly','التقرير الشهري','أيام الشهر الذي ينتمي إليه التاريخ المحدد'],
['term','التقرير الفصلي','سجلات الفصل الدراسي المحدد'],
['year','التقرير السنوي','سجلات العام كاملًا مقسمة على الفصول'],
['abs','تقرير الغياب بعذر وبدون عذر','عدد أيام الغياب لكل طالب من سجل الحضور'],
['late','تقرير التأخر الصباحي','عدد حالات «متأخر» لكل طالب'],
['prob','تقرير المشكلات السلوكية','عدّ تجميعي حسب النوع والدرجة والصف (بلا أسماء)'],
['pos','تقرير السلوك المتميز','الممارسات المسجلة وحالتها'],
['comp','تقرير فرص التعويض','نماذج ٦ المنشأة وعمليات التعويض في سجل الدرجات'],
['planEff','تقرير فاعلية خطط تعديل السلوك','متوسط التكرار قبل الخطة وبعدها (بالرمز الداخلي)'],
['cfollow','تقرير متابعة الالتزام المدرسي','حالات النموذج ١ لكل طالب'],
['refs','تقرير الإحالات الطلابية','عدّ تجميعي حسب حالة الاستلام والنتيجة (بلا أسماء)'],
['dec','تقرير تنفيذ قرارات لجنة التوجيه الطلابي','قرارات المحاضر وحالة تنفيذها'],
['kpi','تقرير مؤشرات الانضباط المدرسي','نسب مركّبة من السجلات مع طريقة الاحتساب']];
const stuOK=s=>{const f=V.fl;return(!f.grade||s.grade===f.grade)&&(!f.cls||s.cls===f.cls)};
const attF=()=>D.att.filter(a=>{const s=stu(a.sid);return s&&stuOK(s)&&(!V.fl.from||a.date>=V.fl.from)&&(!V.fl.to||a.date<=V.fl.to)});
function repBuild(id){const f=V.fl,at=attF(),cs=D.cases.filter(fOK),T=D.students.filter(stuOK);const end=f.to||today();const cnt=(a,st)=>a.filter(x=>x.st===st).length;
const meta={daily:()=>{const a=D.att.filter(x=>x.date===end&&stuOK(stu(x.sid)||{})),c=D.cases.filter(x=>x.date===end&&fOK(x));return[kvR('حضور '+gf(end),[['إجمالي المسجلين',A(a.length)],['حاضر',A(cnt(a,'p'))],['غائب بعذر',A(cnt(a,'e'))],['غائب بدون عذر',A(cnt(a,'u'))],['متأخر',A(cnt(a,'l'))],['نسبة الحضور',a.length?fp(pct(cnt(a,'p')+cnt(a,'l'),a.length)):'—'],['مشكلات سلوكية مرصودة اليوم',A(c.length)]]),kvR('مصدر البيانات وطريقة الاحتساب',[['المصدر','سجل الحضور اليومي وسجل المشكلات'],['نسبة الحضور','(حاضر + متأخر) ÷ إجمالي المسجلين × ١٠٠']])]},
weekly:()=>{const ds=Array.from({length:7},(_,i)=>addDays(end,i-6));return[tbR('حضور الأسبوع',['اليوم','التاريخ','حاضر','بعذر','بدون عذر','متأخر','نسبة الحضور'],ds.map(d=>{const a=at.filter(x=>x.date===d);return[dayOf(d),gf(d),A(cnt(a,'p')),A(cnt(a,'e')),A(cnt(a,'u')),A(cnt(a,'l')),a.length?fp(pct(cnt(a,'p')+cnt(a,'l'),a.length)):'—']})),kvR('طريقة الاحتساب',[['نسبة الحضور','(حاضر + متأخر) ÷ المسجلين في اليوم'],['المصدر','سجل الحضور اليومي']])]},
monthly:()=>{const m=end.slice(0,7),a=at.filter(x=>x.date.startsWith(m)),dd=[...new Set(a.map(x=>x.date))].sort();return[kvR('ملخص الشهر',[['الشهر',gf(m+'-01').split(' ').slice(1).join(' ')],['أيام مسجلة',A(dd.length)],['نسبة الحضور',a.length?fp(pct(cnt(a,'p')+cnt(a,'l'),a.length)):'—'],['غياب بعذر',A(cnt(a,'e'))],['غياب بدون عذر',A(cnt(a,'u'))],['تأخر',A(cnt(a,'l'))],['مشكلات سلوكية',A(cs.filter(c=>c.date.startsWith(m)).length)]]),tbR('تفصيل الأيام',['التاريخ','حاضر','غائب','متأخر'],dd.map(d=>{const x=a.filter(y=>y.date===d);return[gf(d),A(cnt(x,'p')),A(cnt(x,'e')+cnt(x,'u')),A(cnt(x,'l'))]})),kvR('طريقة الاحتساب',[['المصدر','سجل الحضور وسجل المشكلات']])]},
term:()=>[kvR('الفصل '+(f.term||CFG0.term),[['سجلات حضور',A(at.length)],['نسبة الحضور',at.length?fp(pct(cnt(at,'p')+cnt(at,'l'),at.length)):'—'],['مشكلات سلوكية',A(cs.length)],['ممارسات متميزة',A(D.pos.length)],['خطط تعديل سلوك',A(D.recs.filter(r=>r.f===3).length)]]),kvR('طريقة الاحتساب',[['المصدر','سجلات القسم ضمن الفصل والصف المحددين']])],
year:()=>[tbR('حسب الفصل الدراسي',['الفصل','مشكلات سلوكية'],['الأول','الثاني','الثالث'].map(t=>[t,A(D.cases.filter(c=>c.term===t&&fOK(Object.assign({},c,{term:''}))).length)])),kvR('إجماليات العام',[['سجلات حضور',A(at.length)],['نسبة الحضور',at.length?fp(pct(cnt(at,'p')+cnt(at,'l'),at.length)):'—'],['ممارسات متميزة',A(D.pos.length)],['الإحالات',A(D.recs.filter(r=>r.f===7).length)]]),kvR('طريقة الاحتساب',[['المصدر','جميع سجلات القسم'],['ملاحظة','أرقام الفصول تتبع الفصل المسجّل وقت إنشاء كل حالة']])],
abs:()=>[tbR('الغياب لكل طالب',['الطالب','الصف','بعذر','بدون عذر','الإجمالي'],T.map(s=>{const e=at.filter(a=>a.sid===s.id&&a.st==='e').length,u=at.filter(a=>a.sid===s.id&&a.st==='u').length;return[s.name,s.grade+' / '+s.cls,A(e),A(u),A(e+u)]}).filter(r=>r[4]!=='٠')),kvR('طريقة الاحتساب',[['المصدر','سجل الحضور والغياب'],['الإجمالي','بعذر + بدون عذر (أيام)']])],
late:()=>[tbR('التأخر الصباحي',['الطالب','الصف','عدد حالات التأخر'],T.map(s=>[s.name,s.grade+' / '+s.cls,A(at.filter(a=>a.sid===s.id&&a.st==='l').length)]).filter(r=>r[2]!=='٠')),kvR('طريقة الاحتساب',[['المصدر','حالات «متأخر» في سجل الحضور']])],
prob:()=>{const g=(k)=>{const o={};cs.forEach(c=>{const v=k(c)||'غير محدد';o[v]=(o[v]||0)+1});return Object.entries(o).map(x=>[x[0],A(x[1])])};return[tbR('حسب النوع',['النوع','العدد'],g(c=>c.type)),tbR('حسب الدرجة',['الدرجة','العدد'],g(c=>c.degree)),tbR('حسب الصف والفصل',['الصف / الفصل','العدد'],g(c=>{const s=stu(c.sid);return s?s.grade+' / '+s.cls:''})),tbR('حسب حالة المتابعة',['الحالة','العدد'],g(c=>c.st)),kvR('طريقة الاحتساب',[['المصدر','سجل المشكلات السلوكية'],['الخصوصية','التقرير تجميعي ولا يتضمن أسماء ولا تفاصيل الحالات السرية']])]},
pos:()=>[tbR('الممارسات المتميزة',['الطالب','الموضوع','النوع','التاريخ','الحالة'],D.pos.filter(p=>{const s=stu(p.sid);return s&&stuOK(s)&&(!f.from||p.date>=f.from)&&(!f.to||p.date<=f.to)}).map(p=>[(stu(p.sid)||{}).name,p.topic,p.type,gf(p.date),p.st])),kvR('طريقة الاحتساب',[['المصدر','سجل السلوك المتميز'],['الدرجات','لا تُعرض ما لم يُفعَّل محرك الدرجات']])],
comp:()=>[kvR('فرص التعويض',[['نماذج ٦ المنشأة',A(D.recs.filter(r=>r.f===6).length)],['عمليات تعويض في سجل الدرجات',A(D.tx.filter(x=>x.type==='comp').length)],['محرك الدرجات',CFG0.scoring?'مفعّل':'غير مفعّل']]),kvR('طريقة الاحتساب',[['المصدر','نموذج ٦ وسجل عمليات الدرجات']])],
planEff:()=>[tbR('فاعلية الخطط',['الرمز الداخلي','المشكلة','متوسط التكرار قبل','متوسط التكرار بعد','التغير'],D.recs.filter(r=>r.f===3).map(r=>{const a=(r.d.m1||[]).map(x=>+L2(x[3])||0).filter(x=>x),b=(r.d.m2||[]).map(x=>+L2(x[3])||0).filter(x=>x),av=x=>x.length?x.reduce((p,c)=>p+c,0)/x.length:null;const A1=av(a),B1=av(b);return[(stu(r.sid)||{}).code||r.no,r.d.problem||'—',A1==null?'—':A(Math.round(A1*10)/10),B1==null?'—':A(Math.round(B1*10)/10),A1!=null&&B1!=null?A(Math.round((B1-A1)*10)/10):'—']})),kvR('طريقة الاحتساب',[['المصدر','جدولا القياس والتقييم في النموذج ٣'],['التغير','متوسط بعد − متوسط قبل (سالب = تحسن)'],['تنبيه','المقارنة صحيحة عند تساوي فترات الملاحظة']])],
cfollow:()=>{const st=s=>(D.recs.find(r=>r.f===1&&r.sid===s.id)||{st:'لم يصدر'}).st;return[tbR('ملخص الحالات',['الحالة','العدد'],CST.map(c=>[c,A(T.filter(s=>st(s)===c).length)])),tbR('غير المكتملين',['الطالب','الصف','الحالة'],T.filter(s=>!['مكتمل','مؤرشف'].includes(st(s))).map(s=>[s.name,s.grade+' / '+s.cls,st(s)])),kvR('طريقة الاحتساب',[['نسبة الاكتمال',T.length?fp(pct(T.filter(s=>['مكتمل','مؤرشف'].includes(st(s))).length,T.length)):'—'],['المصدر','سجلات النموذج ١']])]},
refs:()=>{const L=D.recs.filter(r=>r.f===7),g=k=>{const o={};L.forEach(r=>{const v=k(r)||'غير محدد';o[v]=(o[v]||0)+1});return Object.entries(o).map(x=>[x[0],A(x[1])])};return[kvR('الإحالات',[['الإجمالي',A(L.length)]]),tbR('حسب حالة الاستلام',['الحالة','العدد'],g(r=>r.x.receipt||'لم تُستلم')),tbR('حسب النتيجة',['النتيجة','العدد'],g(r=>r.x.result?'مسجلة نتيجة':'بلا نتيجة')),kvR('الخصوصية',[['ملاحظة','التقرير تجميعي ولا يتضمن أسماء الطلاب (النموذج ٧ سري)']])]},
dec:()=>{const rows=[];D.recs.filter(r=>r.f===12).forEach(r=>(r.x.dec||[]).forEach(x=>rows.push([r.no,x[0],x[1],x[2]?gf(x[2]):'—',x[3]])));return[tbR('قرارات اللجنة',['المحضر','القرار','المسؤول','الموعد','الحالة'],rows),kvR('طريقة الاحتساب',[['نسبة التنفيذ',rows.length?fp(pct(rows.filter(r=>r[4]==='نُفّذ').length,rows.length)):'—'],['المصدر','النموذج ١٢ وبيانات المتابعة الداخلية']])]},
kpi:()=>{const k=K(),n=T.length;return[kvR('مؤشرات الانضباط',[['نسبة الحضور',k.att?fp(pct(k.pr+k.lt,k.att)):'—'],['نسبة الغياب بدون عذر',k.att?fp(pct(k.un,k.att)):'—'],['المشكلات لكل ١٠٠ طالب',n?A(Math.round(cs.length*1000/n)/10):'—'],['نسبة إغلاق الحالات',cs.length?fp(pct(cs.filter(c=>c.st==='مغلقة').length,cs.length)):'—'],['ممارسات متميزة معتمدة',A(k.posOk.length)],['اكتمال الالتزام المدرسي',n?fp(pct(k.cmOk.length,n)):'—']]),kvR('طريقة الاحتساب ومصدر البيانات',[['الحضور','(حاضر + متأخر) ÷ سجلات الحضور'],['الغياب بدون عذر','غائب بدون عذر ÷ سجلات الحضور'],['المشكلات لكل ١٠٠ طالب','عدد المشكلات ÷ عدد الطلاب × ١٠٠'],['الإغلاق','المغلقة ÷ إجمالي المشكلات'],['المصدر','سجلات القسم في الجلسة']])]}};
return meta[id]()}
function repPages(pv){const r=REPS.find(x=>x[0]===pv.rp);let items=repBuild(pv.rp);const f=V.fl;
if(D.demo)items.unshift(kvR('تنبيه',[['طبيعة البيانات','بيانات تجريبية اصطناعية — لا تمثل طلابًا حقيقيين']]));
items.unshift(kvR('التصفية',[['العام الدراسي',f.year?A(f.year)+' هـ':(CFG0.year||curYear())?A(CFG0.year||curYear())+' هـ':'—'],['الفصل الدراسي',f.term||'الكل'],['الصف',f.grade||'الكل'],['الفصل',f.cls||'الكل'],['الفترة',(f.from?gf(f.from):'—')+' إلى '+(f.to?gf(f.to):'—')]]));
if(typeof CMT!=='undefined'&&CMT.mkPages)return CMT.mkPages({title:r[1],items:items},'');return['<div class="bh-mut">تعذّر بناء التقرير.</div>']}
VIEW.rep=function(){const f=V.fl,r=REPS.find(x=>x[0]===V.rp)||REPS[0];
return warnBox()+'<div class="bh-card"><h3>مركز التقارير والإحصائيات</h3><div class="bh-mut">كل التقرير بهوية المنظومة ويتبع إعداد «الغلاف». التقارير العامة تجميعية بلا تفاصيل سرية.</div><div class="bh-f"><label class="bh-full">نوع التقرير<select data-v="rp">'+opt(REPS.map(x=>[x[0],x[1]]),V.rp)+'</select></label><label>العام الدراسي (هـ)<input data-fl="year" data-keep="fy" value="'+E(f.year)+'"></label><label>الفصل الدراسي<select data-fl="term">'+opt(['الأول','الثاني','الثالث'],f.term,'الكل')+'</select></label><label>الصف<select data-fl="grade">'+opt(grades(),f.grade,'الكل')+'</select></label><label>الفصل<select data-fl="cls">'+opt(classes(),f.cls,'الكل')+'</select></label><label>من<input type="date" data-fl="from" value="'+E(f.from)+'"></label><label>إلى<input type="date" data-fl="to" value="'+E(f.to)+'"></label></div><div class="bh-mut">المصدر: '+E(r[2])+'</div><div class="bh-btns">'+B('repgo','معاينة التقرير')+'</div></div>'};
ACT.repgo=()=>{const r=REPS.find(x=>x[0]===V.rp)||REPS[0];if(!D.students.length)return toast('لا بيانات: حمّل بيانات تجريبية أو أضف طلابًا أولًا.');V.pv={rp:r[0],title:r[1],name:r[1],per:V.fl.to?gf(V.fl.to):'',spec:{t:r[1]}};draw(false)};
ACT.pvxls=async()=>{try{const items=repBuild(V.pv.rp),rows=[];items.forEach(it=>{if(it.kv)it.kv.forEach(x=>rows.push([x[0],x[1]]));if(it.tab){rows.push([it.tab.head]);rows.push(it.tab.cols);it.tab.rows.forEach(x=>rows.push(x))}rows.push([])});
if(!window.XLSX)await new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)});const ws=XLSX.utils.aoa_to_sheet(rows),wb=XLSX.utils.book_new();wb.Workbook={Views:[{RTL:true}]};XLSX.utils.book_append_sheet(wb,ws,'التقرير');XLSX.writeFile(wb,pvName()+'.xlsx')}catch(e){const items=repBuild(V.pv.rp),rows=[];items.forEach(it=>{if(it.kv)it.kv.forEach(x=>rows.push([x[0],x[1]]));if(it.tab){rows.push([it.tab.head]);rows.push(it.tab.cols);it.tab.rows.forEach(x=>rows.push(x))}rows.push([])});dlf(pvName()+'.csv','text/csv;charset=utf-8','﻿'+rows.map(r=>r.map(c=>'"'+String(c==null?'':c).replace(/"/g,'""')+'"').join(',')).join('\r\n'));toast('تعذّر تحميل مكتبة Excel، فنُزّل الملف بصيغة CSV.')}};

/* ---------- التنسيق ---------- */
const CSS=`
#v-beh{--pn:#15445A;--pt:#1E8E7E;--pa:#C98A1B;--pr:#C0392B;--pl:#D5E0DE;--pg:#F3F7F6;--gr:#0B6B4F;font-family:'Tajawal',sans-serif}
#v-beh *{box-sizing:border-box}
#v-beh .bh-hero{background:linear-gradient(135deg,#15445A,#0B6B4F);color:#fff;border-radius:16px;padding:16px;margin-bottom:10px}
#v-beh .bh-hero h2{color:#fff;margin:0 0 4px;font-size:21px}#v-beh .bh-hero p{margin:0;font-size:14px;opacity:.92}
#v-beh .bh-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}#v-beh .bh-sp{flex:1;min-width:0}
#v-beh .bh-search input{width:100%;min-height:46px;border:1.5px solid var(--pl);border-radius:12px;padding:8px 14px;font:inherit;background:#fff;margin-bottom:8px}
#v-beh .bh-nav{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;margin-bottom:6px;-webkit-overflow-scrolling:touch}
#v-beh .bh-nav button{flex:0 0 auto;display:inline-flex;align-items:center;gap:6px;border:1px solid var(--pl);background:#fff;color:var(--pn);border-radius:999px;padding:6px 13px;font:inherit;font-size:13.5px;font-weight:700;min-height:40px;cursor:pointer}
#v-beh .bh-nav button.on{background:var(--pn);color:#fff;border-color:var(--pn)}
#v-beh .bh-card{background:#fff;border:1px solid var(--pl);border-radius:14px;padding:12px;margin-bottom:10px}
#v-beh .bh-card h3{margin:0 0 8px;font-size:16px;color:var(--pn);display:flex;gap:6px;align-items:center}#v-beh .bh-card h4{margin:10px 0 6px;color:var(--pn)}
#v-beh .bh-card h3 small{font-weight:500;font-size:12px;color:#6b7f88}
#v-beh .bh-mut{color:#5C6F78;font-size:13.5px;line-height:1.8}
#v-beh .bh-warn{display:flex;gap:10px;align-items:flex-start;background:#FFF7E0;border:1px solid #E8D28A;border-radius:12px;padding:10px 12px;margin-bottom:10px;font-size:13.5px;line-height:1.8;color:#5b4710}
#v-beh .bh-note{background:#F1F7F5;border:1px solid var(--pl);border-radius:10px;padding:8px 12px;font-size:13.5px;line-height:1.8;margin:8px 0}
#v-beh .bh-tag{display:inline-block;background:#E9F0EE;color:var(--pn);border-radius:999px;padding:1px 10px;font-size:12.5px;font-weight:700}
#v-beh .bh-tag.g{background:#DDF1E7;color:#0B6B4F}#v-beh .bh-tag.w{background:#FFF0CC;color:#8a5a00}#v-beh .bh-tag.r{background:#FBE3E0;color:#9b2c20}
#v-beh .bh-q{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:0 0 12px}
#v-beh .bh-q button{display:flex;align-items:center;gap:8px;text-align:right;background:#fff;color:var(--pn);border:1px solid var(--pl);font:inherit;font-size:14px;font-weight:700;min-height:46px;padding:8px 10px;border-radius:12px;cursor:pointer}
#v-beh .bh-kp{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-bottom:12px}
#v-beh .bh-k{background:#fff;border:1px solid var(--pl);border-radius:14px;padding:10px 12px;border-top:3px solid var(--pt)}
#v-beh .bh-k small{display:block;color:#4F6B77;font-size:12.5px;font-weight:700}#v-beh .bh-k b{display:block;font-size:24px;color:var(--pn);margin-top:2px}#v-beh .bh-k i{font-style:normal;font-size:12px;color:#6b7f88}
#v-beh .bh-k.w{border-top-color:var(--pa)}#v-beh .bh-k.r{border-top-color:var(--pr)}
#v-beh .bh-two{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:10px}
#v-beh .bh-b{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:12px;border:1.5px solid var(--pn);background:var(--pn);color:#fff;font:inherit;font-weight:800;font-size:14.5px;cursor:pointer;width:auto;flex:0 0 auto}
#v-beh .bh-b.s{background:#fff;color:var(--pn);border-color:var(--pl)}#v-beh .bh-b.g{background:var(--gr);border-color:var(--gr)}#v-beh .bh-b.dn{color:#b3261e;border-color:#e3b1ad}
#v-beh .bh-b.on{background:#DDF1E7;border-color:#9ccfb2}#v-beh .bh-b[disabled]{opacity:.45;pointer-events:none}
#v-beh .bh-btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
#v-beh .bh-f{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px}
#v-beh .bh-f label{display:flex;flex-direction:column;gap:5px;font-weight:700;color:var(--pn);font-size:14px}#v-beh .bh-full{grid-column:1/-1}
#v-beh .bh-f input,#v-beh .bh-f select,#v-beh .bh-f textarea,#v-beh .bh-tb input,#v-beh .bh-tb select{width:100%;min-height:44px;border:1.5px solid var(--pl);border-radius:10px;padding:8px 10px;font:inherit;font-weight:500;color:#1F2A30;background:#fff}
#v-beh .bh-f textarea{min-height:70px;line-height:1.8}
#v-beh .bh-f input[type=radio],#v-beh .bh-f input[type=checkbox]{width:20px;min-height:0;height:20px}
#v-beh .bh-ck{display:flex!important;flex-direction:row!important;align-items:center;gap:8px;font-weight:500!important;padding:4px 0}
#v-beh .bh-hj{font-style:normal;font-weight:500;font-size:12.5px;color:#5C6F78}
#v-beh .bh-tw{overflow-x:auto;-webkit-overflow-scrolling:touch}
#v-beh .bh-tb{border-collapse:collapse;width:100%;min-width:480px;font-size:14px}
#v-beh .bh-tb th{background:var(--pn);color:#fff;padding:8px;text-align:right;font-weight:700;white-space:nowrap}#v-beh .bh-tb td{padding:7px 8px;border-bottom:1px solid var(--pl);vertical-align:middle}
#v-beh .bh-tb tr:nth-child(even) td{background:var(--pg)}#v-beh .bh-act{white-space:nowrap}#v-beh .bh-act .bh-b{min-height:36px;padding:0 10px;font-size:13px;margin-inline-start:4px}
#v-beh .bh-ei2 input,#v-beh .bh-ei2 select{min-height:40px;min-width:90px}
#v-beh .bh-chips{display:flex;gap:6px;flex-wrap:wrap}#v-beh .bh-chip{border:1px solid var(--pl);background:#fff;color:var(--pn);border-radius:10px;padding:8px 12px;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;min-height:40px}
#v-beh .bh-emp{text-align:center;padding:26px 12px;background:#fff;border:1px dashed #B9C9C6;border-radius:14px}#v-beh .bh-emp b{display:block;color:var(--pn);font-size:17px}#v-beh .bh-emp p{color:#5C6F78;margin:6px 0 12px;line-height:1.8}
#v-beh .bh-ei{width:48px;height:48px;border-radius:50%;background:#E9F0EE;color:var(--pn);display:inline-flex;align-items:center;justify-content:center;margin-bottom:6px}
#v-beh .bh-sk i{display:block;height:64px;border-radius:12px;margin-bottom:10px;background:linear-gradient(90deg,#eef3f2 25%,#f8fbfa 50%,#eef3f2 75%);background-size:200% 100%;animation:bhsk 1.1s infinite}
@keyframes bhsk{from{background-position:200% 0}to{background-position:-200% 0}}
#v-beh .bh-fg{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:10px}
#v-beh .bh-fc{background:#fff;border:1px solid var(--pl);border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px;transition:box-shadow .15s}#v-beh .bh-fc:hover{box-shadow:0 4px 14px rgba(21,68,90,.12)}
#v-beh .bh-fc small{display:block;color:#5C6F78}#v-beh .bh-fi{width:40px;height:40px;border-radius:12px;background:#E3F1EC;color:var(--gr);display:inline-flex;align-items:center;justify-content:center;flex:none}
#v-beh .bh-hb{display:grid;grid-template-columns:110px 1fr 44px;gap:8px;align-items:center;margin:6px 0;font-size:13.5px}#v-beh .bh-hb>div{height:12px;background:#E9F0EE;border-radius:8px;overflow:hidden}#v-beh .bh-hb i{display:block;height:100%;background:linear-gradient(90deg,var(--gr),var(--pt));border-radius:8px}
#v-beh .bh-dn{display:flex;gap:14px;align-items:center;flex-wrap:wrap}#v-beh .bh-lg{font-size:13px;margin:3px 0}#v-beh .bh-lg i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-inline-end:6px}
#v-beh .bh-cmp{margin:8px 0;font-size:13px}#v-beh .bh-cmp>div{display:flex;align-items:center;gap:6px;margin:2px 0}#v-beh .bh-cmp span{width:34px}#v-beh .bh-cmp i{display:block;height:10px;background:var(--pa);border-radius:6px}#v-beh .bh-cmp i.g{background:var(--gr)}
#v-beh .bh-tl{border-inline-start:2px solid var(--pl);padding-inline-start:14px}#v-beh .bh-ti{position:relative;margin-bottom:12px}#v-beh .bh-ti>i{position:absolute;inset-inline-start:-21px;top:5px;width:12px;height:12px;border-radius:50%;background:var(--pt)}
#v-beh .bh-ti.c>i{background:var(--pr)}#v-beh .bh-ti.p>i{background:var(--gr)}#v-beh .bh-ti.a>i{background:var(--pa)}#v-beh .bh-ti small{display:block;color:#5C6F78}
#v-beh .bh-st{width:38px;height:38px;border-radius:10px;border:1.5px solid var(--pl);background:#fff;cursor:pointer;font:inherit;font-weight:800}
#v-beh .bh-st.on.p{background:#DDF1E7;border-color:var(--gr);color:var(--gr)}#v-beh .bh-st.on.e{background:#FFF0CC;border-color:var(--pa);color:#8a5a00}#v-beh .bh-st.on.u{background:#FBE3E0;border-color:var(--pr);color:var(--pr)}#v-beh .bh-st.on.l{background:#E3EDF8;border-color:#3B73B9;color:#3B73B9}
#v-beh .bh-tlb{display:inline-flex;gap:4px}#v-beh .bh-tlb i{font-style:normal;font-size:12px;border:1px solid var(--pl);border-radius:6px;padding:1px 7px;color:#6b7f88}#v-beh .bh-tlb i.on{background:var(--pa);color:#fff;border-color:var(--pa)}
#v-beh .bh-drop{display:flex;align-items:center;justify-content:center;gap:8px;border:2px dashed #B9C9C6;border-radius:12px;padding:16px;color:var(--pn);font-weight:700;cursor:pointer;background:var(--pg)}
#v-beh .bh-evs{display:flex;gap:10px;flex-wrap:wrap;margin-top:8px}#v-beh .bh-evi{width:120px;font-size:12px;text-align:center}#v-beh .bh-evi img{width:100%;height:80px;object-fit:cover;border-radius:8px}
#v-beh .bh-al{display:flex;gap:10px;align-items:center;border:1px solid var(--pl);border-inline-start:4px solid var(--pa);border-radius:10px;padding:8px 10px;margin-bottom:6px}#v-beh .bh-al.late{border-inline-start-color:var(--pr);background:#FEF6F5}#v-beh .bh-al small{display:block;color:#5C6F78}
#v-beh .bh-cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:10px 0}#v-beh .bh-ch{text-align:center;font-size:12px;font-weight:700;color:var(--pn)}
#v-beh .bh-cd{min-height:52px;border:1px solid var(--pl);border-radius:8px;padding:3px 5px;position:relative;font-size:13px}#v-beh .bh-cd.e{border:0}#v-beh .bh-cd small{display:block;font-size:10px;color:#6b7f88}#v-beh .bh-cd.t{outline:2px solid var(--pt)}#v-beh .bh-cd.h{background:#FFF7E0}#v-beh .bh-cd i{position:absolute;bottom:2px;left:4px;font-style:normal;font-size:11px;background:var(--pa);color:#fff;border-radius:999px;padding:0 6px}
#v-beh .bh-steps{display:flex;gap:6px;overflow-x:auto;margin-bottom:10px}#v-beh .bh-steps button{flex:1 0 auto;display:flex;align-items:center;gap:6px;border:1px solid var(--pl);background:#fff;border-radius:12px;padding:6px 10px;font:inherit;font-size:13px;cursor:pointer;min-height:42px}#v-beh .bh-steps i{font-style:normal;width:24px;height:24px;border-radius:50%;background:var(--pl);color:var(--pn);display:inline-flex;align-items:center;justify-content:center;font-weight:800}
#v-beh .bh-steps .on{border-color:var(--pn);background:var(--pn);color:#fff}#v-beh .bh-steps .on i{background:#fff}#v-beh .bh-steps .dn i{background:var(--gr);color:#fff}
#v-beh .bh-ed{display:grid;grid-template-columns:1fr;gap:12px}#v-beh .bh-edr{overflow:hidden}#v-beh .bh-ed.mob .bh-edl{display:none}#v-beh .bh-ed:not(.mob) .bh-edr{display:none}
#v-beh .bh-b.mob{display:inline-flex}
@media(min-width:1100px){#v-beh .bh-ed{grid-template-columns:minmax(380px,1fr) minmax(380px,1fr)}#v-beh .bh-ed .bh-edl,#v-beh .bh-ed .bh-edr,#v-beh .bh-ed.mob .bh-edl,#v-beh .bh-ed:not(.mob) .bh-edr{display:block}#v-beh .bh-b.mob{display:none}}
@media(max-width:640px){#v-beh .bh-hb{grid-template-columns:80px 1fr 40px}}
/* ---- صفحات النماذج ---- */
#behSheet .bf{font-family:'Tajawal',sans-serif;color:#111;direction:rtl;font-size:13.5px;display:flex;flex-direction:column;gap:7px}
#behSheet .bf-hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:start;gap:8px}
#behSheet .bf-mt{order:1;text-align:right;line-height:1.55;font-size:12.5px;color:#222}#behSheet .bf-mt b{display:block;font-size:13.5px}#behSheet .bf-mt span{display:block}
#behSheet .bf-lgw{order:2;text-align:center}#behSheet .bf-lg{height:58px;width:auto;max-width:150px;object-fit:contain}
#behSheet .bf-cl{order:3;text-align:left}#behSheet .bf-cls{display:inline-block;border:1.5px solid #C0392B;color:#C0392B;border-radius:7px;padding:2px 14px;font-weight:800;font-size:13px}#behSheet .bf-cls.x{background:#C0392B;color:#fff}
#behSheet .bf-tt{text-align:center;margin:4px 0 2px}#behSheet .bf-tt h1{margin:0;font-size:21px;color:#0B8A5E;font-weight:800;line-height:1.5}#behSheet .bf-tt small{display:block;color:#5a6a63;font-size:12px}
#behSheet .bf-s{background:#0B6B4F;color:#fff;font-weight:800;padding:6px 12px;border-radius:4px;margin-top:6px;font-size:14px}
#behSheet .bf-p{margin:4px 2px;line-height:1.9;font-size:13.5px}#behSheet .bf-p.b{font-weight:800;color:#0B6B4F}
#behSheet .bf-r{display:grid;gap:8px;margin:2px 0}
#behSheet .bf-f{display:flex;align-items:flex-end;gap:6px;border:1px solid #cfd8d5;border-radius:4px;padding:6px 10px;min-height:34px}#behSheet .bf-f b{color:#0B6B4F;white-space:nowrap;font-size:13px}#behSheet .bf-f i{flex:1;font-style:normal;border-bottom:1.3px dotted #555;min-height:18px;padding:0 4px;font-weight:600;overflow-wrap:anywhere}
#behSheet .bf-i{line-height:2.3;margin:4px 2px}#behSheet .bf-iv{display:inline-block;min-width:130px;border-bottom:1.3px dotted #555;font-style:normal;font-weight:600;padding:0 6px;text-align:center}
#behSheet .bf-a{border:1px solid #cfd8d5;border-radius:4px;padding:6px 10px}#behSheet .bf-a b{display:block;color:#0B6B4F;font-size:13px;margin-bottom:2px}
#behSheet .bf-ab{background-image:repeating-linear-gradient(transparent 0 27px,#9aa 27px 28px);line-height:28px;font-weight:600;white-space:pre-wrap}
#behSheet .bf-t{width:100%;border-collapse:collapse;font-size:12.5px}#behSheet .bf-t th{background:#0B6B4F;color:#fff;font-weight:700;padding:6px 4px;border:1px solid #fff;text-align:center;line-height:1.5}#behSheet .bf-t td{border:1px solid #cfd8d5;height:29px;padding:2px 5px;vertical-align:middle;overflow-wrap:anywhere}
#behSheet .bf-t td.c{text-align:center}#behSheet .bf-t td.b{font-weight:800;text-align:center}
#behSheet .bf-c{display:flex;flex-direction:column;gap:5px;border:1px solid #cfd8d5;border-radius:4px;padding:6px 10px}#behSheet .bf-c b{color:#0B6B4F}
#behSheet .bf-ck{display:flex;align-items:center;gap:8px;line-height:1.7}#behSheet .bx{width:16px;height:16px;border:1.5px solid #111;border-radius:3px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;flex:none}
#behSheet .bf-n{font-size:12.5px;line-height:1.8;margin-top:4px}#behSheet .bf-n .b{font-weight:800}
#behSheet .bf-gs{display:grid;gap:14px;margin-top:10px}#behSheet .bf-g{border:1px solid #cfd8d5;border-radius:4px;padding:8px 12px;font-size:13px;position:relative;min-height:96px}#behSheet .bf-g b{display:block;color:#0B6B4F;margin-bottom:4px}
#behSheet .bf-gl{display:flex;gap:6px;align-items:flex-end;margin:6px 0}#behSheet .bf-gl span{white-space:nowrap}#behSheet .bf-gl i{flex:1;font-style:normal;border-bottom:1.3px dotted #555;min-height:16px;font-weight:600}
#behSheet .bf-stamp{position:absolute;left:12px;bottom:8px;border:1.3px dashed #889;border-radius:6px;padding:10px 20px;color:#889;font-size:12px}
#behSheet .bf-big{text-align:center;font-size:19px;line-height:2.1;margin:6px 0}#behSheet .bf-big.nm{font-size:26px;font-weight:800;color:#0B6B4F}
#behSheet.ls .pg,#behSheet .ls{box-sizing:border-box}
#behSheet.p.multi.ls{width:1123px}#behSheet.ls .pg{width:1123px;height:794px;padding:26px 36px 22px}
`;
function injectCss(){if($('behCss'))return;const s=document.createElement('style');s.id='behCss';s.textContent=CSS;document.head.appendChild(s)}
function afterDraw(){const sh=$('behSheet');if(!sh)return;const run=()=>{try{if(window.covAll)covAll();autoFit(sh);fitBox('behBox','behSheet')}catch(e){console.warn(e)}};run();setTimeout(run,250);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(run)}
/* ---------- الأحداث ---------- */
ACT.tab=el=>go(el.dataset.t);
let wired=0;
function wire(){if(wired)return;wired=1;const root=$('v-beh');
root.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||!root.contains(el))return;const f=ACT[el.dataset.a];if(!f)return;try{f(el,e)}catch(er){console.error(er);toast('حدث خطأ: '+er.message)}});
const ED=()=>V.ed&&D.recs.find(x=>x.id===V.ed.id);
const mark=()=>{if(V.ed)V.ed.dirty=1};
function handle(e,ch){const t=e.target,ds=t.dataset;if(!ds)return;const val=t.type==='checkbox'?t.checked:t.value;
if(ds.q!==undefined){V.q=t.value;draw();return}
if(ds.k!==undefined){const r=ED();if(!r)return;r.d[ds.k]=val;mark();if(ch&&(t.tagName==='SELECT'||t.type==='date'))draw();else refreshPrev();return}
if(ds.t!==undefined&&ds.r!==undefined){const r=ED();if(!r)return;const a=(r.d[ds.t]=r.d[ds.t]||[]);while(a.length<=+ds.r)a.push([]);a[+ds.r][+ds.c]=val;mark();if(t.tagName==='SELECT'&&ch)draw();else refreshPrev();return}
if(ds.ck!==undefined){const r=ED();if(!r)return;const sp=FM(r.f),c=sp.b.find(i=>i.c&&i.c.k===ds.ck).c;if(c.one)r.d[ds.ck]=ds.o;else{const a=(r.d[ds.ck]=r.d[ds.ck]||[]);const i=a.indexOf(ds.o);if(t.checked&&i<0)a.push(ds.o);if(!t.checked&&i>=0)a.splice(i,1)}mark();refreshPrev();return}
if(ds.x!==undefined){const r=ED();if(!r)return;r.x[ds.x]=val;mark();if(ch)draw();return}
if(ds.dec!==undefined){const r=ED();if(!r)return;const p=ds.dec.split(':');r.x.dec[+p[0]][+p[1]]=val;mark();return}
if(ds.st!==undefined){const r=ED();if(!r)return;r.st=val;mark();return}
if(ds.pick!==undefined){pickStudent(t.value);return}
if(ds.cf!==undefined){(V.cf=V.cf||{})[ds.cf]=val;if(ch&&t.tagName==='SELECT')draw();return}
if(ds.pf!==undefined){(V.pf=V.pf||{})[ds.pf]=val;if(ch&&t.tagName==='SELECT')draw();return}
if(ds.mf!==undefined){(V.mf=V.mf||{})[ds.mf]=val;return}
if(ds.rf!==undefined){(V.rf=V.rf||{})[ds.rf]=val;return}
if(ds.fl!==undefined){V.fl[ds.fl]=val;if(ch)draw();return}
if(ds.av!==undefined){if(ds.av==='date')V.attDate=val;else V.attCls=val;draw();return}
if(ds.v!==undefined){V[ds.v]=val;draw();return}
if(ds.cfg!==undefined){CFG0[ds.cfg]=val;saveCfg();if(ch)draw();return}
if(ds.rst!==undefined){const r=D.recs.find(x=>x.id===ds.rst);if(r){r.st=val;audit('تغيير حالة',r.no);draw()}return}
if(ds.cst!==undefined){const c=cse(ds.cst);if(c){c.st=val;audit('حالة مشكلة',val);draw()}return}
if(ds.pst!==undefined){const r=D.recs.find(x=>x.id===ds.pst);if(r){r.st=val;draw()}return}
if(ds.ev!==undefined&&t.files){addFiles(ds.ev,t.files);t.value='';return}
if(ds.imp!==undefined&&t.files&&t.files[0]){readRows(t.files[0]).then(rows=>{V.imp=buildImp(rows);draw()}).catch(er=>toast('تعذّر قراءة الملف: '+er.message));return}}
root.addEventListener('input',e=>{const t=e.target;if(t.tagName==='SELECT'||t.type==='date'||t.type==='checkbox'||t.type==='radio'||t.type==='file')return;handle(e,false)});
root.addEventListener('change',e=>handle(e,true));
root.addEventListener('dragover',e=>{if(e.target.closest&&e.target.closest('.bh-drop'))e.preventDefault()});
root.addEventListener('drop',e=>{const d=e.target.closest&&e.target.closest('.bh-drop');if(!d)return;e.preventDefault();addFiles(d.dataset.drop,e.dataTransfer.files)});
addEventListener('beforeunload',e=>{if(V.ed&&V.ed.dirty){e.preventDefault();e.returnValue=''}});
addEventListener('resize',()=>{try{fitBox('behBox','behSheet')}catch(e){}})}
window.behInit=function(){injectCss();wire();if(!CFG0.year)CFG0.year=curYear();V.ed=null;V.pv=null;V.busy=1;draw(false);setTimeout(()=>{V.busy=0;draw(false)},180)};
})();
