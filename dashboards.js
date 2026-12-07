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

/* ================= GRÁFICOS (SVG puro) + EXTRAS PREMIUM ================= */
const CHART_COLORS=["#d4af37","#c9a227","#e8d27a","#7fb069","#c0c0c0","#a8a29a","#8a6d1f","#e3c14f"];
const MONTHS_SHORT=["jul","ago","set","out","nov","dez"];
function hbarChart(data,unit){
  const max=Math.max.apply(null,data.map(d=>d.value).concat([1]));
  return `<div class="chart" role="img" aria-label="Gráfico de barras">${data.map((d,i)=>`<div class="hbar-row"><span class="hbar-label">${esc(d.label)}</span><div class="hbar-track"><i style="width:${Math.max(2,Math.round(d.value/max*100))}%;background:${CHART_COLORS[i%CHART_COLORS.length]}"></i></div><b class="hbar-val">${d.value}${unit||""}</b></div>`).join("")}</div>`;
}
function donutChart(data,centerLabel){
  const total=data.reduce((a,d)=>a+d.value,0)||1;
  const R=52,C=2*Math.PI*R;let off=0;
  const segs=data.map((d,i)=>{const col=d.color||CHART_COLORS[i%CHART_COLORS.length];const len=d.value/total*C;const s=`<circle cx="70" cy="70" r="${R}" fill="none" stroke="${col}" stroke-width="20" stroke-dasharray="${len.toFixed(1)} ${(C-len).toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}" transform="rotate(-90 70 70)"/>`;off+=len;return s;}).join("");
  const legend=data.map((d,i)=>`<div class="donut-leg"><i style="background:${d.color||CHART_COLORS[i%CHART_COLORS.length]}"></i><span>${esc(d.label)} — <b>${d.value}</b></span></div>`).join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 140 140" class="donut-svg" role="img" aria-label="Gráfico de rosca">${segs}<text x="70" y="66" text-anchor="middle" class="donut-total">${total}</text><text x="70" y="83" text-anchor="middle" class="donut-sub">${esc(centerLabel||"total")}</text></svg><div class="donut-legend">${legend}</div></div>`;
}
function lineChart(labels,values,unit){
  const W=320,H=150,P=30;const max=Math.max.apply(null,values.concat([1]));
  const pts=values.map((v,i)=>[P+i*(W-2*P)/Math.max(values.length-1,1),H-P-(v/max)*(H-2*P)]);
  const line=pts.map(p=>p[0].toFixed(1)+","+p[1].toFixed(1)).join(" ");
  const dots=pts.map(p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.5" fill="#d4af37" stroke="#111" stroke-width="1"/>`).join("");
  const xl=labels.map((l,i)=>`<text x="${pts[i][0].toFixed(1)}" y="${H-8}" text-anchor="middle" class="chart-txt">${esc(l)}</text>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" class="line-svg" role="img" aria-label="Gráfico de linha"><line x1="${P}" y1="${H-P}" x2="${W-P}" y2="${H-P}" stroke="#333"/><line x1="${P}" y1="${P}" x2="${P}" y2="${H-P}" stroke="#333"/><text x="6" y="${P+3}" class="chart-txt">${max}${unit||""}</text><polyline points="${line}" fill="none" stroke="#d4af37" stroke-width="2.5"/>${dots}${xl}</svg>`;
}
function multiLineChart(series,xMax,yMin,yMax,xUnit){
  const W=320,H=170,P=34;
  const X=v=>P+(v/xMax)*(W-2*P),Y=v=>H-P-((v-yMin)/(yMax-yMin))*(H-2*P);
  const lines=series.map((s,i)=>{const pts=s.points.map(p=>X(p[0]).toFixed(1)+","+Y(p[1]).toFixed(1)).join(" ");
    return `<polyline points="${pts}" fill="none" stroke="${CHART_COLORS[i%CHART_COLORS.length]}" stroke-width="2.2"/>`+
    s.points.map(p=>`<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3" fill="${CHART_COLORS[i%CHART_COLORS.length]}"/>`).join("");}).join("");
  const legend=series.map((s,i)=>`<div class="donut-leg"><i style="background:${CHART_COLORS[i%CHART_COLORS.length]}"></i><span>${esc(s.name)}</span></div>`).join("");
  const xt=[0,Math.round(xMax/2),xMax].map(v=>`<text x="${X(v).toFixed(1)}" y="${H-8}" text-anchor="middle" class="chart-txt">${v} ${xUnit||""}</text>`).join("");
  return `<svg viewBox="0 0 ${W} ${H}" class="line-svg" role="img" aria-label="Curvas de torra"><line x1="${P}" y1="${H-P}" x2="${W-P}" y2="${H-P}" stroke="#333"/><line x1="${P}" y1="${P}" x2="${P}" y2="${H-P}" stroke="#333"/><text x="4" y="${P+3}" class="chart-txt">${yMax}°C</text><text x="4" y="${H-P-2}" class="chart-txt">${yMin}°C</text>${lines}${xt}</svg><div class="donut-legend">${legend}</div>`;
}
function sparkSVG(values){
  const W=76,H=22;const max=Math.max.apply(null,values),min=Math.min.apply(null,values);
  const pts=values.map((v,i)=>[(2+i*(W-4)/Math.max(values.length-1,1)).toFixed(1),(H-3-((v-min)/((max-min)||1))*(H-6)).toFixed(1)]);
  return `<svg viewBox="0 0 ${W} ${H}" class="spark" aria-hidden="true"><polyline points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="#d4af37" stroke-width="1.6"/></svg>`;
}
function chartBox(title,inner,sub){return `<div class="box chart-box"><h3>${title}</h3>${inner}${sub?`<p class="tagline">${sub}</p>`:""}</div>`}
function activityFeed(items){return `<div class="box"><h3>🕘 ${t("activity")}</h3>${items.map(a=>`<div class="act-row"><span class="act-ic">${a.icon||"•"}</span><span style="flex:1">${a.text}</span><span class="tagline">${esc(a.time||"")}</span></div>`).join("")}</div>`}
function exportCSV(filename,headers,rows){
  const q=v=>'"'+String(v==null?"":v).replace(/"/g,'""')+'"';
  const csv="\uFEFF"+[headers.map(q).join(";")].concat(rows.map(r=>r.map(q).join(";"))).join("\r\n");
  const blob=new Blob([csv],{type:"text/csv;charset=utf-8"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=filename;
  document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500);
  toast("✓ CSV exportado: "+filename);
}
function exportOrdersCSV(){exportCSV("coffee-free-pedidos.csv",["Pedido","Data","Total (R$)","Status","Itens"],state.orders.map(o=>[o.id,o.date,o.total.toFixed(2),[t("received"),t("preparing"),t("shipped"),t("delivered")][o.step],orderItemsText(o)]))}
function exportUsersCSV(){exportCSV("coffee-free-usuarios.csv",["Nome","Perfil","Status"],state.users.map(u=>[u.name,u.role,u.status]))}
function exportStockCSV(){exportCSV("coffee-free-estoque.csv",["Café","Disponível (kg)","Reservado (kg)","Produção futura (kg)"],COFFEES.filter(c=>c.producer==="p1").map(c=>[c.name,c.stock.avail,c.stock.reserved,c.stock.future]))}
function exportQuotesCSV(){exportCSV("coffee-free-cotacoes.csv",["Café","Produtor","Data","Status"],state.quotes.map(q=>[q.coffee,q.producer,q.date,q.status]))}
function dashSearchHTML(scope){return `<div class="box dash-search"><h3>🔎 ${t("quickSearch")}</h3><input id="dashSearchInput" type="search" placeholder="${t("searchPh")}" oninput="runDashSearch('${scope}')"><div id="dashSearchResults" class="search-results"></div></div>`}
function runDashSearch(scope){
  const inp=document.getElementById("dashSearchInput");const box=document.getElementById("dashSearchResults");if(!inp||!box)return;
  const q=inp.value.trim().toLowerCase();if(q.length<2){box.innerHTML="";return}
  let res=[];
  const coffeeRes=COFFEES.filter(c=>(c.name+" "+c.region+" "+c.variety+" "+prod(c.producer).farm).toLowerCase().includes(q)).slice(0,5).map(c=>({label:"☕ "+c.name+" — "+BRL(c.price)+"/kg",go:"go('cafe','"+c.id+"')"}));
  const orderRes=state.orders.filter(o=>String(o.id).includes(q)).map(o=>({label:"📦 Pedido #"+o.id+" — "+BRL(o.total),go:"go('pedido',"+o.id+")"}));
  if(scope==="admin"){
    res=state.users.filter(u=>u.name.toLowerCase().includes(q)).map(u=>({label:"👤 "+u.name+" — "+u.role,go:"go('admin')"})).concat(orderRes).concat(coffeeRes);
  }else if(scope==="barista"){
    res=COURSES.filter(k=>k.title.toLowerCase().includes(q)).map(k=>({label:"🎓 "+k.title,go:"go('educacao')"})).concat(coffeeRes);
  }else if(scope==="produtor"){
    res=state.listings.filter(l=>l.name.toLowerCase().includes(q)).map(l=>({label:"📄 "+l.name+" — "+l.status,go:"go('painel')"})).concat(COFFEES.filter(c=>c.producer==="p1"&&(c.name+" "+c.variety).toLowerCase().includes(q)).map(c=>({label:"☕ "+c.name,go:"go('cafe','"+c.id+"')"}))).concat(orderRes);
  }else{
    res=coffeeRes.concat(orderRes);
  }
  box.innerHTML=res.length?res.map(r=>`<button class="search-item" onclick="${r.go}">${esc(r.label)}</button>`).join(""):`<p class="tagline">${t("searchNoResults")}</p>`;
}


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
  ${chartBox("📈 Receita por mês (R$)",lineChart(MONTHS_SHORT,[0.12,0.15,0.13,0.18,0.19,0.23].map(x=>Math.round(s.rev*x))),"Soma das barras = "+BRL(s.rev)+", a receita do período.")}
  ${chartBox("🍩 Estoque — Fazenda Santa Rosa",donutChart([{label:t("available"),value:COFFEES.filter(c=>c.producer==="p1").reduce((a,c)=>a+c.stock.avail,0)},{label:t("reserved"),value:COFFEES.filter(c=>c.producer==="p1").reduce((a,c)=>a+c.stock.reserved,0)},{label:t("future"),value:COFFEES.filter(c=>c.producer==="p1").reduce((a,c)=>a+c.stock.future,0)}],"kg"),"Mesmos números da tabela de estoque abaixo.")}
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
  <div class="box"><h3>📦 ${t("stock")} — ${t("myListings")}</h3><button class="btn ghost small" onclick="exportStockCSV()">⬇ ${t("exportCsv")}</button><div class="table-scroll"><table><tr><th>${t("name")}</th><th>${t("available")}</th><th>${t("reserved")}</th><th>${t("future")}</th></tr>
  ${COFFEES.filter(c=>c.producer==="p1").map(c=>`<tr><td>${esc(c.name)}</td><td>${c.stock.avail} kg</td><td>${c.stock.reserved} kg</td><td>${c.stock.future} kg</td></tr>`).join("")}</table></div>
  <div class="stock-cards">${COFFEES.filter(c=>c.producer==="p1").map(c=>`<div class="qcard"><b>${esc(c.name)}</b><p class="tagline">${t("available")}: ${c.stock.avail} kg · ${t("reserved")}: ${c.stock.reserved} kg · ${t("future")}: ${c.stock.future} kg</p></div>`).join("")}</div></div>
  <div class="box"><h3>🧾 ${t("myOrders")}</h3><button class="btn ghost small" onclick="exportOrdersCSV()">⬇ ${t("exportCsv")}</button>${pos.length?pos.map(o=>`<p>Pedido #${o.id} · ${o.date} · ${BRL(o.total)} · <span class="badge ${o.step>=3?"ok":"warn"}">${[t("received"),t("preparing"),t("shipped"),t("delivered")][o.step]}</span><br><span class="tagline">${esc(orderItemsText(o))}</span><br><button class="btn ghost small" onclick="go('pedido',${o.id})">Ver pedido + chat →</button> ${o.step<3?`<button class="btn ghost small" onclick="advanceOrder(${o.id})">${t("advance")}</button>`:""}</p>`).join(""):`<p class="tagline">Nenhum pedido recebido ainda (demonstração). Faça uma compra no marketplace com um café da Fazenda Santa Rosa e ela aparece aqui.</p>`}</div>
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
  const _realByRegion={};state.orders.forEach(o=>(o.items||[]).filter(i=>typeof i==="object").forEach(i=>{const c=coffee(i.id);if(c)_realByRegion[c.region]=(_realByRegion[c.region]||0)+i.qty}));
  const _volData=[["Cerrado Mineiro",1200],["Sul de Minas",800],["Chapada Diamantina",500],["Mogiana",650],["Caparaó",300]].map(b=>({label:b[0],value:b[1]+(_realByRegion[b[0]]||0)}));
  Object.keys(_realByRegion).forEach(r=>{if(!_volData.find(d=>d.label===r))_volData.push({label:r,value:_realByRegion[r]})});
  return `<section class="view active"><h2 class="sec">🏢 ${t("b2b")}</h2><p class="lead">${t("companyProfile")} · ${t("selectToCompare")}</p>
  <div class="box"><h3>🏢 ${t("companyProfile")}</h3>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
  <label>Empresa<input value="Torrefadora Aurora Ltda."></label>
  <label>País<input value="Brasil"></label>
  <label>${t("species")}<select><option>Arábica</option><option>Canéfora / Robusta</option><option>Ambas</option></select></label>
  <label>${t("minVolume")}<input type="number" value="500" min="0"></label></div></div>
  <div class="box"><h3>🔍 ${t("multiQuote")}</h3><p class="tagline">${t("selectToCompare")}</p>
  <div class="grid">${COFFEES.slice(0,6).map(c=>`<label class="card" style="padding:12px;display:flex;gap:10px;align-items:center;cursor:pointer"><input type="checkbox" style="width:auto" ${state.compare.includes(c.id)?"checked":""} onchange="toggleCompare('${c.id}')"><span><b>${esc(c.name)}</b><br><span class="tagline">${BRL(c.price)}/kg · ${c.stock.avail} kg ${t("available")}</span></span></label>`).join("")}</div>
  <button class="btn" ${sel.length?"":"disabled"} onclick="multiQuote()">${t("sendMultiQuote")} (${sel.length})</button> <button class="btn ghost" onclick="exportQuotesCSV()">⬇ ${t("exportCsv")}</button></div>
  <h2 class="sec">⚖️ ${t("compareTitle")}</h2>
  ${sel.length?`<div class="box compare-scroll"><table><tr><th></th>${sel.map(c=>`<th>${esc(c.name)}</th>`).join("")}</tr>
  ${rows.map(r=>`<tr><td><b>${r[0]}</b></td>${sel.map(c=>`<td>${r[1](c)}</td>`).join("")}</tr>`).join("")}</table></div>
  <div class="compare-cards">${sel.map(c=>`<div class="box"><h3>${esc(c.name)}</h3>${rows.map(r=>`<p><b>${r[0]}</b><br>${r[1](c)}</p>`).join("")}</div>`).join("")}</div>`:`<p class="tagline">${t("selectToCompare")}</p>`}
  ${chartBox("📊 Volume comprado por origem (kg)",hbarChart(_volData," kg"),"Volumes de referência B2B (demonstração) + seus pedidos.")}
  ${chartBox("🍩 Cotações por status",donutChart([{label:"Enviada",value:3+state.quotes.length},{label:"Respondida",value:2},{label:"Aprovada",value:1}],"cotações"),"Inclui as cotações enviadas neste navegador.")}
  </section>`;
}
function multiQuote(){const sel=state.compare.map(coffee).filter(Boolean);sel.forEach(c=>state.quotes.push({coffee:c.name,coffeeId:c.id,producer:prod(c.producer).farm,producerId:c.producer,date:new Date().toLocaleDateString("pt-BR"),status:"enviada"}));save(LS.quotes,state.quotes);pushDynNotif({id:"n-multiquote-"+Date.now(),icon:"📄",type:"quote",title:t("notifQuoteReceived"),text:"Nova cotação recebida: "+sel.length+" café(s) — "+sel.map(c=>c.name.split(" — ")[0]).join(", ")+".",view:"painel",time:"agora"});toast(t("quoteSent")+" ("+sel.length+")")}

/* ================= 8b. RELATÓRIO DO ADMIN EM PDF (gerador mínimo, JS puro) ================= */
function adminReportData(){
  const revMonths=[18200,21400,19800,24600,23100,27400];
  const totalRev=revMonths.reduce((a,b)=>a+b,0);
  const rate=0.08;
  const stNames=[t("received"),t("preparing"),t("shipped"),t("delivered")];
  const stCounts=[2,1,2,8];state.orders.forEach(o=>stCounts[o.step]++);
  return {revMonths,totalRev,rate,totalCommission:Math.round(totalRev*rate),
    stNames,stCounts,ordersTotal:stCounts.reduce((a,b)=>a+b,0),
    users:state.users.length,quotes:state.quotes.length,coffees:COFFEES.length,
    sessionOrders:state.orders.length,
    sessionRev:state.orders.reduce((a,o)=>a+o.total,0)};
}
function pdfEscape(s){
  return String(s).replace(/[^\x20-\x7E\xA0-\xFF]/g,"?").replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)");
}
function buildAdminPDF(){
  const d=adminReportData();
  const now=new Date().toLocaleDateString("pt-BR");
  const L=[];const add=(txt,s,f)=>L.push({t:String(txt),s:s||11,f:f||"F1"});
  const brl=v=>"R$ "+v.toLocaleString("pt-BR");
  add("Coffee Free Brazilian",20,"F1");
  add("Relatorio da plataforma - vendas, pedidos e comissoes",13,"F1");
  add("Gerado em "+now+"  |  Demonstracao - dados ficticios, sem valor comercial",10,"F1");
  add(" ",10,"F1");
  add("RESUMO",14,"F1");
  add("Receita total (jul-dez 2026):   "+brl(d.totalRev)+",00",11,"F2");
  add("Comissao da plataforma (8%):    "+brl(d.totalCommission)+",00",11,"F2");
  add("Pedidos (total):                "+d.ordersTotal+"  ("+d.sessionOrders+" feitos neste navegador)",11,"F2");
  add("Cafes no marketplace:           "+d.coffees,11,"F2");
  add("Usuarios:                       "+d.users,11,"F2");
  add("Cotacoes enviadas:              "+d.quotes,11,"F2");
  add("Receita de pedidos da sessao:   R$ "+d.sessionRev.toFixed(2).replace(".",","),11,"F2");
  add(" ",10,"F1");
  add("RECEITA POR MES (R$)",14,"F1");
  const months=["jul","ago","set","out","nov","dez"];
  months.forEach((m,i)=>{const v=d.revMonths[i];
    add(m.padEnd(6," ")+brl(v).padStart(12," ")+"   comissao 8%: "+brl(Math.round(v*d.rate)),11,"F2")});
  add("TOTAL  "+brl(d.totalRev)+"   comissao total: "+brl(d.totalCommission),11,"F2");
  add(" ",10,"F1");
  add("PEDIDOS POR STATUS",14,"F1");
  d.stNames.forEach((n,i)=>add(n.padEnd(14," ")+String(d.stCounts[i]).padStart(4," "),11,"F2"));
  add("TOTAL  "+d.ordersTotal+" pedidos",11,"F2");
  add(" ",10,"F1");
  add("PEDIDOS DA SESSAO",14,"F1");
  if(state.orders.length){state.orders.slice(0,20).forEach(o=>add("#"+o.id+"  "+o.date+"  R$ "+o.total.toFixed(2).replace(".",",")+"  "+[t("received"),t("preparing"),t("shipped"),t("delivered")][o.step]+"  "+orderItemsText(o).slice(0,60),10,"F2"))}
  else add("Nenhum pedido feito neste navegador ainda.",11,"F2");
  add(" ",10,"F1");
  add("Coffee Free Brazilian - Conectando quem produz a quem aprecia.",9,"F1");
  const pages=[];let cur=[];let y=780;
  L.forEach(ln=>{const h=ln.s+7;if(y-h<50){pages.push(cur);cur=[];y=780}cur.push({t:ln.t,s:ln.s,f:ln.f,y:y});y-=h});
  if(cur.length)pages.push(cur);
  const streams=pages.map(pg=>{
    let s="BT\n";
    pg.forEach(ln=>{s+="/"+ln.f+" "+ln.s+" Tf 1 0 0 1 56 "+ln.y+" Tm ("+pdfEscape(ln.t)+") Tj\n"});
    return s+"ET";
  });
  const objs=[];const nPages=pages.length;
  const pageIds=[],contentIds=[];
  for(let i=0;i<nPages;i++){pageIds.push(5+2*i);contentIds.push(6+2*i)}
  objs[1]="<< /Type /Catalog /Pages 2 0 R >>";
  objs[2]="<< /Type /Pages /Kids ["+pageIds.map(n=>n+" 0 R").join(" ")+"] /Count "+nPages+" >>";
  objs[3]="<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
  objs[4]="<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>";
  pages.forEach((pg,i)=>{
    objs[pageIds[i]]="<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+contentIds[i]+" 0 R >>";
    objs[contentIds[i]]="<< /Length "+streams[i].length+" >>\nstream\n"+streams[i]+"\nendstream";
  });
  let pdf="%PDF-1.4\n";const offsets=[0];
  for(let i=1;i<objs.length;i++){offsets[i]=pdf.length;pdf+=i+" 0 obj\n"+objs[i]+"\nendobj\n"}
  const xrefPos=pdf.length;
  pdf+="xref\n0 "+objs.length+"\n0000000000 65535 f \n";
  for(let i=1;i<objs.length;i++){pdf+=String(offsets[i]).padStart(10,"0")+" 00000 n \n"}
  pdf+="trailer\n<< /Size "+objs.length+" /Root 1 0 R >>\nstartxref\n"+xrefPos+"\n%%EOF";
  const bytes=new Uint8Array(pdf.length);
  for(let i=0;i<pdf.length;i++)bytes[i]=pdf.charCodeAt(i)&0xFF;
  return bytes;
}
function downloadAdminPDF(){
  try{
    const bytes=buildAdminPDF();
    if(!bytes||bytes.length<200||bytes[0]!==0x25||bytes[1]!==0x50)throw new Error("PDF invalido");
    const blob=new Blob([bytes],{type:"application/pdf"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="coffee-free-relatorio.pdf";
    document.body.appendChild(a);a.click();
    setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800);
    toast("✓ "+t("pdfDownloaded"));
  }catch(e){fallbackPrintReport()}
}
function fallbackPrintReport(){
  const d=adminReportData();
  const w=window.open("","_blank");
  if(!w){toast(t("pdfFailed"));return}
  w.document.write("<html><head><title>Relatorio - Coffee Free Brazilian</title></head><body style='font-family:Georgia,serif;padding:24px'><h1>Coffee Free Brazilian</h1><h2>Relatorio da plataforma</h2><p>Receita total (6 meses): R$ "+d.totalRev.toLocaleString("pt-BR")+"</p><p>Comissao (8%): R$ "+d.totalCommission.toLocaleString("pt-BR")+"</p><p>Pedidos: "+d.ordersTotal+" | Usuarios: "+d.users+" | Cotacoes: "+d.quotes+"</p><p>Demonstracao - dados ficticios.</p><script>window.print()<\/script></body></html>");
  w.document.close();
}

/* ================= 9. ADMIN ================= */
function vAdmin(){
  const inReview=state.listings.filter(l=>l.status==="aguardando análise").length;
  const published=state.listings.filter(l=>l.status==="publicado").length;
  const _revMonths=[18200,21400,19800,24600,23100,27400];
  const _stNames=[t("received"),t("preparing"),t("shipped"),t("delivered")];
  const _stCounts=[2,1,2,8];state.orders.forEach(o=>_stCounts[o.step]++);
  const _roleCounts={};state.users.forEach(u=>{_roleCounts[u.role]=(_roleCounts[u.role]||0)+1});
  const _roleData=Object.keys(_roleCounts).map(r=>({label:r,value:_roleCounts[r]}));
  const _queueData=["aguardando análise","aprovado","publicado","rascunho","requer correção"].map(s=>({label:s,value:state.listings.filter(l=>l.status===s).length})).filter(d=>d.value>0);
  return `<section class="view active"><h2 class="sec">⚙️ ${t("admin")}</h2><p class="lead">Demonstração — aprovações e histórico ficam só neste navegador.</p>
  <div class="kpi-grid">
  <div class="kpi"><b>${COFFEES.length}</b><span>Cafés no marketplace</span></div>
  <div class="kpi"><b>${inReview}</b><span>${t("pending")}</span></div>
  <div class="kpi"><b>${published}</b><span>${t("published")} (fila)</span></div>
  <div class="kpi"><b>${state.orders.length}</b><span>${t("orders")}</span></div>
  <div class="kpi"><b>${state.quotes.length}</b><span>${t("quotes")}</span></div>
  <div class="kpi"><b>${state.users.length}</b><span>Usuários</span></div></div>
  ${chartBox("📈 Receita da plataforma por mês (R$)",lineChart(MONTHS_SHORT,_revMonths),"Último mês: R$ 27.400.")}
  ${chartBox("🍩 Pedidos por status",donutChart(_stNames.map((n,i)=>({label:n,value:_stCounts[i]})),"pedidos"),"Inclui pedidos anteriores (demonstração) e os feitos neste navegador.")}
  ${chartBox("📊 Usuários por perfil",hbarChart(_roleData,""),"Total: "+state.users.length+" usuários.")}
  ${chartBox("📊 Fila de aprovações por status",hbarChart(_queueData,""),"Cadastros em cada etapa da fila de análise.")}
  <div class="box"><h3>📄 Relatórios</h3><p class="tagline">${t("pdfReportDesc")}</p><button class="btn" id="adminPdfBtn" onclick="downloadAdminPDF()">⬇ ${t("pdfReport")}</button> <button class="btn ghost" onclick="exportOrdersCSV()">⬇ ${t("exportCsv")} (pedidos)</button></div>
  <div class="box"><h3>✅ ${t("queue")} — ${t("approve")} / ${t("reject")}</h3>
  ${state.listings.map(l=>`<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:10px 0;border-bottom:1px solid #262626"><b style="flex:1;min-width:180px">${esc(l.name)}${l.status==="requer correção"&&l.reason?`<br><span class="tagline">Motivo: ${esc(l.reason)}</span>`:""}</b>${statusBadge(l.status)}
  ${l.status==="aguardando análise"?`<button class="btn small" onclick="adminDecide('${l.id}','aprovado')">${t("approve")}</button><button class="btn danger small" onclick="adminReject('${l.id}')">${t("reject")}</button>`:""}
  ${l.status==="aprovado"?`<button class="btn ghost small" onclick="publishListing('${l.id}')">${t("published")} →</button>`:""}</div>`).join("")}
  <p class="tagline">Aprovar publica o lote no marketplace; reprovar devolve ao produtor como “requer correção”, com o motivo registrado.</p></div>
  <div class="box"><h3>👥 Gestão de usuários</h3><button class="btn ghost small" onclick="exportUsersCSV()">⬇ ${t("exportCsv")}</button>
  ${state.users.map(u=>`<div class="user-row"><b>${esc(u.name)}</b>
  <select onchange="setUserRole('${u.id}',this.value)">${["consumidor","produtor","comprador","barista","cafeteria","restaurante","torrefador","administrador"].map(r=>`<option value="${r}" ${u.role===r?"selected":""}>${r}</option>`).join("")}</select>
  <span class="badge ${u.status==="ativo"?"ok":u.status==="pendente"?"warn":"bad"}">${esc(u.status)}</span>
  <button class="btn ${u.status==="ativo"?"danger":""} ghost small" onclick="toggleUserStatus('${u.id}')">${u.status==="ativo"?"Suspender":"Reativar"}</button></div>`).join("")}</div>
  <div class="box"><h3>📦 ${t("orders")}</h3><button class="btn ghost small" onclick="exportOrdersCSV()">⬇ ${t("exportCsv")}</button>${state.orders.length?state.orders.map(o=>`<p>Pedido #${o.id} · ${o.date} · ${BRL(o.total)} · <span class="badge ${o.step>=3?"ok":"warn"}">${[t("received"),t("preparing"),t("shipped"),t("delivered")][o.step]}</span><br><span class="tagline">${esc(orderItemsText(o))}</span><br><button class="btn ghost small" onclick="go('pedido',${o.id})">Ver pedido →</button> ${o.step<3?`<button class="btn ghost small" onclick="advanceOrder(${o.id})">${t("advance")}</button>`:""}</p>`).join(""):`<p class="tagline">Nenhum pedido ainda.</p>`}</div>
  <div class="box"><h3>📄 ${t("quotes")}</h3><button class="btn ghost small" onclick="exportQuotesCSV()">⬇ ${t("exportCsv")}</button>${state.quotes.length?state.quotes.map(q=>`<p>📄 ${esc(q.coffee)} — ${esc(q.producer)} · ${esc(q.date)} · <span class="badge warn">${esc(q.status)}</span></p>`).join(""):`<p class="tagline">Nenhuma cotação ainda.</p>`}</div>
  <div class="box"><h3>💬 Moderação da comunidade</h3>
  ${POSTS.map(p=>{const k=postKey(p);const hidden=state.mod.includes(k);
    return `<div class="user-row"><b>${esc(p.author)}<br><span class="tagline">${esc(p.text.slice(0,80))}${p.text.length>80?"…":""}</span></b>${hidden?`<span class="badge bad">Oculto</span><button class="btn ghost small" onclick="modPost('${esc(k)}',false)">Restaurar</button>`:`<button class="btn danger small" onclick="modPost('${esc(k)}',true)">Ocultar</button>`}</div>`}).join("")}</div>
  <div class="box"><h3>🕘 ${t("history")}</h3>${state.adminLog.length?state.adminLog.map(h=>`<p>• ${esc(h)}</p>`).join(""):`<p class="tagline">Nenhuma alteração registrada ainda nesta sessão.</p>`}</div></section>`;
}
function adminLog(msg){state.adminLog.unshift(new Date().toLocaleString("pt-BR")+" — "+msg);save(LS.adminLog,state.adminLog)}
function adminDecide(id,st){const l=state.listings.find(x=>x.id===id);listingStatus(id,st);adminLog("Cadastro "+id+" → "+st);
  if(st==="aprovado"&&l)pushDynNotif({id:"n-lot-"+id+"-"+Date.now(),icon:"✅",type:"lot",title:t("notifLotApproved"),text:t("notifLotApproved")+" "+l.name+" — aguardando publicação no marketplace.",view:"painel",time:"agora"});
  render()}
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
  ${o.payment?`<div class="box"><h3>🧾 ${t("receipt")}</h3><p>${t("paymentMethod")}: <b>${o.payment.method==="pix"?t("payPix"):t("payCard")+" "+o.payment.brand+" •••• "+o.payment.last4}</b><br><span class="tagline">${t("authCode")}: ${esc(o.payment.auth)} · ${esc(o.payment.date)}${o.payment.method==="card"?` · ${o.payment.installments}x ${t("installmentOf")} ${BRL(o.payment.installmentValue)}`:""}</span></p></div>`:""}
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
  const kpi=(n,l,d,s)=>`<div class="kpi"><b>${n}</b><span>${l}</span>${d?`<span class="kpi-delta ${String(d).trim().charAt(0)==="-"?"down":"up"}">${d}</span>`:""}${s&&s.length?`<span class="kpi-spark">${sparkSVG(s)}</span>`:""}</div>`;
  const suppliers=[...new Set(state.orders.flatMap(o=>(o.items||[]).filter(i=>typeof i==="object").map(i=>prod(coffee(i.id).producer).farm)))];
  const origins=[...new Set(state.orders.flatMap(o=>orderCoffees(o)).map(id=>coffee(id).region))];
  const evHTML=EVENTS.slice(0,3).map(e=>`<p><b>${esc(e.d)}</b> — ${esc(e.t)}<br><span class="tagline">${esc(e.where)}</span></p>`).join("");
  const realTotal=state.orders.reduce((a,o)=>a+o.total,0);
  const realKg=state.orders.reduce((a,o)=>a+orderTotalKg(o),0);
  const search=dashSearchHTML(p);
  const orderAct=state.orders.slice(0,3).map(o=>({icon:"📦",text:"Pedido #"+o.id+" — "+BRL(o.total)+" · "+[t("received"),t("preparing"),t("shipped"),t("delivered")][o.step],time:o.date}));
  const realByFarm={};state.orders.forEach(o=>(o.items||[]).filter(i=>typeof i==="object").forEach(i=>{const f=prod(coffee(i.id).producer).farm;realByFarm[f]=(realByFarm[f]||0)+1}));
  const realByRegion={};state.orders.forEach(o=>(o.items||[]).filter(i=>typeof i==="object").forEach(i=>{const c=coffee(i.id);if(c)realByRegion[c.region]=(realByRegion[c.region]||0)+i.qty}));
  if(p==="consumidor"){
    const spendTotal=600+realTotal;
    const shares=[0.12,0.14,0.11,0.18,0.20,0.25];
    const spend=shares.map(s=>Math.round(spendTotal*s));
    const stNames=[t("received"),t("preparing"),t("shipped"),t("delivered")];
    const stCounts=[1,2,1,6];state.orders.forEach(o=>stCounts[o.step]++);
    const donutData=stNames.map((n,i)=>({label:n,value:stCounts[i]}));
    const pts=loyaltyPts();
    const lvl=pts<300?["Bronze",Math.round(pts/300*100),300-pts]:pts<800?["Prata",Math.round((pts-300)/500*100),800-pts]:["Ouro",100,0];
    return search+`<div class="box"><h3>👋 ${t("welcome")}</h3><div class="kpi-grid">${kpi(4+active,"Pedidos ativos","+2 vs mês anterior",[2,3,3,4,4,4+active])}${kpi(state.fav.length,t("favorites"),"+1 esta semana",[0,1,1,2,2,state.fav.length])}${kpi(state.msgs.length,t("messages"),"—",[0,0,1,1,2,state.msgs.length])}${kpi(pts+" pts","Fidelidade — "+lvl[0],"+18 pts este mês",[60,80,95,110,120,pts])}</div>
    <p class="tagline">Nível ${lvl[0]} · ${lvl[2]>0?("faltam "+lvl[2]+" pontos para o próximo nível"):"nível máximo (demonstração)"} — 1 ponto a cada R$ 5 em pedidos.</p><div class="progress"><i style="width:${lvl[1]}%"></i></div></div>`
    +chartBox("📊 Gastos por mês (R$)",hbarChart(MONTHS_SHORT.map((m,i)=>({label:m,value:spend[i]})),""),"Total no período: "+BRL(spendTotal)+" — inclui os pedidos feitos neste navegador.")
    +chartBox("🍩 Pedidos por status",donutChart(donutData,"pedidos"),"Inclui pedidos anteriores (demonstração) e os feitos neste navegador.")
    +activityFeed(orderAct.concat([{icon:"♥",text:state.fav.length?("Você favoritou "+coffee(state.fav[state.fav.length-1]).name+"."):"Explore o marketplace e favorite seus cafés.",time:"recente"},{icon:"⭐",text:"Novo lote em destaque: Geisha do Caparaó — nota 90.",time:"ontem"}]).slice(0,5))
    +`<div class="box"><h3>⭐ Recomendações para você</h3>${recs.length?`<div class="grid">${recs.map(coffeeCard).join("")}</div>`:`<p class="tagline">Você já conhece todos os destaques — explore o marketplace.</p>`}</div>`;
  }
  if(p==="produtor"){
    const s=producerSales();
    const chartRows=COFFEES.filter(c=>c.producer==="p1").map(c=>{
      const real=state.orders.reduce((a,o)=>a+(o.items||[]).filter(i=>typeof i==="object"&&i.id===c.id).reduce((x,i)=>x+i.qty,0),0);
      return {c,kg:(SALES_BASE[c.id]||0)+real};
    });
    const revMonths=[0.12,0.15,0.13,0.18,0.19,0.23].map(x=>Math.round(s.rev*x));
    const p1=COFFEES.filter(c=>c.producer==="p1");
    const st={avail:0,reserved:0,future:0};p1.forEach(c=>{st.avail+=c.stock.avail;st.reserved+=c.stock.reserved;st.future+=c.stock.future});
    const inReview=state.listings.filter(l=>l.status==="aguardando análise").length;
    return search+`<div class="box"><h3>🌱 Painel do produtor — Fazenda Santa Rosa</h3><div class="kpi-grid">${kpi(producerOrders().length,"Pedidos recebidos","+1 esta semana",[0,1,1,2,2,producerOrders().length])}${kpi(s.kg+" kg","Vendidos — 30 dias","+12% vs mês anterior",[380,420,450,470,490,s.kg])}${kpi(BRL(s.rev),"Receita — 30 dias","+8% vs mês anterior",[42000,46000,48000,50000,52000,s.rev])}${kpi(inReview,"Em análise","—",[1,2,1,1,2,inReview])}</div>
    <button class="btn" onclick="go('painel')">Abrir ${t("panel")} →</button></div>`
    +chartBox("📊 Vendas por café (kg) — 30 dias",hbarChart(chartRows.map(r=>({label:r.c.name.split(" — ")[0],value:r.kg}))," kg"),"Soma das barras = "+s.kg+" kg, igual ao KPI de vendidos.")
    +chartBox("📈 Receita por mês (R$)",lineChart(MONTHS_SHORT,revMonths),"Soma das barras = "+BRL(s.rev)+", a receita do período.")
    +chartBox("🍩 Estoque — Fazenda Santa Rosa",donutChart([{label:t("available"),value:st.avail},{label:t("reserved"),value:st.reserved},{label:t("future"),value:st.future}],"kg"),"Mesmos números da tabela de estoque do Painel do Produtor.")
    +activityFeed(orderAct.concat(state.quotes.filter(q=>q.producerId==="p1").slice(0,2).map(q=>({icon:"📄",text:"Cotação recebida: "+q.coffee,time:q.date})),[{icon:"📄",text:"Lote “Geisha do Caparaó — microlote” aguardando análise.",time:"há 25 min"}]).slice(0,5));
  }
  if(p==="comprador"){
    const vol=3450+realKg;
    const volData=[["Cerrado Mineiro",1200],["Sul de Minas",800],["Chapada Diamantina",500],["Mogiana",650],["Caparaó",300]].map(b=>({label:b[0],value:b[1]+(realByRegion[b[0]]||0)}));
    Object.keys(realByRegion).forEach(r=>{if(!volData.find(d=>d.label===r))volData.push({label:r,value:realByRegion[r]})});
    const quotesTotal=6+state.quotes.length;
    const quoteData=[{label:"Enviada",value:3+state.quotes.length},{label:"Respondida",value:2},{label:"Aprovada",value:1}];
    return search+`<div class="box"><h3>🏢 Torrefadora Aurora Ltda. — B2B</h3><p class="tagline">CNPJ fictício 12.345.678/0001-90 · São Paulo (SP) · Arábica e canéfora · volume mínimo 500 kg</p>
    <div class="kpi-grid">${kpi(5+state.orders.length,"Pedidos","+1 este mês",[3,4,4,5,5,5+state.orders.length])}${kpi(vol+" kg","Volume comprado","+320 kg vs mês anterior",[2800,3000,3150,3300,3450,vol])}${kpi(quotesTotal,"Cotações enviadas","+2 esta semana",[2,3,4,5,6,quotesTotal])}${kpi(state.compare.length+"/3","No comparador","—",[0,1,1,2,2,state.compare.length])}</div>
    <div class="row"><button class="btn" onclick="go('b2b')">Abrir ${t("b2b")} →</button><button class="btn ghost" onclick="go('marketplace')">Marketplace</button><button class="btn ghost" onclick="exportQuotesCSV()">⬇ ${t("exportCsv")}</button></div></div>`
    +chartBox("📊 Volume comprado por origem (kg)",hbarChart(volData," kg"),"Total: "+vol.toLocaleString("pt-BR")+" kg — igual ao KPI de volume.")
    +chartBox("🍩 Cotações por status",donutChart(quoteData,"cotações"),"Total: "+quotesTotal+" cotações.")
    +activityFeed(orderAct.concat(state.quotes.slice(0,2).map(q=>({icon:"📄",text:"Cotação enviada: "+q.coffee+" — "+q.producer,time:q.date})),[{icon:"🏢",text:"Novo fornecedor: Sítio Caparaó Alto entrou na rede.",time:"ontem"}]).slice(0,5))
    +`<div class="box"><h3>🤝 Fornecedores favoritos</h3>${favProducers.length?favProducers.map(f=>`<p>• ${esc(f)}</p>`).join(""):`<p class="tagline">Favorite cafés no marketplace para fixar fornecedores aqui.</p>`}</div>`;
  }
  if(p==="barista"){
    const enrolled=Object.keys(state.courses);
    const done=Object.values(state.courses).reduce((a,arr)=>a+arr.length,0);
    const total=COURSES.filter(k=>enrolled.includes(k.id)).reduce((a,k)=>a+k.lessons.length,0);
    const favOrigins=[...new Set(state.fav.map(id=>{const c=coffee(id);return c?c.region:null}).filter(Boolean))];
    const courseProg=COURSES.map(k=>{const d=(state.courses[k.id]||[]).length;return {label:k.title,value:Math.round(d/k.lessons.length*100)}});
    const cupping=[...COFFEES].sort((a,b)=>b.score-a.score).slice(0,5).map(c=>({label:c.name.split(" — ")[0],value:c.score}));
    return search+`<div class="box"><h3>☕ Painel do barista</h3><div class="kpi-grid">${kpi(enrolled.length,"Cursos inscritos","+1 este mês",[0,1,1,2,2,enrolled.length])}${kpi(done+"/"+(total||0),"Aulas concluídas","+3 esta semana",[0,1,2,3,4,done])}${kpi(state.fav.length,"Origens favoritas","—",[0,1,1,2,2,state.fav.length])}${kpi(EVENTS.length,"Próximos eventos","—",[2,3,3,4,4,EVENTS.length])}</div>
    <button class="btn" onclick="go('educacao')">Continuar estudando →</button></div>`
    +chartBox("📊 Progresso dos cursos (%)",hbarChart(courseProg," %"),"Cursos com 0% ainda não foram iniciados.")
    +chartBox("☕ Notas de cupping — melhores lotes",hbarChart(cupping," pts"),"Notas oficiais dos lotes (escala SCA 0–100).")
    +activityFeed([{icon:"🎓",text:"Você concluiu a aula “Protocolo SCA de cupping”.",time:"há 2 h"},{icon:"☕",text:"Nova nota de cupping: Geisha do Caparaó — 90 pontos.",time:"ontem"},{icon:"📅",text:"Cupping aberto — Cerrado Mineiro, 12 dez às 19h.",time:"ontem"}].concat(orderAct.slice(0,2)).slice(0,5))
    +`<div class="box"><h3>🌍 Origens favoritas</h3>${favOrigins.length?favOrigins.map(r=>`<span class="pill">${esc(r)}</span>`).join(""):`<p class="tagline">Favorite cafés no marketplace e suas origens aparecem aqui.</p>`}</div>
    <div class="box"><h3>📅 ${t("events")}</h3>${evHTML}</div>
    <div class="box"><h3>💬 ${t("community")}</h3>${visiblePosts().slice(0,2).map(x=>`<p><b>${esc(x.author)}</b> — ${esc(x.text)}</p>`).join("")}<button class="btn ghost small" onclick="go('comunidade')">Abrir comunidade →</button></div>`;
  }
  if(p==="cafeteria"){
    const supData=[["Fazenda Santa Rosa",4],["Sítio Bela Vista",3],["Fazenda Alto da Serra",2]].map(b=>({label:b[0],value:b[1]+(realByFarm[b[0]]||0)}));
    Object.keys(realByFarm).forEach(f=>{if(!supData.find(d=>d.label===f))supData.push({label:f,value:realByFarm[f]})});
    const totalSupOrders=supData.reduce((a,d)=>a+d.value,0);
    const origData=[["Cerrado Mineiro",4],["Sul de Minas",3],["Chapada Diamantina",2]].map(b=>({label:b[0],value:b[1]+(realByRegion[b[0]]||0)}));
    Object.keys(realByRegion).forEach(r=>{if(!origData.find(d=>d.label===r))origData.push({label:r,value:realByRegion[r]})});
    const allSup=[...new Set(supData.map(d=>d.label))];
    const allOrig=[...new Set(origData.map(d=>d.label))];
    return search+`<div class="box"><h3>☕ Café do Bairro — painel</h3><div class="kpi-grid">${kpi(totalSupOrders,"Pedidos","+2 esta semana",[5,6,7,8,9,totalSupOrders])}${kpi(allSup.length,"Fornecedores","—",[2,2,3,3,3,allSup.length])}${kpi(allOrig.length,"Origens em uso","+1 este mês",[2,2,3,3,3,allOrig.length])}${kpi(state.fav.length,"Favoritos","—",[0,1,1,2,2,state.fav.length])}</div>
    <p class="tagline">Fornecedores: ${allSup.map(esc).join(", ")}</p>
    <p class="tagline">Origens em uso: ${allOrig.map(esc).join(", ")}</p>
    <div class="row"><button class="btn" onclick="go('marketplace')">Comprar cafés →</button><button class="btn ghost" onclick="go('educacao')">Ver eventos</button></div></div>`
    +chartBox("📊 Pedidos por fornecedor",hbarChart(supData,""),"Total: "+totalSupOrders+" pedidos — igual ao KPI.")
    +chartBox("🍩 Origens em uso",donutChart(origData,"pedidos"),"Pedidos por origem (demonstração + seus pedidos).")
    +activityFeed(orderAct.concat([{icon:"☕",text:"Novo lote do Cerrado Mineiro chegou na torra.",time:"há 3 h"},{icon:"📅",text:"Feira de cafés especiais — São Paulo, 18 dez.",time:"ontem"}]).slice(0,5))
    +`<div class="box"><h3>📅 ${t("events")}</h3>${evHTML}</div>`;
  }
  if(p==="restaurante"){
    const supData=[["Fazenda Santa Rosa",3],["Sítio Bela Vista",2],["Fazenda Boa Esperança",2]].map(b=>({label:b[0],value:b[1]+(realByFarm[b[0]]||0)}));
    Object.keys(realByFarm).forEach(f=>{if(!supData.find(d=>d.label===f))supData.push({label:f,value:realByFarm[f]})});
    const totalSupOrders=supData.reduce((a,d)=>a+d.value,0);
    const realOrigCount={};orderedIds.forEach(id=>{const c=coffee(id);if(c)realOrigCount[c.region]=(realOrigCount[c.region]||0)+1});
    const origData=[["Cerrado Mineiro",2],["Sul de Minas",1],["Mogiana",1]].map(b=>({label:b[0],value:b[1]+(realOrigCount[b[0]]||0)}));
    Object.keys(realOrigCount).forEach(r=>{if(!origData.find(d=>d.label===r))origData.push({label:r,value:realOrigCount[r]})});
    const allOrig=[...new Set(origData.map(d=>d.label))];
    return search+`<div class="box"><h3>🍽️ Bistrô Aroma — painel</h3><div class="kpi-grid">${kpi(totalSupOrders,"Pedidos","+1 esta semana",[4,5,6,6,7,totalSupOrders])}${kpi(supData.length,"Fornecedores","—",[2,3,3,3,3,supData.length])}${kpi(allOrig.length,"Origens no cardápio","+1 este mês",[2,3,3,3,3,allOrig.length])}${kpi(state.quotes.length,"Cotações","—",[0,0,1,1,1,state.quotes.length])}</div>
    <div class="row"><button class="btn" onclick="go('marketplace')">Comprar cafés →</button><button class="btn ghost" onclick="go('b2b')">Comparar (B2B)</button></div></div>`
    +chartBox("📊 Pedidos por fornecedor",hbarChart(supData,""),"Total: "+totalSupOrders+" pedidos.")
    +chartBox("🍩 Origens no cardápio",donutChart(origData,"cafés"),"Cafés no cardápio por origem.")
    +activityFeed(orderAct.concat([{icon:"🍽️",text:"Novo café no cardápio: Bourbon Amarelo da Bela Vista.",time:"há 5 h"},{icon:"⭐",text:"Cliente elogiou o Geisha do Caparaó no encerramento.",time:"ontem"}]).slice(0,5))
    +`<div class="box"><h3>📋 Origens no cardápio</h3>${orderedIds.length?orderedIds.map(id=>{const c=coffee(id);return `<p><b>${esc(c.name)}</b> — ${esc(c.notes)}<br><span class="tagline">Sugestão: servir ao fim da refeição, processo ${esc(c.process.toLowerCase())}.</span></p>`}).join(""):`<p class="tagline">Nenhum café no cardápio ainda. Sugestões: Cerrado Dourado (chocolate e rapadura — vai bem com sobremesas), Geisha do Caparaó (jasmim e bergamota — para encerrar com leveza) e Bourbon Amarelo (mel e damasco — para o brunch).</p>`}</div>`;
  }
  if(p==="torrefador"){
    const series=ROASTS.map(r=>{
      const parts=r.time.split(":");const end=parseFloat(parts[0])+parseFloat(parts[1])/60;
      const final=parseInt(r.temp);
      return {name:coffee(r.coffee).name.split(" — ")[0]+" — "+r.profile,points:[[0,175],[end*0.35,final-25],[end*0.7,final-8],[end,final]]};
    });
    const lotIds=["c1","c4","c2","c5"];
    const lots=lotIds.map(id=>{const c=coffee(id);return {label:c.name.split(" — ")[0],value:c.stock.avail}});
    const totAvail=lots.reduce((a,d)=>a+d.value,0);
    const totRes=lotIds.reduce((a,id)=>a+coffee(id).stock.reserved,0);
    return search+`<div class="box"><h3>🔥 Torra &amp; Cia — painel do torrefador</h3><div class="kpi-grid">${kpi(ROASTS.length,"Perfis de torra","+1 este mês",[2,3,3,4,4,ROASTS.length])}${kpi(6+state.orders.length,"Pedidos de lote","+2 esta semana",[3,4,5,5,6,6+state.orders.length])}${kpi(state.quotes.length,"Cotações","—",[0,0,1,1,1,state.quotes.length])}${kpi(PRODUCERS.length,"Fornecedores","—",[6,7,7,8,8,PRODUCERS.length])}</div>
    <div class="row"><button class="btn" onclick="go('marketplace')">Comprar lotes →</button><button class="btn ghost" onclick="go('leilao')">Leilão</button></div></div>`
    +chartBox("📈 Curvas de torra — temperatura × tempo",multiLineChart(series,11,150,225,"min"),"Curva de cada perfil: da carga (175 °C) até a temperatura final do lote.")
    +chartBox("📊 Lotes em torra — disponível (kg)",hbarChart(lots," kg"),"Disponível: "+totAvail+" kg · Reservado: "+totRes+" kg (mesmos números da tabela abaixo).")
    +chartBox("🍩 Lotes em torra — disponível × reservado",donutChart([{label:t("available"),value:totAvail},{label:t("reserved"),value:totRes}],"kg"),"")
    +activityFeed(orderAct.concat([{icon:"🔥",text:"Torra concluída: Anaeróbico Três Pedras — média-escura, 212 °C.",time:"há 1 h"},{icon:"🔨",text:"Leilão: Geisha do Caparaó em "+BRL(auction.bid)+"/kg.",time:"agora"}]).slice(0,5))
    +`<div class="box"><h3>🔥 Perfis de torra</h3>${ROASTS.map(r=>{const c=coffee(r.coffee);return `<p><b>${esc(c.name)}</b> — ${esc(r.profile)} · ${esc(r.temp)} · ${esc(r.time)}<br><span class="tagline">${esc(r.note)}</span></p>`}).join("")}</div>
    <div class="box"><h3>🌱 Fornecedores</h3>${PRODUCERS.slice(0,4).map(pp=>`<p>• ${esc(pp.farm)} — ${esc(pp.region)} ${sealPill(pp.seal)}</p>`).join("")}</div>
    <div class="box"><h3>📦 Lotes em torra</h3>${COFFEES.filter(c=>["c1","c4"].includes(c.id)).map(c=>`<p><b>${esc(c.name)}</b> — ${c.stock.avail} kg ${t("available")} · ${c.stock.reserved} kg ${t("reserved")}</p>`).join("")}</div>`;
  }
  if(p==="administrador"){
    const inReview=state.listings.filter(l=>l.status==="aguardando análise").length;
    const revMonths=[18200,21400,19800,24600,23100,27400];
    const stNames=[t("received"),t("preparing"),t("shipped"),t("delivered")];
    const stCounts=[2,1,2,8];state.orders.forEach(o=>stCounts[o.step]++);
    const ordersTotal=stCounts.reduce((a,b)=>a+b,0);
    const roleCounts={};state.users.forEach(u=>{roleCounts[u.role]=(roleCounts[u.role]||0)+1});
    const roleData=Object.keys(roleCounts).map(r=>({label:r,value:roleCounts[r]}));
    const queueData=["aguardando análise","aprovado","publicado","rascunho","requer correção"].map(s=>({label:s,value:state.listings.filter(l=>l.status===s).length})).filter(d=>d.value>0);
    return search+`<div class="box"><h3>⚙️ Painel do administrador</h3><div class="kpi-grid">${kpi(COFFEES.length,"Cafés publicados","+1 esta semana",[10,11,11,12,12,COFFEES.length])}${kpi(inReview,"Em análise","—",[1,2,2,1,1,inReview])}${kpi(ordersTotal,"Pedidos","+3 esta semana",[8,9,10,11,13,ordersTotal])}${kpi(state.quotes.length,"Cotações","—",[0,1,1,2,2,state.quotes.length])}${kpi(state.users.length,"Usuários","+1 este mês",[6,7,7,8,8,state.users.length])}${kpi("R$ 27.400","Receita do mês","+18,6% vs mês anterior",[18200,21400,19800,24600,23100,27400])}</div>
    <div class="row"><button class="btn" onclick="go('admin')">Abrir ${t("admin")} →</button><button class="btn ghost" onclick="exportUsersCSV()">⬇ Usuários (CSV)</button><button class="btn ghost" onclick="exportOrdersCSV()">⬇ Pedidos (CSV)</button></div></div>`
    +chartBox("📈 Receita da plataforma por mês (R$)",lineChart(MONTHS_SHORT,revMonths),"Último mês: R$ 27.400 — igual ao KPI de receita.")
    +chartBox("🍩 Pedidos por status",donutChart(stNames.map((n,i)=>({label:n,value:stCounts[i]})),"pedidos"),"Total: "+ordersTotal+" pedidos — igual ao KPI.")
    +chartBox("📊 Usuários por perfil",hbarChart(roleData,""),"Total: "+state.users.length+" usuários — igual ao KPI.")
    +chartBox("📊 Fila de aprovações por status",hbarChart(queueData,""),"Cadastros em cada etapa da fila de análise.")
    +activityFeed(state.adminLog.slice(0,3).map(h=>({icon:"🕘",text:esc(h),time:""})).concat([{icon:"✅",text:"Cadastro aprovado: Bourbon Amarelo da Bela Vista.",time:"há 40 min"},{icon:"👤",text:"Novo usuário pendente: Rafael Torres (torrefador).",time:"há 2 h"}]).slice(0,5))
    +`<div class="box"><h3>🕘 Últimas alterações</h3>${state.adminLog.length?state.adminLog.slice(0,5).map(h=>`<p>• ${esc(h)}</p>`).join(""):`<p class="tagline">Nenhuma alteração registrada ainda nesta sessão.</p>`}</div>`;
  }
  return "";
}
function vAccount(){
  const pl=PROFILES.find(p=>p.id===state.profile);
  return `<section class="view active"><h2 class="sec">👤 ${t("account")}</h2>
  <div class="box my-panel" id="meu-painel"><h3>📌 ${t("myPanel")} — ${state.session?esc(state.session.name):""} · ${pl?(pl[state.lang]||pl.pt):"—"}</h3>${clubBadgeHTML()}<p class="tagline">Este é o painel do seu perfil. Troque de perfil abaixo para ver outro painel — pedidos, favoritos, cotações e mensagens são os mesmos.</p><div class="row"><button class="btn ghost" onclick="logout()">🚪 ${t("logout")}</button></div></div>
  ${state.subscription&&state.subscription.status!=="cancelada"?clubManageHTML():`<div class="box"><h3>☕ ${t("club")}</h3><p>${t("clubDesc")}</p><button class="btn" onclick="go('clube')">${t("club")} →</button></div>`}
  ${vDash()}
  <div class="box"><h3>${t("chooseProfile")}</h3><p class="tagline">${t("chooseProfileTxt")}</p>
  ${PROFILES.map(p=>`<button class="profile-opt ${state.profile===p.id?"":""}" onclick="setProfile('${p.id}')"><b>${p[state.lang]||p.pt}</b> — ${esc(p.desc)} ${state.profile===p.id?"✓":""}</button>`).join("")}
  <p class="tagline">Perfil atual: <b style="color:var(--gold2)">${pl?(pl[state.lang]||pl.pt):"—"}</b></p></div>
  <div class="box"><h3>📦 ${t("orders")}</h3><button class="btn ghost small" onclick="exportOrdersCSV()">⬇ ${t("exportCsv")}</button>${state.orders.length?state.orders.map(o=>`<p>Pedido #${o.id} · ${BRL(o.total)} · ${[t("received"),t("preparing"),t("shipped"),t("delivered")][o.step]}<br><span class="tagline">${esc(orderItemsText(o))}</span><br><button class="btn ghost small" onclick="go('pedido',${o.id})">Ver pedido + chat →</button></p>`).join(""):`<p class="tagline">Nenhum pedido ainda.</p>`}</div>
  <div class="box"><h3>♥ ${t("favorites")}</h3>${state.fav.length?state.fav.map(id=>{const c=coffee(id);return c?`<p><a href="javascript:go('cafe','${c.id}')">${esc(c.name)}</a> — ${BRL(c.price)}/kg <button class="btn ghost small" onclick="togglePriceAlert('${c.id}')">${hasPriceAlert(c.id)?"🔔 "+t("priceAlertOn"):"🔔 "+t("priceAlert")}</button></p>`:""}).join(""):`<p class="tagline">Nenhum favorito ainda.</p>`}</div>
  ${priceAlertsHTML()}
  <div class="box"><h3>✉️ ${t("messages")}</h3>${vMsgs()}</div>
  <div class="box"><h3>📄 ${t("quotes")}</h3><button class="btn ghost small" onclick="exportQuotesCSV()">⬇ ${t("exportCsv")}</button>${state.quotes.length?state.quotes.map(q=>`<p>${esc(q.coffee)} — ${esc(q.producer)} · ${esc(q.date)} · <span class="badge warn">${esc(q.status)}</span></p>`).join(""):`<p class="tagline">Nenhuma cotação ainda.</p>`}</div></section>`;
}
function setProfile(id){state.profile=id;save(LS.profile,id);if(state.session){state.session.profile=id;save(LS.session,state.session)}applyI18n();toast(t("profileSaved"));render()}
