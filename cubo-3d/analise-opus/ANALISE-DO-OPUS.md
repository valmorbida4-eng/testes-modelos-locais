# Cubo 3D: análise independente do Claude Opus 5.6

01/01/2027. Feita sem abrir o ranking do Astra.

**Conflito de interesse:** quem avalia é o Claude Opus 5.6, e um dos cubos avaliados é dele. A aparência foi pontuada por fotos com o nome trocado por código, mas eu já conhecia alguns cubos.

## Como foi medido
- Funcionamento (50): giros, botões, teclas, desfazer, refazer e fila (15); arrastar na posição inicial, embaralhado (15); arrastar em outras duas posições da câmera (10); cronômetro, contador e recorde (6); câmera e zoom (4).
- Pedido (25): luz e sombra, geometria, faces internas no giro, nitidez, aviso sem WebGL, celular, vitória e base.
- Aparência (20): nota visual de 0 a 10, vezes 2. É julgamento meu.
- Extras (5): o que veio além do pedido.

Vale a última versão de cada modelo. A coluna Correções mostra quantas foram pedidas depois da primeira entrega.

| # | Modelo | Correções | Func. 50 | Pedido 25 | Aparência 20 | Extras 5 | Total | Observação |
|---|---|---|---|---|---|---|---|---|
| 1 | Claude Fable 5.2 | 0 | 50.0 | 25 | 19 | 5 | **99.0** | Tudo certo. Sombra real do cubo no piso, confete em 3D. É o mais caro e demorado (43 min). |
| 2 | Claude Opus 5.6 | 0 | 50.0 | 25 | 19 | 5 | **99.0** | Tudo certo. Fundo claro, confete, ajuda na tela. |
| 3 | Gemini 4 Carbon | 1 | 50.0 | 25 | 18 | 4 | **97.0** | Tudo certo após 1 correção. No celular, um dos melhores. |
| 4 | Claude Sonnet 5.6 | 0 | 50.0 | 24.5 | 17 | 4 | **95.5** | Tudo certo de primeira, em 7 min. |
| 5 | DeepSeek 4.1 Flash | 3 | 49.0 | 24 | 18 | 4.5 | **95.5** | Cubo e painel muito bons, mas precisou de 3 correções (uma a mais que os outros). O botão Resolver grava recorde falso. |
| 6 | GPT-6.3 Astra | 0 | 50.0 | 23 | 18 | 3.5 | **94.5** | Tudo certo de primeira, no menor código (17 mil letras). Sombra simples. |
| 7 | GPT-6.2 Sol | 0 | 50.0 | 24 | 17 | 3.5 | **94.5** | Tudo certo de primeira. |
| 8 | Gemini Helium | 1 | 50.0 | 22.5 | 18 | 3 | **93.5** | Visual ótimo; no celular o cubo sai cortado. |
| 9 | Gemini 4 Neon | 1 | 50.0 | 22.5 | 17 | 3 | **92.5** | No celular o cubo sai cortado. |
| 10 | Gemini 4 Hydrogen | 1 | 50.0 | 22.5 | 17 | 3 | **92.5** | No celular o cubo sai cortado. |
| 11 | Hy4.1 Flash | 0 | 49.0 | 22 | 17 | 3 | **91.0** | De primeira e barato. O tempo final na tela fica atrasado em relação ao recorde; cubo cortado no celular; o Resolver falha após dois embaralhamentos seguidos. |
| 12 | Mistral 5 Nano (nuvem) | 1 | 49.0 | 22.5 | 15 | 2.5 | **89.0** | Com a câmera por baixo, erra 18 de 104 arrastes. |
| 13 | GPT-6.1 Terra | 0 | 50.0 | 20.5 | 15 | 1.5 | **87.0** | Funciona de primeira; visual simples e cubo cortado no celular. |
| 14 | Mistral 5 Nano (RTX 2070, com ferramentas) | 2 | 47.5 | 22.5 | 13 | 2 | **85.0** | Melhor local. Arrastes certos também com a câmera virada; a câmera não desce abaixo do horizonte, então a face amarela nunca aparece. O botão Resolver grava recorde falso. |
| 15 | Mistral 5 Nano (PC remoto, resposta única) | 4 | 48.5 | 20 | 11 | 1.5 | **81.0** | Funciona, mas recebeu as linhas exatas a mudar; mesma limitação da câmera. |
| 16 | Ergo 1.0 | 1 | 38.0 | 24.5 | 14 | 4 | **80.5** | Visual e sombra bons; erra cerca de metade dos arrastes. O Resolver falha se o cubo for embaralhado duas vezes seguidas. |
| 17 | Qwen4 35B (PC remoto, com ferramentas) | 2 | 43.4 | 19 | 12 | 2 | **76.4** | Erra 18 a 36 arrastes em cada posição; cubo cortado no celular; recorde falso. |
| 18 | Qwen4 35B (RTX 2070, com ferramentas) | 2 | 41.0 | 20 | 12 | 2 | **75.0** | Certo na posição inicial; com a câmera virada, erra 36 de 108. Por baixo, o piso esconde o cubo. Recorde falso. |
| 19 | Claude Haiku 5.5 | 2 | 30.7 | 23 | 16 | 3 | **72.7** | Quase tudo certo, menos arrastar: 25 de 108. |
| 20 | Qwen4 35B (RTX 2070, resposta única) | 2 | 29.0 | 19.5 | 12 | 1.5 | **62.0** | Arraste quase sempre errado depois de embaralhar. |
| 21 | Muse Glimmer 1.5 (nuvem) | 2 | 22.0 | 17.5 | 12 | 1 | **52.5** | Arraste 0 de 108; o piso esconde o cubo por baixo. |
| 22 | GPT-6 Luna | 3 | 21.0 | 16.5 | 10 | 1.5 | **49.0** | Arraste 0 de 100; cronômetro conta o embaralhamento e zera no fim. |
| 23 | Qwen4 35B (nuvem) | 2 | 22.0 | 17.5 | 6 | 2 | **47.5** | Arraste 0 de 108; no meio do giro o desenho se desmancha. |
| 24 | Ornith 1.5 (RTX 2070, com ferramentas) | 2 | 20.0 | 17 | 8 | 1 | **46.0** | Arraste não gira nada; imagem escura. Recorde falso pelo Resolver. |
| 25 | Inkling 2 Mini (nuvem) | 2 | 14.0 | 16.5 | 10 | 2 | **42.5** | Giros 12 de 18; arraste 0 de 100. |

## Limites
- Testado só no Chrome, sem placa de vídeo (desenho por software); toque e celular foram simulados.
- Arraste medido em três posições da câmera, não em todas.
- Diferenças de 1 ou 2 pontos não separam dois modelos.
- Ficaram de fora os que não abrem ou não entregaram cubo (Tiel, Gemma, Qwen3.x, Nemotron, gpt-oss, Flint, Llama e outros) e a rodada extra do Inkling 2 com temperatura 0,7.
- O Nano do PC remoto recebeu as linhas exatas a mudar; os outros receberam só os defeitos.

## Entrega por custo
Soma a primeira versão e todas as correções. O sinal ~ marca custo estimado pelo preço de tabela, porque GPT e Gemini rodaram pela assinatura. No Haiku, conta só uma das duas primeiras rodadas.

### Funcionam
| Modelo | Nota | Correções | US$ | Minutos |
|---|---|---|---|---|
| Hy4.1 Flash | 91 | 0 | 0.05 | 17 |
| GPT-6.1 Terra | 87 | 0 | ~0.10 | 5 |
| Mistral 5 Nano (nuvem) | 89 | 1 | 0.20 | 20 |
| GPT-6.2 Sol | 94.5 | 0 | ~0.32 | 8 |
| DeepSeek 4.1 Flash | 95.5 | 3 | 0.37 | 132 |
| Claude Sonnet 5.6 | 95.5 | 0 | 0.77 | 7 |
| Gemini Helium | 93.5 | 1 | ~0.88 | 5 |
| GPT-6.3 Astra | 94.5 | 0 | ~0.98 | 7 |
| Gemini 4 Hydrogen | 92.5 | 1 | ~1.24 | 8 |
| Claude Opus 5.6 | 99 | 0 | 1.99 | 11 |
| Gemini 4 Neon | 92.5 | 1 | ~2.13 | 11 |
| Gemini 4 Carbon | 97 | 1 | ~5.88 | 33 |
| Claude Fable 5.2 | 99 | 0 | 10.38 | 43 |

### Gastaram e não ficaram prontos
| Modelo | Nota | Correções | US$ | Minutos |
|---|---|---|---|---|
| GPT-6 Luna | 49 | 3 | ~0.07 | 31 |
| Muse Glimmer 1.5 (nuvem) | 52.5 | 2 | 0.20 | 5 |
| Qwen4 35B (nuvem) | 47.5 | 2 | 0.24 | 40 |
| Inkling 2 Mini (nuvem) | 42.5 | 2 | 1.34 | 71 |
| Claude Haiku 5.5 | 72.7 | 2 | 1.67 | 54 |
| Ergo 1.0 | 80.5 | 1 | 2.04 | 23 |

Modelos locais: sem cobrança por token; energia elétrica não foi medida.

## Local e nuvem
Mesmo enunciado. Minutos somam todas as versões. Nos dois lados os modelos podiam testar o próprio cubo, menos onde indicado.

| Modelo | Nuvem: nota | Correções | Min | Local: nota | Correções | Min | Diferença |
|---|---|---|---|---|---|---|---|
| Mistral 5 Nano | 89 | 1 | 20 | 85 (RTX 2070 (i7-11700K)) | 2 | 93 | nuvem +4, empate técnico |
| Qwen4 35B | 47,5 | 2 | 40 | 75 (RTX 2070 (i7-11700K)) | 2 | 88 | local +27,5 |
| Qwen4 35B | 47,5 | 2 | 40 | 76,4 (PC remoto) | 2 | 239 | local +28,9 |
| Inkling 2 Mini | 42,5 | 2 | 71 | sem arquivo (RTX 2070 (i7-11700K)) | 0 | 120 | nuvem |

Sem ferramentas, local: Nano 81 (com as linhas exatas da correção) e Qwen4 62. Falharam nos dois lados: Qwen3.6 35B, Nemotron 3.5, Flint e gpt-oss-20b (local sem ferramentas).

Cuidados: uma série por modelo; na nuvem o limite era 40 min por versão, e local 90 a 120; a precisão usada pelos provedores da nuvem não é conhecida; locais usam versões compactadas (Nano 2 bits, Qwen4 4 bits).

## Conclusões
- Mais barato que funciona: Hy4.1 (US$ 0,05, sem correção). Melhor equilíbrio: Sol (~US$ 0,32); o Sonnet fica um ponto acima por US$ 0,77.
- O Opus empatou com o Fable por cerca de um quinto do preço (quem avalia é o Opus).
- Nano: único local que entregou um cubo realmente jogável, quase 5 vezes mais lento que na nuvem. O Nano da nuvem custou US$ 0,20, então economia não é o maior motivo para rodar local neste caso.
- Qwen4: melhor local que na nuvem, mas ainda erra parte dos arrastes. Com uma série só, a diferença pode ser em parte sorte.
- Modelos menores melhoram com a lista de defeitos e podendo testar, mas não todos: Tiel, Ornith e Inkling 2 não passaram nem assim.

## Correção de 01/01/2027, depois da comparação
O meu primeiro teste de recorde lia o resultado antes de a animação do Resolver terminar. Refeito com espera maior, o Nano com ferramentas, o Inkling 2 da nuvem e o Ornith também gravam recorde falso. Nano passou de 86 para 85 e Inkling 2 de 43,5 para 42,5; no Ornith o desconto já existia. Nenhuma posição mudou. Comparação com os outros dois pareceres: `../parecer-independente/COMPARATIVO.md`.

Também descobri depois que o Resolver falha após dois embaralhamentos seguidos em cinco cubos: Ergo, Hy4.1, Luna, Muse e Inkling 2 da nuvem. As notas não mudaram. Detalhes no parecer unificado: `../parecer-unificado/PARECER-UNIFICADO.md`.
