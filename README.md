# Bancada de dados • Extensão do Chrome

Um utilitário para investigar por que duas respostas de API diferem ou por que uma coluna chega vazia na importação de um arquivo. Interface em React e TypeScript, Manifest V3. Roda localmente, sem acesso às páginas visitadas e sem servidor.

## Usar a extensão

1. Instale o Node 24 e execute `npm ci`, `npm test` e `npm run build`.
2. Abra `chrome://extensions` e ative o modo de desenvolvedor.
3. Selecione **Carregar sem compactação** e aponte para a pasta `dist`. Também é possível abrir `dist/index.html` em uma aba para testar a interface.
4. No modo **Comparar**, clique em **Ver diferenças** para localizar a mudança em `total`. No modo **CSV**, valide a amostra para encontrar uma duplicata e um registro incompleto.

O fluxo de [verificação](https://github.com/JoaoPauloLeal/dev-tools-extension/actions) também disponibiliza a pasta compilada como artefato.

## Decisões

- **JSON** formata e compara por caminho. Ignora a ordem das chaves, preserva a posição dos itens das listas e distingue campos nulos de ausentes. Identificadores numéricos muito grandes devem estar entre aspas para preservar a precisão do JavaScript.
- **SQL** formata no dialeto PostgreSQL. Nenhuma consulta é executada.
- **CSV** usa a primeira coluna como chave e verifica duplicidades, quantidade de campos e cabeçalho. Reconhece vírgula, ponto e vírgula e tabulação a partir do cabeçalho.
- **Privacidade** não há permissões de host, telemetria ou armazenamento persistente. O limite é 100 mil caracteres por operação. A cópia usa a área de transferência somente ao clicar em Copiar.

O núcleo de processamento fica separado da interface, em `src/core.ts`. Os testes automatizados cobrem os quatro modos e limites de entrada.

[Portfólio de João Paulo Leal](https://joaopauloleal.github.io/) · Projeto demonstrativo desenvolvido com assistência de IA.
