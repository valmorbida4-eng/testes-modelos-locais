# Cubo 3D • Comparação das avaliações

**Opus 5.6 é a escolha com maior consenso.** Ficou em segundo no meu parecer, empatou com Fable na maior nota do Claude e foi o único a atingir 100 no Astra. Mantenho Fable como minha preferência técnica pela sombra, pelos diagnósticos e pelo acesso à sequência sorteada. Para recomendar um único arquivo a outra pessoa, escolheria [Opus](../Models-Cloud/claude-opus-5-6/cubo-magico.html).

## Onde coincidem

- Os três rankings incluem Opus, Fable, Sonnet, Astra e Carbon v2 entre os seis primeiros, contando o empate de Fable e Hy4.1. O PDF confirma os testes de arraste dessas entregas. Carbon precisou de uma correção. Os outros quatro já funcionaram na primeira entrega.
- Opus, Sonnet e Astra ficam entre os quatro primeiros tanto no meu parecer quanto no Astra. O Claude também deu aos três 50/50 em funcionamento. A diferença está no acabamento, no atendimento aos detalhes do pedido e nos extras.
- O relatório de rodadas e o ranking Astra compartilham medições de arraste. A repetição dos mesmos números não representa duas validações independentes.

## Por que a ordem muda

| Entrega | Meu parecer | Claude local | Astra no Drive | O que explica a diferença |
|---|---:|---:|---:|---|
| Fable | 1º | 99 | 91 | Astra deu 10/15 em movimento. Houve mudança nos oito intervalos, mas o quadro final não coincidiu com a referência visual da API. A câmera também pode alterar pixels. Os dois testes de arraste deram 108/108 e a inversa passou. Não há evidência suficiente para atribuir a diferença a um giro lógico errado. |
| Opus | 2º | 99 | 100 | Ajuda, pares de comandos, adaptação móvel e sombra receberam avaliação forte. No PDF, levou 10,6 min e custou US$ 1,99, contra 43,4 min e US$ 10,38 do Fable. |
| Sonnet | 3º | 95,5 | 94 | Bom consenso. A tela estreita após zoom custou dois pontos no Astra. No PDF, saiu por US$ 0,77 em sete minutos. |
| GPT-6.3 Astra | 4º | 94,5 | 95 | O Astra valorizou a organização e o zoom por botões. Claude apontou sombra simples. Observei pouco contraste no branco. O HTML ocupa 16.629 bytes. |
| Carbon v2 | 5º | 97 | 93 | Claude o colocou em terceiro pela adaptação ao celular. Eu e Astra observamos a escala pequena no computador. A primeira versão errou camadas centrais, apesar de ter passado nos meus quatro gestos externos. |
| Neon v2 | 6º | 92,5 | 90 | Priorizei iluminação e atalhos. Astra deu 5/10 no celular após zoom. A margem já era pequena na minha captura inicial. |
| Hy4.1 | Fora dos seis | 91 | 91 | Empata com Fable no Astra, com 15/15 em movimento e 5/10 na tela estreita. Minha captura também mostra corte lateral. |
| DeepSeek v4 | Fora dos seis | 95,5 | 90 | Os três detectaram recorde após Resolver. Claude descontou um ponto em funcionamento e Astra três em partida. Dei mais peso a esse defeito. O PDF registra uma quarta rodada excepcional. |

## O que eu revisaria depois do confronto

**Nano 95B com ferramentas continua como minha escolha local.** Claude avaliou a v3 em 86 e também a escolheu. Eu havia empatado v2 e v3. A bateria dele acrescenta que a câmera não desce o suficiente para mostrar a face amarela. Na minha sessão, Resolver gravou a chave de melhor tempo. O ranking Astra de dezembro não inclui esse lote. O Nano v5 de 82,93 é outro arquivo, produzido no PC remoto com orientação específica.

**Reveria o segundo lugar local do Qwen4 arch v7 se a prioridade for jogar.** Astra deu 84,67 contra 82,93 do Nano remoto v5. Mas o Qwen caiu de 108/108 para 60/108 embaralhado, enquanto o Nano fez 100/100 embaralhado. Meu gesto após orbitar falhou no Qwen. No Nano v5, só um dos quatro gestos iniciais coincidiu no meu teste. Daria mais peso à bateria ampla e colocaria o Nano remoto à frente para uso, com a ressalva de que recebeu correções dirigidas. Claude não incluiu o arch v7 nas 25 entregas.

**Meus testes pontuais também podem subestimar ou superestimar o arraste.** Terra acertou 3/4 comigo e 100/100 nos dois cenários publicados. O Nano de nuvem passou nos meus sete gestos, mas Claude encontrou 18 erros em 104 tentativas com a câmera por baixo. O Ergo v2 acertou meus quatro externos e divergiu nos dois centrais, consistente com os 64/100 do relatório. Para concluir sobre qualquer ângulo, prefiro as baterias mais amplas.

**Qwen4 da RTX 2070 (i7-11700K) é o caso mais claro de falso positivo com o cubo resolvido.** A versão 3 passou nos 21 estados da minha API e nos 108 arrastes iniciais do outro teste. Embaralhada, caiu para 28/108 e 32/108. O registro local atribui o erro à mistura entre a orientação da peça e a do cubo. É diferente do Poly v3 com ferramentas, que também teve corte no celular e recorde assistido.

## Fontes, escopo e limites

- [Meu relatório](relatorio.html) e [medições](dados.csv) cobrem 208 caminhos e 161 conteúdos distintos. A seleção geral foi qualitativa. A amostra de gestos varia por arquivo.
- [Astra no Drive, Qualidade.html](../parecer-astra/Qualidade.html) reúne 147 versões de 218 arquivos em 31/12/2026. Usa 25 pontos de funcionalidade, 10 de partida, 15 de arraste, 20 de visual, 10 de tela estreita após zoom, 15 de movimento e 5 de extras. Usei a nota de qualidade demonstrada. Medições ausentes podem reduzir o total.
- PDF do Drive, resultados e fotos (PDF não incluído) registra as rodadas de 31/12. Conferi também [RESULTADO.md](../RESULTADO.md), sobretudo a retificação do arraste embaralhado. O PDF não identifica claramente o autor nem atribui uma classificação geral. Não encontrei no Drive outro parecer assinado pelo Claude.
- [Claude Opus, análise assinada local](../analise-opus/ANALISE-DO-OPUS.md) e [ranking local](../analise-opus/notas.csv) são a mesma avaliação de 01/01/2027. Claude considerou a última versão de 25 entradas, com 50 pontos de funcionamento, 25 de atendimento ao pedido, 20 de aparência e 5 de extras. O autor declarou ter avaliado também o próprio cubo. A análise identifica o ranking anterior como sendo do Astra.

Não calculei média entre escalas diferentes. Cruzei os caminhos da lista local com os arquivos e cópias agrupados no Astra. Há 21 correspondências de caminho entre 25 entradas, sem verificação de identidade binária no Drive. Os traços indicam ausência de posição publicada ou medição, nunca nota zero.

## Cruzamento das 25 entradas locais

| Modelo | Meu top 6 | Ordem Claude | Nota Claude | Nota Astra | Inicial Astra | Embaralhado Astra |
|---|---:|---:|---:|---:|---:|---:|
| [Claude Fable 5.2](../Models-Cloud/claude-fable-5-2/cubo-magico.html) | 1 | 1 | 99.0 | 91 | 108/108 | 108/108 |
| [Claude Opus 5.6](../Models-Cloud/claude-opus-5-6/cubo-magico.html) | 2 | 2 | 99.0 | 100 | 108/108 | 108/108 |
| [Gemini 4 Carbon](../Models-Cloud/gemini-4-carbon-medium-v2/index.html) | 5 | 3 | 97.0 | 93 | 108/108 | 108/108 |
| [Claude Sonnet 5.6](../Models-Cloud/claude-sonnet-5-6/cubo-magico.html) | 3 | 4 | 95.5 | 94 | 108/108 | 108/108 |
| [DeepSeek 4.1 Flash](../Models-Cloud/deepseek-v4.1-flash-1214-v4/index.html) | — | 5 | 95.5 | 90 | 108/108 | 108/108 |
| [GPT-6.3 Astra](../Models-Cloud/gpt-6.3-astra/cubo.html) | 4 | 6 | 94.5 | 95 | 108/108 | 108/108 |
| [GPT-6.2 Sol](../Models-Cloud/gpt-6.2-sol/cubo.html) | — | 7 | 94.5 | 90 | 108/108 | 108/108 |
| [Gemini Helium](../Models-Cloud/gemini-helium-medium-v2/index.html) | — | 8 | 93.5 | 90 | 108/108 | 108/108 |
| [Gemini 4 Neon](../Models-Cloud/gemini-4-neon-medium-v2/cubo-magico.html) | 6 | 9 | 92.5 | 90 | 108/108 | 108/108 |
| [Gemini 4 Hydrogen](../Models-Cloud/gemini-4-hydrogen-medium-v2/cubo-magico.html) | — | 10 | 92.5 | 90 | 108/108 | 108/108 |
| [Hy4.1 Flash](../Models-Cloud/hy4.1-flash/cubo-magico-3d.html) | — | 11 | 91.0 | 91 | 108/108 | 108/108 |
| [Mistral 5 Nano (nuvem)](../Models-Cloud/mistral-5-nano-v2/index.html) | — | 12 | 89.0 | 90 | 108/108 | 108/108 |
| [GPT-6.1 Terra](../Models-Cloud/gpt-6.1-terra/index.html) | — | 13 | 87.0 | 85 | 100/100 | 100/100 |
| [Mistral 5 Nano (RTX 2070, com ferramentas)](../Models-Ferramentas/nano-95b-256k-v3/index.html) | — | 14 | 86.0 | — | — | — |
| [Mistral 5 Nano (PC remoto, resposta única)](../pc-remoto/nano-95b-v5.html) | — | 15 | 81.0 | 82.93 | 99/100 | 100/100 |
| [Ergo 1.0](../Models-Cloud/ergo-1.0-v2/cubo-magico.html) | — | 16 | 80.5 | 78.8 | 64/100 | — |
| [Qwen4 35B (PC remoto, com ferramentas)](../Models-Ferramentas/qwen4-35b-a3b-poly-v3/cubo-magico-3d.html) | — | 17 | 76.4 | — | — | — |
| [Qwen4 35B (RTX 2070, com ferramentas)](../Models-Ferramentas/qwen4-rtx-2070-i7-11700k-256k-v3/cubo-magico-3d.html) | — | 18 | 75.0 | — | — | — |
| [Claude Haiku 5.5](../Models-Cloud/claude-haiku-5-5-v3/cubo-magico.html) | — | 19 | 72.7 | 64.74 | 25/108 | — |
| [Qwen4 35B (RTX 2070, resposta única)](../rtx-2070-i7-11700k/qwen4-35b-v3.html) | — | 20 | 62.0 | 78.44 | 108/108 | 28/108 |
| [Muse Glimmer 1.5 (nuvem)](../Models-Cloud/muse-glimmer-1.5-v3/index.html) | — | 21 | 52.5 | 58 | 0/108 | — |
| [GPT-6 Luna](../Models-Cloud/gpt-6-luna-v4/cubo-magico.html) | — | 22 | 49.0 | 60 | 0/100 | — |
| [Qwen4 35B (nuvem)](../Models-Cloud/qwen4-35b-a3b-v3/cubo-magico.html) | — | 23 | 47.5 | 66 | 0/108 | — |
| [Ornith 1.5 (RTX 2070, com ferramentas)](../Models-Ferramentas/ornith-rtx-2070-i7-11700k-256k-v3/index.html) | — | 24 | 46.0 | — | — | — |
| [Inkling 2 Mini (nuvem)](../Models-Cloud/inkling-2-mini-v3/cubo-magic-3x3x3.html) | — | 25 | 43.5 | 58 | 0/100 | — |


---

# Comparação feita pelo Claude Opus 5.6 (01/01/2027)

Seção acrescentada a pedido do usuário; o texto acima não foi alterado. Comparo três avaliações: a minha ([ANALISE-DO-OPUS.md](../analise-opus/ANALISE-DO-OPUS.md)), a do Astra no Drive (`Qualidade.html`, notas lidas direto do arquivo) e o parecer local desta pasta. Só abri as outras duas depois de terminar a minha. Eu sou o autor de um dos cubos avaliados.

## Em resumo

Concordamos sobre quais cubos funcionam. Nos 21 arquivos que avaliei e que o Astra também pontuou, a ordem é muito parecida (correlação de postos 0,91). Entre os 13 que funcionam na nuvem, ela cai para 0,67: a diferença ali é de gosto e de peso, não de defeito.

Opus 5.6 é o único no 1º ou 2º lugar das três avaliações. Como sou eu quem compara, vale mais o voto dos outros dois: 1º no Astra e 2º no parecer local.

## Onde concordamos

- **Melhor grupo:** Opus, Sonnet, Astra, Fable e Carbon ficam entre os seis primeiros nas três, contando empates.
- **Arraste do grupo que funciona:** os 13 da nuvem acertam tudo na câmera inicial, com o cubo embaralhado.
- **Sem arraste utilizável:** Haiku, Luna, Muse, Qwen4 e Inkling 2 da nuvem. Ergo acerta só parte.
- **Melhor local:** Nano com ferramentas, na minha análise e no parecer local. O Astra não avaliou esse lote.
- **Celular:** Hy4.1, Neon, Hydrogen e Terra cortam o cubo em tela estreita.
- **DeepSeek:** muito bom, mas grava recorde ao usar Resolver.

## Onde divergimos, e o que conferi

| Ponto | Divergência | Conferência | Conclusão |
|---|---|---|---|
| Recorde do Nano com ferramentas | Eu disse que não gravava recorde falso; o parecer local disse que grava | Refiz com espera até o fim da animação: grava (8,4 s) | **Eu estava errado.** O mesmo vale para Inkling 2 da nuvem e Ornith. Corrigi a minha análise |
| Giro do Fable | Astra tirou 5 pontos porque o quadro final não bateu com o R da API; eu dei nota cheia | Comparei a área do cubo após R por tecla e após R pela API: 0% de diferença; parado por 3 s, também 0% | O giro está certo. O desconto parece vir do método, não do cubo |
| Terra, 3 de 4 no parecer local | O Astra registra 100/100; eu medi 72/72 e 32/32 em outras duas posições | Não repeti o gesto que falhou | Funciona; a falha provável é de ponto ou tolerância do gesto |
| Nano v5 do PC remoto, 1 de 4 no parecer local | O Astra registra 99/100 e 100/100; eu medi 108/108 e 64/64 em outras posições | Idem | Funciona. Recebeu as linhas exatas da correção |
| Qwen4 arch v7 | Astra: 84,67, acima do Nano v5; parecer local: 2º entre os locais; eu não tinha avaliado | Embaralhado: 60/108. Câmera virada: 36/108. Por baixo: 12/100. Partida e recorde certos | Não deve ficar acima do Nano v5. As faces D, L e B não respondem na câmera inicial |
| Qwen4 v3 da RTX 2070 (i7-11700K), resposta única | Astra 78,44; eu 62 | Astra registra 108/108 resolvido e 28/108 embaralhado | Fato igual, peso diferente: o arraste vale até 15 pontos no Astra e 25 na minha |
| Qwen4, Inkling 2 e Luna da nuvem | Astra dá de 11 a 18,5 pontos a mais que eu | Os três não acertam nenhum arraste | Também é peso. Para jogar arrastando, não servem |
| Sol e DeepSeek | 4,5 e 5,5 pontos a mais na minha | Astra avaliou o celular depois de ampliar o cubo; eu, na abertura | As duas medidas valem; a do Astra é mais exigente |
| Ergo | Astra e parecer local registram Resolver certo | No meu teste, não voltou ao resolvido depois de embaralhar e girar R; a solução por teclado falhou em 3 de 4 | **Em aberto.** Pode ser defeito do cubo ou do meu teste |

## Notas lado a lado

| Modelo | Opus | Astra | Parecer local |
|---|---:|---:|---|
| Claude Opus 5.6 | 99 | 100 | 2º |
| Claude Fable 5.2 | 99 | 91 | 1º |
| Gemini 4 Carbon | 97 | 93 | 5º |
| Claude Sonnet 5.6 | 95,5 | 94 | 3º |
| DeepSeek 4.1 Flash | 95,5 | 90 | perto dos finalistas |
| GPT-6.3 Astra | 94,5 | 95 | 4º |
| GPT-6.2 Sol | 94,5 | 90 | fora dos seis |
| Gemini Helium | 93,5 | 90 | fora dos seis |
| Gemini 4 Neon | 92,5 | 90 | 6º |
| Gemini 4 Hydrogen | 92,5 | 90 | fora dos seis |
| Hy4.1 Flash | 91 | 91 | fora dos seis |
| Mistral 5 Nano, nuvem | 89 | 90 | fora dos seis |
| GPT-6.1 Terra | 87 | 85 | fora dos seis |
| Nano com ferramentas, RTX 2070 (i7-11700K) | 85 | não avaliado | 1º entre os locais |
| Nano v5, PC remoto | 81 | 82,93 | sem posição |

## Recomendação conjunta

- **Um único cubo:** Opus ou Fable. O Opus tem mais apoio no conjunto e custou cerca de um quinto.
- **Por preço:** Sol (~US$ 0,32, estimado) ou Hy4.1 (US$ 0,05). Os dois cortam ou apertam o cubo no celular após ampliar. O Sonnet evita boa parte disso por US$ 0,77.
- **Local:** Nano com ferramentas, com duas ressalvas: recorde falso pelo Resolver e câmera que não mostra a face de baixo.

## Limites

As três escalas são diferentes, então não calculei média. A bateria de arraste na câmera inicial é a mesma na minha análise e na do Astra: não são duas confirmações. As três usaram navegador sem placa de vídeo e toque simulado. O autor do parecer local não está identificado no arquivo; por isso o chamo de "parecer local".

**Atualização do Opus, 01/01/2027:** o caso do Ergo, acima "em aberto", foi explicado. O Resolver funciona após um embaralhamento e falha após dois seguidos. Detalhes na nota final do [parecer unificado](../parecer-unificado/PARECER-UNIFICADO.md).
