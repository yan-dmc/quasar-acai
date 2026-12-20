// A ordem abaixo determina a posição dos sabores na roda.
const sabores = [
  {
    id: 'tradicional', nome: 'Tradicional',
    receita: 'Açaí com banana, morango, granola e leite condensado.',
    itens: ['Banana', 'Morango', 'Granola', 'Leite condensado'],
    dica: 'Granola só na hora de servir!',
    cores: ['#ffa610', '#ffc315', '#ffda44', '#f4a209'], destaque: '#b7420b'
  },
  {
    id: 'linda-flor', nome: 'Linda Flor',
    receita: 'Açaí com banana, creme de leite em pó e biscoito em flor.',
    itens: ['Banana', 'Creme de leite em pó', 'Biscoito em flor'],
    dica: 'O biscoito vai por último!',
    cores: ['#ed7590', '#ff9fac', '#ffbcb6', '#ee8e96'], destaque: '#b51543'
  },
  {
    id: 'frutilandia', nome: 'Frutilândia',
    receita: 'Açaí com manga, banana, acerola e granola.',
    itens: ['Manga', 'Banana', 'Acerola', 'Granola'],
    dica: 'Pique a manga em cubinhos.',
    cores: ['#99c737', '#d1e84e', '#fff176', '#d5de32'], destaque: '#bd202b'
  },
  {
    id: 'sol-a-pino', nome: 'Sol a Pino',
    receita: 'Açaí com creme de cajá-umbu e leite condensado.',
    itens: ['Creme de cajá-umbu', 'Leite condensado'],
    dica: 'Uma camada de cada vez!',
    cores: ['#ff6948', '#ff8150', '#ffbe6a', '#ff7140'], destaque: '#b12615'
  },
  {
    id: 'piato', nome: 'Piató',
    receita: 'Açaí com creme de coco, cocada e castanha-de-caju.',
    itens: ['Creme de coco', 'Cocada', 'Castanha-de-caju'],
    dica: 'Castanha picada por cima!',
    cores: ['#36b8ac', '#70d6b8', '#b3ecc2', '#42c7b1'], destaque: '#00665d'
  }
];

const complementos = {
  'Frutas': {'Banana':'#ffe5a1', 'Morango':'#df2340', 'Manga':'#ffa50d', 'Acerola':'#ec4933'},
  'Cremes e cobertura': {'Creme de leite em pó':'#fff0cc', 'Creme de cajá-umbu':'#ff9c00', 'Creme de coco':'#fffaf2', 'Leite condensado':'#ffeeb2'},
  'Crocantes e doces': {'Granola':'#ab5422', 'Biscoito em flor':'#e99d42', 'Cocada':'#fff3db', 'Castanha-de-caju':'#ce7f32'}
};
const medidas = [300, 500, 700];
