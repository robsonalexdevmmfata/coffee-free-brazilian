/* dashboards.js — painéis por perfil, pedido com chat, B2B, admin, comunidade e educação (Coffee Free Brazilian — protótipo). Carregado antes de app.js; só declara funções. */
function orderItemsText(o){return (o.items||[]).map(i=>typeof i==="string"?i:(i.name+" × "+i.qty+" kg")).join(" · ")}
function orderCoffees(o){return (o.items||[]).filter(i=>typeof i==="object").map(i=>i.id)}
function orderTotalKg(o){return (o.items||[]).reduce((a,i)=>a+(typeof i==="object"?i.qty:0),0)}
function producerOrders(){return state.orders.filter(o=>(o.items||[]).some(i=>typeof i==="object"&&coffee(i.id)&&coffee(i.id).producer==="p1"))}
function producerSales(){
  const os=producerOrders();
  const realKg=os.reduce((a,o)=>a+(o.items||[]).filter(i=>typeof i==="object"&&i.producer==="p1").reduce((x,i)=>x+i.qty,0),0);
  const realRev=os.reduce((a,o)=>a+(o.items||[]).filter(i=>typeof i==="object"&&i.producer==="p1").reduce((x,i)=>x+i.qty*i.price,0),0);
  let baseKg=0,baseRev=0;
  COFFEES.filter(c=>c.producer==="p1").forEach(c=>{const b=SALES_BASE[c.id]||0;baseKg+=b;baseRev+=b*c.price});
  return {orders:os.length,kg:baseKg+realKg,rev:baseRev+realRev,realKg,realRev};
}
function postKey(p){return p.author+"|"+p.time+"|"+p.text.slice(0,24)}
function visiblePosts(){return POSTS.filter(p=>!state.mod.includes(postKey(p)))}
function loyaltyPts(){return 120+state.orders.reduce((a,o)=>a+Math.floor(o.total/5),0)}

/* ================= 7. PAINEL DO PRODUTOR ================= */
function statusBadge(s){const m={"rascunho":"",publicado:"ok","aguardando análise":"warn","aprovado":"ok","requer correção":"bad"};return `<span class="badge ${m[s]||""}">${esc(s)}</span>`}
function vPanel(){
  const s=producerSales();
  const pos=producerOrders();
  const myQuotes=state.quotes.filter(q=>!q.producerId||q.producerId==="p1");
  const chartRows=COFFEES.filter(c=>c.producer==="p1").map(c=>{
    const real=state.orders.reduce((a,o)=>a+(o.items||[]).filter(i=>typeof i==="object"&&i.id===c.id).reduce((x,i)=>x+i.qty,0),0);
    return {c,kg:(SALES_BASE[c.id]||0)+real};
  });
  const maxKg=Math.max(...chartRows.map(r=>r.kg),1);
  return `<section class="view active"><h2 class="sec">📋 ${t("panel")}</h2><p class="lead">Fazenda Santa Rosa — ${t("profileSaved").replace(".","")} (demonstração)</p>
  <div class="note">⚠️ ${t("docsReminder")}</div>
  <div class="kpi-grid">
  <div class="kpi"><b>${pos.length}</b><span>Pedidos recebidos (sessão)</span></div>
  <div class="kpi"><b>${s.kg} kg</b><span>Vendidos — 30 dias</span></div>
  <div class="kpi"><b>${BRL(s.rev)}</b><span>Receita — 30 dias</span></div>
  <div class="kpi"><b>${s.orders?BRL(s.realRev/s.orders):"—"}</b><span>Ticket médio (sessão)</span></div></div>
  <div class="box"><h3>📊 Vendas por café (kg) — últimos 30 dias (simulação)</h3>
  ${chartRows.map(r=>`<div class="bar-row"><span>${esc(r.c.name.split(" — ")[0])}</span><div class="bar"><i style="width:${Math.round(r.kg/maxKg*100)}%"></i></div><b>${r.kg} kg</b></div>`).join("")}
  <p class="tagline">Inclui as compras feitas neste protótipo — cada pedido no marketplace move o gráfico e o estoque.</p></div>
  <div class="box"><h3>📄 ${t("pendingDocs")}</h3><ul style="margin-left:18px"><li>Comprovante de propriedade da Fazenda Santa Rosa — <span class="badge warn">pendente</span></li><li>Declaração de origem — Lote 14 — <span class="badge ok">enviado</span></li><li>Autorização de uso de imagem — <span class="badge warn">pendente</span></li></ul></div>
  <div class="box"><h3>➕ ${t("registerCoffee")}</h3>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
  <label>${t("name")}<input id="ncName" placeholder="Ex.: Bourbon Amarelo — Reserva"></label>
  <label>${t("variety")}<input id="ncVar" placeholder="Ex.: Bourbon Amarelo"></label>
  <label>${t("process")}<select id="ncProc"><option>Natural</option><option>Lavado</option><option>Honey</option><option>Fermentação</option></select></label>
  <label>${t("price")}<input id="ncPrice" type="number" min="1" placeholder="120"></label>
  <label>${t("lot")}<input id="ncLot" placeholder="Lote 25"></label>
  <label>${t("harvest")}<input id="ncHarv" placeholder="2025/26"></label></div>
  <label style="display:flex;gap:8px;align-items:flex-start;margin:12px 0"><input type="checkbox" id="ncAuth" style="width:auto;margin-top:4px"><span>${t("authDecl")}</span></label>
  <button class="btn" onclick="submitListing()">${t("submitReview")}</button>
  <p class="tagline">O cadastro entra na fila de análise antes da publicação. A aprovação confere campos essenciais, mas não audita todas as informações.</p></div>
  <div class="box"><h3>📑 ${t("queue")} — ${t("myListings")}</h3><div class="table-scroll"><table><tr><th>${t("name")}</th><th>${t("status")}</th><th>Data</th><th></th></tr>
  ${state.listings.map(l=>`<tr><td>${esc(l.name)}${l.status==="requer correção"&&l.reason?`<br><span class="tagline">Motivo: ${esc(l.reason)}</span>`:""}</td><td>${statusBadge(l.status)}</td><td>${esc(l.date)}</td><td>${l.status==="rascunho"?`<button class="btn ghost small" onclick="listingStatus('${l.id}','aguardando análise')">${t("submitReview")}</button>`:""}</td></tr>`).join("")}</table></div>
  <div class="queue-cards">${state.listings.map(l=>`<div class="qcard"><div class="row" style="justify-content:space-between"><b>${esc(l.name)}</b>${statusBadge(l.status)}</div><p class="tagline">${esc(l.date)}${l.status==="requer correção"&&l.reason?` · Motivo: ${esc(l.reason)}`:""}</p>${l.status==="rascunho"?`<button class="btn ghost small" onclick="listingStatus('${l.id}','aguardando análise')">${t("submitReview")}</button>`:""}</div>`).join("")}</div></div>
  <div class="box"><h3>📦 ${t("stock")} — ${t("myListings")}</h3><div class="table-scroll"><table><tr><th>${t("name")}</th><th>${t("available")}</th><th>${t("reserved")}</th><th>${t("future")}</th></tr>
  ${COFFEES.filter(c=>c.producer==="p1").map(c=>`<tr><td>${esc(c.name)}</td><td>${c.stock.avail} kg</td><td>${c.stock.reserved} kg</td><td>${c.stock.future} kg</td></tr>`).join("")}</table></div>
  <div class="stock-cards">${COFFEES.filter(c=>c.producer==="p1").map(c=>`<div class="qcard"><b>${esc(c.name)}</b><p class="tagline">${t("available")}: ${c.stock.avail} kg · ${t("reserved")}: ${c.stock.reserved} kg · ${t("future")}: ${c.stock.future} kg</p></div>`).join("")}</div></div>
  <div class="box"><h3>🧾 ${t("myOrders")}</h3>${pos.length?pos.map(o=>`<p>Pedido #${o.id} · ${o.date} · ${BRL(o.total)} · <span class="badge ${o.step>=3?"ok":"warn"}">${[t("received"),t("preparing"),t("shipped"),t("delivered")][o.step]}</span><br><span class="tagline">${esc(orderItemsText(o))}</span><br><button class="btn ghost small" onclick="go('pedido',${o.id})">Ver pedido + chat →</button> ${o.step<3?`<button class="btn ghost small" onclick="advanceOrder(${o.id})">${t("advance")}</button>`:""}</p>`).join(""):`<p class="tagline">Nenhum pedido recebido ainda (demonstração). Faça uma compra no marketplace com um café da Fazenda Santa Rosa e ela aparece aqui.</p>`}</div>
  <div class="box"><h3>💬 ${t("receivedQuotes")}</h3>${myQuotes.length?myQuotes.map(q=>`<p>📄 ${esc(q.coffee)} — ${esc(q.producer)} · ${esc(q.date)} · <span class="badge warn">${esc(q.status)}</span></p>`).join(""):`<p class="tagline">Nenhuma cotação recebida ainda.</p>`}</div></section>`;
}
function submitListing(){
  const name=document.getElementById("ncName").value.trim();
  if(!name){toast(t("required"));return}
  if(!document.getElementById("ncAuth").checked){toast(t("authDecl"));return}
  state.listings.unshift({id:"l"+Date.now(),name,status:"aguardando análise",date:new Date().toLocaleDateString("pt-BR"),
    variety:document.getElementById("ncVar").value.trim()||"Catuaí Vermelho",
    process:document.getElementById("ncProc").value,
    price:parseFloat(document.getElementById("ncPrice").value)||120,
    lot:document.getElementById("ncLot").value.trim()||"Lote —",
    harvest:document.getElementById("ncHarv").value.trim()||"2025/26"});
  save(LS.listings,state.listings);toast("✓ "+t("submitReview")+" — "+t("pending"));render();
}
function publishListing(id){
  const l=state.listings.find(x=>x.id===id);if(!l)return;
  l.status="publicado";save(LS.listings,state.listings);
  const c={id:"cx"+Date.now(),name:l.name,producer:"p1",region:"Cerrado Mineiro",state:"MG",variety:l.variety||"Catuaí Vermelho",process:l.process||"Natural",score:84,price:l.price||120,img:IMG.beans,lot:l.lot||"Lote —",harvest:l.harvest||"2025/26",altitude:"1.050 m",stock:{avail:100,reserved:0,future:200},seal:"declarado",seller:"Fazenda Santa Rosa — Patos de Minas (MG)",shipFrom:"Armazém parceiro — Uberlândia (MG)",notes:"Novo lote publicado após análise (demonstração).",modality:"Compra direta"};
  COFFEES.push(c);state.extra.push(c);save(LS.extra,state.extra);saveStock();
  adminLog("Cadastro "+id+" publicado no marketplace ("+l.name+")");toast("✓ "+t("published")+" — "+l.name);render();
}
function listingStatus(id,st){const l=state.listings.find(x=>x.id===id);if(l){l.status=st;save(LS.listings,state.listings);render()}}

/* ================= 8. B2B ================= */
function vB2B(){
  const sel=state.compare.map(coffee).filter(Boolean);
  const rows=[["🌍 "+t("origin"),c=>esc(c.region)+" ("+c.state+")"],["🌱 "+t("variety"),c=>esc(c.variety)],["⚙️ "+t("process"),c=>esc(c.process)],["💰 "+t("price"),c=>BRL(c.price)+" · "+US(c.price)],["📦 "+t("stock"),c=>c.stock.avail+" kg / "+c.stock.reserved+" kg / "+c.stock.future+" kg"],["🏷️ "+t("modality"),c=>esc(c.modality)],["✅ "+t("status"),c=>sealPill(c.seal)]];
  return `<section class="view active"><h2 class="sec">🏢 ${t("b2b")}</h2><p class="lead">${t("companyProfile")} · ${t("selectToCompare")}</p>
  <div class="box"><h3>🏢 ${t("companyProfile")}</h3>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
  <label>Empresa<input value="Torrefadora Aurora Ltda."></label>
  <label>País<input value="Brasil"></label>
  <label>${t("species")}<select><option>Arábica</option><option>Canéfora / Robusta</option><option>Ambas</option></select></label>
  <label>${t("minVolume")}<input type="number" value="500" min="0"></label></div></div>
  <div class="box"><h3>🔍 ${t("multiQuote")}</h3><p class="tagline">${t("selectToCompare")}</p>
  <div class="grid">${COFFEES.slice(0,6).map(c=>`<label class="card" style="padding:12px;display:flex;gap:10px;align-items:center;cursor:pointer"><input type="checkbox" style="width:auto" ${state.compare.includes(c.id)?"checked":""} onchange="toggleCompare('${c.id}')"><span><b>${esc(c.name)}</b><br><span class="tagline">${BRL(c.price)}/kg · ${c.stock.avail} kg ${t("available")}</span></span></label>`).join("")}</div>
  <button class="btn" ${sel.length?"":"disabled"} onclick="multiQuote()">${t("sendMultiQuote")} (${sel.length})</button></div>
  <h2 class="sec">⚖️ ${t("compareTitle")}</h2>
  ${sel.length?`<div class="box compare-scroll"><table><tr><th></th>${sel.map(c=>`<th>${esc(c.name)}</th>`).join("")}</tr>
  ${rows.map(r=>`<tr><td><b>${r[0]}</b></td>${sel.map(c=>`<td>${r[1](c)}</td>`).join("")}</tr>`).join("")}</table></div>
  <div class="compare-cards">${sel.map(c=>`<div class="box"><h3>${esc(c.name)}</h3>${rows.map(r=>`<p><b>${r[0]}</b><br>${r[1](c)}</p>`).join("")}</div>`).join("")}</div>`:`<p class="tagline">${t("selectToCompare")}</p>`}
  </section>`;
}
function multiQuote(){const sel=state.compare.map(coffee).filter(Boolean);sel.forEach(c=>state.quotes.push({coffee:c.name,coffeeId:c.id,producer:prod(c.producer).farm,producerId:c.producer,date:new Date().toLocaleDateString("pt-BR"),status:"enviada"}));save(LS.quotes,state.quotes);toast(t("quoteSent")+" ("+sel.length+")")}

/* ================= 9. ADMIN ================= */
function vAdmin(){
  const inReview=state.listings.filter(l=>l.status==="aguardando análise").length;
  const published=state.listings.filter(l=>l.status==="publicado").length;
  return `<section class="view active"><h2 class="sec">⚙️ ${t("admin")}</h2><p class="lead">Demonstração — aprovações e histórico ficam só neste navegador.</p>
  <div class="kpi-grid">
  <div class="kpi"><b>${COFFEES.length}</b><span>Cafés no marketplace</span></div>
  <div class="kpi"><b>${inReview}</b><span>${t("pending")}</span></div>
  <div class="kpi"><b>${published}</b><span>${t("published")} (fila)</span></div>
  <div class="kpi"><b>${state.orders.length}</b><span>${t("orders")}</span></div>
  <div class="kpi"><b>${state.quotes.length}</b><span>${t("quotes")}</span></div>
  <div class="kpi"><b>${state.users.length}</b><span>Usuários</span></div></div>
  <div class="box"><h3>✅ ${t("queue")} — ${t("approve")} / ${t("reject")}</h3>
  ${state.listings.map(l=>`<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 0;border-bottom:1px solid #262626"><b style="flex:1;min-width:180px">${esc(l.name)}${l.status==="requer correção"&&l.reason?`<br><span class="tagline">Motivo: ${esc(l.reason)}</span>`:""}</b>${statusBadge(l.status)}
  ${l.status==="aguardando análise"?`<button class="btn small" onclick="adminDecide('${l.id}','aprovado')">${t("approve")}</button><button class="btn danger small" onclick="adminReject('${l.id}')">${t("reject")}</button>`:""}
  ${l.status==="aprovado"?`<button class="btn ghost small" onclick="publishListing('${l.id}')">${t("published")} →</button>`:""}</div>`).join("")}
  <p class="tagline">Aprovar publica o lote no marketplace; reprovar devolve ao produtor como “requer correção”, com o motivo registrado.</p></div>
  <div class="box"><h3>👥 Gestão de usuários</h3>
  ${state.users.map(u=>`<div class="user-row"><b>${esc(u.name)}</b>
  <select onchange="setUserRole('${u.id}',this.value)">${["consumidor","produtor","comprador","barista","cafeteria","restaurante","torrefador","administrador"].map(r=>`<option value="${r}" ${u.role===r?"selected":""}>${r}</option>`).join("")}</select>
  <span class="badge ${u.status==="ativo"?"ok":u.status==="pendente"?"warn":"bad"}">${esc(u.status)}</span>
  <button class="btn ${u.status==="ativo"?"danger":""} ghost small" onclick="toggleUserStatus('${u.id}')">${u.status==="ativo"?"Suspender":"Reativar"}</button></div>`).join("")}</div>
  <div class="box"><h3>📦 ${t("orders")}</h3>${state.orders.length?state.orders.map(o=>`<p>Pedido #${o.id} · ${o.date} · ${BRL(o.total)} · <span class="badge ${o.step>=3?"ok":"warn"}">${[t("received"),t("preparing"),t("shipped"),t("delivered")][o.step]}</span><br><span class="tagline">${esc(orderItemsText(o))}</span><br><button class="btn ghost small" onclick="go('pedido',${o.id})">Ver pedido →</button> ${o.step<3?`<button class="btn ghost small" onclick="advanceOrder(${o.id})">${t("advance")}</button>`:""}</p>`).join(""):`<p class="tagline">Nenhum pedido ainda.</p>`}</div>
  <div class="box"><h3>📄 ${t("quotes")}</h3>${state.quotes.length?state.quotes.map(q=>`<p>📄 ${esc(q.coffee)} — ${esc(q.producer)} · ${esc(q.date)} · <span class="badge warn">${esc(q.status)}</span></p>`).join(""):`<p class="tagline">Nenhuma cotação ainda.</p>`}</div>
  <div class="box"><h3>💬 Moderação da comunidade</h3>
  ${POSTS.map(p=>{const k=postKey(p);const hidden=state.mod.includes(k);
    return `<div class="user-row"><b>${esc(p.author)}<br><span class="tagline">${esc(p.text.slice(0,80))}${p.text.length>80?"…":""}</span></b>${hidden?`<span class="badge bad">Oculto</span><button class="btn ghost small" onclick="modPost('${esc(k)}',false)">Restaurar</button>`:`<button class="btn danger small" onclick="modPost('${esc(k)}',true)">Ocultar</button>`}</div>`}).join("")}</div>
  <div class="box"><h3>🕘 ${t("history")}</h3>${state.adminLog.length?state.adminLog.map(h=>`<p>• ${esc(h)}</p>`).join(""):`<p class="tagline">Nenhuma alteração registrada ainda nesta sessão.</p>`}</div></section>`;
}
function adminLog(msg){state.adminLog.unshift(new Date().toLocaleString("pt-BR")+" — "+msg);save(LS.adminLog,state.adminLog)}
function adminDecide(id,st){listingStatus(id,st);adminLog("Cadastro "+id+" → "+st);render()}
function adminReject(id){const m=prompt(t("reason")+":");if(m===null)return;const l=state.listings.find(x=>x.id===id);if(l){l.status="requer correção";l.reason=m||"Sem motivo informado.";save(LS.listings,state.listings);adminLog("Cadastro "+id+" reprovado — motivo: "+l.reason);render()}}
function setUserRole(id,role){const u=state.users.find(x=>x.id===id);if(u){u.role=role;save(LS.users,state.users);adminLog("Usuário "+u.name+" → papel "+role);render()}}
function toggleUserStatus(id){const u=state.users.find(x=>x.id===id);if(u){u.status=u.status==="ativo"?"suspenso":"ativo";save(LS.users,state.users);adminLog("Usuário "+u.name+" → "+u.status);render()}}
function modPost(key,hide){if(hide){if(!state.mod.includes(key))state.mod.push(key)}else{state.mod=state.mod.filter(k=>k!==key)}save(LS.mod,state.mod);adminLog((hide?"Post ocultado (moderação): ":"Post restaurado (moderação): ")+key.slice(0,60));render()}

/* ================= 10. COMUNIDADE ================= */
function vCommunity(){
  return `<section class="view active"><h2 class="sec">💬 ${t("community")}</h2><p class="lead">Rede social especializada em café. Conteúdo pago é sempre identificado.</p>
  <div class="box"><textarea id="newPost" rows="3" placeholder="Compartilhe uma novidade do mundo do café… (demonstração — só neste navegador)"></textarea>
  <button class="btn" onclick="addPost()">Publicar</button></div>
  <div id="feed">${visiblePosts().map(p=>`<article class="card" style="margin-bottom:14px">${imgTag(p.img,p.author)}<div class="pad">
  <p class="meta">${esc(p.author)} · ${esc(p.time)} ${p.sponsored?`<span class="pill sponsored">📌 ${t("sponsored")}</span>`:""}</p>
  <p>${esc(p.text)}</p><p class="tagline">♥ ${p.likes} · 💬 0 · ↗ Compartilhar</p></div></article>`).join("")}</div></section>`;
}
function addPost(){const v=document.getElementById("newPost").value.trim();if(!v)return;POSTS.unshift({author:"Você · "+(PROFILES.find(p=>p.id===state.profile)?.pt||"Consumidor"),time:"agora",text:v,img:IMG.cup,likes:0,sponsored:false});render();toast("✓ Publicado (demonstração)")}

/* ================= 11. EDUCAÇÃO ================= */
function vEdu(){
  return `<section class="view active"><h2 class="sec">🎓 ${t("education")}</h2><p class="lead">6 cursos e trilhas, gratuitos e pagos, com progresso por aula.</p>
  <div class="grid">${COURSES.map(k=>{const done=(state.courses[k.id]||[]).length;const pct=Math.round(done/k.lessons.length*100);const enrolled=state.courses[k.id]!==undefined;
  return `<article class="card">${imgTag(k.img,k.title)}<div class="pad"><h3>${esc(k.title)}</h3>
  <p class="meta">${k.lessons.length} ${t("lessons")} · ${k.price===0?t("free"):"R$ "+k.price+",00"}</p><p class="tagline">${esc(k.desc)}</p>
  ${enrolled?`<div class="progress"><i style="width:${pct}%"></i></div><p class="tagline">${pct}% — ${done}/${k.lessons.length} ${t("lessons")}</p>
  ${k.lessons.map((ls,i)=>`<div class="course-lesson"><span>${done>i?"✓ ":""}${i+1}. ${esc(ls)}</span><button class="btn ghost small" onclick="lessonDone('${k.id}',${i})">${done>i?"✓":"Concluir"}</button></div>`).join("")}`:`<button class="btn" onclick="enrollCourse('${k.id}')">${t("enroll")}</button>`}
  </div></article>`}).join("")}</div>
  <h2 class="sec">📅 ${t("events")}</h2>
  ${EVENTS.map(e=>`<div class="box"><b>${esc(e.d)}</b> — ${esc(e.t)}<br><span class="tagline">${esc(e.where)}</span></div>`).join("")}</section>`;
}
function enrollCourse(id){state.courses[id]=[];save(LS.courses,state.courses);toast(t("enrolled"));render()}
function lessonDone(id,i){const a=state.courses[id]||[];if(!a.includes(i))a.push(i);state.courses[id]=a;save(LS.courses,state.courses);render()}

/* ================= DETALHE DO PEDIDO + CHAT (MVP tela 5) ================= */
function vOrder(){
  const o=state.orders.find(x=>x.id===state.orderId);
  if(!o)return `<section class="view active"><h2 class="sec">Pedido</h2><p class="tagline">Pedido não encontrado — faça uma compra no marketplace primeiro.</p><button class="btn" onclick="go('marketplace')">${t("explore")}</button></section>`;
  const steps=[t("received"),t("preparing"),t("shipped"),t("delivered")];
  const first=(o.items||[]).find(i=>typeof i==="object");
  const farm=first?prod(coffee(first.id).producer).farm:"Fazenda Santa Rosa";
  const cname=first?first.name:"";
  const thread=state.msgs.filter(m=>m.orderId===o.id);
  const blocked=isBlocked(farm);
  return `<section class="view active"><button class="btn ghost small" onclick="go('conta')">${t("back")}</button>
  <h2 class="sec" style="margin-top:12px">Pedido #${o.id}</h2>
  <p class="lead">${o.date} · <b style="color:var(--gold2)">${BRL(o.total)}</b></p>
  <div class="box"><h3>${t("status")}</h3><ol class="tl">
  ${steps.map((s,i)=>`<li class="${i<o.step?"done":i===o.step?"now":""}">${i<o.step?"✓ ":i===o.step?"● ":"○ "}${s}</li>`).join("")}</ol>
  <div class="progress"><i style="width:${(o.step+1)*25}%"></i></div>
  ${o.step<3?`<button class="btn ghost small" onclick="advanceOrder(${o.id})">${t("advance")} →</button>`:""}</div>
  <div class="box"><h3>Itens</h3>${(o.items||[]).map(i=>typeof i==="string"?`<p>${esc(i)}</p>`:`<p><b>${esc(i.name)}</b> — ${i.qty} kg × ${BRL(i.price)} = <b style="color:var(--gold2)">${BRL(i.qty*i.price)}</b><br><span class="tagline">${esc(prod(coffee(i.id).producer).farm)} · ${esc(coffee(i.id).region)}</span></p>`).join("")}</div>
  <div class="box"><h3>💬 Chat do pedido — ${esc(farm)}</h3>
  <p class="note">🔒 ${t("chatWarn")}</p>
  <div class="row" style="justify-content:space-between"><span class="tagline">${blocked?"🚫 "+t("contactBlocked"):"Contato ativo"}</span><button class="btn ${blocked?"":"danger"} small" onclick="toggleBlock('${esc(farm)}')">${blocked?t("unblockContact"):"🚫 "+t("blockContact")}</button></div>
  ${blocked?`<p class="tagline">🚫 ${t("blockedHidden")}</p>`:thread.length?thread.map(m=>`<div class="chat-box"><p>${esc(maskContacts(m.text))}</p><p class="tagline">${esc(m.date)}</p></div>`).join(""):`<p class="tagline">Nenhuma mensagem neste pedido ainda. Envie a primeira abaixo — telefones, e-mails e links são removidos automaticamente.</p>`}
  <div class="row"><input id="orderMsgInput" placeholder="Escreva sua mensagem…" style="flex:1;min-width:180px"><button class="btn" onclick="sendOrderMsg(${o.id})">Enviar</button></div></div>
  </section>`;
}
function sendOrderMsg(orderId){
  const el=document.getElementById("orderMsgInput");const txt=el?el.value.trim():"";if(!txt)return;
  const o=state.orders.find(x=>x.id===orderId);if(!o)return;
  const first=(o.items||[]).find(i=>typeof i==="object");
  const c=first?coffee(first.id):null;
  const farm=c?prod(c.producer).farm:"Fazenda Santa Rosa";
  const clean=hasContact(txt)?maskContacts(txt):txt;
  if(clean!==txt)toast(t("contactRemoved"));
  state.msgs.push({to:farm,coffee:c?c.name:"",text:clean,date:new Date().toLocaleDateString("pt-BR"),orderId});
  save(LS.msgs,state.msgs);toast(t("msgSent"));render();
}

/* ================= 13. CONTA / DASHBOARDS POR PERFIL ================= */
function vDash(){
  const p=state.profile||"consumidor";
  const active=state.orders.filter(o=>o.step<3).length;
  const favProducers=[...new Set(state.fav.map(id=>{const c=coffee(id);return c?prod(c.producer).farm:null}).filter(Boolean))];
  const orderedIds=[...new Set(state.orders.flatMap(o=>orderCoffees(o)))];
  const recs=COFFEES.filter(c=>!state.fav.includes(c.id)&&!orderedIds.includes(c.id)).sort((a,b)=>b.score-a.score).slice(0,3);
  const kpi=(n,l)=>`<div class="kpi"><b>${n}</b><span>${l}</span></div>`;
  const suppliers=[...new Set(state.orders.flatMap(o=>(o.items||[]).filter(i=>typeof i==="object").map(i=>prod(coffee(i.id).producer).farm)))];
  const origins=[...new Set(state.orders.flatMap(o=>orderCoffees(o)).map(id=>coffee(id).region))];
  const evHTML=EVENTS.slice(0,3).map(e=>`<p><b>${esc(e.d)}</b> — ${esc(e.t)}<br><span class="tagline">${esc(e.where)}</span></p>`).join("");
  if(p==="consumidor"){
    const pts=loyaltyPts();
    const lvl=pts<300?["Bronze",Math.round(pts/300*100),300-pts]:pts<800?["Prata",Math.round((pts-300)/500*100),800-pts]:["Ouro",100,0];
    return `<div class="box"><h3>👋 ${t("welcome")}</h3><div class="kpi-grid">${kpi(active,"Pedidos ativos")}${kpi(state.fav.length,t("favorites"))}${kpi(state.msgs.length,t("messages"))}${kpi(pts+" pts","Fidelidade — "+lvl[0])}</div>
    <p class="tagline">Nível ${lvl[0]} · ${lvl[2]>0?("faltam "+lvl[2]+" pontos para o próximo nível"):"nível máximo (demonstração)"} — 1 ponto a cada R$ 5 em pedidos.</p><div class="progress"><i style="width:${lvl[1]}%"></i></div></div>
    <div class="box"><h3>⭐ Recomendações para você</h3>${recs.length?`<div class="grid">${recs.map(coffeeCard).join("")}</div>`:`<p class="tagline">Você já conhece todos os destaques — explore o marketplace.</p>`}</div>`;
  }
  if(p==="produtor"){
    const s=producerSales();
    return `<div class="box"><h3>🌱 Painel do produtor — Fazenda Santa Rosa</h3><div class="kpi-grid">${kpi(producerOrders().length,"Pedidos recebidos")}${kpi(s.kg+" kg","Vendidos — 30 dias")}${kpi(BRL(s.rev),"Receita — 30 dias")}${kpi(state.listings.filter(l=>l.status==="aguardando análise").length,"Em análise")}</div>
    <button class="btn" onclick="go('painel')">Abrir ${t("panel")} →</button></div>`;
  }
  if(p==="comprador"){
    const vol=state.orders.reduce((a,o)=>a+orderTotalKg(o),0);
    return `<div class="box"><h3>🏢 Torrefadora Aurora Ltda. — B2B</h3><p class="tagline">CNPJ fictício 12.345.678/0001-90 · São Paulo (SP) · Arábica e canéfora · volume mínimo 500 kg</p>
    <div class="kpi-grid">${kpi(state.orders.length,"Pedidos")}${kpi(vol+" kg","Volume comprado")}${kpi(state.quotes.length,"Cotações enviadas")}${kpi(state.compare.length+"/3","No comparador")}</div>
    <div class="row"><button class="btn" onclick="go('b2b')">Abrir ${t("b2b")} →</button><button class="btn ghost" onclick="go('marketplace')">Marketplace</button></div></div>
    <div class="box"><h3>🤝 Fornecedores favoritos</h3>${favProducers.length?favProducers.map(f=>`<p>• ${esc(f)}</p>`).join(""):`<p class="tagline">Favorite cafés no marketplace para fixar fornecedores aqui.</p>`}</div>`;
  }
  if(p==="barista"){
    const enrolled=Object.keys(state.courses);
    const done=Object.values(state.courses).reduce((a,arr)=>a+arr.length,0);
    const total=COURSES.filter(k=>enrolled.includes(k.id)).reduce((a,k)=>a+k.lessons.length,0);
    const favOrigins=[...new Set(state.fav.map(id=>{const c=coffee(id);return c?c.region:null}).filter(Boolean))];
    return `<div class="box"><h3>☕ Painel do barista</h3><div class="kpi-grid">${kpi(enrolled.length,"Cursos inscritos")}${kpi(done+"/"+(total||0),"Aulas concluídas")}${kpi(state.fav.length,"Origens favoritas")}${kpi(EVENTS.length,"Próximos eventos")}</div>
    <button class="btn" onclick="go('educacao')">Continuar estudando →</button></div>
    <div class="box"><h3>🌍 Origens favoritas</h3>${favOrigins.length?favOrigins.map(r=>`<span class="pill">${esc(r)}</span>`).join(""):`<p class="tagline">Favorite cafés no marketplace e suas origens aparecem aqui.</p>`}</div>
    <div class="box"><h3>📅 ${t("events")}</h3>${evHTML}</div>
    <div class="box"><h3>💬 ${t("community")}</h3>${visiblePosts().slice(0,2).map(x=>`<p><b>${esc(x.author)}</b> — ${esc(x.text)}</p>`).join("")}<button class="btn ghost small" onclick="go('comunidade')">Abrir comunidade →</button></div>`;
  }
  if(p==="cafeteria"){
    return `<div class="box"><h3>☕ Café do Bairro — painel</h3><div class="kpi-grid">${kpi(state.orders.length,"Pedidos")}${kpi(suppliers.length,"Fornecedores")}${kpi(origins.length,"Origens em uso")}${kpi(state.fav.length,"Favoritos")}</div>
    <p class="tagline">Fornecedores: ${suppliers.length?suppliers.map(esc).join(", "):"nenhum pedido ainda — explore o marketplace"}</p>
    <p class="tagline">Origens em uso: ${origins.length?origins.map(esc).join(", "):"—"}</p>
    <div class="row"><button class="btn" onclick="go('marketplace')">Comprar cafés →</button><button class="btn ghost" onclick="go('educacao')">Ver eventos</button></div></div>
    <div class="box"><h3>📅 ${t("events")}</h3>${evHTML}</div>`;
  }
  if(p==="restaurante"){
    return `<div class="box"><h3>🍽️ Bistrô Aroma — painel</h3><div class="kpi-grid">${kpi(state.orders.length,"Pedidos")}${kpi(suppliers.length,"Fornecedores")}${kpi(origins.length,"Origens no cardápio")}${kpi(state.quotes.length,"Cotações")}</div>
    <div class="row"><button class="btn" onclick="go('marketplace')">Comprar cafés →</button><button class="btn ghost" onclick="go('b2b')">Comparar (B2B)</button></div></div>
    <div class="box"><h3>📋 Origens no cardápio</h3>${orderedIds.length?orderedIds.map(id=>{const c=coffee(id);return `<p><b>${esc(c.name)}</b> — ${esc(c.notes)}<br><span class="tagline">Sugestão: servir ao fim da refeição, processo ${esc(c.process.toLowerCase())}.</span></p>`}).join(""):`<p class="tagline">Nenhum café no cardápio ainda. Sugestões: Cerrado Dourado (chocolate e rapadura — vai bem com sobremesas), Geisha do Caparaó (jasmim e bergamota — para encerrar com leveza) e Bourbon Amarelo (mel e damasco — para o brunch).</p>`}</div>`;
  }
  if(p==="torrefador"){
    return `<div class="box"><h3>🔥 Torra &amp; Cia — painel do torrefador</h3><div class="kpi-grid">${kpi(ROASTS.length,"Perfis de torra")}${kpi(state.orders.length,"Pedidos de lote")}${kpi(state.quotes.length,"Cotações")}${kpi(PRODUCERS.length,"Fornecedores")}</div>
    <div class="row"><button class="btn" onclick="go('marketplace')">Comprar lotes →</button><button class="btn ghost" onclick="go('leilao')">Leilão</button></div></div>
    <div class="box"><h3>🔥 Perfis de torra</h3>${ROASTS.map(r=>{const c=coffee(r.coffee);return `<p><b>${esc(c.name)}</b> — ${esc(r.profile)} · ${esc(r.temp)} · ${esc(r.time)}<br><span class="tagline">${esc(r.note)}</span></p>`}).join("")}</div>
    <div class="box"><h3>🌱 Fornecedores</h3>${PRODUCERS.slice(0,4).map(pp=>`<p>• ${esc(pp.farm)} — ${esc(pp.region)} ${sealPill(pp.seal)}</p>`).join("")}</div>
    <div class="box"><h3>📦 Lotes em torra</h3>${COFFEES.filter(c=>["c1","c4"].includes(c.id)).map(c=>`<p><b>${esc(c.name)}</b> — ${c.stock.avail} kg ${t("available")} · ${c.stock.reserved} kg ${t("reserved")}</p>`).join("")}</div>`;
  }
  if(p==="administrador"){
    const inReview=state.listings.filter(l=>l.status==="aguardando análise").length;
    return `<div class="box"><h3>⚙️ Painel do administrador</h3><div class="kpi-grid">${kpi(COFFEES.length,"Cafés publicados")}${kpi(inReview,"Em análise")}${kpi(state.orders.length,"Pedidos")}${kpi(state.quotes.length,"Cotações")}${kpi(state.users.length,"Usuários")}</div>
    <button class="btn" onclick="go('admin')">Abrir ${t("admin")} →</button></div>
    <div class="box"><h3>🕘 Últimas alterações</h3>${state.adminLog.length?state.adminLog.slice(0,5).map(h=>`<p>• ${esc(h)}</p>`).join(""):`<p class="tagline">Nenhuma alteração registrada ainda nesta sessão.</p>`}</div>`;
  }
  return "";
}
function vAccount(){
  const pl=PROFILES.find(p=>p.id===state.profile);
  return `<section class="view active"><h2 class="sec">👤 ${t("account")}</h2>
  ${vDash()}
  <div class="box"><h3>${t("chooseProfile")}</h3><p class="tagline">${t("chooseProfileTxt")}</p>
  ${PROFILES.map(p=>`<button class="profile-opt ${state.profile===p.id?"":""}" onclick="setProfile('${p.id}')"><b>${p[state.lang]||p.pt}</b> — ${esc(p.desc)} ${state.profile===p.id?"✓":""}</button>`).join("")}
  <p class="tagline">Perfil atual: <b style="color:var(--gold2)">${pl?(pl[state.lang]||pl.pt):"—"}</b></p></div>
  <div class="box"><h3>📦 ${t("orders")}</h3>${state.orders.length?state.orders.map(o=>`<p>Pedido #${o.id} · ${BRL(o.total)} · ${[t("received"),t("preparing"),t("shipped"),t("delivered")][o.step]}<br><span class="tagline">${esc(orderItemsText(o))}</span><br><button class="btn ghost small" onclick="go('pedido',${o.id})">Ver pedido + chat →</button></p>`).join(""):`<p class="tagline">Nenhum pedido ainda.</p>`}</div>
  <div class="box"><h3>♥ ${t("favorites")}</h3>${state.fav.length?state.fav.map(id=>{const c=coffee(id);return c?`<p><a href="javascript:go('cafe','${c.id}')">${esc(c.name)}</a> — ${BRL(c.price)}/kg</p>`:""}).join(""):`<p class="tagline">Nenhum favorito ainda.</p>`}</div>
  <div class="box"><h3>✉️ ${t("messages")}</h3>${vMsgs()}</div>
  <div class="box"><h3>📄 ${t("quotes")}</h3>${state.quotes.length?state.quotes.map(q=>`<p>${esc(q.coffee)} — ${esc(q.producer)} · ${esc(q.date)} · <span class="badge warn">${esc(q.status)}</span></p>`).join(""):`<p class="tagline">Nenhuma cotação ainda.</p>`}</div></section>`;
}
function setProfile(id){state.profile=id;save(LS.profile,id);applyI18n();toast(t("profileSaved"));render()}
