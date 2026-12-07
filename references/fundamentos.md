# Fundamentos visuais

O print de origem mostra uma navegação sobre um fundo quase preto. À esquerda aparecem formas cinza largas e desfocadas. Letras e ícones permanecem nítidos. O botão azul separa a ação de criar dos controles de consulta. Nos mockups aprovados, a mesma combinação sustenta tanto uma conversa no celular quanto um editor de vídeo com dezenas de controles no PC. [Print de origem](imagens/referencia-android.jpeg) · [Galeria das aplicações](galeria.md)

As características visíveis orientam o desenho. Os valores numéricos abaixo são escolhas de implementação do **Vidro Grafite**. Um bitmap combina densidade de pixels, escala de exibição e composição de camadas. A fonte instalada, a opacidade de cada camada e o raio de desfoque originais permanecem indeterminados. Os valores canônicos desta implementação ficam em [tokens.css](../assets/web/tokens.css).

No JPEG de 751 × 1600 px, a cor mais frequente no interior amostrado do botão foi `#00B1FF` (x de 35 a 379, y de 1500 a 1574). Na amostra da região direita, foi `#0D0D0D` (x de 400 a 734, y de 80 a 1479). Essas medidas descrevem os pixels do arquivo recebido. A paleta do pacote estabelece `#00B2ED` para a ação e `#101112` para o fundo.

## Cor por função

| Papel | Token CSS | Valor | Onde aplicar |
| --- | --- | --- | --- |
| Fundo geral | `--vg-bg` | `#101112` | Área de trabalho, fundo da página |
| Superfície | `--vg-surface` | `#1B1D1F` | Painel de leitura, formulário e base opaca do vidro |
| Superfície elevada | `--vg-raised` | `#27292B` | Item selecionado, menu ou controle secundário |
| Texto principal | `--vg-text` | `#F5F5F5` | Títulos, nomes, valores, texto em superfície escura |
| Texto auxiliar | `--vg-muted` | `#B6B8BA` | Datas, unidades, descrição e ajuda |
| Ação e seleção | `--vg-accent` | `#00B2ED` | Ação principal, marcador de seleção ou posição atual |
| Texto sobre ação | `--vg-on-accent` | `#071116` | Rótulo e ícone em botão ciano |
| Divisão estrutural | `--vg-border` | `#424549` | Separar linhas, colunas e grupos já identificáveis |
| Limite interativo | `--vg-control-border` | `#85898D` | Contorno necessário para reconhecer campo ou controle |
| Foco de teclado | `--vg-focus` | `#80DFFF` | Anel externo no controle focado |

No original, o texto do botão é branco. Com a paleta proposta, o par texto principal/ciano fornece aproximadamente **2,24:1**. O botão em código usa tinta escura sobre ciano, com **7,80:1**. Quando um rótulo branco é importante para a composição, use o botão grafite. Um ponto de ciano junto de “Estoque baixo” reforça a leitura do estado já escrito. Para um erro de formulário, acrescente ícone e mensagem junto ao campo. [Critério de contraste de texto do W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Vidro e planos

1. Construa a área de trabalho sobre grafite opaco. Identifique o conteúdo que exige estabilidade visual, como texto longo, traços de um gráfico ou o vídeo em reprodução.
2. Escolha uma superfície que tenha motivo para se sobrepor ao contexto, como uma gaveta, painel de ferramentas ou barra inferior. Deixe que formas grandes e neutras do plano de trás produzam a variação tonal. Sobre um fundo liso, a aparência será naturalmente mais uniforme.
3. Aplique transparência e `backdrop-filter` apenas à superfície escolhida. O pacote usa grafite a 78% em `--vg-glass-fill` e desfoque de 20 px em `--vg-blur`. A tinta escura da camada contém os realces do fundo. O título, os ícones e o contorno de foco são pintados em primeiro plano.
4. Durante a rolagem, observe o momento em que o vidro cobre uma área clara. Se o texto perder definição, aumente a cobertura do grafite. Em ambientes sem desfoque ou com transparência reduzida, use a superfície opaca. O controle conserva a posição, o rótulo e a hierarquia.

Na documentação de sistemas, a árvore de páginas pode receber o vidro enquanto texto e código ficam em superfície estável. No editor de vídeo, reserve o efeito para navegação e ferramentas. Preserve a cor e a nitidez da prévia. Barras de áudio, fotos e amostras de cor pertencem ao conteúdo do usuário e podem usar cores próprias. [Documentação no PC](imagens/pc-documentacao-de-sistemas.png) · [Editor no PC](imagens/pc-editor-de-video.png)

## Tipografia e dados

Use **Roboto**, quando instalada, seguida de Segoe UI, system-ui e sans-serif. A pilha funciona localmente. Adote uma base relativa à preferência de tamanho do usuário. A tabela apresenta tamanho e altura de linha em pixels CSS equivalentes na base de 16 px.

| Papel | Tamanho / linha | Uso típico |
| --- | --- | --- |
| Legenda | 12 / 16 | Rótulo curto de eixo, unidade, marca de tempo |
| Auxiliar | 14 / 20 | Origem de um evento, data, código de produto |
| Corpo | 16 / 24 | Descrição, configuração e conteúdo de leitura |
| Seção | 20 / 28 | Agrupamento de controles ou título de painel |
| Título de página | 28 / 34 em tela estreita, 36 / 44 em ampla | Assunto principal da tela |

Use peso 400 no texto corrido, 500 para ênfase moderada e 700 em títulos e valores prioritários. Combine tamanho e espaço antes de aumentar o peso. Em uma tabela de valores, alinhe a coluna numérica à direita e use algarismos tabulares. Em uma cronometragem de vídeo, mantenha os algarismos com largura estável. Em documentação, limite a medida da coluna editorial a cerca de 60–75 caracteres, ajustando-a à fonte real. Um arquivo, código ou valor longo deve continuar acessível ao abrir o detalhe.

## Espaço e forma

Use a escala **4, 8, 12, 16, 24, 32 e 48 px**. Pares que se leem juntos ficam mais próximos do que grupos adjacentes. Comece com 4 px entre título de tarefa e metadado, 8 px entre ícone e rótulo, 16 px dentro de um grupo e 24–32 px entre seções. Ajuste à densidade do produto e preserve os alinhamentos.

Adote **12 px** de raio para controles retangulares, **20 px** para painéis destacados e **999 px** para cápsulas. Uma grade de calendário pode ter células retas dentro de um contêiner com cantos suaves. Fileiras de inventário compartilham o mesmo plano. Na ação principal, a cápsula ampla cria a continuidade com a referência. Em barras técnicas, agrupe ferramentas por função e use contornos discretos.

Ícones de linha usam uma família coerente, cantos arredondados e espessura óptica constante. Para um ícone de 24 px, comece com traço de 2 px e ajuste o desenho ao tamanho final. Alinhe o centro óptico com o texto. Amplie a área de clique ou toque por meio do controle que envolve o desenho. Na web móvel, o pacote adota 44 px de altura mínima para controles. Em Android nativo, mapeie tipografia a unidades escaláveis, espaçamento a unidades independentes de densidade e use alvos adequados à plataforma.

## Leitura da composição

Reduza a tela até a dimensão de uma miniatura. Deve ser possível localizar a área de trabalho principal e sua ação prioritária pelo contraste entre massas. Volte ao tamanho real e procure um objeto, seu estado e a ação seguinte. Se o ciano disputar atenção com todos os títulos, conserve-o na ação e nos poucos indicadores que realmente informam a tarefa. [Componentes](componentes.md) · [Revisão de uma implementação](revisao.md)
