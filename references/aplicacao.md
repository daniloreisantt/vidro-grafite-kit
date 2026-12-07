# Aplicação em um projeto

Comece pela tarefa, pelo dispositivo e pelas informações que precisam ficar visíveis ao mesmo tempo. Um sistema de reservas pode aproveitar a relação entre grade e detalhe da Agenda. Uma fila de aprovações pode usar a relação entre lista e item aberto de Chamados. O nome do produto é secundário nessa escolha.

## Incorporar o tema na web

Copie [tokens.css](../assets/web/tokens.css) e [componentes.css](../assets/web/componentes.css) para o diretório de estilos do projeto. Carregue os tokens primeiro. Aplique a classe `vg` ao ancestral comum dos componentes. Abaixo, os arquivos estão ao lado da página HTML.

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="componentes.css">

<main class="vg" lang="pt-BR">
  <section class="vg-glass" aria-labelledby="titulo-filtros">
    <h2 id="titulo-filtros">Filtrar pedidos</h2>
    <form action="/pedidos" method="get">
      <label for="cliente">Cliente</label>
      <input id="cliente" name="cliente" class="vg-input" type="search">
      <button class="vg-button vg-button--primary" type="submit">
        Aplicar filtros
      </button>
    </form>
  </section>
</main>
```

O exemplo supõe uma rota de consulta `/pedidos`. Ligue o formulário ao fluxo real do produto. Para experimentar controles localmente, abra a [demonstração de componentes](../assets/web/componentes.html).

### Se o projeto já tem componentes

1. Encontre o provedor de tema, as variáveis existentes e os controles que já implementam foco, validação e navegação.
2. Associe as cores pelo papel. O fundo da página usa `--vg-bg`, o campo usa uma superfície e o rótulo do botão primário usa `--vg-on-accent`. Uma borda decorativa e a borda que identifica um campo têm requisitos visuais diferentes.
3. Aplique o tema a uma rota representativa. Mantenha a lógica de confirmação, o estado selecionado e os atalhos que o usuário já conhece. Inclua no teste um rótulo longo em português e um campo com erro.
4. Compare a rota em duas larguras com a referência de tarefa mais próxima. Quando os mesmos ajustes atendem a várias rotas, mova-os para o componente compartilhado. Uma exceção de um editor pode ficar no próprio editor.

Em React, as classes entram em `className` e o rótulo usa `htmlFor`. Em Vue, use `class` e `:class` conforme o estado. Em ambos, a folha do tema pode atender aos componentes atuais. Um modal renderizado em um portal precisa de um ancestral `vg` no destino para herdar as variáveis. Se a aplicação já define cores globais em tokens, um adaptador local pode manter os dois vocabulários alinhados.

### Transpor para Android ou outro cliente nativo

Transfira os papéis para o sistema de tema da plataforma, como `surface`, `onSurface`, ação primária e conteúdo sobre ação primária. Converta espaçamento e alvo de toque para unidades lógicas da plataforma e tamanhos de texto para unidades que respeitem a escala do sistema. Valide com fonte ampliada e navegação por leitor de tela. A barra de status e o indicador de bateria da referência pertencem ao sistema operacional.

## Pedidos que acionam a skill

**Para um mockup**

> Use $vidro-grafite para desenhar uma imagem de uma central de reservas para PC. A pessoa precisa selecionar um horário, ver a capacidade restante e confirmar uma reserva. Use a Agenda como referência de organização e Chamados como referência do painel de detalhe.

**Para adaptar um sistema existente**

> Use $vidro-grafite na tela de pedidos deste projeto. Reaproveite a tabela, a busca e o formulário existentes. Em celular, priorize cliente, valor e situação e preserve o pedido selecionado ao abrir o detalhe.

**Para revisar**

> Compare a tela de relatórios com o padrão $vidro-grafite. Avalie a leitura dos valores, o foco de teclado, a seleção do período e o uso do ciano. Mostre os ajustes por componente.

## Como compor um briefing para outra IA

Inclua o fluxo, a largura de destino, as informações essenciais, o estado mostrado e a ação principal. Anexe o print do material e uma referência com estrutura próxima. Especifique em cada anexo o aspecto que ele representa. Isso permite que um produto novo tenha hierarquia e conteúdo próprios.

**Exemplo de especificação para imagem.** Tela web de conciliação de despesas em português, em formato horizontal. Mostrar uma transação pendente selecionada na coluna esquerda e, à direita, valores do extrato e do comprovante para comparação. A ação principal é “Confirmar vínculo”. Usar o painel de fila de Chamados para a organização, o Financeiro para alinhamento dos valores e o print Android para a superfície grafite desfocada. Preservar a nitidez dos números, dar cor à ação principal e identificar a diferença de valores por texto e ícone.

## Usar o pacote em outra máquina ou repositório

Extraia o ZIP antes de abrir o guia para que os caminhos relativos de imagens, exemplos e capítulos funcionem. A pasta `vidro-grafite` contém a skill inteira. Para uso pessoal no Codex, coloque essa pasta em `~/.agents/skills/`. Para disponibilizá-la junto de um projeto, a localização é `.agents/skills/` dentro desse repositório. Escolha um dos escopos para evitar entradas duplicadas. Para outro agente de desenvolvimento, forneça a pasta e indique a leitura de [SKILL.md](../SKILL.md). [Documentação de skills do Codex](https://developers.openai.com/codex/skills)

## Evoluir o padrão

Se faltar um componente, registre o fluxo que ele resolve, a anatomia, os estados, o comportamento em largura reduzida e um exemplo visual. Reutilize os papéis existentes. Quando um novo papel semântico for necessário, acrescente-o primeiro nos tokens e depois descreva em que contexto ele se aplica. Conferir o exemplo ao lado de uma tela operacional e de uma tela de leitura ajuda a detectar regras muito específicas para apenas um produto.
