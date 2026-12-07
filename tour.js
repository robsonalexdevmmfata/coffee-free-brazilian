/* tour.js — Tour guiado na primeira vez (LOTE C, item 7). Carregado depois de app.js; usa go(), t(), toast(), LS e state.
   Exibido uma só vez após o primeiro login (flag cfb_tour="done" em localStorage) e recomeçável
   pela Conta (botão "Refazer tour", injetado aqui para não tocar em dashboards.js).
   Cada passo espera a tela renderizar e, se o seletor não existir, pula o passo com segurança.
   Se o usuário navegar para outra tela no meio do tour, o tour encerra sem puxá-lo de volta. */
const TOUR_STEPS=[
  {view:"conta",      sel:"#meu-painel",                          t:"tourS1T", x:"tourS1X"},
  {view:"marketplace",sel:"#mq",                                  t:"tourS2T", x:"tourS2X"},
  {view:"cafe", arg:"c1", sel:".actions",                        t:"tourS3T", x:"tourS3X"},
  {view:"carrinho",   sel:"button[onclick=\"go('checkout')\"]",   t:"tourS4T", x:"tourS4X", prep:tourPrepCart},
  {view:"conta",      sel:"#meu-painel",                          t:"tourS5T", x:"tourS5X"}
];
let tourActive=false, tourIdx=0, tourTimer=null, tourCurrentEl=null, tourCurrentStep=null, tourOwnNav=false;
/* navegação feita pelo próprio tour (não conta como "usuário saiu do passo") */
function tourGo(view,arg){ tourOwnNav=true; try{ go(view,arg); }finally{ tourOwnNav=false; } }
/* o usuário navegou para outra tela no meio do passo — o tour não deve puxá-lo de volta */
function tourAbandoned(step){ return tourActive && !tourOwnNav && state.view!==step.view; }
function tourSleep(ms){return new Promise(r=>setTimeout(r,ms))}
function tourIsDone(){try{return localStorage.getItem(LS.tour)==="done"}catch(e){return false}}
function tourMarkDone(){try{localStorage.setItem(LS.tour,"done")}catch(e){}}
/* Passo do carrinho precisa de ao menos 1 item para mostrar o checkout: usa o que já existe ou põe 1 kg de exemplo (sem toast). */
function tourPrepCart(){
  if(!state.cart.length){state.cart.push({id:"c1",qty:1});save(LS.cart,state.cart)}
}
function tourEnsureDom(){
  if(document.getElementById("tourOverlay"))return;
  const ov=document.createElement("div");
  ov.id="tourOverlay";
  ov.innerHTML='<div id="tourSpot"></div><div id="tourBalloon" role="dialog" aria-label="Tour guiado">'
    +'<p class="tour-step" id="tourStep"></p><h3 id="tourTitle"></h3><p id="tourText"></p>'
    +'<div class="row tour-btns"><button class="btn ghost small" id="tourBackBtn"></button>'
    +'<button class="btn ghost small" id="tourSkipBtn"></button>'
    +'<button class="btn small" id="tourNextBtn"></button></div></div>';
  document.body.appendChild(ov);
  document.getElementById("tourBackBtn").onclick=()=>{if(tourIdx>0)tourShowStep(tourIdx-1)};
  document.getElementById("tourSkipBtn").onclick=()=>tourEnd(true);
  document.getElementById("tourNextBtn").onclick=()=>tourShowStep(tourIdx+1);
}
function tourPosition(){
  const spot=document.getElementById("tourSpot"), bal=document.getElementById("tourBalloon");
  if(!spot||!bal||!tourCurrentEl)return;
  const r=tourCurrentEl.getBoundingClientRect();
  if(r.width===0){return}
  const pad=6;
  spot.style.display="block";
  spot.style.left=Math.max(4,r.left-pad)+"px";
  spot.style.top=Math.max(4,r.top-pad)+"px";
  spot.style.width=Math.min(window.innerWidth-8,r.width+pad*2)+"px";
  spot.style.height=(r.height+pad*2)+"px";
  bal.style.visibility="hidden";bal.style.display="block";
  const bw=Math.min(420,window.innerWidth-24);
  bal.style.width=bw+"px";
  const bh=bal.offsetHeight;
  let top,left;
  if(window.innerWidth<640){
    /* mobile: balão fixo acima da navegação inferior — nunca cobre o botão de avançar (que fica dentro dele) */
    left=Math.round((window.innerWidth-bw)/2);
    top=Math.max(12,window.innerHeight-bh-76);
  }else{
    left=Math.max(12,Math.min(r.left,window.innerWidth-bw-12));
    top=r.bottom+14;
    if(top+bh>window.innerHeight-16)top=Math.max(12,r.top-bh-14);
    if(top<12)top=12;
  }
  bal.style.left=left+"px";bal.style.top=Math.round(top)+"px";bal.style.visibility="visible";
}
function tourRenderBalloon(step,el){
  tourCurrentEl=el;tourCurrentStep=step;
  document.getElementById("tourStep").textContent=t("tourStepOf").replace("{n}",String(tourIdx+1)).replace("{total}",String(TOUR_STEPS.length));
  document.getElementById("tourTitle").textContent=t(step.t);
  document.getElementById("tourText").textContent=t(step.x);
  const back=document.getElementById("tourBackBtn");
  back.textContent=t("tourBack");back.style.display=tourIdx===0?"none":"";
  document.getElementById("tourSkipBtn").textContent=t("tourSkip");
  document.getElementById("tourNextBtn").textContent=tourIdx>=TOUR_STEPS.length-1?t("tourFinish"):t("tourNext");
  tourPosition();
}
async function tourShowStep(i){
  if(!tourActive)return;
  if(i<0)return;
  if(i>=TOUR_STEPS.length){tourEnd(false);return}
  tourIdx=i;
  const step=TOUR_STEPS[i];
  try{if(step.prep)step.prep()}catch(e){}
  if(state.view!==step.view||(step.view==="cafe"&&state.coffeeId!==step.arg)){
    tourGo(step.view,step.arg);
  }
  /* espera a tela renderizar e o elemento aparecer; se o usuário navegou no meio do passo, encerra sem puxá-lo de volta */
  let el=null;
  for(let k=0;k<25;k++){
    el=document.querySelector(step.sel);
    if(el&&el.getBoundingClientRect().width>0)break;
    el=null;await tourSleep(100);
  }
  if(!tourActive)return;
  if(tourAbandoned(step)){tourEnd(true);return}
  if(!el){tourShowStep(i+1);return} /* na tela certa mas sem o seletor: pula o passo com segurança */
  try{el.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){}
  await tourSleep(450);
  if(!tourActive)return;
  if(tourAbandoned(step)){tourEnd(true);return}
  el=document.querySelector(step.sel);
  if(!el||el.getBoundingClientRect().width===0){tourShowStep(i+1);return}
  tourEnsureDom();
  document.getElementById("tourOverlay").classList.add("on");
  tourRenderBalloon(step,el);
}
function tourEnd(skipped){
  tourActive=false;tourCurrentEl=null;tourCurrentStep=null;
  const ov=document.getElementById("tourOverlay");
  if(ov)ov.classList.remove("on");
  window.removeEventListener("resize",tourPosition);
  window.removeEventListener("scroll",tourPosition,true);
  tourMarkDone();
  if(!skipped)toast(t("tourFinish"));
}
function startTour(force){
  if(tourActive)return;
  if(!force&&tourIsDone())return;
  if(!state.session)return;
  tourActive=true;
  tourEnsureDom();
  document.getElementById("tourOverlay").classList.add("on");
  window.addEventListener("resize",tourPosition);
  window.addEventListener("scroll",tourPosition,true);
  tourShowStep(0);
}
function maybeAutoStartTour(){
  if(!state.session||tourActive||tourIsDone())return;
  if(tourTimer)return;
  tourTimer=setTimeout(()=>{tourTimer=null;if(state.session&&!tourActive&&!tourIsDone()&&state.view==="conta")startTour(false)},600);
}
/* Botão "Refazer tour" na Conta (a view vAccount vive em dashboards.js; o botão é injetado aqui após cada render). */
function injectTourRedoBtn(){
  if(state.view!=="conta")return;
  const box=document.querySelector("#meu-painel .row");
  if(!box||document.getElementById("tourRedoBtn"))return;
  const b=document.createElement("button");
  b.id="tourRedoBtn";b.className="btn ghost";b.textContent=t("tourRedo");
  b.onclick=()=>startTour(true);
  box.appendChild(b);
}
function tourAfterRender(){
  if(!state.session){if(tourActive)tourEnd(true);return}
  if(tourActive&&tourCurrentStep&&!tourOwnNav&&state.view!==tourCurrentStep.view){tourEnd(true);return} /* usuário saiu do passo: encerra sem puxar de volta */
  injectTourRedoBtn();
  maybeAutoStartTour();
}
/* envolve render() (declarado em app.js) para injetar o botão e disparar o tour após o login */
if(typeof render==="function"){
  const _cfbRender=render;
  render=function(){_cfbRender();tourAfterRender()};
}
tourAfterRender();
