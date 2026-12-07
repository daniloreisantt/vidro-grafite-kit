---
name: vidro-grafite
description: Aplique ou revise o padrão Vidro Grafite em interfaces web e mobile, mockups e componentes. Use quando o projeto adotar este design system ou pedir o visual aprovado de vidro escuro, grafite e ações em ciano.
---

# Vidro Grafite

Traduza a tarefa principal em uma composição própria. Em atendimento, faz sentido ler fila e conversa lado a lado. Em edição de vídeo, a prévia e a linha do tempo precisam dividir o espaço. Use o painel escuro, a hierarquia tipográfica e o tratamento das ações para dar identidade aos dois.

## Escolha a referência

Consulte o [índice visual](references/galeria.md) e abra uma ou duas imagens do fluxo mais próximo. Para transformações entre tamanhos, prefira um par do mesmo produto. O [print de origem](references/imagens/referencia-android.jpeg) orienta a aparência do material e dos controles. Use termos, ícones e entidades próprios do produto em curso.

Pergunte à composição o que precisa ficar visível ao mesmo tempo. No desktop, reserve espaço para a tarefa principal antes de distribuir painéis auxiliares. No celular, decida qual parte merece a primeira vista e como voltar ao contexto. O [guia de layouts](references/layouts.md) mostra as decisões para nove produtos.

## Aplique conforme o pedido

- **Imagem ou proposta visual.** Produza a imagem no dispositivo e na proporção solicitados. Reutilize a referência do material, descreva o fluxo, a ação principal e os estados visíveis. Para uma série, varie as estruturas conforme as tarefas. Veja um briefing completo no [guia de aplicação](references/aplicacao.md).
- **Implementação.** Identifique a camada de tema e os componentes já usados no projeto. Mapeie os valores dos [tokens CSS](assets/web/tokens.css) por função. Aplique as decisões aos controles existentes, com nomes e comportamentos locais. Os [componentes em CSS](assets/web/componentes.css) e a [demonstração offline](assets/web/componentes.html) são referências executáveis para web.
- **Revisão.** Compare a tela com uma referência de função e tamanho semelhantes. Localize divergências no componente e no estado em que aparecem, descreva o impacto e indique a mudança verificável. Use o [roteiro de revisão](references/revisao.md) e siga o escopo de edição solicitado.

## Decisões que identificam a família

- Reserve o vidro grafite para uma superfície com papel claro, como navegação, ferramentas, contexto ou composição. Mantenha o texto nítido e uma superfície suficientemente opaca para leitura quando o desfoque estiver indisponível.
- Destaque a ação principal com ciano. Os [fundamentos](references/fundamentos.md) distinguem a cor do print da paleta de implementação. Na base de código, o botão ciano usa texto escuro para preservar o contraste. Identifique estado também por forma, texto ou ícone.
- Use pesos diferentes para título, ação e metadado, ícones de contorno de uma mesma família e espaçamento coerente com a densidade do fluxo. Listas simples podem viver diretamente sobre a superfície. Use agrupamentos quando ajudarem a ler relações reais.
- Preserve a semântica do conteúdo. A imagem do vídeo mantém suas cores, gráficos distinguem séries, alertas identificam a consequência e campos mantêm rótulos visíveis. Adapte foco, toque e leitura por teclado aos componentes do produto.

Consulte a [anatomia e os estados de componentes](references/componentes.md) antes de introduzir uma variante. Para navegar por todo o material em um navegador, abra o [guia visual](guia.html).
