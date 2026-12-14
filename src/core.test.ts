import {test} from "node:test";
import assert from "node:assert/strict";
import {rodar} from "./core";
test("normaliza JSON",()=>assert.equal(rodar("JSON",'{"a":1}'),'{\n  "a": 1\n}'));
test("ordem das chaves não altera o resultado",()=>assert.match(rodar("Comparar",'{"b":1,"a":2}','{"a":2,"b":1}'),/equivalentes/));
test("distingue campo ausente e nulo",()=>assert.match(rodar("Comparar",'[null]','[]'),/ausente/));
test("informa o caminho",()=>assert.match(rodar("Comparar",'{"a":[1]}','{"a":[2]}'),/1 → 2/));
test("SQL preserva strings",()=>assert.match(rodar("SQL","select 'from' from teste"),/SELECT[\s\S]*'from'/));
test("CSV aceita campos entre aspas",()=>assert.match(rodar("CSV",'id,nome\n1,"um, dois"'),/Sem inconsistências/));
test("duplicata e quantidade de colunas",()=>{
 const r=rodar("CSV","id;valor\n1;3\n1;4\n2");
 assert.match(r,/repetida/); assert.match(r,/colunas incorreta/);
});
test("entrada inválida e limite",()=>{
 assert.throws(()=>rodar("JSON","{"));
 assert.throws(()=>rodar("SQL","a".repeat(100001)));
});
