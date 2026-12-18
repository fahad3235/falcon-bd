"use strict";
const C=window.FALCON;let lang=localStorage.getItem("falcon-lang")||"en";
const $=id=>document.getElementById(id);const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T={en:{tabs:["Guide","Species","Identify","Speed tool","Sighting log","Quiz"],src:"Source",search:"Search name, বাংলা name or scientific name…",all:"All",resident:"Resident",migratory:"Migratory",empty:"No species match. Try another word.",fav:"Favourite",results:"species shown",translit:"বাংলা names marked by transliteration where a settled Bangla name is not given in the sources used.",
 clueIntro:"Tick every clue you actually saw. Species are ranked by matching points.",disclaimer:"Helper only — not a definitive ID. Confirm with a field guide or an experienced birder before recording.",points:"points",noClue:"Tick at least one clue to see a ranking.",
 speed:"Dive-speed explorer",speedLabel:"Speed (km/h, 0–500)",speedErr:"Enter a speed between 0 and 500 km/h.",stoop:"of the peregrine stoop (~389 km/h, commonly cited)",bus:"× a 60 km/h city bus",car:"× a 100 km/h highway car",
 log:"Log a sighting",date:"Date",species:"Species",other:"Other / unsure",where:"Place (required)",count:"Count (whole number, 1–10000)",notes:"Notes (optional)",add:"Add to log",del:"Delete",noLog:"No sightings logged yet. Your log ships empty and stays in this browser.",
 totals:"Totals",entries:"entries",birds:"birds counted",speciesSeen:"species",exp:"Export my data (JSON)",imp:"Import JSON",erase:"Erase all my data",eraseHint:"Type DELETE to confirm erasing log, favourites and best score.",
 quiz:"Quiz — 8 questions",score:"Score quiz",best:"Best score",correct:"Correct",wrong:"Not quite",
 errs:{date:"enter a real date",future:"date cannot be in the future",species:"choose a species",place:"place is required","place-long":"place is too long (max 120 characters)",count:"count must be a whole number 1–10000",notes:"notes are too long (max 500 characters)",empty:"nothing to add",fix:"Please fix: "}},
bn:{tabs:["গাইড","প্রজাতি","শনাক্তকরণ","গতির টুল","দর্শন লগ","কুইজ"],src:"উৎস",search:"নাম, বাংলা নাম বা বৈজ্ঞানিক নাম খুঁজুন…",all:"সব",resident:"আবাসিক",migratory:"পরিযায়ী",empty:"কোনো প্রজাতি মেলেনি। অন্য শব্দ চেষ্টা করুন।",fav:"প্রিয়",results:"টি প্রজাতি দেখানো হচ্ছে",translit:"যেখানে ব্যবহৃত উৎসে নির্দিষ্ট বাংলা নাম দেওয়া নেই, সেখানে বাংলা নাম প্রতিবর্ণীকরণ (ট্রান্সলিটারেশন)।",
 clueIntro:"যেসব সূত্র সত্যিই দেখেছেন, সবগুলোতে টিক দিন। মিলের পয়েন্ট অনুযায়ী প্রজাতি সাজানো হয়।",disclaimer:"শুধু সহায়ক — নিশ্চিত শনাক্তকরণ নয়। নথিভুক্ত করার আগে ফিল্ড গাইড বা অভিজ্ঞ পাখি-দর্শকের সঙ্গে মিলিয়ে নিন।",points:"পয়েন্ট",noClue:"র‍্যাংকিং দেখতে অন্তত একটি সূত্রে টিক দিন।",
 speed:"ঝাঁপের গতি অন্বেষণ",speedLabel:"গতি (কিমি/ঘণ্টা, ০–৫০০)",speedErr:"০ থেকে ৫০০ কিমি/ঘণ্টার মধ্যে গতি দিন।",stoop:"শাহীন বাজের স্টুপের (~৩৮৯ কিমি/ঘণ্টা, সাধারণত বলা হয়)",bus:"× ৬০ কিমি/ঘণ্টার শহরের বাস",car:"× ১০০ কিমি/ঘণ্টার মহাসড়কের গাড়ি",
 log:"দর্শন লগ করুন",date:"তারিখ",species:"প্রজাতি",other:"অন্য / অনিশ্চিত",where:"জায়গা (আবশ্যক)",count:"সংখ্যা (পূর্ণসংখ্যা, ১–১০০০০)",notes:"নোট (ঐচ্ছিক)",add:"লগে যোগ করুন",del:"মুছুন",noLog:"এখনো কোনো দর্শন লগ হয়নি। লগ খালি অবস্থায় আসে এবং এই ব্রাউজারেই থাকে।",
 totals:"মোট",entries:"টি এন্ট্রি",birds:"টি পাখি গণনা",speciesSeen:"টি প্রজাতি",exp:"আমার ডেটা রপ্তানি (JSON)",imp:"JSON আমদানি",erase:"আমার সব ডেটা মুছুন",eraseHint:"লগ, প্রিয় তালিকা ও সেরা স্কোর মুছতে DELETE লিখুন।",
 quiz:"কুইজ — ৮টি প্রশ্ন",score:"স্কোর দেখুন",best:"সেরা স্কোর",correct:"ঠিক",wrong:"ঠিক হয়নি",
 errs:{date:"সঠিক তারিখ দিন",future:"তারিখ ভবিষ্যতের হতে পারে না",species:"প্রজাতি বাছুন",place:"জায়গা আবশ্যক","place-long":"জায়গার নাম বেশি লম্বা (সর্বোচ্চ ১২০ অক্ষর)",count:"সংখ্যা ১–১০০০০-এর মধ্যে পূর্ণসংখ্যা হতে হবে",notes:"নোট বেশি লম্বা (সর্বোচ্চ ৫০০ অক্ষর)",empty:"যোগ করার কিছু নেই",fix:"ঠিক করুন: "}}};
const t=()=>T[lang];const num=n=>lang==="bn"?C.toBnDigits(n):String(n);
const fmt=(n,d=1)=>num(Number(n).toFixed(d));
let tab=0;
function getLog(){try{const l=JSON.parse(localStorage.getItem("falcon-log")||"[]");return Array.isArray(l)?l:[];}catch{return[];}}
function getFavs(){try{const f=JSON.parse(localStorage.getItem("falcon-favs")||"[]");return Array.isArray(f)?f:[];}catch{return[];}}
function spName(id){if(id==="other")return t().other;const s=C.SPECIES.find(x=>x.id===id);return s?(lang==="bn"?s.bn:s.en):id;}
function renderTabs(){$("tabs").innerHTML=t().tabs.map((x,i)=>`<button type="button" data-i="${i}" class="${i===tab?"on":""}">${esc(x)}</button>`).join("");
 document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=+b.dataset.i;render();});
 $("lang").textContent=lang==="en"?"বাংলা":"English";
 $("sub").textContent=lang==="en"?"Nine falcons over Bangladesh — 4 resident, 5 migratory. Offline, bilingual, source-labelled: guide, species, ID helper, dive-speed tool, sighting log and quiz.":"বাংলাদেশের আকাশে নয়টি বাজ — ৪টি আবাসিক, ৫টি পরিযায়ী। অফলাইন, দ্বিভাষিক, উৎস-চিহ্নিত: গাইড, প্রজাতি, শনাক্তকরণ সহায়ক, ঝাঁপের গতির টুল, দর্শন লগ ও কুইজ।";}
function guide(){$("main").innerHTML=C.FACTS.map(f=>`<article class="card"><p>${esc(lang==="bn"?f.bn:f.en)}</p><p class="src">${t().src}: ${esc(f.src)}</p></article>`).join("");}
function species(){$("main").innerHTML=`<div class="bar"><input id="q" type="search" placeholder="${esc(t().search)}" aria-label="search"><select id="k" aria-label="status"><option value="all">${t().all}</option><option value="resident">${t().resident}</option><option value="migratory">${t().migratory}</option></select></div><p class="src" id="rcount" role="status"></p><div id="list"></div><p class="src">${esc(t().translit)}</p>`;
 const draw=()=>{const r=C.searchSpecies($("q").value,$("k").value);const favs=getFavs();
  $("rcount").textContent=`${num(r.length)} ${t().results}`;
  $("list").innerHTML=r.length?r.map(s=>`<article class="card"><span class="tag ${s.status}">${esc(t()[s.status])}</span> <button type="button" class="fav ${favs.includes(s.id)?"on":""}" data-id="${s.id}" aria-pressed="${favs.includes(s.id)}" aria-label="${esc(t().fav)}: ${esc(s.en)}">${favs.includes(s.id)?"★":"☆"} ${esc(t().fav)}</button><h2>${esc(lang==="bn"?s.bn:s.en)}</h2><p class="sci">${esc(s.sci)}${s.size?" · "+esc(lang==="bn"?C.toBnDigits(s.size):s.size):""}</p><p>${esc(lang==="bn"?s.notebn:s.note)}</p></article>`).join(""):`<p class="card">${t().empty}</p>`;
  document.querySelectorAll(".fav").forEach(b=>b.onclick=()=>{let f=getFavs();f=f.includes(b.dataset.id)?f.filter(x=>x!==b.dataset.id):f.concat(b.dataset.id);localStorage.setItem("falcon-favs",JSON.stringify(f));draw();});};
 $("q").oninput=draw;$("k").onchange=draw;draw();}
function identify(){$("main").innerHTML=`<article class="card"><p>${t().clueIntro}</p><p class="warn">${t().disclaimer}</p>${C.CLUES.map(c=>`<label class="opt"><input type="checkbox" class="clue" value="${c.id}"> ${esc(lang==="bn"?c.bn:c.en)}</label>`).join("")}</article><div id="rank"></div>`;
 const draw=()=>{const picked=[...document.querySelectorAll(".clue:checked")].map(x=>x.value);const r=C.identify(picked);
  $("rank").innerHTML=r.length?r.map((x,i)=>{const s=C.SPECIES.find(y=>y.id===x.id);return`<article class="card"><h2>${num(i+1)}. ${esc(lang==="bn"?s.bn:s.en)}</h2><p class="sci">${esc(s.sci)} · ${esc(t()[s.status])}</p><p>${num(x.score)} ${t().points} — ${esc(lang==="bn"?s.notebn:s.note)}</p></article>`;}).join(""):`<p class="card">${t().noClue}</p>`;};
 document.querySelectorAll(".clue").forEach(x=>x.onchange=draw);draw();}
function speed(){$("main").innerHTML=`<article class="card"><h2>${t().speed}</h2><label>${t().speedLabel}<input id="kmh" type="number" value="389" min="0" max="500" step="1"></label><input id="slider" type="range" min="0" max="500" step="1" value="389" aria-label="${esc(t().speedLabel)}"><p id="e" class="err" role="alert"></p><div id="out" role="status"></div></article>`;
 const draw=()=>{const r=C.speedTool($("kmh").value);
  if(r.error){$("e").textContent=t().speedErr;$("out").innerHTML="";return;}
  $("e").textContent="";$("slider").value=r.kmh;
  $("out").innerHTML=`<p><strong>${fmt(r.kmh,0)} km/h</strong> = ${fmt(r.ms)} m/s = ${fmt(r.mph)} mph</p><p>${fmt(r.stoopPct)}% ${t().stoop}</p><p>${fmt(r.busX,2)}${t().bus} · ${fmt(r.carX,2)}${t().car}</p>`;};
 $("kmh").oninput=draw;$("slider").oninput=()=>{$("kmh").value=$("slider").value;draw();};draw();}
function logView(){const log=getLog();const tot=C.logTotals(log);
 $("main").innerHTML=`<article class="card"><h2>${t().log}</h2><label>${t().date}<input id="d" type="date"></label><label>${t().species}<select id="sp">${C.SPECIES.map(s=>`<option value="${s.id}">${esc(lang==="bn"?s.bn:s.en)}</option>`).join("")}<option value="other">${t().other}</option></select></label><label>${t().where}<input id="p" type="text" maxlength="120" placeholder="Dhaka / haor / coast"></label><label>${t().count}<input id="n" type="number" value="1" min="1" max="10000" step="1"></label><label>${t().notes}<input id="notes" type="text" maxlength="500"></label><button id="add" type="button">${t().add}</button><p id="e" class="err" role="alert"></p></article>
 <article class="card"><h2>${t().totals}</h2><p>${num(tot.entries)} ${t().entries} · ${num(tot.birds)} ${t().birds} · ${num(tot.species)} ${t().speciesSeen}</p></article>`+
 (log.length?log.map((e,i)=>`<article class="card"><p><strong>${esc(spName(e.species))}</strong> · ${esc(e.place)} · ${esc(lang==="bn"?C.toBnDigits(e.date):e.date)} · ×${num(e.count)}${e.notes?" · "+esc(e.notes):""}</p><button type="button" class="del" data-i="${i}">${t().del}</button></article>`).join(""):`<p class="card">${t().noLog}</p>`)+
 `<article class="card"><button id="exp" type="button">${t().exp}</button> <label class="file">${t().imp}<input id="imp" type="file" accept="application/json"></label>
 <p class="src">${t().eraseHint}</p><p><input id="eraseword" placeholder="DELETE" aria-label="type DELETE"> <button id="erase" type="button">${t().erase}</button></p><p id="de" class="err" role="alert"></p></article>`;
 $("add").onclick=()=>{const e={date:$("d").value,species:$("sp").value,place:$("p").value.trim(),count:Number($("n").value),notes:$("notes").value.trim()};
  const errs=C.validateLog(e,new Date().toISOString().slice(0,10));
  if(errs.length){$("e").textContent=t().errs.fix+errs.map(x=>t().errs[x]||x).join(", ");return;}
  const l=getLog();l.unshift(e);localStorage.setItem("falcon-log",JSON.stringify(l));logView();};
 document.querySelectorAll(".del").forEach(b=>b.onclick=()=>{const l=getLog();l.splice(+b.dataset.i,1);localStorage.setItem("falcon-log",JSON.stringify(l));logView();});
 $("exp").onclick=()=>{const best=localStorage.getItem("falcon-best");
  const blob=new Blob([JSON.stringify({app:"falcon-bd",version:1,log:getLog(),best:best===null?null:Number(best),favourites:getFavs()},null,2)],{type:"application/json"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="falcon-bd-data.json";a.click();URL.revokeObjectURL(a.href);};
 $("imp").onchange=async()=>{try{const data=JSON.parse(await $("imp").files[0].text());
   const v=C.validateImport(data,new Date().toISOString().slice(0,10));
   if(!v.ok)throw new Error((lang==="bn"?"অবৈধ ফাইল: ":"Invalid file: ")+v.errors.join(", "));
   localStorage.setItem("falcon-log",JSON.stringify(data.log));
   if(data.best!==undefined&&data.best!==null)localStorage.setItem("falcon-best",data.best);
   if(data.favourites)localStorage.setItem("falcon-favs",JSON.stringify(data.favourites));
   logView();
  }catch(err){$("de").textContent=String(err.message||err);}};
 $("erase").onclick=()=>{if($("eraseword").value!=="DELETE"){$("de").textContent=t().eraseHint;return;}
  ["falcon-log","falcon-best","falcon-favs"].forEach(k=>localStorage.removeItem(k));logView();};}
function quiz(){const best=localStorage.getItem("falcon-best");
 $("main").innerHTML=`<article class="card"><h2>${t().quiz}</h2>${best!==null?`<p>${t().best}: ${num(best)}/${num(C.QUIZ.length)}</p>`:""}`+
 C.QUIZ.map((q,i)=>`<fieldset><legend>${num(i+1)}. ${esc(lang==="bn"?q.qbn:q.q)}</legend>${(lang==="bn"?q.obn:q.o).map((o,j)=>`<label class="opt"><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}<p class="res" id="why${i}"></p></fieldset>`).join("")+
 `<button id="score" type="button">${t().score}</button><p id="out" role="status"></p></article>`;
 $("score").onclick=()=>{const ans=C.QUIZ.map((_,i)=>{const s=document.querySelector(`input[name=q${i}]:checked`);return s?+s.value:-1;});
  const s=C.scoreQuiz(ans);const b=Math.max(s,Number(localStorage.getItem("falcon-best")||0));localStorage.setItem("falcon-best",b);
  C.QUIZ.forEach((q,i)=>{$("why"+i).textContent=(ans[i]===q.a?"✓ "+t().correct+". ":"✗ "+t().wrong+". ")+(lang==="bn"?q.whybn:q.why);});
  $("out").textContent=`${num(s)}/${num(C.QUIZ.length)} · ${t().best}: ${num(b)}/${num(C.QUIZ.length)}`;};}
function render(){renderTabs();[guide,species,identify,speed,logView,quiz][tab]();}
$("lang").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("falcon-lang",lang);render();};
render();
