# Componentes e comportamento

Escolha o componente pelo efeito esperado. “Publicar” conclui uma ação, “Relatórios” abre um destino e “Bloquear sites” muda uma configuração persistente. Eles podem compartilhar tipografia, acabamento e ícones, mas precisam de rótulos, semântica e feedback próprios. Os exemplos que acompanham o pacote podem ser abertos localmente. [Demonstração de componentes](../assets/web/componentes.html) · [Estilos dos componentes](../assets/web/componentes.css)

## Ações e ferramentas

| Situação | Forma e posição | Comportamento |
| --- | --- | --- |
| Próximo passo principal | Cápsula ciano com verbo específico. “Exportar vídeo” na barra do editor, “Enviar” junto ao campo de mensagem | O rótulo caracteriza o resultado. Quando depender de uma seleção, indique o requisito próximo ao controle |
| Ação complementar | Cápsula grafite ou botão de contorno. “Filtrar” junto à busca | Conte filtros ativos no rótulo ou no resumo. Dê acesso a “Limpar filtros” quando houver filtros aplicados |
| Ferramenta frequente | Botão compacto com ícone de linha. Agrupe cortar, dividir e remover pela função | Dê nome acessível e dica de ferramenta para ponteiro e teclado. Um atalho disponível pode aparecer junto do nome |
| Ação destrutiva | Verbo que nomeia o objeto, dentro do contexto onde ele está selecionado | Para remoção reversível, ofereça desfazer. Para perda importante, explique o que será apagado e peça confirmação proporcional |
| Navegação | Link com título do destino. A seleção pode ter fundo elevado, texto em destaque ou linha lateral | Em uma página atual, exponha esse estado à tecnologia assistiva, por exemplo com `aria-current="page"` |

No celular, uma ação frequente pode ficar em uma barra inferior com margem para a área segura. Dê ao último item rolável espaço para ficar totalmente visível acima da barra. Com o teclado virtual aberto, mantenha acessíveis o campo e a ação que o conclui. No PC, “Novo lançamento” pode ficar no cabeçalho do Financeiro. Na resposta de um chamado, a proximidade entre “Responder” e o texto digitado informa melhor o escopo da ação.

### Estados de interação

| Estado | Tratamento | Exemplo |
| --- | --- | --- |
| Repouso | Cor e forma do papel original | Botão ciano, controle secundário grafite |
| Ponteiro sobre o alvo | Mudança breve de superfície ou contorno | A linha da tabela destaca o produto que abriria |
| Pressionado | Pequena redução de luminosidade durante a ativação | O rótulo e a largura do botão ficam estáveis |
| Foco de teclado | Anel externo visível, 3 px com afastamento de 3 px no kit | O foco sobre um item selecionado continua distinguível da seleção |
| Seleção persistente | Fundo, marca ou sublinhado acompanhado de nome e estado programático | “Em andamento” ativo entre três estágios |
| Ocupado | Rótulo de progresso e proteção contra acionamento repetido | “Publicando…” ocupa o mesmo lugar de “Publicar”. Ao terminar, anuncie o resultado |
| Indisponível | Tratamento visual discreto e motivo quando ele ajuda a avançar | “Selecione um clipe para exportar”. Controles nativamente desativados ficam fora da sequência de tabulação |

O código usa 140 ms para transições curtas e reduz esse tempo a zero quando a pessoa solicita movimento reduzido. O estado final deve ser reconhecível pelo texto, forma ou posição mesmo com transição instantânea.

## Campos, busca e formulários

Use rótulo visível acima do campo quando a função precisar ser reconhecida depois da digitação. Texto de exemplo dentro do campo pode demonstrar o formato. Um campo de busca isolado com ícone de lupa ainda precisa de nome acessível. Distinga foco do campo e erro de validação. Associe o erro por identificador, use `aria-invalid` quando aplicável e preserve o valor para correção.

Em formulários longos, aproxime instruções do campo relevante e agrupe opções relacionadas sob uma legenda. Para um período, deixe claras as datas inicial e final e a possibilidade de corrigir uma seleção incompleta. Em pesquisa, mantenha termo e filtros visíveis quando não houver resultado. Em edição com salvamento automático, diferencie “Salvando…”, “Alterações salvas” e falha com possibilidade de tentar novamente. O indicador de sucesso deve refletir a confirmação real do salvamento.

## Abas, filtros e interruptores

Use abas para alternar painéis do mesmo contexto, links para destinos e filtros para restringir o conjunto exibido. Quando adotar o padrão ARIA de abas, implemente a relação entre aba e painel, seleção e movimentação por setas segundo a orientação. Com conteúdo que demora a carregar, a ativação manual preserva a navegação fluida entre títulos. [Padrão de abas do W3C](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)

Um interruptor comunica uma configuração binária, como “Bloquear aplicativos durante o foco”. O rótulo identifica a configuração em ambos os estados. O botão deslizante muda de posição e o estado é lido por tecnologia assistiva. Para tarefas concluídas ou opções independentes, uma caixa de seleção com texto associado permite marcar e desmarcar com teclado. Um bloqueio que depende de conexão com o dispositivo precisa distinguir **regra configurada**, **aplicação pendente** e **bloqueio ativo**.

## Listas, tabelas e quadros

- **Lista.** Faça o nome do objeto dominar a linha, seguido de um metadado que ajude a distingui-lo. Se houver uma ação contextual, dê a ela um alvo próprio. Evite embutir um segundo botão dentro de um botão que ocupa a linha inteira.
- **Tabela.** Use cabeçalhos de linha ou coluna conforme o dado. Alinhe quantidades e valores à direita. Se a tabela ordenar, um botão no cabeçalho ativa a ordenação e a coluna informa a direção. Em tela estreita, preserve a relação entre rótulo e valor na representação compacta.
- **Quadro de tarefas.** Use coluna, contagem e ordem estável para comunicar a etapa. Além de arrastar cartões, ofereça uma ação como “Mover para…”. Após a mudança, atualize totais e posição do item e anuncie o resultado. [Quadro aprovado](imagens/pc-projetos.png)
- **Histórico.** Hora, autor e evento formam uma unidade textual. A linha vertical pode ser decorativa. Indique a data quando os registros atravessarem a meia-noite e a ordem quando houver risco de interpretação ambígua.

## Gráficos e mídia

Em séries financeiras, combine legenda e posição com cor. Deixe disponíveis o período, a unidade e o valor de cada série por texto ou tabela equivalente. Diferencie o realce de uma barra selecionada da cor que identifica a própria série. Ações acessíveis por teclado devem revelar a mesma informação oferecida ao passar o ponteiro.

No editor de vídeo, separe visualmente controle de transporte, régua, clipe selecionado e posição de reprodução. O cursor cruza as trilhas e tem um marcador com geometria identificável. Preserve a proporção da prévia e a legibilidade do código de tempo. Ofereça acesso à precisão de edição por campos ou controles além do arraste.

## Sobreposições e respostas do sistema

Um painel lateral não modal permite continuar trabalhando na área central. Um diálogo modal mantém a interação no diálogo, identifica o título e devolve o foco ao controle que o abriu quando esse controle ainda existe. Ofereça botão de fechar rotulado e trate Escape segundo a função do diálogo. Para listas de opções unidas a uma ação, posicione a superfície perto do acionador e acomode as bordas da janela. [Padrão de diálogos modais do W3C](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)

| Condição do conteúdo | Resposta útil |
| --- | --- |
| Primeiro uso | Nomeie o que aparecerá ali e ofereça a ação de criar, quando disponível |
| Nenhum resultado filtrado | Mostre o termo ou filtro em efeito e a ação de alterar ou limpar |
| Carregamento | Preserve a geometria que orienta a leitura e indique qual região está carregando |
| Falha recuperável | Diga o que falhou, mantenha o contexto e ofereça tentar novamente |
| Sem permissão | Identifique a operação afetada e o caminho disponível ao usuário |
| Sucesso | Atualize o objeto na tela e anuncie uma confirmação breve, sem deslocar o foco sem necessidade |

O comportamento de cada padrão deve funcionar com o mecanismo de interface já utilizado pelo produto. A demonstração cobre uma seleção dos componentes. Os gráficos, a edição de mídia e os fluxos de negócio desta referência especificam decisões para as respectivas implementações.
