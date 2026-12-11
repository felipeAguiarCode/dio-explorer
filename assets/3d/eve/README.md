# EVA da hero

Fonte: [Stylized Eve 3D Model](https://arnawdev.itch.io/stylized-eve-3d-model), de **ARNAW (ArnawDev)**. Modelo disponibilizado gratuitamente pelo autor, inspirado na EVA de *WALL·E*. A autoria do personagem pertence aos seus respectivos criadores.

`eve.glb` é uma adaptação do arquivo Blender disponibilizado pelo autor: malhas suavizadas e consolidadas, sem arma, planta ou armature; olhos azuis e orientação ajustada para a hero. O modelo contém seis malhas, texturas incorporadas e seis morph targets em cada olho, derivados das expressões originais do autor.

`../../hero/eve-poster.png` apresenta a EVA durante o carregamento. Ao abrir o arquivo HTML diretamente ou quando o 3D está indisponível, a página usa `../../hero/eve-gestos.webp`, com 96 quadros transparentes de aceno, leitura e giro renderizados do mesmo modelo. Os dois modos compartilham os controles de interação e pausa e respeitam a preferência por movimento reduzido.

O site articula cabeça e braços e combina 12 gestos com expressões, piscadas, direção do olhar e pausas variáveis. O diretor usa tempo virtual e um seed por visita, evita repetir os três gestos anteriores e pausa fora da tela ou com a aba oculta. Os hologramas de leitura/consulta e o toque são geometrias locais, sem texturas ou requisições adicionais.

A sequência começa com um aceno. Cabeça, olhos, expressão e braços respondem à posição e à proximidade do cursor; clicar, tocar ou pressionar Enter na EVA inicia outro gesto com transição suave. O botão de movimento permite pausar ou ativar explicitamente a animação quando o sistema prefere movimento reduzido. O enquadramento acompanha as poses para preservar braços e hologramas dentro da tela. Os módulos da animação e o GLB usam a mesma versão de URL para evitar misturar arquivos antigos do cache com os novos.
