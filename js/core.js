"use strict";
const FACTS=[
{en:"Bangladesh has 9 falcon species: 5 migratory and 4 resident. The residents are the red-necked falcon (turmuti), laggar falcon, oriental hobby and pied falconet.",bn:"বাংলাদেশে বাজের ৯টি প্রজাতি আছে: ৫টি পরিযায়ী ও ৪টি আবাসিক। আবাসিক হলো তুরমতি (লালঘাড় বাজ), লাগ্গার বাজ, ওরিয়েন্টাল হবি ও পাইড ফ্যালকনেট।",src:"Banglapedia, “Falcon”"},
{en:"The peregrine (shaheen) falcon is an uncommon winter visitor to Bangladesh, regularly present September–April, and crow-sized at 36–58 cm. Its hunting dive (the stoop) is the fastest recorded animal movement, commonly cited up to about 389 km/h. Globally it is listed as Least Concern (IUCN).",bn:"শাহীন বাজ বাংলাদেশে অসাধারণ (কম দেখা যায় এমন) শীতের অতিথি, নিয়মিত সেপ্টেম্বর–এপ্রিলে থাকে, কাকের মতো আকারের, ৩৬–৫৮ সেমি। এর শিকারি ঝাঁপ (স্টুপ) প্রাণীর সবচেয়ে দ্রুত নথিভুক্ত গতি, সাধারণত প্রায় ৩৮৯ কিমি/ঘণ্টা পর্যন্ত বলা হয়। বিশ্বব্যাপী এটি Least Concern তালিকাভুক্ত (IUCN)।",src:"eBird/Birdfact records 2019–2024; speed “commonly cited”; IUCN (global)"},
{en:"The Amur falcon is a passage migrant through Bangladesh, mainly in October–November. In the same raptor analysis, peregrines stayed roughly October–January.",bn:"আমুর বাজ বাংলাদেশের ওপর দিয়ে যাওয়া পথের পরিযায়ী, মূলত অক্টোবর–নভেম্বরে। একই শিকারি-পাখি বিশ্লেষণে শাহীন বাজ প্রায় অক্টোবর–জানুয়ারি পর্যন্ত থাকে।",src:"eBird raptor analysis 2010–2024"},
{en:"Kestrels hover head-to-wind over open ground, watching below; hobbies are fast, acrobatic hunters of birds and insects. Behaviour is often the first identification clue.",bn:"কেস্ট্রেল খোলা জমির ওপরে বাতাসের মুখোমুখি ভেসে নিচে নজর রাখে; হবি দ্রুত, কসরতি শিকারি — পাখি ও পোকা ধরে। আচরণই প্রায়ই শনাক্তকরণের প্রথম সূত্র।",src:"Banglapedia, “Falcon”"},
{en:"The red-necked falcon (turmuti) — chestnut head, bluish-grey above, white below — was common in Dhaka city into the early 1970s.",bn:"তুরমতি (লালঘাড় বাজ) — বাদামি-লাল মাথা, ওপরে নীলচে-ধূসর, নিচে সাদা — ১৯৭০-এর দশকের শুরু পর্যন্ত ঢাকা শহরে সাধারণ ছিল।",src:"Banglapedia, “Falcon”"},
{en:"Falcons kill mainly with a notched beak — the tomial tooth — unlike hawks and eagles, which kill mainly with their feet.",bn:"বাজ মূলত খাঁজকাটা ঠোঁট (টোমিয়াল দাঁত) দিয়ে শিকার মারে — বাজপাখি ও ঈগলের মতো নয়, যারা মূলত পা দিয়ে মারে।",src:"General reference"},
];
const SPECIES=[
{id:"red-necked",en:"Red-necked Falcon (Turmuti)",bn:"তুরমতি",sci:"Falco chicquera",status:"resident",note:"Chestnut head, bluish-grey above, white below. Was common in Dhaka city into the early 1970s.",notebn:"বাদামি-লাল মাথা, ওপরে নীলচে-ধূসর, নিচে সাদা। ১৯৭০-এর দশকের শুরু পর্যন্ত ঢাকায় সাধারণ ছিল।"},
{id:"laggar",en:"Laggar Falcon",bn:"লাগ্গার বাজ",sci:"Falco jugger",status:"resident",note:"Ashy brown with narrow moustachial stripes.",notebn:"ছাই-বাদামি গা, সরু গোঁফ-দাগ।"},
{id:"oriental-hobby",en:"Oriental Hobby",bn:"ওরিয়েন্টাল হবি",sci:"Falco severus",status:"resident",note:"Slaty grey, blackish head, rufous thighs. Hobbies are fast, acrobatic hunters of birds and insects.",notebn:"স্লেট-ধূসর গা, কালচে মাথা, লালচে ঊরু। হবি দ্রুত, কসরতি শিকারি — পাখি ও পোকা ধরে।"},
{id:"pied-falconet",en:"Pied Falconet",bn:"পাইড ফ্যালকনেট",sci:"Microhierax melanoleucos",status:"resident",note:"Black above, pure white below — a striking black-and-white falconet.",notebn:"ওপরে কালো, নিচে খাঁটি সাদা — চোখে পড়ার মতো কালো-সাদা ফ্যালকনেট।"},
{id:"lesser-kestrel",en:"Lesser Kestrel",bn:"লেসার কেস্ট্রেল",sci:"Falco naumanni",status:"migratory",note:"A migratory kestrel. Kestrels hover head-to-wind over open ground.",notebn:"পরিযায়ী কেস্ট্রেল। কেস্ট্রেল খোলা জমির ওপরে বাতাসের মুখোমুখি ভেসে থাকে।"},
{id:"peregrine",en:"Peregrine / Shaheen Falcon",bn:"শাহীন বাজ",sci:"Falco peregrinus",status:"migratory",size:"36–58 cm",note:"Crow-sized, slaty above, black head with moustachial stripes. Uncommon winter visitor, regularly September–April; famous for the hunting stoop, commonly cited up to ~389 km/h.",notebn:"কাকের মতো আকার, ওপরে স্লেট রঙ, কালো মাথা ও গোঁফ-দাগ। কম দেখা যায় এমন শীতের অতিথি, নিয়মিত সেপ্টেম্বর–এপ্রিল; শিকারি স্টুপের জন্য বিখ্যাত, সাধারণত প্রায় ৩৮৯ কিমি/ঘণ্টা পর্যন্ত বলা হয়।"},
{id:"eurasian-hobby",en:"Eurasian Hobby",bn:"ইউরেশীয় হবি",sci:"Falco subbuteo",status:"migratory",note:"A migratory hobby. Hobbies are fast, acrobatic hunters of birds and insects.",notebn:"পরিযায়ী হবি। হবি দ্রুত, কসরতি শিকারি — পাখি ও পোকা ধরে।"},
{id:"common-kestrel",en:"Common / Eurasian Kestrel",bn:"সাধারণ / ইউরেশীয় কেস্ট্রেল",sci:"Falco tinnunculus",status:"migratory",note:"Brick-red above, grey head. Hovers above roads and fields, head-to-wind over open ground.",notebn:"ওপরে ইট-লাল, মাথা ধূসর। রাস্তা ও মাঠের ওপরে, খোলা জমিতে বাতাসের মুখোমুখি ভেসে থাকে।"},
{id:"amur",en:"Amur Falcon",bn:"আমুর বাজ",sci:"Falco amurensis",status:"migratory",note:"Male slaty-grey with rusty-red vent and thighs. Passage migrant, mainly October–November.",notebn:"পুরুষ স্লেট-ধূসর, মরচে-লাল পেটের নিচ ও ঊরু। পথের পরিযায়ী, মূলত অক্টোবর–নভেম্বর।"},
];
const CLUES=[
{id:"hover",en:"Hovering head-to-wind over a field or road",bn:"মাঠ বা রাস্তার ওপরে বাতাসের মুখোমুখি ভেসে আছে",scores:{"common-kestrel":3,"lesser-kestrel":2}},
{id:"chestnut-head",en:"Chestnut head, bluish-grey above, white below",bn:"বাদামি-লাল মাথা, ওপরে নীলচে-ধূসর, নিচে সাদা",scores:{"red-necked":3}},
{id:"black-white",en:"Tiny falconet, black above and pure white below",bn:"ছোট ফ্যালকনেট, ওপরে কালো ও নিচে খাঁটি সাদা",scores:{"pied-falconet":3}},
{id:"black-hood",en:"Crow-sized, slaty above, black head with moustachial stripes",bn:"কাকের মতো আকার, ওপরে স্লেট, কালো মাথা ও গোঁফ-দাগ",scores:{peregrine:3,laggar:1}},
{id:"rusty-thighs",en:"Rusty-red / rufous thighs (and vent)",bn:"মরচে-লাল / লালচে ঊরু (ও পেটের নিচ)",scores:{amur:3,"oriental-hobby":2}},
{id:"brick-red",en:"Brick-red back with a grey head",bn:"ইট-লাল পিঠ, ধূসর মাথা",scores:{"common-kestrel":3}},
{id:"ashy-brown",en:"Ashy brown with narrow moustachial stripes",bn:"ছাই-বাদামি গা, সরু গোঁফ-দাগ",scores:{laggar:3,peregrine:1}},
{id:"acrobatic",en:"Fast, acrobatic chase after birds or insects",bn:"পাখি বা পোকার পেছনে দ্রুত কসরতি ধাওয়া",scores:{"eurasian-hobby":2,"oriental-hobby":2,peregrine:1}},
];
const QUIZ=[
{q:"How many falcon species does Bangladesh have?",qbn:"বাংলাদেশে বাজের কয়টি প্রজাতি আছে?",o:["9","4","20"],obn:["৯","৪","২০"],a:0,why:"Banglapedia lists 9 species: 5 migratory and 4 resident.",whybn:"বাংলাপিডিয়ায় ৯টি প্রজাতি: ৫টি পরিযায়ী ও ৪টি আবাসিক।"},
{q:"Which of these is a resident falcon in Bangladesh?",qbn:"কোনটি বাংলাদেশের আবাসিক বাজ?",o:["Amur falcon","Red-necked falcon (turmuti)","Peregrine falcon"],obn:["আমুর বাজ","তুরমতি","শাহীন বাজ"],a:1,why:"The turmuti is one of the 4 residents; amur and peregrine are migratory.",whybn:"তুরমতি ৪টি আবাসিকের একটি; আমুর ও শাহীন পরিযায়ী।"},
{q:"When is the peregrine regularly present in Bangladesh?",qbn:"শাহীন বাজ নিয়মিত কখন বাংলাদেশে থাকে?",o:["June–August","All year","September–April"],obn:["জুন–আগস্ট","সারা বছর","সেপ্টেম্বর–এপ্রিল"],a:2,why:"It is an uncommon winter visitor, regularly September–April.",whybn:"এটি কম দেখা যায় এমন শীতের অতিথি, নিয়মিত সেপ্টেম্বর–এপ্রিল।"},
{q:"The peregrine's hunting stoop is commonly cited up to about…",qbn:"শাহীন বাজের শিকারি স্টুপ সাধারণত প্রায় কত পর্যন্ত বলা হয়?",o:["120 km/h","389 km/h","60 km/h"],obn:["১২০ কিমি/ঘণ্টা","৩৮৯ কিমি/ঘণ্টা","৬০ কিমি/ঘণ্টা"],a:1,why:"Commonly cited up to ~389 km/h — the fastest recorded animal movement.",whybn:"সাধারণত প্রায় ৩৮৯ কিমি/ঘণ্টা পর্যন্ত বলা হয় — প্রাণীর সবচেয়ে দ্রুত নথিভুক্ত গতি।"},
{q:"The Amur falcon passes through Bangladesh mainly in…",qbn:"আমুর বাজ মূলত কখন বাংলাদেশের ওপর দিয়ে যায়?",o:["October–November","March–April","July"],obn:["অক্টোবর–নভেম্বর","মার্চ–এপ্রিল","জুলাই"],a:0,why:"It is a passage migrant, mainly October–November (eBird raptor analysis 2010–2024).",whybn:"এটি পথের পরিযায়ী, মূলত অক্টোবর–নভেম্বর (ইবার্ড শিকারি-পাখি বিশ্লেষণ ২০১০–২০২৪)।"},
{q:"A brick-red-backed falcon hovering over a field is most likely a…",qbn:"মাঠের ওপরে ভেসে থাকা ইট-লাল পিঠের বাজ সম্ভবত…",o:["Pied falconet","Common kestrel","Laggar falcon"],obn:["পাইড ফ্যালকনেট","সাধারণ কেস্ট্রেল","লাগ্গার বাজ"],a:1,why:"Common kestrel: brick-red above, grey head, hovers above roads and fields.",whybn:"সাধারণ কেস্ট্রেল: ওপরে ইট-লাল, মাথা ধূসর, রাস্তা ও মাঠের ওপরে ভেসে থাকে।"},
{q:"The red-necked falcon was common in Dhaka city until…",qbn:"তুরমতি ঢাকা শহরে কতদিন পর্যন্ত সাধারণ ছিল?",o:["The early 1970s","Last year","It never lived in Dhaka"],obn:["১৯৭০-এর দশকের শুরু","গত বছর","ঢাকায় কখনোই ছিল না"],a:0,why:"Banglapedia: common in Dhaka city into the early 1970s.",whybn:"বাংলাপিডিয়া: ১৯৭০-এর দশকের শুরু পর্যন্ত ঢাকায় সাধারণ ছিল।"},
{q:"Falcons kill mainly with…",qbn:"বাজ মূলত কী দিয়ে শিকার মারে?",o:["Their feet, like eagles","A notched beak (tomial tooth)","Their tail"],obn:["পা দিয়ে, ঈগলের মতো","খাঁজকাটা ঠোঁট (টোমিয়াল দাঁত) দিয়ে","লেজ দিয়ে"],a:1,why:"The tomial tooth — unlike hawks and eagles, which kill mainly with their feet.",whybn:"টোমিয়াল দাঁত দিয়ে — বাজপাখি ও ঈগল মূলত পা দিয়ে মারে।"},
];
function searchSpecies(q,status){q=(q||"").trim().toLowerCase();return SPECIES.filter(s=>(!status||status==="all"||s.status===status)&&(!q||(s.en+" "+s.bn+" "+s.sci+" "+s.note+" "+s.notebn).toLowerCase().includes(q)));}
function identify(clueIds){const scores={};(clueIds||[]).forEach(id=>{const c=CLUES.find(x=>x.id===id);if(!c)return;Object.entries(c.scores).forEach(([sp,pts])=>{scores[sp]=(scores[sp]||0)+pts;});});
 return Object.entries(scores).map(([id,score])=>({id,score})).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id));}
const STOOP_KMH=389;
function speedTool(kmh){const v=Number(kmh);if(kmh===""||kmh===null||kmh===undefined||!Number.isFinite(v)||v<0||v>500)return{error:"speed"};
 return{kmh:v,ms:v/3.6,mph:v*0.621371192,stoopPct:v/STOOP_KMH*100,busX:v/60,carX:v/100};}
function isRealDate(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(s||""))return false;const[y,m,d]=s.split("-").map(Number);const dt=new Date(Date.UTC(y,m-1,d));
 return dt.getUTCFullYear()===y&&dt.getUTCMonth()===m-1&&dt.getUTCDate()===d;}
const LOG_SPECIES=SPECIES.map(s=>s.id).concat("other");
function validateLog(e,today){const errs=[];if(!e||typeof e!=="object"||Array.isArray(e))return["empty"];
 if(!isRealDate(e.date))errs.push("date");else if(today&&e.date>today)errs.push("future");
 if(!LOG_SPECIES.includes(e.species))errs.push("species");
 if(!e.place||!String(e.place).trim())errs.push("place");
 if(String(e.place||"").length>120)errs.push("place-long");
 const n=Number(e.count);if(!Number.isInteger(n)||n<1||n>10000)errs.push("count");
 if(e.notes!==undefined&&e.notes!==null&&(typeof e.notes!=="string"||e.notes.length>500))errs.push("notes");
 return errs;}
function logTotals(log){const list=Array.isArray(log)?log:[];return{entries:list.length,birds:list.reduce((s,e)=>s+(Number(e.count)||0),0),
 species:new Set(list.map(e=>e.species)).size};}
function validateImport(data,today){const errs=[];
 if(!data||typeof data!=="object"||Array.isArray(data))return{ok:false,errors:["not-object"]};
 const allowed=["app","version","log","best","favourites"];
 Object.keys(data).forEach(k=>{if(!allowed.includes(k))errs.push("unknown:"+k);});
 if(data.app!=="falcon-bd")errs.push("app");
 if(data.version!==1)errs.push("version");
 if(!Array.isArray(data.log))errs.push("log");
 else{const entryKeys=["date","species","place","count","notes"];
  data.log.forEach((e,i)=>{if(!e||typeof e!=="object"||Array.isArray(e)){errs.push("entry:"+i);return;}
   Object.keys(e).forEach(k=>{if(!entryKeys.includes(k))errs.push("entry-key:"+i+":"+k);});
   validateLog(e,today).forEach(x=>errs.push("entry:"+i+":"+x));});}
 if(data.best!==undefined&&data.best!==null&&(!Number.isInteger(data.best)||data.best<0||data.best>QUIZ.length))errs.push("best");
 if(data.favourites!==undefined&&(!Array.isArray(data.favourites)||data.favourites.some(f=>!SPECIES.some(s=>s.id===f))))errs.push("favourites");
 return{ok:errs.length===0,errors:errs};}
function scoreQuiz(ans){return QUIZ.reduce((s,q,i)=>s+(ans[i]===q.a?1:0),0);}
function toBnDigits(s){return String(s).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);}
const api={FACTS,SPECIES,CLUES,QUIZ,STOOP_KMH,LOG_SPECIES,searchSpecies,identify,speedTool,isRealDate,validateLog,logTotals,validateImport,scoreQuiz,toBnDigits};
if(typeof module!=="undefined")module.exports=api; if(typeof window!=="undefined")window.FALCON=api;
