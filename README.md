# Testes de modelos de IA locais

Comparação de modelos de linguagem rodando em computadores comuns, em placas alugadas, no Google Colab e, como referência, na nuvem. Testes de 26/11/2026 a 01/01/2027.

## Por onde começar

- [Resultados e rankings](BateriaTestes/resultados/README.md): conclusões, melhor modelo por máquina e índice de todas as pastas (testes até 29/12/2026).
- [Programação](BateriaTestes/resultados/PROGRAMACAO.md): notas dos modelos ajustados para código e dos originais.
- [Como testar uma máquina nova](BateriaTestes/GUIA-NOVA-MAQUINA.md): passo a passo com os scripts deste repositório.
- **[Abrir o site](https://valmorbida4-eng.github.io/testes-modelos-locais/)**: páginas de [resultados](https://valmorbida4-eng.github.io/testes-modelos-locais/resultados.html), com ranking, velocidade e melhor modelo por máquina, e de [cubos 3D](https://valmorbida4-eng.github.io/testes-modelos-locais/cubos.html), para jogar e filtrar quem passou. Para ver sem internet, baixe o repositório e abra `index.html`.
- [Cubo mágico 3D](cubo-3d/README.md): cada modelo criou um cubo 3D em um único arquivo HTML; há notas, custos e os próprios cubos para abrir no navegador.

## O que tem em cada pasta

| Pasta | Conteúdo |
|---|---|
| `BateriaTestes/` | Scripts das baterias e perguntas públicas |
| `BateriaTestes/resultados/` | Notas, velocidades e configurações por máquina |
| `cubo-3d/` | Teste do cubo 3D: pedido, cubos, avaliadores e notas |

## O que não está aqui

Os enunciados, gabaritos e respostas dos 5 testes difíceis e dos 4 de programação ficaram de fora, para continuarem servindo de teste. Deles há só as notas.

**As outras baterias não são secretas.** As perguntas, os verificadores e as respostas esperadas das baterias antigas já eram públicos no repositório do launcher e estão aqui para permitir conferir as notas. O pedido, os cubos e os verificadores do cubo 3D também estão abertos aqui. Um modelo treinado depois desta publicação pode já conhecê-los.

## Cuidados ao ler

- A maioria dos modelos fez poucas rodadas: diferença de 1 ou 2 acertos é empate.
- Velocidade depende da placa, da memória, do motor e do contexto. Compare só dentro do mesmo quadro.
- As notas de transporte e romaneios usados nos testes de imagem são fictícios.

Parte das configurações foi feita com o [llama-desktop-launcher](https://github.com/valmorbida4-eng/llama-desktop-launcher). Ao citar "branch `resultados-testes`", os textos se referem a ele.

Licença: [MIT](LICENSE), para os scripts e textos deste repositório.
