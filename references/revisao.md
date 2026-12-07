# Revisão de uma tela

Escolha o mockup mais próximo pela tarefa e abra-o ao lado da implementação. Anote o cenário real da comparação, por exemplo, “encontrar um produto com saldo baixo e abrir seu detalhe”. A escala do PNG depende de como ele é exibido. Faça a comparação por hierarquia, densidade, proporção e comportamento. [Galeria](galeria.md)

## Fidelidade visual

| Pergunta | Evidência esperada | Correção frequente |
| --- | --- | --- |
| O usuário identifica a ação prioritária? | O verbo principal indica o resultado e o ciano chama a atenção para ele | Mudar ações auxiliares para grafite e aproximar a ação de seu objeto |
| O desfoque produz profundidade com texto nítido? | O fundo perde detalhes, o rótulo conserva arestas e contraste ao rolar | Aplicar o efeito na camada de fundo e aumentar a cobertura escura |
| Os grupos continuam legíveis com pouca cor? | Ordem, peso, rótulo, ícone ou posição identificam seleção e estado | Juntar texto a indicadores, aproximar pares e afastar seções |
| A organização responde à atividade? | Na documentação cabe uma linha confortável de texto. No editor de vídeo a régua coincide com clipes e áudio | Redimensionar a região de trabalho e recolher o painel menos usado |
| O tamanho dos controles corresponde à densidade? | Botões de criação têm presença. Ícones de ferramentas permanecem localizáveis. Listas permitem percorrer várias linhas | Ajustar o alvo de interação separadamente do tamanho do desenho |

## Contraste e interação

Os números abaixo são razões aproximadas entre pares opacos sRGB da paleta. Os cálculos de aceite devem usar a precisão integral. Com vidro, imagem, sobreposição ou estado ativo, avalie a cor composta realmente exibida nos fundos plausíveis. O contraste da página completa e a acessibilidade do produto exigem avaliação própria.

| Par de cores | Contraste aproximado | Uso adequado no kit |
| --- | --- | --- |
| Texto principal / fundo geral | 17,34:1 | Títulos, dados e corpo |
| Texto auxiliar / superfície elevada | 7,34:1 | Datas, ajuda e metadados |
| Tinta sobre ação / ciano | 7,80:1 | Texto e ícone do botão principal |
| Texto principal / ciano | 2,24:1 | Referência visual da captura. Na implementação, use a tinta sobre ação |
| Contorno interativo / superfície elevada | 4,14:1 | Limite de campo ou estado essencial |
| Divisão estrutural / superfície | 1,75:1 | Divisor decorativo entre grupos já identificáveis |

Como referência de nível AA, texto comum requer 4,5:1 e texto grande, 3:1. Para esse critério, texto grande começa em 18 pt regulares ou 14 pt em negrito, equivalentes a aproximadamente 24 ou 18,67 px CSS. Elementos gráficos indispensáveis à identificação de controles e estados requerem 3:1 contra as cores adjacentes aplicáveis. [Contraste de texto](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [Contraste não textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

1. **Só com teclado**, percorra o fluxo principal com Tab, Shift+Tab, Enter e Espaço conforme o controle. Confirme que o foco continua perceptível sobre itens já selecionados e que uma barra fixa não cobre o destino focado. No diálogo, confira retorno ao acionador após fechar. [Foco sem obstrução](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html)
2. **Com leitor de tela**, percorra o título da página, as regiões e seus controles. Verifique nome, função, estado de seleção, mensagem de erro e anúncio após salvar. Para um botão de ícone, o nome deve dizer o efeito de acioná-lo. “Filtrar produtos” informa mais que “Funil”.
3. **Com toque**, tente usar dois controles adjacentes sem acertar por engano o vizinho. O kit adota 44 px como alvo de controle independente. O critério WCAG 2.2 AA considera 24 × 24 px CSS ou as condições de espaçamento e exceções previstas no próprio critério. Em um quadro de tarefas, inclua um caminho para mover cartões sem arrastar. [Tamanho do alvo](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) · [Movimentos de arrastar](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html)
4. **Com preferências do usuário**, aplique movimento reduzido, desabilite o desfoque e confira o modo de alto contraste quando suportado. A aparência opaca deve permitir ler, localizar e acionar os mesmos controles. Deixe que os indicadores nativos de foco e seleção funcionem nas cores forçadas.

## Matriz de tamanhos e dados

Escolha larguras imediatamente abaixo e acima de cada mudança estrutural. Como amostra prática, confira uma janela de PC de 1440 px, uma intermediária de 900 px, um celular de 390 px e uma largura efetiva de 320 px CSS. No demonstrador, inclua a vizinhança de 48 e 68 rem. Em telas com rolagem vertical, verifique a reorganização do conteúdo a 320 px. Grades, trilhas e tabelas que exigem duas dimensões podem ter rolagem local com acesso aos controles. [Reorganização do conteúdo](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)

| Ensaio | Dados ou ação para reproduzir | Resultado a observar |
| --- | --- | --- |
| Nomes extensos | Use “Reunião de revisão de integrações e documentação técnica” | O texto quebra ou possui um detalhe acessível. A ação vizinha permanece utilizável |
| Valores extremos | Mostre “−R$ 1.234.567,89” e “0 un.” | Sinal, moeda, casas decimais e unidade continuam associados ao valor |
| Quantidade variável | Compare zero, um e cinquenta itens | A tela distingue primeiro uso, filtro vazio e lista populada. O último item pode receber foco |
| Tarefa interrompida | Abra detalhe, digite rascunho, alterne contexto e retorne | O texto, o objeto ao qual ele pertence e a posição de retorno permanecem coerentes |
| Mutação pendente | Simule atraso e falha ao publicar, enviar ou salvar | O acionamento repetido é tratado, os dados continuam recuperáveis e a confirmação reflete o resultado real |
| Superfície móvel | Role uma imagem clara por baixo da barra e abra o teclado | Texto, foco e ação de concluir permanecem visíveis sobre o fundo mais claro |
| Tamanho de texto | Amplie texto, aumente zoom e use uma janela baixa | Ações, mensagens e menus continuam alcançáveis sem recorte indevido |

## Evidência de revisão

Registre o fluxo exercitado, largura, modo de entrada e estado do componente. Para um desvio visual, anexe um recorte da implementação e cite o mockup de comparação. Para uma falha funcional, anote os passos, o resultado observado, o impacto e o resultado esperado.

Suponha que, ao navegar com Tab em 390 px, “Responder” cubra a última entrada do histórico do chamado. Registre o componente que cobre o item e quanto dele permanece visível. Reserve espaço de rolagem equivalente à área ocupada pelo compositor e repita o teste com o teclado virtual aberto.

A evidência pode ser uma captura, uma medição de contraste ou um percurso de teclado registrado, conforme a natureza do problema. Indique o que foi executado e marque como pendentes as verificações que ainda exigem dispositivo, leitor de tela ou dados reais.
