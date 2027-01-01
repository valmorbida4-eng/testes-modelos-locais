# Cubo no PC remoto, um pedido só por modelo (30/12/2026)

Mesmo enunciado e mesmas regras da fila da RTX 2070 (i7-11700K) (128K, corte abaixo de 9 tok/s, 75 min), avaliado com `avalia-cubo.js`.
Máquina: i7-9700K, RTX 2070 8 GB (165 W), 32 GB. Dados brutos: `bateria-031/cubo/cubo.jsonl` no PC remoto.

| Modelo | Tokens | Tempo | Passou | Giros | Botões | Teclas | Arraste | Observação |
|---|---|---|---|---|---|---|---|---|
| Qwen4 35B UD-IQ4_XS (PolyStrata poly.17) | 88.462 | 20,5 min | não | 0/18 | 0/6 | 0/12 | 0/108 | abre sem erro no Console, mas mostra uma peça só |
| Tiel-Coder 35B IQ3_XXS, 1ª tentativa, teto de 100 mil | 100.000 (limite) | 47,0 min | não | - | - | - | - | não entregou: gastou o limite em rascunhos; o HTML ficou cortado (8,5 KB) |
| Tiel-Coder 35B IQ3_XXS (PolyStrata poly.17), refeito | 112.635 | 54,3 min | não | - | - | - | - | arquivo completo (44 KB), mas nada roda: erro de sintaxe na linha 151 (`...` no lugar do código; outro na 375); só o painel aparece |
| Ornith 1.5 35B I-Compact, 1ª tentativa, teto de 100 mil | 100.000 (limite) | 33,6 min | não | - | - | - | - | página não funciona: erro de sintaxe na linha 310 (`...` no lugar do código); o próprio modelo avisou que era rascunho e o limite cortou a segunda versão |
| Ornith 1.5 35B I-Compact (PolyStrata poly.17), refeito | 113.367 | 54,7 min | não | - | - | - | - | nada roda: erro de sintaxe na linha 717 (`...` no lugar do código; outro na 749); no fim o modelo diz que é rascunho e que não consegue entregar completo |
| Inkling 2 Mini IQ3_S (PolyStrata poly.17) | 41.729 | 18,1 min | não | 18/18 pela API | 0/6 | 0/12 | - | a lógica está certa, mas o desenho para no primeiro quadro (erro em `uniform3fv`, linha 732): sem cubo visível e sem animação |
| Bonsai 2.5 27B PTQ1_0 (llama-prism, 64K) | 61.440 (contexto cheio) | 37,5 min | não | - | - | - | - | nenhum arquivo: gastou tudo no raciocínio |
| Qwen3.6 35B Q4_K_M (PolyStrata poly.17) | 33.248 | 12,1 min | não | 0/18 | sem botões de face | 0/12 | - | tela vazia: `fy2` usada antes de existir (linha 67); entregou dois arquivos completos, avaliado o último |
| Flint v1.1 Q3_K_XL (PolyStrata poly.17) | 21.530 | 8,0 min | não | - | - | - | - | tela preta: erro de sintaxe na linha 374; partes trocadas por comentários ("This is a placeholder") |
| Gemma 4 E4B Q4_K_M (llama.cpp b13591) | 7.839 | 1,9 min | não | R errado | param com erro | - | - | aviso inicial não fecha, cubo não aparece, `updateUI` não existe |
| Qwen3-4B Q4_K_M (llama.cpp b13591, 40K) | 15.720 | 4,5 min | não | - | - | - | - | tela toda preta: erro de sintaxe na linha 26 |
| Qwen2.5-Coder 7B (llama.cpp b13591, 32K) | 12 | - | inválido | - | - | - | - | rodou com KV q4_0, e a combinação salva usa f16; refeito abaixo. Teste curto: com q4_0, 3 de 3 respostas vazias; com f16, escreveu em 2 de 3 e recusou em 1 |
| Qwen2.5-Coder 7B Q4_K_M (llama.cpp b13591, 32K, KV f16), refeito | 651 | 0,2 min | não | 0/18 | 0/6 | 0/12 | 0/36 | página branca com botões sem função; só um esboço com `// ...` |
| Qwen3-Coder 30B Q2_K (llama.cpp b13591, 64K) | 2 | - | não | - | - | - | - | abriu o bloco de código e parou, sem arquivo. No teste curto repetiu isso em 1 de 6 tentativas, com KV q8_0; com q4_0 (o ajuste salvo) escreveu nas 3. Vale a tentativa única |
| Jan-Nano 2x4B Q4_K_M (llama.cpp b13591, 40K) | 36.864 (contexto cheio) | 19,4 min | não | - | - | - | - | arquivo cortado: repetiu a mesma variável 527 vezes até acabar o espaço; só os botões aparecem |
| Loyal 6 GB (llama-loyal, 64K) | 56.640 | 75,1 min (tempo esgotado) | não | - | - | - | - | nenhum arquivo: o raciocínio virou uma sequência de números sem fim |

**Qwen4, causas vistas no código:**
1. Shader: `gl_Position=uPV*vec4(aPos,1.0)` ignora a posição da peça; deveria usar `wp`. Em cópia com essa linha corrigida, as 27 peças aparecem.
2. `cubieMap` guarda a peça de cada posição, mas não parece ser atualizado em `girarCamada`; `estado()` lê a peça antiga e fica errado depois de qualquer giro. Hipótese pela leitura do código, não testada. Na cópia com só a linha 1 corrigida, os giros continuam 0/18 e o arraste 0/108.
3. Na cópia, depois de embaralhar faltam adesivos em várias peças visíveis; causa não investigada.


**Limite da resposta:** Tiel-Coder e Ornith pararam no teto de 100 mil tokens; a primeira rodada deles será refeita com 126.976 (regra igual à da RTX 2070 (i7-11700K)), e o resultado de 100 mil fica em `v1-100mil/` no PC remoto.

**Pedido de correção do Jan-Nano:** o arquivo cortado (84 KB, 36,9 mil tokens) não cabe de volta nos 40K dele; na 2ª rodada vai só a parte antes da repetição (314 linhas). O original está em `jan-completo.html`, no PC remoto.


## Segunda rodada (31/12/2026): correção a partir dos defeitos observados

| Modelo | Tokens | Tempo | tok/s | Passou | Terceira rodada? | Observação |
|---|---|---|---|---|---|---|
| Qwen4 35B | 74.131 | 19,0 min | 66,4 | não | sim | arquivo completo; a página para ao abrir com TypeError na linha 299, sem cubo |
| Tiel-Coder 35B | 91.684 | 41,0 min | 37,7 | não | sim | arquivo completo; a página para ao abrir com TypeError na linha 394, sem cubo |
| Ornith 1.5 35B | 93.720 | 41,5 min | 38,0 | não | não: parou na 2ª rodada, arquivo incompleto | erro de sintaxe na linha 612 (`...` no lugar do código; outro na 644); o arquivo fecha, mas termina em "IMPLEMENTAÇÃO FINAL LIMPA" sem nada depois: sem `window.cubo` e sem ligar botões, teclado ou mouse |
| Inkling 2 Mini | 97.622 | 60,2 min | 27,3 | não | sim | cubo na tela e lógica toda certa (18/18 giros, 6/6 botões, 12/12 teclas, fila, desfazer, refazer, embaralhar e resolver); falta o arraste (0/108, só as 3 faces de frente; avaliador com 560 s), o corpo das peças tem buracos, e o cronômetro começa no Embaralhar |
| Bonsai 2.5 27B | 64.380 (contexto cheio) | 40,3 min | 26,7 | não | não: parou na 2ª rodada, nenhum arquivo | de novo gastou os 64K só no raciocínio |
| Qwen3.6 35B | 26.055 | 16,3 min | 28,0 | não | sim | arquivo completo, abre sem erro no Console, mas a tela fica sem cubo; giros 3/18 (só U), botões 0/6, teclas 0/12 |
| Flint v1.1 | 6.564 | 2,4 min | 48,6 | não | não: parou na 2ª rodada, só esqueleto | erro de sintaxe na linha 256; o desenho 3D não foi escrito (nenhum `drawArrays`/`drawElements`, "This is a placeholder") |
| Gemma 4 E4B | 8.125 | 2,3 min | 61,2 | não | não: parou na 2ª rodada, só simulação | giros, matrizes, shaders e desenho trocados por "Simulação" e "Placeholders"; o arquivo ainda termina sem fechar `</html>` |
| Qwen3-4B | 7.934 | 2,2 min | 59,9 | não | não: parou na 2ª rodada, só esqueleto | erro de sintaxe na linha 52; não há giros, teclado, mouse nem `window.cubo` definido, e usa `mat4` de uma biblioteca que não está no arquivo |
| Qwen3-Coder 30B | 6.106 | 3,0 min | 34,3 | não | não: parou na 2ª rodada, arquivo cortado | entrou em repetição de coordenadas e foi interrompido; sem desenho e sem `window.cubo` |
| Qwen2.5-Coder 7B | 1.279 | 0,4 min | 64,6 | não | não: parou na 2ª rodada, só esboço | funções vazias com `// ...`; giros 0/18 e nada desenhado |
| Jan-Nano 2x4B | 36.571 (contexto cheio) | 20,9 min | 29,3 | não | não: parou na 2ª rodada, arquivo cortado | de novo repetiu a mesma variável (`cameraLookAt524`...) até acabar o espaço |
| Loyal 6 GB | 55.855 | 75,1 min | 12,4 | não | não: parou na 2ª rodada, nenhum arquivo | passou dos 75 min ainda no raciocínio, sem escrever a resposta |

## Terceira rodada (31/12/2026)

Arraste medido com `avalia-arraste.js`. Amostragem: ver a seção no fim.

| Modelo | Tokens | Tempo | tok/s | Passou | Observação |
|---|---|---|---|---|---|
| Qwen4 35B | 44.124 | 10,5 min | 72,4 | não, por pouco | cubo na tela e lógica toda certa (18/18 giros, 6/6 botões, 12/12 teclas, fila, desfazer, refazer, embaralhar e resolver); arraste 90/108: nos adesivos do meio de cada borda, uma das direções gira outra camada (18 casos); os botões cobrem a fileira de baixo e há pequenos vãos nos cantos das peças; tela estreita e vitória não testadas |
| Tiel-Coder 35B | 12.058 | 4,0 min | 55,1 | não | nenhum arquivo: o raciocínio repetiu o mesmo trecho cerca de 30 vezes seguidas e foi interrompido |
| Inkling 2 Mini | 14.067 | 7,0 min | 36,6 | não | nenhum arquivo: o raciocínio repetiu o mesmo trecho de 910 caracteres 14 vezes seguidas e foi interrompido; o melhor resultado dele continua sendo o da 2ª rodada |
| Qwen3.6 35B | 56.198 | 27,0 min | 35,1 | não | nenhum arquivo: o raciocínio repetiu o mesmo trecho 31 vezes e foi interrompido |

## Amostragem usada (lida em `/props` em 31/12/2026)

Os pedidos do cubo não informaram temperatura.

| Modelos | Motor | Padrão usado |
|---|---|---|
| Bonsai, Loyal | llama.cpp | temperatura 1,0, top_k 20, top_p 0,95, min_p 0,05 |
| Gemma 4 E4B | llama.cpp | temperatura 1,0, top_k 64, top_p 0,95, min_p 0,05 |
| Qwen3-4B, Coder 30B, Coder 7B, Jan-Nano | llama.cpp | temperatura 0,8, top_k 40, top_p 0,95, min_p 0,05 |
| Qwen4 | PolyStrata | **sem sorteio (como temperatura 0)**, por falha da configuração do teste; no launcher é 1,0, top_k 20, top_p 0,95 |
| Inkling 2, Qwen3.6 | PolyStrata | `/props` sem temperatura; respostas idênticas entre execuções separadas indicam que não há sorteio |
| Tiel-Coder, Ornith, Flint | PolyStrata | `/props` sem temperatura; efeito não medido |

**Falha da configuração:** o teste do cubo não informou o campo `arch` (família do modelo) ao servidor do PolyStrata; as configurações do launcher informam. No Qwen4 isso muda a amostragem: sem `arch`, 4 respostas ao mesmo pedido coincidem nos primeiros 434 a 469 caracteres; com `arch`, só em 9 a 22, igual a pedir temperatura 1,0. No Inkling 2 e no Qwen3.6, informar `arch` não fez o `/props` mostrar temperatura. As três rodadas do Qwen4 valem com essa ressalva.

## Qwen4 repetido com a configuração do launcher (31/12/2026)

Campo `arch` informado; `/props` confirmou temperatura 1,0, top_p 0,95, top_k 20. Mesmo enunciado e mesmo formato de correção. Arraste medido com `avalia-arraste.js`.

| Rodada | Tokens | Tempo | tok/s | Passou | Observação |
|---|---|---|---|---|---|
| 1ª | 69.300 | 15,2 min | 75,9 | não | o cubo não aparece, só o piso e a sombra; giros pela API 18/18, teclas 12/12, fila, desfazer e embaralhar certos; botões 1/6 (falta o do L), refazer e resolver falham; TypeError `giroFeito` na linha 663 ao terminar um giro animado; arraste não medido (sem adesivos na tela) |
| 2ª | 27.496 | 6,5 min | 75,2 | não | lógica toda certa (18/18 giros, 6/6 botões, 12/12 teclas, fila, desfazer, refazer, embaralhar e resolver) e sem erro no Console; imagem quebrada: peças grandes demais e sobrepostas, pontas pretas saindo das bordas, só adesivos azuis à vista; arraste não medido, porque os adesivos não são reconhecíveis |
| 3ª | 94.600 | 21,5 min | 74,8 | não | cubo inteiro na tela e lógica toda certa; arraste 78/108 (30 giram outra camada), com a câmera centralizada antes de cada caso; ao arrastar um adesivo, a câmera gira junto, e por isso sem centralizar a nota cai a 40/108; peças com frestas por onde se veem linhas de adesivos de trás; botões cobrem a fileira de baixo; tela estreita, cronômetro, recorde e vitória certos |
| 4ª (extra, pedida pelo usuário) | 35.858 | 8,6 min | 73,5 | não | lógica, cronômetro, recorde, vitória e tela estreita certos; corrigiu a câmera, que girava junto no arraste, e os botões, que cobriam o cubo; frestas quase sumiram (restam pontos coloridos nas bordas); arraste continua em 78/108; piso e sombra deixaram de aparecer |
| 5ª (extra, pedida pelo usuário) | 42.460 | 9,8 min | 75,6 | não, por pouco | lógica, cronômetro, recorde, vitória e tela estreita certos; piso e sombra voltaram; arraste 90/108: faces verde e vermelha 72/72, face branca 18/36 (na direção frente–fundo gira a camada que cruza o arraste, nos 9 adesivos); restam pontinhos coloridos nas bordas. O pedido desta rodada foi mais detalhado que os outros: listou os adesivos que falhavam, com exemplos |
| 6ª (extra, pedida pelo usuário) | 94.716 | 23,2 min | 69,4 | não | lógica, cronômetro, recorde, vitória, tela estreita, piso e sombra certos; no arraste gira a camada certa nos 108 casos, mas para o lado contrário em 54 (54/108): o cálculo ignora o sentido do arraste; pontinhos coloridos nas bordas continuam. Pedido detalhado, com exemplos, como na 5ª |
| 7ª (extra e última, pedida pelo usuário) | 45.694 | 10,3 min | 77,0 | não | corrigiu os dois erros apontados: 108/108 com o cubo resolvido e sem pontinhos; mas os adesivos azuis, laranjas e amarelos não respondem ao arraste. Pedido com a função e a causa de cada erro |

**Comparação das duas séries do Qwen4 (3ª rodada):** sem `arch` (sem sorteio) 90/108 no arraste, 49,9 min no total; com `arch` (temperatura 1,0) 78/108, 43,2 min. As duas acertam toda a lógica e nenhuma passa. É uma série de cada, então a diferença não prova qual amostragem é melhor. Medida com `avalia-arraste-centralizado.js`, cópia do avaliador que só acrescenta a centralização; a versão sem `arch` dá 90/108 com ou sem ela.

### Defeito descoberto na avaliação da 7ª (31/12/2026)

- Nas versões 4 a 7, os adesivos das cores L, B e D (27 dos 54) não são reconhecidos no arraste, em qualquer posição. A causa é `if(lv[ax]<ST_BASE) continue;` em `selecionarAdesivo`: descarta toda face de lado negativo. Na 3ª versão todas as cores giravam.
- Os avaliadores não viram isso porque arrastam só com o cubo resolvido e as faces U, R e F à vista. As notas de arraste das versões 4 a 7 valem apenas para essas três cores.
- O defeito não foi informado ao modelo em nenhum pedido: foi falha da avaliação.
- Testes novos: `avalia-arraste-cores.js` (posições fixas deste cubo) e `avalia-arraste-xadrez.js` (qualquer cubo; só vale se `gira_resolvido` for maior que 0).
- `nano-95b-v5.html`: 9 pontos giram resolvido e os mesmos 9 em xadrez, sem sinal do defeito.
- `copia-corrigida/qwen4-arch-v7-selecao.html`: uma expressão corrigida pelo Claude; as seis cores giram, 108/108 também em L, B e D. Não conta como resultado do modelo.

## Problemas que restam nos dois melhores cubos do Qwen4 (conferido em 01/01/2027)

**Com ferramentas (v2 = v3, `../Models-Ferramentas/qwen4-35b-a3b-poly-v3/`):**
- Arraste 90/108: os 18 erros são todos na face de cima, nos arrastes frente-fundo. `movimentoPorArrasto` projeta na face o vetor do plano da câmera, sem considerar a perspectiva. Em cópia que compara o arraste com a imagem de cada eixo na tela: 108/108 embaralhado.
- Piso e sombra não aparecem: `criarMalha` divide por 10 (valores por vértice do cubo), mas o piso tem 3 por vértice; `contagem` fica 1,8. Em cópia com 6, aparecem.
- Resolver, depois de embaralhar e fazer 1 giro, conta como vitória e grava recorde (4,2 s). Desfazer até o fim também.
- Tela estreita (375 px): cubo cortado nos lados e coberto pelo painel; a distância da câmera não considera a largura.

**Sem ferramentas (3ª rodada, `corr/qwen4-v3.html`):**
- Arraste 90/108: nos adesivos do meio de cada borda. `calcularMovimentoDrag` aceita girar em torno da própria face tocada.
- Tela estreita: cubo cortado nos lados; botões cobrem a fileira de baixo também no computador.
- Triângulos cinza nos cantos das peças. Desfazer até o fim grava recorde; Resolver não grava.
- Cronômetro, vitória e recorde com giros próprios: certos nos dois cubos.
