teste cubo - 130k

Crie um cubo mágico 3x3x3 interativo em 3D real, em um único arquivo HTML completo, com CSS e JavaScript embutidos. Ele deve abrir com dois cliques no navegador, sem internet: não use bibliotecas (nem Three.js), CDN, fontes ou imagens externas.

MOTOR 3D
- Use WebGL puro em um canvas, com shaders, matrizes e geometria escritos por você. Não simule o 3D com CSS nem com desenho 2D.
- Câmera em perspectiva, teste de profundidade e suavização de bordas.
- Iluminação por pixel: luz ambiente, luz principal e brilho especular nos adesivos.
- Sombra suave do cubo em um piso discreto.
- 26 peças como malhas 3D separadas, com cantos e bordas chanfrados. Adesivos com leve relevo e cantos arredondados.
- Durante o giro de uma camada, as faces internas das peças devem aparecer em preto, sem buracos.
- Nitidez correta em telas de alta densidade e ajuste ao redimensionar a janela.
- Se o WebGL não estiver disponível, mostre uma mensagem clara.

CORES COM O CUBO RESOLVIDO
U (cima) branco, D (baixo) amarelo, F (frente) verde, B (trás) azul, R (direita) vermelho, L (esquerda) laranja.

INTERAÇÃO
- Arrastar fora do cubo, com mouse ou toque, gira a câmera com inércia. A roda do mouse ou o gesto de pinça aproxima e afasta.
- Arrastar um adesivo gira a camada correspondente, na direção do arraste, em qualquer posição da câmera. Descubra o adesivo tocado por raio 3D (raycasting).
- Botões e teclado para U, D, L, R, F e B. Shift + tecla faz o giro inverso.
- Cada giro é animado com aceleração suave (cerca de 250 ms). Giros pedidos durante uma animação entram em fila, sem se perder.

FUNÇÕES
- Embaralhar: 25 movimentos aleatórios, sem repetir a mesma face em sequência.
- Desfazer, refazer, reiniciar e centralizar a câmera.
- Resolver: volta ao estado resolvido com animação. Pode inverter o histórico de movimentos.
- Cronômetro: começa no primeiro giro após embaralhar e para quando o cubo é resolvido.
- Contador de movimentos, melhor tempo salvo em localStorage e animação 3D de vitória.
- Interface moderna em português do Brasil, que funcione em computador e celular.

REGRAS DO CUBO
- Letra sozinha: 90 graus no sentido horário, olhando a face de frente. Com apóstrofo: anti-horário. Com 2: 180 graus.
- O estado lógico é a fonte da verdade e o desenho 3D sempre corresponde a ele. Depois de cada giro, elimine erros de arredondamento para as peças não desalinharem.

API OBRIGATÓRIA PARA TESTE
- window.cubo.reiniciar(): volta ao estado resolvido imediatamente.
- window.cubo.aplicar("R U R' U2"): aplica os movimentos imediatamente, sem animação.
- window.cubo.resolvido(): retorna true ou false.
- window.cubo.estado(): retorna 54 letras, na ordem das faces U, R, F, D, L, B. Cada face é lida da esquerda para a direita e de cima para baixo, no padrão Kociemba. Cada letra indica a face de origem do adesivo.

CONFIRA ANTES DE ENTREGAR
- Resolvido, estado() é: UUUUUUUUURRRRRRRRRFFFFFFFFFDDDDDDDDDLLLLLLLLLBBBBBBBBB
- Após um único R, estado() é: UUFUUFUUFRRRRRRRRRFFDFFDFFDDDBDDBDDBLLLLLLLLLUBBUBBUBB
- R U R' U' repetido 6 vezes volta ao estado resolvido.
- Os shaders compilam sem erros e as normais apontam para fora.

ENTREGA
Responda somente com o arquivo HTML completo em um único bloco de código. Não resuma, não omita partes e não deixe "TODO" nem trechos para eu completar.