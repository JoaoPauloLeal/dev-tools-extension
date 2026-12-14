import {createRoot} from "react-dom/client";
import {useState} from "react";
import {rodar,type Modo} from "./core";

const modelos:Record<Modo,string>={
  JSON:'{"id":42,"status":"recebido","total":12590}',
  Comparar:'{"id":42,"total":12590}',
  SQL:"select estado, count(*) from evento group by estado order by estado",
  CSV:"id;valor\nF-01;125,90\nF-01;92,00\nF-03"
};
function App(){
  const [modo,mudar]=useState<Modo>("JSON");
  const [textos,editar]=useState({...modelos});
  const [b,segundo]=useState('{"id":42,"total":12600}');
  const [res,mostrar]=useState("");
  const [nota,avisar]=useState("");
  function limpar(){mostrar("");avisar("");}
  function executar(){
    limpar();
    try{mostrar(rodar(modo,textos[modo],modo==="Comparar"?b:""));}
    catch(e){avisar(e instanceof SyntaxError?"JSON inválido. Confira vírgulas, aspas e chaves.":e instanceof Error?e.message:"Revise os dados.");}
  }
  return <>
    <header><strong>Bancada de dados</strong><small>● No dispositivo</small></header>
    <nav>{(Object.keys(modelos) as Modo[]).map(m=><button key={m} aria-pressed={m===modo} onClick={()=>{mudar(m);limpar();}}>{m}</button>)}</nav>
    <label>{modo==="Comparar"?"Original":modo==="CSV"?"A primeira coluna é a chave":"Entrada"}
      <textarea spellCheck={false} value={textos[modo]} onChange={e=>{editar({...textos,[modo]:e.target.value});limpar();}}/></label>
    {modo==="Comparar" && <label>Revisado<textarea spellCheck={false} value={b} onChange={e=>{segundo(e.target.value);limpar();}}/></label>}
    <div><button className="run" onClick={executar}>{modo==="CSV"?"Validar CSV":modo==="Comparar"?"Ver diferenças":"Formatar"}</button>
    <button onClick={()=>{editar({...textos,[modo]:""});if(modo==="Comparar")segundo("");limpar();}}>Limpar</button>
    {res&&<button onClick={()=>navigator.clipboard.writeText(res).then(()=>avisar("Copiado.")).catch(()=>avisar("Selecione o resultado e copie manualmente."))}>Copiar</button>}</div>
    <p role="status">{nota}</p>
    {res&&<pre tabIndex={0}>{res}</pre>}
  </>;
}
createRoot(document.getElementById("root")!).render(<App/>);
