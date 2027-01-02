# Cubo mágico 3D

Cada modelo recebeu o [mesmo pedido](PEDIDO-NUVEM.md): um cubo mágico 3D jogável, em um único HTML, sem bibliotecas. Para ver um cubo, baixe o arquivo `.html` e abra no navegador.

**Comece pelo [parecer unificado](parecer-unificado/PARECER-UNIFICADO.md)**, redigido pelo Claude Opus 5.6 e revisado pelo Codex. Ele junta três avaliações, que continuam separadas:

- [Claude Opus 5.6](analise-opus/ANALISE-DO-OPUS.md): 25 cubos, com custo e comparação entre local e nuvem.
- [Astra](parecer-astra/Qualidade.html): 147 versões. Os links foram trocados para os arquivos deste repositório.
- [Codex](parecer-independente/relatorio.html): 161 conteúdos, com [medições](parecer-independente/dados.csv) e [comparativo entre as três](parecer-independente/COMPARATIVO.md).

Opus e Astra avaliaram conjuntos que incluem cubos deles próprios. Os arquivos `.html` abrem depois de baixados.

## Arquivos

- [Galeria com filtro](https://valmorbida4-eng.github.io/testes-modelos-locais/cubos.html): gerada por `gerar-pagina.js` a partir das medições e do modelo `pagina-modelo.html`.
- [Registro dos testes](RESULTADO.md) e [do PC remoto](pc-remoto/RESULTADO-pedido-unico.md): diário, rodada a rodada. Cita arquivos de apoio que não foram incluídos.
- `RODADAS.html`: quadro das rodadas até 31/12/2026, sem os testes locais com ferramentas.
- `Models-Cloud/`: cubos da nuvem. `Models-Ferramentas/`: cubos locais em que o modelo podia testar o próprio trabalho. `rtx-2070-i7-11700k/` e `pc-remoto/`: cubos locais em resposta única, em duas máquinas com RTX 2070.
- O sufixo `-v2`, `-v3` indica a versão depois de cada correção.

O diário registra o que se sabia em cada data. Em caso de diferença, vale o parecer unificado.

Os verificadores e os estados de referência são públicos: servem para conferir as notas, não como teste secreto.
