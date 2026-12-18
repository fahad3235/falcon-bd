import {spawn} from "node:child_process";import fs from "node:fs";import os from "node:os";import path from "node:path";
const shell=fs.readdirSync(path.join(os.homedir(),".cache/ms-playwright")).find(d=>d.startsWith("chromium_headless_shell"));
const bin=path.join(os.homedir(),".cache/ms-playwright",shell,"chrome-linux","headless_shell");
const url="file://"+path.resolve("index.html");
let pass=0,fail=0;const check=(name,ok)=>{ok?pass++:fail++;console.log(ok?"ok":"FAIL",name);};
for(const width of [1280,390]){
 const port=9700+width%90;
 const chrome=spawn(bin,["--headless","--no-sandbox","--disable-gpu",`--remote-debugging-port=${port}`,"about:blank"],{stdio:"ignore"});
 try{
  let targets;for(let i=0;i<50;i++){try{targets=await(await fetch(`http://127.0.0.1:${port}/json`)).json();break;}catch{await new Promise(r=>setTimeout(r,200));}}
  const ws=new WebSocket(targets[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pending=new Map();const errors=[];const net=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}
   if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);
   if(m.method==="Network.requestWillBeSent"&&/^https?:/.test(m.params.request.url))net.push(m.params.request.url);};
  const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}));});
  await send("Runtime.enable");await send("Network.enable");await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<500});
  await send("Page.navigate",{url});await new Promise(r=>setTimeout(r,800));
  const ev=async expr=>{const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});return r.result?.result?.value;};
  await ev(`localStorage.clear();location.reload()`);await new Promise(r=>setTimeout(r,600));
  check(`${width} title`,await ev(`document.title.includes("Falcon BD")`));
  check(`${width} 6 tabs`,await ev(`document.querySelectorAll("#tabs button").length===6`));
  check(`${width} 6 fact cards`,await ev(`document.querySelectorAll("#main .card").length===6`));
  check(`${width} no overflow`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  await ev(`document.querySelectorAll("#tabs button")[1].click()`);
  check(`${width} 9 species`,await ev(`document.querySelectorAll("#list .card").length===9&&document.body.textContent.includes("Falco peregrinus")`));
  await ev(`document.getElementById("q").value="শাহীন";document.getElementById("q").dispatchEvent(new Event("input"))`);
  check(`${width} BN search=1`,await ev(`document.querySelectorAll("#list .card").length===1`));
  await ev(`document.getElementById("q").value="";document.getElementById("q").dispatchEvent(new Event("input"));document.getElementById("k").value="resident";document.getElementById("k").dispatchEvent(new Event("change"))`);
  check(`${width} resident filter=4`,await ev(`document.querySelectorAll("#list .card").length===4`));
  await ev(`document.querySelector(".fav").click()`);
  check(`${width} favourite persisted`,await ev(`JSON.parse(localStorage.getItem("falcon-favs")).length===1`));
  await ev(`document.querySelectorAll("#tabs button")[2].click()`);
  check(`${width} identify disclaimer`,await ev(`document.body.textContent.includes("not a definitive ID")`));
  await ev(`document.querySelectorAll(".clue")[0].click();document.querySelectorAll(".clue")[5].click()`);
  check(`${width} identify top=common kestrel`,await ev(`document.querySelector("#rank .card h2").textContent.includes("Common")`));
  await ev(`document.querySelectorAll("#tabs button")[3].click()`);
  check(`${width} speed 389 default`,await ev(`document.getElementById("out").textContent.includes("108.1 m/s")&&document.getElementById("out").textContent.includes("100.0%")`));
  await ev(`document.getElementById("kmh").value="999";document.getElementById("kmh").dispatchEvent(new Event("input"))`);
  check(`${width} speed invalid rejected`,await ev(`document.getElementById("e").textContent.length>0`));
  await ev(`document.querySelectorAll("#tabs button")[4].click();document.getElementById("add").click()`);
  check(`${width} empty log rejected`,await ev(`document.getElementById("e").textContent.length>0`));
  await ev(`document.getElementById("d").value="2026-12-18";document.getElementById("sp").value="peregrine";document.getElementById("p").value="Dhaka";document.getElementById("n").value="2";document.getElementById("add").click()`);
  check(`${width} log added+totals`,await ev(`document.body.textContent.includes("Dhaka")&&JSON.parse(localStorage.getItem("falcon-log")).length===1`));
  await ev(`document.getElementById("eraseword").value="DELETE";document.getElementById("erase").click()`);
  check(`${width} typed-DELETE erase`,await ev(`localStorage.getItem("falcon-log")===null&&localStorage.getItem("falcon-favs")===null`));
  await ev(`document.querySelectorAll("#tabs button")[5].click()`);
  check(`${width} quiz options`,await ev(`document.querySelectorAll("input[type=radio]").length===24`));
  await ev(`document.querySelectorAll("input[name=q0]")[0].click();document.getElementById("score").click()`);
  check(`${width} quiz scored+explained`,await ev(`document.getElementById("out").textContent.includes("/8")&&document.getElementById("why0").textContent.length>0`));
  await ev(`document.getElementById("lang").click()`);
  check(`${width} BN toggle`,await ev(`document.body.textContent.includes("কুইজ")&&localStorage.getItem("falcon-lang")==="bn"`));
  check(`${width} no overflow after BN`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  check(`${width} 0 page errors`,errors.length===0);
  check(`${width} 0 network`,net.length===0);
  ws.close();
 }finally{chrome.kill();}
}
console.log(`\n${pass}/${pass+fail} passed`);process.exit(fail?1:0);
