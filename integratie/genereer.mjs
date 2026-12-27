export function generate(read, config) {
  const output = {}, models = [], records = [], edges = [], keys = new Set();
  const ap = "Projects/architectuur-sociaal-domein/output/", gp = "AGM - Sociaal Domein/";
  const url = (repo,path) => "https://github.com/"+config[repo].repo+"/blob/"+config[repo].sha+"/"+path.split("/").map(encodeURIComponent).join("/");
  const json = (repo,path) => JSON.parse(read(repo,path));
  const key = (domain,kind,id) => [domain,kind,id].join("|");
  const add = (domain,kind,id,name,source,status,detail) => {
    const k=key(domain,kind,id); if(keys.has(k)) throw Error("Duplicate "+k);
    keys.add(k); records.push({key:k,domain,kind,id,name,source,status:status||"",detail}); return k;
  };
  const edge = (from,to,label,detail="",candidate=false) => {
    if(!keys.has(from)||!keys.has(to)) return false;
    if(!edges.some(e=>e.from===from&&e.to===to&&e.label===label)) edges.push({from,to,label,detail,candidate});
    return true;
  };
  const pick = (o, fields) => Object.fromEntries(fields.filter(k=>o[k]!==undefined).map(k=>[k,o[k]]));
  const write = (name,data) => output["integratie/data/"+name+".js"]="window.INTEGRAAL = window.INTEGRAAL || {}; window.INTEGRAAL["+JSON.stringify(name)+"] = "+JSON.stringify(data)+";\n";
  const archPath=ap+"archimate/model.json", arch=json("architecture",archPath);
  const akey=id=>key("architectuur","element",id);
  for(const e of arch.elements) add("architectuur","element",e.id,e.name,url("architecture",archPath),arch.status,pick(e,["type","documentation","source","properties"]));
  for(const e of arch.relationships) {if(!edge(akey(e.source),akey(e.target),e.type,[e.documentation,e.evidence].filter(Boolean).join(" · ")))throw Error("ArchiMate relation "+e.id);}
  const handover=ap+"businessarchitectuur/overdracht/informatie-en-requirements.md";
  const rows=read("architecture",handover).split(/\r?\n/).filter(s=>/^\| (BN-\d+|BO-\d+|REQ-\d+) \|/.test(s)).map(s=>s.split("|").slice(1,-1).map(s=>s.trim()));
  for(const [id,...v] of rows){
    const type=id.startsWith("BN")?"businessbehoefte":id.startsWith("BO")?"businessobject":"requirement";
    const detail=type==="businessbehoefte"?{proces:v[0],informatiegebruik:v[1],vastlegging:v[2],handeling:v[3]}:type==="businessobject"?{betekenis:v[1],context:v[2]}:{requirement:v[0],herkomst:v[1]};
    add("architectuur",type,id,type==="businessbehoefte"?v[0]+" · "+v[1]:v[0],url("architecture",handover),arch.status,detail);
  }
  for(const r of records.filter(r=>r.domain==="architectuur"&&r.kind!=="element")){
    const ids=JSON.stringify(r.detail).match(/\b(?:BN|BO|BP)-\d+\b/g)||[];
    for(const id of new Set(ids)){
      if(id===r.id)continue;
      const to=id.startsWith("BN")?key("architectuur","businessbehoefte",id):id.startsWith("BO")?key("architectuur","businessobject",id):akey(id);
      edge(r.key,to,"Expliciete bronverwijzing");
    }
  }
  const views=arch.views.map(v=>{
    const f=ap+"archimate/views/"+v.id+".svg", svg=read("architecture",f);
    const size=svg.match(/viewBox="0 0 (\d+) (\d+)"/);if(!size)throw Error("SVG size "+v.id);
    output["integratie/data/views/"+v.id+".svg"]=svg;
    for(const n of v.nodes)if(!keys.has(akey(n.element)))throw Error("View node "+n.element);
    return {id:v.id,title:v.title,description:v.description,width:+size[1],height:+size[2],nodes:v.nodes};
  });
  const docPaths=["architectuurvisie.md","capabilities-en-overdracht.md","businessarchitectuur/README.md","businessarchitectuur/overdracht/informatie-en-requirements.md","archimate/README.md"];
  models.push({id:"architectuur",name:"Businessarchitectuur",version:arch.version,status:arch.status,source:url("architecture",archPath),views,documents:docPaths.map(f=>({name:f,url:url("architecture",ap+f)}))});
  write("architectuur",{records:records.filter(r=>r.domain==="architectuur"),edges:edges.filter(e=>e.from.startsWith("architectuur|")),model:models[0]});
  for(const [domain,name,folder] of [["openplan","OpenPlan","OpenPlan"],["brede-intake","Brede Intake","Profiel/Brede Intake"],["werk","Werk","Profiel/Werk"],["inburgering","Inburgering","Profiel/Inburgering"]]){
    const path=gp+folder+"/", source=f=>url("agm",path+f), get=f=>json("agm",path+f);
    const files={reg:"ontwerp/registratiearchitectuur.yaml",co:"ontwerp/conceptueel-ontwerp.yaml",lo:"ontwerp/logisch-ontwerp.yaml",need:"behoeften/registratiebehoeften.yaml",hn:"behoeften/handelingsbehoeften.yaml",rule:"behoeften/bedrijfsregels.yaml",action:"behoeften/handelingen.yaml"};
    const reg=get(files.reg),co=get(files.co),lo=get(files.lo),need=get(files.need),hn=get(files.hn),rule=get(files.rule),action=domain==="openplan"?get(files.action):null;
    const k=(kind,id)=>key(domain,kind,id);
    const arr=(f,list,type,idfn,namefn,fields)=>{for(const r of list||[])add(domain,type,idfn(r),namefn(r),source(files[f]),r.status||({reg,co,lo,need,hn,rule,action}[f]?.status),pick(r,fields));};
    arr("reg",reg.registraties,"registratie",r=>r.id,r=>r.naam,["doel","domein","verantwoordelijkheid","motivatie","realisatierichting","registratiebehoeften","handelingsbehoeften","handelingen","samenhang","bron"]);
    arr("need",need.registratiebehoeften,"registratiebehoefte",r=>r.id,r=>r.naam,["omschrijving","motivatie","bron","hergebruik","positionering"]);
    arr("hn",hn.handelingsbehoeften,"handelingsbehoefte",r=>r.id,r=>r.naam,["omschrijving","beoogd_resultaat","registratiebehoeften","handelingen","bron","processtappen"]);
    arr("rule",rule.bedrijfsregels,"bedrijfsregel",r=>r.id,r=>r.regel,["regel","motivatie","bron"]);
    const concepts=[...(co.informatieconcepten||[]),...(co.begrippen||[])];
    arr("co",concepts,"concept",r=>r.id,r=>r.naam,["type","betekenis","registratie","onderdelen","aggregate","bron","besluiten","status"]);
    arr("co",co.handelingen,"handeling",r=>r.id,r=>r.naam,["betekenis","beoogd_resultaat","registratie","begrippen","handelingsbehoeften","onderdelen","besluiten"]);
    if(action)arr("action",action.handelingen,"bronhandeling",r=>r.id,r=>r.naam,["omschrijving","beoogd_resultaat","registratiebehoeften","bedrijfsregels","bron"]);
    arr("lo",lo.objecttypen,"objecttype",r=>r.naam,r=>r.naam,["concept","registratie","variant","definitie","representatie","motivatie","kwalificaties","attributen","levenscyclus","regels","operaties","afgeleide_informatie"]);
    arr("lo",lo.operaties,"operatie",r=>r.id||r.handeling,r=>r.naam||r.handeling,["handeling","handelingen","registratie","objecttypen","invoer","voorwaarden","bewerking","gegevensbewerking","resultaat","regels","motivatie"]);
    arr("lo",lo.externe_concepten,"externe referentie",r=>r.concept,r=>concepts.find(c=>c.id===r.concept)?.naam||r.concept,["concept","registratie","representatie","status"]);
    arr("lo",lo.externe_referenties,"externe referentie",r=>r.object||r.naam,r=>r.object||r.naam,["object","naam","concept","registratie","bron","referentie","status"]);
    for(const [f,x] of [["co",co],["lo",lo]])arr(f,x.ontwerpbesluiten,"besluit",r=>r.id,r=>r.omschrijving||r.naam||r.besluit||r.id,["omschrijving","besluit","motivatie","conceptuele_bronnen","standaarden","bron"]);
    for(const r of reg.registraties){
      for(const id of r.registratiebehoeften||[])edge(k("registratie",r.id),k("registratiebehoefte",id),"Registratiebehoefte toegewezen");
      for(const id of r.handelingsbehoeften||[])edge(k("registratie",r.id),k("handelingsbehoefte",id),"Handelingsbehoefte toegewezen");
      for(const id of r.handelingen||[])edge(k("registratie",r.id),k("bronhandeling",id),"Handeling toegewezen");
      for(const [id,desc] of Object.entries(r.samenhang||{}))edge(k("registratie",r.id),k("registratie",id),"Registratiesamenhang",desc);
    }
    for(const r of co.behoeftedekking||[])for(const id of r.begrippen||[])edge(k("registratiebehoefte",r.behoefte),k("concept",id),"Conceptuele behoeftedekking",r.status);
    for(const r of co.relaties||[])edge(k("concept",r.van),k("concept",r.naar),r.soort||"Conceptrelatie",r.betekenis);
    for(const r of concepts)edge(k("concept",r.id),k("registratie",r.registratie),"Registratieverantwoordelijkheid");
    for(const r of hn.handelingsbehoeften||[]){for(const id of r.registratiebehoeften||[])edge(k("handelingsbehoefte",r.id),k("registratiebehoefte",id),"Gebruikt registratiebehoefte");for(const id of r.handelingen||[])edge(k("handelingsbehoefte",r.id),k("bronhandeling",id),"Handeling");}
    for(const r of action?.handelingen||[])for(const id of r.registratiebehoeften||[])edge(k("bronhandeling",r.id),k("registratiebehoefte",id),"Gebruikt registratiebehoefte");
    for(const r of co.handelingen||[]){for(const id of r.handelingsbehoeften||[])edge(k("handelingsbehoefte",id),k("handeling",r.id),"Conceptuele handeling");for(const id of r.begrippen||[])edge(k("handeling",r.id),k("concept",id),"Betrokken concept");}
    for(const r of co.regelbindingen||[]){for(const id of r.begrippen||[])edge(k("bedrijfsregel",r.regel),k("concept",id),"Regelbinding");for(const id of r.handelingen||[]){edge(k("bedrijfsregel",r.regel),k("handeling",id),"Regelbinding");edge(k("bedrijfsregel",r.regel),k("bronhandeling",id),"Regelbinding");}}
    for(const r of lo.objecttypen){edge(k("concept",r.concept),k("objecttype",r.naam),"Logische representatie");edge(k("objecttype",r.naam),k("registratie",r.registratie),"Registratie");}
    for(const r of lo.externe_referenties||[]){if(r.concept)edge(k("concept",r.concept),k("externe referentie",r.object||r.naam),"Externe representatie");if(r.registratie)edge(k("externe referentie",r.object||r.naam),k("registratie",r.registratie),"Externe registratie");} for(const r of lo.externe_concepten||[]){edge(k("concept",r.concept),k("externe referentie",r.concept),"Externe representatie");edge(k("externe referentie",r.concept),k("registratie",r.registratie),"Externe registratie");}
    const obj = id => {const exact=k("objecttype",id);if(keys.has(exact))return exact;const matches=lo.objecttypen.filter(o=>o.concept===id);return matches.length===1?k("objecttype",matches[0].naam):k("concept",id);};
    for(const r of lo.relaties||[])edge(obj(r.van),obj(r.naar), "Logische relatie · "+(r.soort||""),JSON.stringify(pick(r,["id","conceptrelatie","kardinaliteit","betekenis","referentie","bronlocatie","status"])));
    for(const r of lo.operaties||[]){for(const id of r.handeling?[r.handeling]:(r.handelingen||[])){edge(k("handeling",id),k("operatie",r.id||r.handeling),"Logische operatie");edge(k("bronhandeling",id),k("operatie",r.id||r.handeling),"Logische operatie");}for(const id of r.objecttypen||[])edge(k("operatie",r.id||r.handeling),obj(id),"Betrokken objecttype");}
    const model={id:domain,name,version:lo.versie,conceptVersion:co.versie,registrationVersion:reg.versie,status:lo.status,conceptStatus:co.status,registrationStatus:reg.status,kern:co.kern,source:source(files.lo),documents:Object.entries(files).filter(([id])=>id!=="action"||action).map(([id,f])=>({name:f,url:source(f)})),questions:source("context/openstaande-vraagstukken.md"),openPoints:lo.open_punten||[]};
    models.push(model);write(domain,{records:records.filter(r=>r.domain===domain),edges:edges.filter(e=>e.from.startsWith(domain+"|")),model});
  }
  const candidates=config.links.map(([bn,domain,id,note])=>{const from=key("architectuur","businessbehoefte",bn),to=key(domain,"registratiebehoefte",id);if(!keys.has(from)||!keys.has(to))throw Error("Invalid candidate: "+bn+" "+id);return {from,to,label:"Proefkoppeling",detail:note,candidate:true};});
  write("koppelingen",{edges:candidates,config:{architecture:config.architecture,agm:config.agm}});
  return output;
}

import {readFileSync, writeFileSync, mkdirSync} from "node:fs";
import {resolve,dirname} from "node:path";
import {fileURLToPath} from "node:url";
import {execFileSync} from "node:child_process";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const config=JSON.parse(readFileSync(resolve(root,"integratie/config.json"),"utf8"));
const args=process.argv.slice(2), check=args.includes("--check"), paths=args.filter(x=>x!=="--check");
if(paths.length!==2){console.error("Gebruik: node integratie/genereer.mjs <AI-COMMAND-CENTER checkout> <AGM2.0 checkout> [--check]");process.exit(2);}
const repos={architecture:resolve(paths[0]),agm:resolve(paths[1])};
const git=(repo,...argv)=>execFileSync("git",["-C",repos[repo],...argv],{encoding:"utf8",maxBuffer:32*1024*1024});
const read=(repo,path)=>{
  const item=config.files.find(x=>x.repository===repo&&x.path===path);
  if(!item)throw Error("Niet opgenomen in bronmanifest: "+repo+"/"+path);
  const object=config[repo].sha+":"+path;
  if(git(repo,"rev-parse",object).trim()!==item.blob)throw Error("Bronblob wijkt af: "+path);
  return git(repo,"show",object);
};
const files=generate(read,config);
let errors=0;
for(const [path,content] of Object.entries(files)){
  const target=resolve(root,path);
  if(check){try{if(readFileSync(target,"utf8")!==content)throw Error("verschilt");}catch(e){console.error(path+": "+e.message);errors++;}}
  else {mkdirSync(dirname(target),{recursive:true});writeFileSync(target,content);}
}
if(errors)process.exit(1);
console.log((check?"Gecontroleerd: ":"Gegenereerd: ")+Object.keys(files).length+" publicatiebestanden.");
