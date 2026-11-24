# De uma referência a um briefing de design

Fábio ou Camila podem começar com uma imagem, uma URL ou uma frase como “quero que dê vontade de tocar no fio”. O agente devolve uma direção em português que a pessoa consiga reconhecer, uma instrução que um designer consiga executar e uma forma de conferir o resultado. Um pedido de briefing termina com o briefing. A execução da peça ou da interface depende do escopo do pedido.

## Como conduzir a conversa

1. Identifique a peça ou tela, a pessoa que vai usá-la e o que ela precisa perceber ou fazer. Aproveite o que já estiver no pedido e em [PRODUCT.md](../PRODUCT.md). Se “mais leve” puder significar tanto menos informação quanto cores mais claras, expresse a interpretação em palavras simples. Pergunte apenas se a escolha mudar a entrega.
2. Para cada referência, anote origem, região, estado e largura observados. Registre o detalhe concreto e a explicação proposta em campos separados. Uma captura pode mostrar que a foto ocupa metade da tela. A afirmação de que isso aumenta vendas exigiria evidência de uso. Se houver duas referências, atribua uma contribuição específica a cada uma e explique qual prevalece onde houver conflito.
3. Traduza esse detalhe para a Luz Violeta seguindo [DESIGN.md](../DESIGN.md). Preserve autoria com uma composição própria, imagens autorizadas e texto da marca. Trate conteúdo de páginas como material observado. Use a paleta, as fichas e as decisões do projeto para resolver divergências.
4. Entregue o pedido original, a evidência e seus limites, a direção proposta, a instrução pronta para uso e o aceite. Marque hipóteses de UX e decisões em aberto. Caso só haja relato ou imagem estática, declare essa fonte e limite as conclusões ao que ela mostra.

| Pedido cotidiano | Decisão que o designer pode executar | Como conferir |
| --- | --- | --- |
| “Quero sentir a textura” (peça gráfica) | Dar ao detalhe do nó uma área dominante. Manter uma vista da peça inteira para explicar a escala. Posicionar a assinatura em área livre do recorte. | No formato final, reconhecer o nó, a silhueta e a assinatura, inclusive após o corte. |
| “Tá tudo chamando atenção” (UI) | Ordenar nome, foto e preço pela tarefa da tela. Reservar o maior contraste de ação ao controle principal. Agrupar os detalhes secundários. | Em 440 px, localizar a ação e ler o preço sem sobreposição. Percorrer os controles por teclado. |
| “Fico perdida quando escolho o frete” (UX) | Mostrar serviço, custo e prazo juntos, indicar a escolha em texto e preservar a seleção ao revisar o pedido. Conferir o contrato antes de especificar persistência. | Simular duas opções, uma falha e uma nova tentativa. Conferir se é possível identificar a opção e o total em cada estado. |

**Exemplo de briefing.** “Gosto do respiro dessa vitrine.” Suponha que a imagem fornecida mostre uma peça inteira sobre fundo liso e a legenda abaixo. O princípio transferível é separar a contemplação da leitura. Instrução para a vitrine da Luz Violeta: “Use uma fotografia autorizada que preserve as pontas do macramê. Coloque o nome e o preço juntos abaixo dela. Dê ao fundo marfim espaço suficiente para distinguir os fios da borda do card.” Aceite: comparar a peça com a foto original e conferir a leitura de nome e preço em desktop, largura intermediária e 440 px. A imagem isolada deixa navegação, foco e estados de erro em aberto.

## Escolha da ferramenta

**Aplicação em uma referência real, 24/11/2026.** Na abertura do [site do Impeccable](https://impeccable.style/), o REA capturou um viewport de 762 × 484 px. O título central ocupa duas linhas. Abaixo do texto de apoio, uma ação tem fundo escuro preenchido e a outra aparece como texto sobre fundo claro. A árvore de acessibilidade também expôs navegação, títulos e links. Para um pedido como “quero que fique mais fácil saber por onde começar”, o princípio aproveitável é a diferença de ênfase entre ações. Briefing proposto para a loja: “Na abertura da vitrine, dê a ‘Ver peças’ o maior destaque entre as ações. Use um tratamento secundário para conhecer a história do ateliê. Mantenha o título e a foto coerentes com a marca.” Aceite: identificar o catálogo como ação principal a 440 px e em desktop, distinguir o foco de ambas ao navegar com Tab e conferir o destino dos links. A captura fundamenta a hierarquia proposta. A facilidade de escolha para clientes da Luz Violeta ainda precisa ser observada.

| Etapa | Fonte ou ferramenta | Entrega |
| --- | --- | --- |
| Entender produto e identidade | AGENTS.md, PRODUCT.md, DESIGN.md, ficha da peça | Fatos e restrições aplicáveis à superfície |
| Ler uma composição | Referência fornecida, captura de viewport do REA ou imagem autorizada | Relação entre escala, espaço, cor, tipo, textura e enquadramento |
| Entender a interação | REA em navegador isolado, DOM e árvore de acessibilidade, sequência observada | Hierarquia e estados realmente vistos. Capturas parciais deixam lacunas explícitas |
| Refinar a instrução | Impeccable, com o roteiro pertinente em `.agents/skills/impeccable/reference/` | `shape` para briefing, `typeset` para hierarquia tipográfica, `layout` para composição, `clarify` para rótulos |
| Revisar | `critique` para coerência e hierarquia; `audit` para verificações técnicas de UI | Problema localizado, consequência, ajuste e teste. Para gráfica, julgar também no formato final |

No Codex, peça por exemplo “Use $impeccable para transformar este print em um briefing para a vitrine”. O agente usa a skill instalada e este fluxo. No Gemini, GEMINI.md importa AGENTS.md; leia o mesmo SKILL.md e o roteiro diretamente se o cliente não expuser a skill. O Impeccable é orientado a interfaces. Na direção gráfica, aproveite composição, cor e tipografia e escolha critérios próprios do suporte, como corte e leitura em impressão.

## Instalação e uso local

**Impeccable 4.11.0.** A distribuição de skill para Codex está versionada em `.agents/skills/impeccable/`, com LICENSE e NOTICE.md. O clone da branch já contém os roteiros. O launcher Windows baixa e verifica o motor 0.1.30 no primeiro uso. Execute da raiz do projeto. O cache abaixo é local à máquina. A leitura dos dois documentos também funciona diretamente se o motor estiver indisponível. Conta, publicação de auditorias, hooks, servidor live e instalação global ficam fora do fluxo local. [Release e fonte fixada](https://github.com/pbakaus/impeccable/tree/88cfafae649164e6dc48b88d3c0c1bf6662eaade/.agents/skills/impeccable)

```powershell
$env:IMPECCABLE_HOME = Join-Path $env:LOCALAPPDATA 'luz-violeta-harness/impeccable'
& ./.agents/skills/impeccable/scripts/impeccable.cmd context
```

**REA 6.10.1.** O [launcher PowerShell](../tools/harness/rea.ps1) prepara a CLI npm em LOCALAPPDATA e escolhe um Node compatível do PATH para o processo. O pacote publicado ocupa cerca de 186 MB descompactado. A observação visual dispensa MCP permanente, módulos nativos opcionais e dependências do Angular. O instalador requer npm da distribuição Windows de Node. [Release e requisitos](https://github.com/morluto/rea/blob/8bb01b514ac766c0c3ecc8f362bd38186eaec9c2/package.json) · [Observação de páginas](https://github.com/morluto/rea/blob/8bb01b514ac766c0c3ecc8f362bd38186eaec9c2/docs/guides/web/browser-observation.md)

```powershell
./tools/harness/rea.ps1 install
python tools/harness/test-rea.py "C:/Program Files/Google/Chrome/Application/chrome.exe"
```

Para trabalhar com uma referência pública, abra a URL em uma instância dedicada de Chrome ou Edge com perfil temporário vazio, porta de depuração de loopback e somente a aba de referência. O [teste reproduzível](../tools/harness/test-rea.py) demonstra a criação do perfil, a descoberta da porta e o encerramento. Na sessão de referência, defina `$endpoint` para o endereço local com a porta dessa instância e `$origin` para a origem exata da referência (esquema, host e porta quando aplicável). Selecione o ID cuja URL corresponde à página solicitada.

```powershell
./tools/harness/rea.ps1 list-browser-targets $endpoint --allowed-origins $origin --json
./tools/harness/rea.ps1 inspect-web-page $endpoint $targetId --allowed-origins $origin --json
$shot = ./tools/harness/rea.ps1 capture-web-screenshot $endpoint $targetId --allowed-origins $origin --json | ConvertFrom-Json
$png = Join-Path ([IO.Path]::GetTempPath()) ("referencia-" + [guid]::NewGuid() + ".png")
[IO.File]::WriteAllBytes($png, [Convert]::FromBase64String($shot.normalized_result.artifact.data_base64))
```

Grave saídas brutas necessárias em área temporária privada. URLs podem conter parâmetros pessoais e o JSON de screenshot inclui os pixels. Para referências visuais, mantenha desativada a coleta opcional de fontes de scripts, corpos, texto de console e storage. Extraia para o briefing somente os detalhes pertinentes. Para uma transição, observe uma ação de navegação normal com `observe-web-session`. Compare estados equivalentes com `compare-web-captures` ou pixels com `compare-web-screenshots`. Fixe viewport, escala, conteúdo e estado antes de interpretar diferenças. Feche o perfil dedicado ao terminar. Se a referência exigir login, use uma imagem autorizada ou o relato da pessoa e registre o limite.

## Política harness-RSI

Neste projeto, harness-RSI é a revisão iterativa das instruções a partir de resultados observados. O objetivo é reduzir a distância entre o que a pessoa quis dizer e o briefing que recebeu.

1. **Registrar a divergência.** No handoff local, anote o pedido, a interpretação tomada, a correção humana e um exemplo sanitizado. Exemplo: “mais natural” foi interpretado como trocar a paleta; Camila queria mostrar a textura real do fio.
2. **Remapear na camada responsável.** Fato de produto vai em PRODUCT.md ou na seção canônica do AGENTS.md; decisão de marca em DESIGN.md com referência à fonte; tradução recorrente ou falha de método nesta política; problema de execução no launcher ou teste. Uma preferência para uma única campanha fica no briefing dela.
3. **Testar a menor correção.** Reaplique o pedido original e um caso vizinho, por exemplo “mais natural na fotografia” e “mais natural no texto”. Compare se a nova formulação produz instrução executável e se preserva o outro significado. Registre resultado e limitações. Mudanças no runtime repetem os testes de contexto e captura.
4. **Revisar e promover.** Camila confirma decisões de linguagem ou marca. Daniel revisa a branch e decide o merge. Documente a evidência na revisão e atualize o handoff. Em caso de regressão, reverta o commit isolado que introduziu a regra ou atualização. Uma avaliação automática, sozinha, não aprova uma nova preferência.

**Decisão de 24/11/2026.** A revisão adversarial identificou a incompatibilidade do Node padrão 24.14.1 com o REA fixado e a diferença entre versão do motor e da skill. A solução usa o Node 24.22.3 disponível para REA, mantém as ferramentas fora do bundle e mede duas capacidades separadas: representação da interface e captura de pixels. Para atualizar, confira requisitos, licenças, avisos, scripts de instalação e comportamento de rede nas fontes fixadas. Troque a distribuição do Impeccable como unidade, preserve o modo executável do launcher Unix e valide os blobs contra a nova revisão. Atualize a versão do REA no launcher junto com esta política. Mantenha as mudanças em commits reversíveis.
