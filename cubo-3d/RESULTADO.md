# Teste do cubo mágico 3D (WebGL puro, um arquivo HTML)

## Mistral 5 Nano 95B, 29/12/2026, primeira resposta

Máquina: RTX 2070 8 GB (limite de 165 W), 8 núcleos, PolyStrata (motor 0.1.66 no monitor), contexto de 131.072, raciocínio ligado.
Tempo: 1.328,3 s (22 min), 60.013 tokens, 45,5 tok/s. Bits e nível de pensamento: não informados.

| Item | Resultado |
|---|---|
| Arquivo completo, sem dependências externas | passou |
| Lógica: 5 verificações do Console + 4 giros por face + permutação T | passou |
| Imagem 3D | falhou: profundidade invertida em `mat4Perspective` (linha 331) |
| Giros por botão e teclado | falhou: `commitAnimation` (linha 583) nunca é chamada |
| Arraste de adesivo | falhou: só gira a face tocada |
| Recorde | falhou: salva sem embaralhar e pelo botão Resolver |
| Tela estreita | falhou: cubo cortado |
| Sombra | parcial: mancha fixa |

Com 2 linhas corrigidas (`cubo-teste-2-correcoes.html`), a imagem, a fila, o Shift, o embaralhar e o resolver funcionam.
Pergunta intermediária ("como posso testar?"): 1.918 tokens, 192,8 s, 44,0 tok/s. Errou o estado esperado após R (escreveu LLLLRRRRR no lugar de LLLLLLLLL), embora o código esteja certo.

## Segunda resposta: o Nano corrige o próprio código (29/12/2026)

Mesma RTX 2070 e PolyStrata: 54.868 tokens, 21 min 48 s, 47,8 tok/s; conversa em 69.542 de 131.072 tokens. Uma tentativa anterior foi interrompida pelo usuário para atualizar o launcher e não conta.

| Erro apontado | Resultado |
|---|---|
| 1. Profundidade invertida | não corrigido, piorou: alterou a matriz da câmera (certa) e manteve a de projeção (errada) |
| 2. Giros travados | corrigido |
| 3. Arraste | parcial: 70 de 108 arrastes certos com o cubo resolvido e 44 de 108 embaralhado (medido com as matrizes certas) |
| 4. Recorde | corrigido: só salva quem embaralha e resolve com os próprios giros |
| 5. Tela estreita | corrigido no código; no celular o piso ainda cobre o cubo por causa do erro 1 |
| 6. Sombra | corrigido em parte: acompanha as peças, com manchas quadradas suaves por peça |

Lógica (5 verificações do Console): continua certa. Arquivos: cubo-2.html (original), cubo-2-teste-matrizes.html (duas matrizes trocadas), teste-arraste.js.

## `Documents\cubo-2.HTML` das 15:58 (29/12/2026), avaliado pela sessão do PC remoto

Única mudança em relação à segunda resposta (`Documents\cubo.HTML`): a matriz da câmera voltou a ficar certa. A de projeção continua com os sinais trocados, e o piso cobre quase todo o cubo.
Passou: lógica, teclado, Shift, fila, embaralhar, resolver, cronômetro, recorde. Arraste: 71 de 108 resolvido, 46 de 108 embaralhado. Tela estreita: o canvas ocupa 266 de 446 px de altura.

Causas do arraste, provadas em `avaliacao-1558/cubo-2-corrigido.html` (6 linhas): eixos do adesivo girados duas vezes em `raycastSticker`; `makeDragMove` aceita girar a própria face tocada e mede a direção pelo ponto da peça, não pela normal da face. Com as correções: nenhum giro errado; 105 e 107 de 108 certos, e os outros não giraram em 0,9 s (painel do navegador oculto, provável lentidão do teste).

## `Documents\cubo-3.HTML` das 17:06 (29/12/2026)

Só mudou o limite de inclinação da câmera (não passa mais por baixo do piso), uma trava redundante no recorde e comentários. Projeção e arraste idênticos ao cubo-2: agora o piso esconde o cubo inteiro. Lógica, fila, Shift, embaralhar e resolver passam. Cópia com as mesmas correções: `avaliacao-1558/cubo-3-corrigido.html`.

## `Documents\cubo-4.HTML` das 17:23 (29/12/2026)

Byte a byte igual ao `cubo-3.HTML` (mesmo sha256, `341b3e8d…`): nenhuma correção. Não se sabe se o modelo repetiu a resposta ou se a resposta antiga foi salva de novo. Não foi testado outra vez.

## `Documents\cubo-4.HTML` das 17:34 (29/12/2026), arquivo novo salvo por cima do das 17:23

Aplicou exatamente as 7 linhas indicadas na instrução e nada mais (igual a `avaliacao-1558/cubo-3-corrigido.html`, fora espaços).
Imagem certa. Arraste: 108 de 108 com o cubo resolvido e 108 de 108 embaralhado, na câmera inicial. Lógica, fila, Shift, desfazer, refazer, embaralhar e resolver passam; Resolver não grava recorde; sem erros no Console.
Falta: em tela estreita o canvas usa 266 de 446 px de altura. Testado na página: `canvas { position: absolute; inset: 0; }` faz usar 444 de 446. Sombra continua em manchas quadradas suaves por peça.

# RTX 2070 (i7-11700K): Nano 95B e Qwen4 35B (29 e 30/12/2026)

Avaliado pela sessão da RTX 2070 (i7-11700K), no navegador, com o mesmo enunciado. Máquina: RTX 2070 8 GB (165 W), i7-11700K em VM, 32 GB de RAM, PolyStrata, contexto de 131.072. Conferido aqui: os sete arquivos existem e são diferentes entre si, e a v1 do Qwen4 tem o erro "melbor". Os testes no navegador não foram repetidos aqui.

| Modelo | Aprovado na | Arraste na versão aprovada | Tokens | Tempo |
|---|---|---|---|---|
| Nano 95B IQ2_XXS (poly.18) | 4ª versão | 72 de 108 (as camadas do meio não giram; nenhum giro errado) | ~70 mil na 1ª, 19 mil na 2ª e na 3ª (informados pelo usuário) | não medido |
| Qwen4 35B UD-IQ4_XS (poly.17) | 3ª versão | 108 de 108 (com as camadas do meio) | não medido | não medido |

**Nano, versão a versão**
- v1: abre e gira certo. Erros: recorde falso de 0,00 s ao desfazer tudo; Desfazer durante um giro desfaz dois; Ctrl+R gira; arrastar só gira a face tocada.
- v2: corrigiu recorde, Desfazer e Ctrl+R; quebrou o Resolver; arraste 25 de 72.
- v3: Resolver certo; arraste 70 de 72.
- v4: aprovado, com uma limitação: arrastar não gira as camadas do meio. O enunciado não cita essas camadas. Sem erros no Console.

**Qwen4, versão a versão**
- v1: não abre (`sx`, `sy` e `sz` sem declarar em modo estrito). Em cópia corrigida apareceram também: "melbor" no lugar de "melhor", que impedia arrastar; camada torta após arrastar; Resolver sem efeito após Embaralhar; vitória não reconhecida com o cubo em outra orientação.
- v2: abre; arraste 108 de 108. Botões e teclas giravam ao contrário (o pedido de correção era ambíguo) e o Resolver gravava recorde falso.
- v3: giros certos por botões, teclas, Shift e `cubo.aplicar`; partida completa com vitória e recorde; sem erros.

**Cuidados na comparação**
- Uma só tentativa por modelo, e o número de rodadas depende também do texto das correções.
- O arraste foi refeito em 30/12 com o mesmo avaliador (`avalia-cubo.js`, 108 casos). A v5 do Nano no PC remoto também fez 108 de 108.
- Na outra RTX 2070 (i7-9700K), o Nano só acertou a imagem e o arraste na 5ª resposta, depois de receber as linhas exatas da correção; a tela estreita ainda falhava. Cópias em `pc-remoto/`.

Outros 14 modelos da RTX 2070 (i7-11700K) vão fazer o teste com um pedido só, sem correções: a comparação deles é com a v1 do Nano e do Qwen4. Nada disto foi publicado.

**Condição do teste nos demais modelos da RTX 2070 (i7-11700K) (aviso de 31/12/2026):** os pedidos não enviam `temperature`. No PolyStrata o padrão depende do motor e da família do modelo (correção de 31/12/2026): com MTP ativo usa 0; sem MTP usa o padrão da família, que para qwen4exp e qwen35moe com pensamento é temperatura 1,0, top_p 0,95 e top_k 20. No llama.cpp vale o padrão do servidor; a página do launcher usa 0,7. Afeta Tiel, Ornith, Qwen3.6 35B, Inkling 2, LFM2.5 24B e Flint, nas rodadas 1 e 2. Confirmado só o Qwen3.6 35B: era 0. Inkling 2, Tiel, Ornith, LFM2.5 24B e Flint: não conferidos. Temperatura 0 favorece repetição, mas não está provado que tenha causado algum resultado.

**PC remoto (conferido no script pela sessão de lá, 31/12/2026):** também não envia nenhum parâmetro de amostragem, então as duas máquinas estão na mesma condição.
- PolyStrata (Qwen4, Tiel, Ornith, Inkling 2, Qwen3.6, Flint): **a conferir em cada modelo**. A primeira versão desta nota dizia temperatura 0 para todos, e isso não vale: depende do MTP e da família.
- llama.cpp sem valores no GGUF (Qwen3-4B, Coder 30B, Coder 7B, Jan-Nano): temperatura 0,8 com sorteio.
- llama.cpp com valores no GGUF (Bonsai, Gemma E4B, Loyal): temperatura 1,0. Não confirmado em `/props`.
- A repetição sem fim também apareceu com sorteio (Jan-Nano e Loyal), portanto não é exclusiva da temperatura 0.
- O Nano e o Qwen4 da RTX 2070 (i7-11700K) foram pedidos à parte, em conversa; a temperatura deles não foi registrada, e a comparação com os demais pode não ser na mesma condição.

## Terceira rodada na RTX 2070 (i7-11700K), fechada em 31/12/2026 às 8h43: nenhum utilizável

| Modelo | Tokens | Tempo | tok/s | Resultado |
|---|---|---|---|---|
| Tiel-Coder | 94.956 | 50,8 min | 33,1 | Erro de sintaxe na linha 361 (conferido aqui). Números do registro do motor: o driver da placa foi atualizado durante a geração |
| Ornith | 51.831 | 23 min | 38,3 | Repetição sem fim no raciocínio, sem arquivo |
| Qwen3.6 35B | 5.480 | 4 min | 25,6 | Repetição sem fim no raciocínio, sem arquivo |
| Nemotron 3.5 | 27.962 | 12,2 min | 41,6 | `seq` declarada duas vezes, linha 963 (conferido aqui) |
| gpt-oss-20b | 13.886 | 8,5 min | 29,4 | Erro ao criar o shader, linha 163 (conferido aqui) |

Repetição com temperatura 0,7, em andamento: Inkling 2 v1 com 55.086 tokens, 24,8 min, 37,2 tok/s; o cubo não aparece (erro na linha 605), giros 4 de 18; segue para a v2.

## Nota de arrastar refeita em 31/12/2026

O avaliador antigo contava fundo claro ou azulado como adesivo e usava arraste curto. `avalia-arraste.js` corrige isso. Locais: Qwen4 v2 e v3 da RTX 2070 (i7-11700K) com 108/108; Nano v4 da RTX 2070 (i7-11700K) com 72/108 (camadas do meio não giram); Nano v5 do PC remoto com 100/100 (dois adesivos não reconhecidos na foto).

## Terceira rodada no PC remoto (parcial, 31/12/2026)

- **2ª rodada fechada:** nenhum dos 13 passou. Loyal parou na 2ª: 55.855 tokens, 75,1 min, 12,4 tok/s, ainda no raciocínio, sem arquivo.
- **Qwen4 v3:** 44.124 tokens, 10,5 min, 72,4 tok/s. Giros, botões, teclas, fila, desfazer, refazer, embaralhar e resolver certos. Arrastar 90/108; nos outros 18, gira outra camada (adesivos do meio de cada borda, em uma direção). Botões cobrem a fileira de baixo e há pequenos vãos nos cantos. "Não passou, por pouco". Tela estreita e vitória não testadas.
- Qwen4 v1: o avaliador novo não reconheceu adesivos; fica a nota antiga, 0/108, com ressalva.
- Faltam na 3ª: Tiel-Coder (rodando), Inkling 2 e Qwen3.6.

## Modelos de nuvem (31/12/2026)

Rodaram como agentes (podiam abrir e testar o próprio cubo), então não se comparam diretamente com a resposta única das RTX 2070. Tabela completa em `RODADAS.html`; tempo, tokens e custo em `Models-Cloud/CUSTOS.csv`; notas em `Models-Cloud/avaliacao/`.

- Tudo certo na primeira rodada (7): Fable 5.2, Opus 5.6, Sonnet 5.6, GPT-6.3 Astra, GPT-6.2 Sol, GPT-6.1 Terra e Hy4.1 Flash.
- Tudo certo depois de uma correção (5): Gemini Neon, Helium, Carbon e Hydrogen, e Mistral 5 Nano.
- Corrigidos sem sucesso (6): Haiku 5.5, Qwen4 35B, DeepSeek 4.1 Flash e Muse Glimmer (arraste errado), Inkling 2 (giros F e B e arraste errados) e Luna (duas correções; U e D ao contrário e arraste errado).
- Ergo 1.0: só arraste errado e botões sobre o cubo; não passou por correção.
- Não funcionam (8): Qwen3.8, Qwen3.6, Nemotron 3.5, Gemma 4 31B, Qwen3.5 9B, gpt-oss-120b, Qwen3-Coder 30B e Llama 3.3 70B. Sem arquivo útil (3): Gemma 4 26B, Flint e gpt-oss-20b.
- Ergo, Qwen3.8 e Qwen3.5 foram refeitos porque pararam por limite da OpenRouter. O Qwen3.8 parou também no meu teto de gasto e foi retomado na mesma conversa. As tentativas interrompidas ficam em `Models-Cloud/avaliacao/outros/` e fora da comparação.
- Não testados: animação de vitória, recorde e tela de celular.

### Segunda correção na nuvem e Ergo (31/12/2026, 11:45)

Substitui a situação de Ergo, Luna, DeepSeek, Haiku, Muse, Qwen4 e Inkling 2 na lista acima. Continuam 12 cubos aprovados; nenhum destes passou.

| Modelo | Arraste antes | Arraste agora | O resto |
|---|---|---|---|
| DeepSeek 4.1 Flash v3 | 0/108 | 72/108 | tudo certo; parado aos 40 min |
| Ergo 1.0 v2 | 4/100 | 64/100 (falham as 36 das camadas do meio) | tudo certo; botões não cobrem mais o cubo |
| Haiku 5.5 v3 | 25/108 | 25/108 | tudo certo |
| Luna v4 | 0/100 | 0/100 | giros, botões e teclas ficaram certos |
| Qwen4 35B v3 | 0/108 | 0/108 | tudo certo |
| Muse Glimmer v3 | 0/108 | 0/108 | piso preto sumiu; botões ainda cobrem o cubo |
| Inkling 2 v3 | 0/108 | 0/100 | F e B continuam errados (12/18); cores corrigidas |

**Avaliador de arraste:** `avalia-arraste.js` subestima cubos cuja câmera gira junto com a camada. `pc-remoto/avalia-arraste-centralizado.js` centraliza a câmera antes de cada caso. Refeitos com ele: Haiku, Ergo, Luna, Qwen4, Muse, DeepSeek v2, Inkling 2 v2 e v3 e o Nano v4 da RTX 2070 (i7-11700K); nenhuma das notas já registradas mudou. Dados em `Models-Cloud/avaliacao/arrastes-centralizado.jsonl`.

**Repetições locais:** Inkling 2 (só falta arrastar) e Qwen3.6 (não abre) com temperatura 0,7 na RTX 2070 (i7-11700K); Qwen4 com a configuração do launcher no PC remoto (78/108). Tabelas em `RODADAS.html`. Faltam Tiel-Coder e Ornith a 0,7.

- Qwen4 com a configuração do launcher no PC remoto, 4ª rodada EXTRA (pedida pelo usuário lá, além das três da regra): 78/108, igual à 3ª; botões e frestas melhoraram, piso e sombra sumiram.
- 5ª rodada EXTRA (pedida pelo usuário lá, com pedido mais detalhado): 90/108; na face branca, a direção frente-fundo gira outra camada (18 casos). `avalia-cubo.js` deu 108/108 nesta versão: ele aceita casos que `avalia-arraste.js` reprova, então vale o segundo.

Gemini Neon v2 e Helium v2 remedidos com o avaliador centralizado: 108/108 nos dois. Os 12 aprovados da nuvem têm agora a medida rigorosa.

**DeepSeek 4.1 Flash, 3ª correção (EXTRA, só ele teve):** 108/108 no avaliador centralizado, resto tudo certo, 11,6 min, US$ 0,06. São 12 aprovados dentro da regra e 1 com rodada extra.

- Qwen4 no PC remoto, 6ª rodada EXTRA: 54/108 (camada certa, sentido contrário em 54). Melhor versão: a 5ª (90/108). A cópia com uma linha corrigida pela sessão de lá faz 108/108, mas é diagnóstico, não aprovação do modelo.

## Arraste com o cubo embaralhado (31/12/2026): vale esta nota

Os avaliadores antigos só arrastavam o cubo resolvido, com as faces U, R e F à vista. `avalia-arraste-embaralhado.js` faz os 108 casos com o cubo embaralhado e as seis cores.
- **Passaram:** os 12 aprovados da nuvem e o DeepSeek v4 (108/108; Terra 100/100) e o Nano v5 do PC remoto (100/100).
- **Não passou: Qwen4 v3 da RTX 2070 (i7-11700K)**, 28/108 e 32/108 em dois embaralhamentos. Causa: `tocarCubo` devolve a normal no referencial da peça e o arraste a usa como se fosse a do cubo, então só acerta peça que ainda não girou. Os "108/108" e "tudo certo" anteriores deste cubo valem só para o cubo resolvido.
- Qwen4 com a configuração do launcher, 7ª rodada EXTRA e última: 108/108 resolvido, 60/108 embaralhado (cores D, L e B não respondem). Não passou.
- Dados: `Models-Cloud/avaliacao/arrastes-embaralhado.jsonl` e `-2.jsonl`.
- Conferido também pela sessão da RTX 2070 (i7-11700K): Qwen4 v3 28/108; Nano v4 da RTX 2070 (i7-11700K) 72/108 embaralhado, igual ao resolvido (só as camadas do meio não giram).

- RTX 2070 (i7-11700K) a 0,7: Tiel-Coder encerrou as 3 rodadas sem mostrar o cubo (v1 não abre; v2 e v3 com o mesmo erro). Ornith v1 e v2 também não mostram; v3 rodando.
- Ornith 0,7 v3: 94.256 tokens, 34,7 min, mesmo erro (attachShader). Não passou. Repetição a 0,7 encerrada: só o Inkling 2 mostrou o cubo.

- Temperatura dos cubos do Nano e do Qwen4 na RTX 2070 (i7-11700K) (29 e 30/12): 0,7, o padrão da página. Conferido no navegador do usuário em 31/12: há conversas gravadas e nenhuma Opção salva.
