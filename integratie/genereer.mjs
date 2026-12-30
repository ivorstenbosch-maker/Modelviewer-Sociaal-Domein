// Compatibiliteitsingang: de implementatie staat uitsluitend in AGM2.0.
import { resolve,dirname } from "node:path";
import { fileURLToPath,pathToFileURL } from "node:url";
const root=resolve(dirname(fileURLToPath(import.meta.url)),"..");
const args=process.argv.slice(2), [architecture,agm]=args.filter(x=>x!=="--check");
if(!architecture||!agm)throw Error("Gebruik: node integratie/genereer.mjs <architectuurcheckout> <AGM-checkout> [--check]");
const {main}=await import(pathToFileURL(resolve(agm,"activiteiten/Subtooling/integratie/genereer.mjs")).href);
main(["--config",resolve(root,"integratie/config.json"),"--output",root,"--repo","architecture="+resolve(architecture),"--repo","agm="+resolve(agm),...(args.includes("--check")?["--check"]:[])]);
