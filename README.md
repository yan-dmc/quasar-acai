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

- Arraste o copo ou gire o seletor no canto inferior direito. Também é possível clicar nos nomes dos sabores e usar as setas esquerda e direita do teclado.
- Selecione **Personalizar** para editar o sabor da tela ou **Faça o seu** para começar só com açaí.
- O **Guia de tamanhos** abre o sabor atual no volume escolhido. Os tamanhos de 300, 500 e 700 ml são exemplos.
- Selecione **Ver combinação** para conferir e copiar o texto da receita. Se o navegador bloquear a cópia automática, o site exibe o texto para copiar manualmente.
- O site respeita a preferência do sistema de reduzir movimentos.

## Edição

| Arquivo ou pasta | Conteúdo |
| --- | --- |
| `index.html` | Estrutura da vitrine, menu ondulado e janelas |
| `css/estilo.css` | Fontes, cores, efeitos e ajustes de tela |
| `js/sabores.js` | Sabores, ingredientes, cores, dicas e volumes |
| `js/roda.js` | Posições, desfoque, gestos e animação do seletor |
| `js/montador.js` | Personalização do copo e cópia da receita |
| `assets/imagens/` | Imagens de produto, logotipos dos sabores e marca em WebP |
| `assets/fontes/` | Nunito, DM Sans e Caveat com as respectivas licenças |

Para incluir um sabor, siga a estrutura de um dos objetos em `js/sabores.js`. Use um identificador único sem acentos e adicione as imagens `identificador.webp` e `letra-identificador.webp` em `assets/imagens/`. Os nomes em `itens` precisam corresponder exatamente aos do objeto `complementos`.

## Teste rápido

1. Percorra os cinco sabores e confira se a roda volta ao início.
2. Abra o guia, selecione 700 ml e altere um ingrediente. Confira a receita e volte para editar.
3. Teste **Restaurar**, **Limpar ingredientes** e **Faça o seu**.
4. Confira a navegação em um celular e no desktop.

A demonstração roda no navegador e não recebe pedidos, pagamentos ou dados de clientes.
