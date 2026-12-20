# quasar-acai

**40° Açaí** é uma landing page interativa para o portfólio da Quasar Studio. A loja é fictícia e o nome é provisório. A vitrine apresenta cinco sabores inspirados no Vale do Açu.

Tradicional, Linda Flor, Frutilândia, Sol a Pino e Piató têm cores, ilustrações e logotipos próprios.

## Executar

Clone o repositório e abra a pasta do projeto.

```sh
git clone https://github.com/yan-dmc/quasar-acai.git
cd quasar-acai
```

Abra `index.html` no navegador. O projeto usa HTML, CSS e JavaScript puros e funciona sem instalar pacotes ou compilar o código.

## Navegação

- Arraste os copos da vitrine ou gire o seletor no canto direito. Também dá para clicar nos nomes dos sabores e usar as setas do teclado.
- Toque na pilha de avaliações para ler o próximo comentário. Cada sabor tem três avaliações fictícias com nome, estrelas e texto, apenas para demonstração.
- A entrada da vitrine anima o cabeçalho, os produtos, o nome do sabor, a roda e as avaliações. O site respeita a preferência do dispositivo por movimento reduzido.
- **Faça o seu** abre a montagem com um copo vazio. O endereço direto termina em `#faca-o-seu`. Ao voltar à vitrine, a receita permanece disponível até recarregar a página ou selecionar outro sabor em **Personalizar**.
- **Personalizar** traz as camadas do sabor em destaque. Escolha entre 300, 500 e 700 ml na barra do montador.
- Toque em frutas, cremes, crocantes e caldas. Cada toque adiciona uma porção de açaí com o complemento escolhido. Repetir um ingrediente aumenta a quantidade. No celular, selecione o grupo na faixa abaixo do copo.
- Arraste o copo para girá-lo ou inclinar a câmera. Com o foco no copo, use as setas do teclado. Clique duas vezes ou pressione Home para voltar à posição inicial.
- Use **Desfazer** para retirar a última camada e **Esvaziar copo** para recomeçar. **Completar com açaí** preenche o volume livre com açaí puro.
- Quando o copo enche, a tampa transparente desce e encaixa na borda. **Ver combinação** exibe o copo tampado e a receita para edição ou cópia. Se o navegador bloquear a cópia automática, o texto fica disponível para selecionar e copiar manualmente.

Os tamanhos e volumes são ilustrativos. Nesta versão, o copo de 300 ml comporta quatro porções, o de 500 ml comporta cinco e o de 700 ml comporta sete.

## Edição

| Arquivo ou pasta | Conteúdo |
| --- | --- |
| `index.html` | Vitrine, menu ondulado, montagem e resumo |
| `css/estilo.css` | Estilos da vitrine e do resumo |
| `css/montagem.css` | Distribuição dos ingredientes, controles e animações |
| `js/sabores.js` | Sabores, avaliações fictícias, ingredientes e limites de porções |
| `js/roda.js` | Posições dos copos, desfoque, gestos e animação do seletor |
| `js/copo.js` | Modelo 3D em JavaScript, projeção em Canvas 2D, iluminação, camadas e tampa em forma de cúpula |
| `js/montador.js` | Navegação, interação com ingredientes, volume e resumo da receita |
| `assets/montagem/` | Título, ingredientes e texturas em WebP |
| `assets/imagens/` | Imagens de produto, logotipos dos sabores e marca |
| `assets/fontes/` | Nunito, DM Sans e Caveat com as respectivas licenças |

Para incluir um sabor, siga a estrutura dos objetos em `js/sabores.js`. Use um identificador único sem acentos e adicione `identificador.webp` e `letra-identificador.webp` em `assets/imagens/`. Os nomes em `itens` correspondem aos nomes completos em `grupos`. O arquivo `ingredientes.webp` organiza as imagens em quatro linhas e quatro colunas, com o açaí puro na última posição.

## Teste rápido

1. Passe pelos cinco sabores, alterne as avaliações e escolha **Personalizar**. Confira os ingredientes pré-selecionados.
2. Esvazie o copo, alterne categorias e selecione o mesmo ingrediente duas vezes. Confira a contagem.
3. Encha até o limite e verifique se o próximo clique preserva as porções. Tente mudar para um copo com menos espaço.
4. Confira o encaixe da tampa. Desfaça uma camada para reabrir o copo, complete com açaí e confira a tampa no resumo. Teste a edição e o retorno à vitrine.
5. Repita o fluxo no celular em pé e deitado, no tablet e no desktop. Com a redução de movimento ativa, a vitrine deve aparecer sem a animação inicial.

A demonstração roda no navegador e não recebe pedidos, pagamentos ou dados de clientes.
