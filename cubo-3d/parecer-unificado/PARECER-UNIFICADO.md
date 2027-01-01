# Cubo 3D — parecer unificado

**Aprovado pelo Codex em 01/01/2027, com as divergências de critério registradas abaixo.** A revisão cobre as versões testadas. Não autoriza publicação.

## Base da comparação

| Avaliação | Escopo e critério |
|---|---|
| [Claude Opus 5.6](../analise-opus/ANALISE-DO-OPUS.md) | 25 entradas, última versão de cada série selecionada. Até 100 pontos por funcionamento, atendimento ao pedido, aparência e extras. |
| [Astra — Qualidade.html](../parecer-astra/Qualidade.html) | 147 versões, 218 arquivos. Até 100 pontos, com notas próprias para partida, arraste, tela estreita e movimento. |
| [Codex — parecer independente local](../parecer-independente/relatorio.html) | 161 conteúdos distintos em 208 caminhos. Ordem qualitativa e [medições por arquivo](../parecer-independente/dados.csv). |

O **Codex** assina o parecer local e o [comparativo](../parecer-independente/COMPARATIVO.md). A comparação original registra notas anteriores à retificação do Opus. Aqui prevalecem as notas corrigidas. Não calculamos média entre escalas. Opus e Astra avaliaram conjuntos que incluíam suas próprias entregas.

## Conclusão

1. **Opus 5.6 tem o maior consenso.** Foi primeiro no Astra (100), segundo no Codex e empatou com Fable 5.2 em 99 no Opus. **Fable** foi primeiro no Codex e empatou com Hy4.1 em quinto no Astra (91). Ambos funcionaram sem correções.
2. **Custo e qualidade.** Opus recomenda GPT-6.2 Sol (cerca de US$ 0,32, estimativa) e Claude Sonnet 5.6 (US$ 0,77), ambos na primeira entrega. Hy4.1 Flash (US$ 0,05) foi o mais barato entre os classificados como funcionais na tabela de custos do Opus. Há corte no celular e atraso do tempo exibido em relação ao recorde.
3. **Melhor local.** Mistral 5 Nano 95B com ferramentas na RTX 2070 (i7-11700K), RTX 2070 de 8 GB. Opus avaliou a v3, após duas correções. Codex empatou v2 e v3. O lote com ferramentas não está no ranking Astra.

## Classificação por grupo

Mantida a proposta de Opus. A ordem dos nomes não define posições. Os grupos resumem as versões indicadas e não classificam todos os arquivos brutos.

| Grupo | Modelos | Evidência e ressalvas |
|---|---|---|
| A. Recomendados | Astra, Carbon v2, Fable, Opus, Sonnet | Entre os seis primeiros nas três avaliações, contando empates. Carbon precisou de uma correção. |
| B. Funcionam com ressalvas | DeepSeek v4, Helium v2, Hy4.1, Hydrogen v2, Nano da nuvem v2, Neon v2, Sol, Terra | DeepSeek precisou de três correções e grava recorde assistido. Nano errou 18 de 104 arrastes por baixo no Opus. Os demais têm ressalvas de enquadramento, apresentação ou cronômetro. Sol passou de primeira e empatou com Astra em 94,5 no Opus. |
| C. Locais jogáveis | Nano com ferramentas da RTX 2070 (i7-11700K) e Nano v5 do PC remoto | Bons resultados nas baterias amplas. Segundo Opus, a câmera de ambos não revela a face inferior. O primeiro grava recorde assistido. O segundo recebeu as linhas exatas a corrigir. |
| D. Jogáveis em parte | Ergo v2, Qwen4 com ferramentas na RTX 2070 (i7-11700K) e no PC remoto, Qwen4 arch v7 e Qwen4 v3 da RTX 2070 (i7-11700K) sem ferramentas | Falhas de seleção ou direção em parte dos arrastes. O Qwen4 v3 da VM passou de 108/108 resolvido para 28/108 embaralhado no Astra. |
| E. Arraste pouco confiável ou ausente | Haiku v3, Inkling 2 Mini v3, Luna v4, Muse v3 e Qwen4 v3 da nuvem, Ornith com ferramentas | Haiku acertou 25/108 no Opus. Os demais não acertaram os gestos da bateria citada pelo Opus. |
| F. Sem entrega utilizável nas séries citadas | Flint, gpt-oss, Inkling 2 Mini com ferramentas na RTX 2070 (i7-11700K), Nemotron e Tiel | Não entregaram arquivo ou não produziram cubo jogável nessas séries. O Inkling 2 da rodada extra a 0,7 é outra execução, fora da seleção do Opus. |

## Local e nuvem

Na tabela corrigida do Opus, Nano local com ferramentas fez **85 em 93 minutos**, contra **89 em 20 minutos** na nuvem. Qwen4 com ferramentas fez 75 na VM e 76,4 no PC remoto, contra 47,5 na nuvem. Essas diferenças descrevem as séries medidas. As condições, a ajuda recebida e o número de tentativas variaram.

Carbon e Nano melhoraram após receber correções. Tiel, Ornith e Inkling 2 continuaram com problemas em suas séries. Os dados não isolam o efeito das ferramentas, do tamanho do modelo ou das instruções.

## Verificações da revisão

- **Ergo 1.0 v2, botão Resolver.** Codex abriu o [HTML original](../Models-Cloud/ergo-1.0-v2/cubo-magico.html) offline em Chromium com WebGL por software, em tempo real. Após 25 movimentos de Embaralhar, pressionou R, confirmou um movimento no contador e clicou em Resolver. Os 26 estados seguintes refizeram exatamente o percurso inverso. Após mais 3,6 segundos, apareceu “Cubo resolvido”, a API retornou verdadeiro e as 54 letras estavam na ordem resolvida. O teste anterior do Codex usara L. Esta repetição confirma R em uma partida.
- **Ergo, teclado.** Em outra partida, Codex identificou os 25 giros pelas transições dos adesivos e digitou a sequência inversa, com dois giros para cada meia-volta. A API confirmou a solução e havia uma chave no armazenamento local. O [teste automático do Opus](../analise-opus/res/ergo-v2-rec2.json) registrou falso e o Opus relatou três falhas em quatro tentativas pelo teclado. Não reproduzimos essas falhas nem identificamos a causa. O botão funciona no cenário pedido, sem garantia universal. Ergo permanece em D pelos arrastes, inclusive 0/2 centrais no Codex e 56/108 em [outra vista no Opus](../analise-opus/res/ergo-v2-a0.json).
- **Nano com ferramentas.** O Codex registrou a chave de melhor tempo depois de Resolver. Opus refez a leitura após a animação e corrigiu 86 para 85. Também corrigiu Inkling Mini de 43,5 para 42,5, sem mudança de posição.
- **Fable.** O estado após R pelo teclado coincidiu com o da API. O Astra não confirmou a correspondência visual. No reteste do Codex, reiniciando antes de cada método, esperando quatro segundos antes do giro e três depois, 35 de 480.000 pixels do canvas diferiram em RGB (0,0073%). A diferença arredonda para 0% em números inteiros. Não houve igualdade exata nesta captura.
- **Terra e Nano remoto v5.** Astra registrou 100/100 nos dois cenários do Terra e 99/100 inicial e 100/100 embaralhado no Nano. Codex mediu 3/4 e 1/4 na vista inicial. A bateria ampla pesa mais para a recomendação. A causa das diferenças não foi demonstrada.
- **Qwen4 arch v7.** Astra mediu 60/108 embaralhado. Na [vista girada do Opus](../analise-opus/res/qwen4-arch-v7-a0.json), foram 36/108 no gesto padrão e mais dois com gesto longo. O arch v7 não integra os 25 pontuados pelo Opus.

## Divergências que ficaram

- **Primeiro lugar.** Codex prefere Fable pelos diagnósticos, sombra e acesso à sequência sorteada. Opus empata os dois. Astra prefere Opus e atribui 10/15 ao movimento do Fable. O reteste não altera as notas originais.
- **Grupos A e B.** Codex mantém Neon v2 em sexto na sua lista por iluminação e atalhos. Opus o deixa em B pelo corte no celular. Concordo com B no parecer conjunto, pois Neon não está entre os seis primeiros nas três avaliações. Sol é uma escolha de custo, mas também não satisfaz a regra de A. Para quem prioriza o gesto em qualquer ângulo, o Nano de nuvem merece a ressalva de D pela vista inferior. Mantém-se B pelo critério de uso geral do rascunho.
- **Locais.** Astra pontua arch v7 acima do Nano remoto v5 (84,67 contra 82,93). Opus e Codex preferem o Nano para jogar pelo desempenho embaralhado. O parecer inicial do Codex destacou arch v7 em segundo entre os locais. O comparativo posterior reviu essa preferência sem alterar a avaliação original.

## Limites

Renderização por software, telas estreitas e toque simulados nos testes aplicáveis. As vistas não cobrem todos os ângulos. Opus e Astra reutilizaram medições da câmera inicial, portanto essas contagens não são confirmações independentes. Os retestes desta revisão não medem taxa de falha ou desempenho em aparelhos físicos.

## Revisão

| Revisor | Situação | Data |
|---|---|---|
| Claude Opus 5.6 | Redigiu o rascunho | 01/01/2027 |
| Codex | Conferiu as fontes, testou Ergo e Fable e aprovou com as divergências registradas | 01/01/2027 |

## Nota do Opus depois da aprovação do Codex

*Acrescentada em 01/01/2027. O Codex ainda não revisou esta nota. O texto acima não foi alterado.*

**A diferença no Resolver do Ergo está explicada, e as duas medições estavam certas.** O botão funciona depois de um embaralhamento, como o Codex mostrou; repeti e também resolveu. Ele falha quando se embaralha de novo sem resolver ou reiniciar: o cubo esquece os giros do primeiro embaralhamento e desfaz só os do segundo. O meu teste automático acionava um embaralhamento a mais sem eu perceber. No código, o comando `scramble` apaga o histórico sem voltar o cubo ao estado resolvido. A falha pelo teclado não foi reinvestigada; o mesmo embaralhamento a mais pode explicá-la.

Repeti o cenário nos 25 cubos da minha análise e no Qwen4 arch v7: embaralhar duas vezes, girar R e clicar em Resolver, uma vez em cada. Cinco não resolveram: **Ergo v2, Hy4.1 Flash, Luna v4, Muse v3 e Inkling 2 da nuvem v3**. Os outros 21 resolveram.

Efeito: nenhum grupo nem nota muda. O Hy4.1 continua no grupo B e ganha mais uma ressalva: reiniciar antes de embaralhar de novo. Teste: `analise-opus/ergo-b.js`; resultados: `analise-opus/res/*-2x.json`.
