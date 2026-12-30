"use strict";
/* Applicatieservice Itereren — generieke compacte AGM-registratieviewer. */
window.createViewerIteration = function(D,P,{E,append,button,source,go}) {
  const VERSION="2.0.0";
  const storageKey="modelviewer.iteratie.v2:"+new URL(".",location.href).pathname;
  const legacyKey="modelviewer.iteratie.brede-intake.v1";
  const sessionKey=storageKey+".unlocked";
  const model=P.modellen?.find(m=>m.actief);
  const modelName=model?.naam||D.titel;
  const modelId=model?.id||D.project||D.titel;
  const viewerURL=()=>{const u=new URL(location.href);u.search="";u.hash="";return u.href;};
  const registry=D.categorieen.find(c=>c.id==="registraties")?.records||[];
  const method={naam:"AGM 2.0",outputcontract:D.bouw?.outputcontract,url:new URL("methodeviewer.html",location.href).protocol==="file:"?"https://ivorstenbosch-maker.github.io/Modelviewer-Sociaal-Domein/methodeviewer.html":new URL("methodeviewer.html",location.href).href,bron:"https://github.com/ivorstenbosch-maker/AGM2.0",activiteiten:P.activiteiten};
  const scope={project:D.project,kern:D.kern,raadpleging:"GET (conceptueel): alleen-lezen projectie van gekoppelde ontwerpregistraties; geen live registratie-API of persoonsgegevens.",registraties:registry.map(r=>({id:r.id,naam:r.naam,doel:r.details?.Doel,afbakening:r.details?.Afbakening,verantwoordelijkheid:r.tekst,bron:r.bron,samenhang:r.samenhang,bronnen:r.bronnen})),onderdelen:D.categorieen.map(c=>({id:c.id,naam:c.naam,aantal:c.records.length}))};
  const version={viewer:VERSION,broncommit:D.broncommit,bouw:D.bouw};
  const descriptor={naam:D.titel,url:viewerURL(),model:modelId,...version};
  const contextId=JSON.stringify([D.project||modelId,D.broncommit||null,D.bouw?.config_sha256||null]);
  const currentContext={viewer:descriptor,methode:method,scope,bronmanifest:D.bronmanifest||{}};
  let unlocked=false, entries=[], contexts={}, storageWarning="", memoryOnly=false;
  try {unlocked=sessionStorage.getItem(sessionKey)==="1"||sessionStorage.getItem(legacyKey+".unlocked")==="1";}catch{}
  function readEntries(){
    if(memoryOnly)return;
    try {
      const stored=localStorage.getItem(storageKey);let migration=false;
      if(stored){const v=JSON.parse(stored);if(!Array.isArray(v?.feedback)||!v.contexten||typeof v.contexten!=="object")throw Error("Ongeldig formaat");entries=v.feedback;contexts=v.contexten;}
      else {const raw=localStorage.getItem(legacyKey);entries=raw?JSON.parse(raw):[];contexts={};migration=!!raw;}
      if(!Array.isArray(entries)||entries.some(e=>!e?.context||typeof e.tekst!=="string"))throw Error("Ongeldig feedbackformaat");
      entries=entries.map(e=>{if(e.contextId)return e;const key=JSON.stringify([e.project||e.viewer?.model||"brede-intake",e.viewer?.broncommit||null,e.viewer?.bouw?.config_sha256||null]);if(!Object.hasOwn(contexts,key)){contexts[key]={viewer:e.viewer,scope:{project:e.project,verwijzing:e.viewer?.url,opmerking:"Bestaand feedbackpunt uit de eerste proef; volledige context volgt wanneer dezelfde bronprojectie wordt geopend."},methode:{naam:"AGM 2.0",outputcontract:e.viewer?.bouw?.outputcontract,bron:method.bron,url:method.url},bronmanifest:{},legacy:true};}return {...e,contextId:key};});
      migration=migration||contexts[contextId]?.legacy===true;
      contexts[contextId]=currentContext;
      if(migration)localStorage.setItem(storageKey,JSON.stringify({feedback:entries,contexten:contexts}));
    }
    catch{memoryOnly=true;entries=Array.isArray(entries)?entries.filter(e=>e?.context&&typeof e.tekst==="string"):[];contexts=contexts&&typeof contexts==="object"?contexts:{[contextId]:currentContext};contexts[contextId]=currentContext;storageWarning="Lokale opslag kan niet worden gelezen of bijgewerkt. Bestaande opslag wordt niet overschreven; exporteer feedback vóór het sluiten.";}
  }
  readEntries();
  function saveEntries(next){
    try{if(memoryOnly)throw Error("Lokale opslag niet beschikbaar");contexts[contextId]=currentContext;localStorage.setItem(storageKey,JSON.stringify({feedback:next,contexten:contexts}));entries=next;storageWarning="";}
    catch{memoryOnly=true;entries=next;storageWarning="Lokale opslag is niet beschikbaar. Exporteer nu om je feedback te bewaren.";}
    refresh();
  }
  const pageURL=(page,id)=>viewerURL()+"#"+encodeURIComponent(page)+(id?"/"+encodeURIComponent(id):"");
  const pageTitle=page=>page==="home"?"Home":P.navigatie.labels[page]||D.categorieen.find(c=>c.id===page)?.naam||page;
  const targetPage=page=>({niveau:"pagina",pagina:page,label:pageTitle(page),url:pageURL(page),agmActiviteiten:P.paginaActiviteiten[page]||[]});
  const targetViewer=()=>({niveau:"viewer",label:D.titel,url:pageURL("home")});
  function targetRecord(page,r,extra={}){
    const linkId=page==="specificaties"?r.niveau+"|"+r.onderdeel:r.id;
    return {...targetPage(page),niveau:page==="registraties"?"registratie":"detail",id:r.id,label:[r.element,r.naam].filter(Boolean).join(" — ")||r.id,url:pageURL(page,linkId),bron:r.bron,bronpad:r.bronpad,bronveld:r.bronveld,sha256:r.sha256,registratieId:page==="registraties"?r.id:r.registratie_id||((r.niveau==="registratie"||r.niveau==="registermetadata")?r.onderdeel:undefined),specificatieniveau:r.niveau,onderdeel:r.onderdeel,bronverwijzing:r.details?.Bronverwijzing,...extra};
  }
  function diagramTarget(d,element){
    const page=(d.perspectief==="conceptueel-samenhang"||(d.perspectief==="conceptueel"&&d.registraties?.length!==1))?"samenhang":"modellen";
    return {...targetPage(page),niveau:"detail",id:d.id,label:d.titel,bron:d.bron,diagramId:d.id,registraties:d.registraties,url:page==="samenhang"?pageURL(page,"diagram")+"/"+encodeURIComponent(d.id):pageURL(page,d.id),...element};
  }
  const style=E("style");
  style.textContent=".iteration-only{display:none!important}body.iteration-enabled .iteration-only{display:inline-flex!important}.iteration-note{font-size:12px;padding:4px 8px;color:var(--accent);border:1px solid #b5d4cb;background:#f4faf8;margin:6px 6px 2px 0;align-items:center;gap:4px}.iteration-controls{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.iteration-controls button{font-size:13px}.iteration-controls .iteration-toggle{background:#24535a;color:white;border:1px solid #6c9296}.iteration-controls .iteration-toggle[aria-pressed=true]{background:#e2f2ee;color:#10534e}.iteration-count{color:#d4e5e5;font-size:12px}.iteration-header{display:flex;gap:10px;justify-content:space-between;align-items:start;flex-wrap:wrap}.iteration-home{display:grid;gap:18px}.iteration-intro{background:#e5f1ee;border:1px solid #c9ded7;border-radius:10px;padding:20px 24px}.iteration-home h3{margin-bottom:10px}.iteration-home .outputlist{margin:0}.iteration-reg-list{display:grid;gap:10px}.iteration-reg-list article{background:#fff;border:1px solid var(--line);border-radius:8px;padding:16px 18px}.iteration-reg-list p{margin:6px 0}.iteration-reg-list strong{color:var(--muted);font-size:13px}.iteration-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.iteration-dialog{color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:23px;width:min(92vw,640px);max-height:88dvh;overflow:auto;box-shadow:0 12px 50px #163b4340}.iteration-dialog::backdrop{background:#163b4380}.iteration-dialog h2{font-size:22px}.iteration-dialog textarea,.iteration-dialog input{width:100%;margin:7px 0 12px;padding:9px;border:1px solid #b9c9cd;border-radius:6px}.iteration-dialog textarea{min-height:110px;resize:vertical}.iteration-dialog .primary{background:var(--accent);color:white;border-color:var(--accent)}.iteration-dialog .actions{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:12px}.iteration-item{border-top:1px solid var(--line);padding:12px 0;overflow-wrap:anywhere}.iteration-item p{white-space:pre-wrap;margin:6px 0}.iteration-item small{color:var(--muted)}.iteration-error{color:#874416;font-size:13px}.iteration-dialog label{display:block;font-weight:650}.iteration-dialog .notice{margin:8px 0}@media(max-width:850px){.iteration-controls{flex-wrap:wrap}.iteration-intro{padding:16px}.iteration-header{gap:4px}}";
  document.head.append(style);
  const modal=E("dialog",null,"iteration-dialog");modal.setAttribute("aria-labelledby","iteration-dialog-title");document.body.append(modal);
  let controls,toggle,count,review;
  function refresh(){
    document.body.classList.toggle("iteration-enabled",unlocked);
    if(toggle){toggle.textContent=unlocked?"Feedbackmodus sluiten":"Feedbackmodus";toggle.setAttribute("aria-pressed",String(unlocked));}
    if(count)count.textContent=entries.length+" feedbackpunt"+(entries.length===1?"":"en");
    if(review)review.textContent="Verzameling ("+entries.length+")";
  }
  function setUnlocked(value){unlocked=value;try{sessionStorage.removeItem(legacyKey+".unlocked");if(value)sessionStorage.setItem(sessionKey,"1");else sessionStorage.removeItem(sessionKey);}catch{}refresh();}
  function openModal(title){
    modal.replaceChildren();let h=E("h2",title);h.id="iteration-dialog-title";modal.append(h);if(!modal.open)modal.showModal();
  }
  function actions(...buttons){const row=E("div",null,"actions");append(row,...buttons);modal.append(row);}
  function warning(){if(storageWarning)modal.append(E("p",storageWarning,"iteration-error"));}
  function unlock(){
    openModal("Feedbackmodus ontgrendelen");
    modal.append(E("p","Voer het proefwachtwoord in. Dit is een lokale modus voor de publieke viewer, geen echte toegangsbeveiliging.","notice"));
    const form=E("form"),label=E("label","Wachtwoord"),pw=E("input"),msg=E("p",null,"iteration-error");
    pw.type="password";pw.required=true;pw.id="iteration-password";label.htmlFor=pw.id;pw.autocomplete="off";msg.setAttribute("role","alert");
    const submit=E("button","Ontgrendelen","primary");submit.type="submit";
    append(form,label,pw,msg,append(E("div",null,"actions"),button("Annuleren",()=>modal.close()),submit));modal.append(form);
    form.onsubmit=e=>{e.preventDefault();if(pw.value!=="itereren"){msg.textContent="Onjuist wachtwoord.";pw.focus();return;}setUnlocked(true);modal.close();};
    pw.focus();
  }
  function capture(target){
    if(!unlocked)return;
    openModal("Feedback toevoegen");
    modal.append(E("p",target.niveau+" · "+target.label,"notice"));
    if(target.id)modal.append(E("p","Identificatie: "+target.id,"notice"));
    const form=E("form"),label=E("label","Verbeterpunt of vraag"),input=E("textarea"),msg=E("p",null,"iteration-error");
    input.id="iteration-feedback";input.required=true;input.maxLength=2000;input.placeholder="Wat moet anders, en waarom?";label.htmlFor=input.id;
    const submit=E("button","Toevoegen","primary");submit.type="submit";msg.setAttribute("role","alert");
    append(form,label,input,E("p","Gebruik geen persoonsgegevens of cliëntinformatie. Feedback wijzigt de bronnen niet.","notice"),msg,append(E("div",null,"actions"),button("Annuleren",()=>modal.close()),submit));modal.append(form);
    form.onsubmit=e=>{e.preventDefault();const tekst=input.value.trim();if(!tekst){msg.textContent="Voer feedback in.";return;}readEntries();saveEntries([...entries,{id:crypto.randomUUID?.()||Date.now()+"-"+Math.random().toString(36).slice(2),tijdstip:new Date().toISOString(),tekst,context:target,contextId,project:D.project,viewer:descriptor}]);if(storageWarning){showReview();}else modal.close();};
    input.focus();
  }
  function note(target,text="Feedback"){
    const b=button(text,()=>capture(target),"iteration-only iteration-note");
    b.setAttribute("aria-label","Feedback op "+target.niveau+": "+target.label);return b;
  }
  function exportFile(){
    if(!unlocked)return;readEntries();
    const used=new Set([contextId,...entries.map(e=>e.contextId).filter(Boolean)]);
    const payload={schema:"modelviewer.iteratie",schemaVersie:2,gegenereerdOp:new Date().toISOString(),viewer:descriptor,methode:method,scope,bronmanifest:D.bronmanifest||{},ontwerpcontexten:Object.fromEntries([...used].filter(k=>Object.hasOwn(contexts,k)).map(k=>[k,contexts[k]])),verwerkingsinstructie:"Gebruik contextId van elk feedbackpunt om de corresponderende ontwerpcontext, scope, methode en bronversie op te zoeken. Beoordeel elk feedbackpunt binnen die afbakening. Verwerk geaccepteerde punten structureel in de gezaghebbende ontwerpbronnen, herleid via broncommit, bronpad, bronveld en ID. Verifieer wijzigingen en genereer vervolgens de viewer opnieuw; verander geen brondata zonder beoordeling.",feedback:entries};
    const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)+"\n"],{type:"application/json"})),a=E("a");a.href=url;a.download="modelviewer-iteratie-"+new Date().toISOString().slice(0,10)+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);
  }
  function showReview(){
    if(!unlocked)return;readEntries();refresh();openModal("Feedbackverzameling");warning();
    modal.append(E("p",entries.length+" feedbackpunten uit de gekoppelde ontwerpviewers · lokaal in deze browser opgeslagen. Exporteer om de iteratie over te dragen. Exporteren verwijdert niets.","notice"));
    if(!entries.length)modal.append(E("p","Nog geen feedback verzameld."));
    for(const entry of entries){
      const item=E("article",null,"iteration-item");
      append(item,E("strong",(entry.viewer?.naam||entry.viewer?.model||entry.project||"Viewer")+" · "+entry.context.niveau+" · "+entry.context.label),E("p",entry.tekst),E("small",entry.context.id||entry.context.pagina||"Viewer"),E("div",null,"actions"));
      item.lastElementChild.append(source(entry.context.url,"Naar context"),button("Verwijderen",()=>{if(confirm("Dit feedbackpunt verwijderen?")){readEntries();saveEntries(entries.filter(x=>x.id!==entry.id));showReview();}}));modal.append(item);
    }
    const exp=button("Exporteer JSON",exportFile,"primary");exp.disabled=!entries.length;
    actions(button("Sluiten",()=>modal.close()),exp);
  }
  function mount(){
    controls=E("div",null,"iteration-controls");
    toggle=button("Feedbackmodus",()=>unlocked?setUnlocked(false):unlock(),"iteration-toggle");
    review=button("Verzameling",showReview,"iteration-only");
    count=E("span",null,"iteration-only iteration-count");count.setAttribute("role","status");
    append(controls,toggle,note(targetViewer(),"Feedback op viewer"),review,count);document.querySelector("header").append(controls);
    window.addEventListener("storage",e=>{if(e.key===storageKey||e.key===legacyKey){readEntries();refresh();}});
    refresh();
  }
  function home(main){
    const pageHead=E("div",null,"iteration-header");append(pageHead,E("h2","Home"),note(targetPage("home")));main.append(pageHead);
    const grid=E("div",null,"iteration-home");
    const intro=E("section",null,"iteration-intro");
    append(intro,E("h3",modelName+" — doel en scope"),scope.kern?E("p",scope.kern):null,E("p","Deze viewer ontsluit het registratieontwerp en de samenhang met gekoppelde registraties als alleen-lezen projectie (GET). Het is een brongebonden momentopname van ontwerpgegevens, geen live bevraging van registraties of opslag van cliëntgegevens."),E("p",D.status,"notice"),append(E("div",null,"iteration-links"),...([["begrippen","Bekijk begrippen"],["samenhang","Bekijk conceptuele samenhang"],["registraties","Bekijk situering"]].filter(([id])=>D.categorieen.some(c=>c.id===id)).map(([id,label])=>button(label,()=>go(id))))));grid.append(intro);
    const cards=E("div",null,"outputlist"),m=E("section",null,"outputcard"),v=E("section",null,"outputcard");
    append(m,E("h3","Methode — AGM 2.0"),E("p","De viewer volgt de AGM-activiteiten van behoeftebepaling en registratiearchitectuur tot conceptueel, logisch en technisch ontwerp."),append(E("div",null,"iteration-links"),source(method.url,"Open methodeviewer"),source(method.bron,"AGM-bron")),E("p","Outputcontract: "+(method.outputcontract||"niet gespecificeerd"),"notice"));
    append(v,E("h3","Applicatieservices"),E("p","Raadplegen: bekijk de ontwerpregistraties, hun samenhang en herleidbare broninhoud."),E("p","Itereren: ontgrendel de feedbackmodus, geef feedback op viewer, pagina, registratie of detail. De verzameling is gedeeld met de andere compacte ontwerpviewers in dezelfde browser; exporteer één gebundeld iteratiebestand."),button("Feedbackmodus openen",()=>unlocked?showReview():unlock()));append(cards,m,v);grid.append(cards);
    const regs=E("section",null,"iteration-reg-list");regs.append(E("h3","Scope van gekoppelde registraties"));
    if(!registry.length)regs.append(E("p","Deze bronprojectie bevat geen afzonderlijke registratiebeschrijvingen. Raadpleeg de beschikbare modelonderdelen.","notice"));
    for(const r of registry){
      let card=E("article"),title=E("div",null,"iteration-header");append(title,append(E("h3"),button(r.naam,()=>go("registraties",r.id),"rowbtn")),note(targetRecord("registraties",r)));card.append(title);
      if(r.details?.Doel)append(card,E("strong","Doel"),E("p",r.details.Doel));
      if(r.details?.Afbakening)append(card,E("strong","Afbakening"),E("p",r.details.Afbakening));
      append(card,E("p",r.tekst),r.bron?source(r.bron,"Registratiebeschrijving"):null);regs.append(card);
    }
    grid.append(regs);
    const src=E("details",null,"outputcard");src.append(E("summary","Bronmanifest en versie"),E("p","Broncommit: "+(D.broncommit||"niet gespecificeerd"),"notice"));for(const [k,b] of Object.entries(D.bronmanifest||{}))src.append(append(E("p"),source(b.url,k)));grid.append(src);main.append(grid);
  }
  return {mount,home,note,targetPage,targetRecord,diagramTarget};
};
