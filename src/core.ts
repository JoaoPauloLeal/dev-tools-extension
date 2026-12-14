import Papa from "papaparse";
import {format} from "sql-formatter";

export type Modo = "JSON" | "Comparar" | "SQL" | "CSV";

function comparar(a:unknown, b:unknown, caminho="$", nivel=0): string[] {
  if(nivel>60) throw Error("Estrutura muito profunda para comparar.");
  if(a===b) return [];
  if(a && b && typeof a==="object" && typeof b==="object" && Array.isArray(a)===Array.isArray(b)) {
    const x=a as Record<string,unknown>, y=b as Record<string,unknown>;
    return [...new Set([...Object.keys(x),...Object.keys(y)])].sort().flatMap(k=>
      comparar(Object.hasOwn(x,k)?x[k]:undefined,Object.hasOwn(y,k)?y[k]:undefined,caminho+"["+JSON.stringify(k)+"]",nivel+1));
  }
  const exibir=(v:unknown)=>v===undefined?"(ausente)":JSON.stringify(v);
  return [caminho+"   "+exibir(a)+" → "+exibir(b)];
}

function csv(s:string): string {
  const separadores=[",",";","\t"];
  const cab=s.split(/\r?\n/,1)[0];
  const largura=(delimiter:string)=>Papa.parse<string[]>(cab,{delimiter}).data[0]?.length ?? 0;
  const delimiter=separadores.sort((a,b)=>largura(b)-largura(a))[0];
  const {data,errors}=Papa.parse<string[]>(s,{skipEmptyLines:"greedy",delimiter});
  const [cabecalho,...linhas]=data;
  if(!cabecalho?.length || !linhas.length) throw Error("Inclua cabeçalho e ao menos um registro.");
  const avisos=errors.map(e=>e.message);
  const nomes=cabecalho.map(v=>v.trim());
  if(nomes.includes("") || new Set(nomes).size!==nomes.length) avisos.push("Revise os nomes das colunas.");
  const ids=new Set<string>();
  linhas.forEach((it,i)=>{
    const ref="Registro "+(i+1)+": ";
    if(it.length!==nomes.length) avisos.push(ref+"quantidade de colunas incorreta.");
    const chave=it[0].trim();
    if(!chave) avisos.push(ref+"chave vazia.");
    else if(ids.has(chave)) avisos.push(ref+"chave repetida.");
    ids.add(chave);
  });
  return [linhas.length+" registros · "+nomes.length+" colunas",...avisos,
    avisos.length?"Confira os avisos acima.":"Sem inconsistências nas verificações realizadas."].join("\n");
}

export function rodar(modo:Modo,a:string,b=""):string {
  if(!a.trim()) throw Error("Cole os dados para começar.");
  if(a.length+b.length>100000) throw Error("Use até 100 mil caracteres por operação.");
  switch(modo){
    case "JSON":return JSON.stringify(JSON.parse(a),null,2);
    case "Comparar":return comparar(JSON.parse(a),JSON.parse(b)).join("\n") || "Documentos equivalentes.";
    case "SQL":return format(a,{language:"postgresql",keywordCase:"upper",tabWidth:2});
    case "CSV":return csv(a);
  }
}
