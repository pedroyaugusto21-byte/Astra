const fs=require("fs"), path=require("path"), cp=require("child_process");
const files=["astral.js","astral-calc.js","astral-vista.js","ouranos.js","ouranos-calc.js","ouranos-data.js","coelum-tz.js","coelum-local.js","coelum-mapa.js","mansoes-dados.js","mansoes-lunares.js","redimensionar.js"];
for(const f of files){const p=path.join(__dirname,"..",f);cp.execFileSync(process.execPath,["--check",p],{stdio:"inherit"});}
console.log("OK: sintaxe dos módulos do Mapa Astral");
