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

// Cada fileira da imagem ingredientes.webp corresponde a um grupo.
// O nome completo é usado na receita. O curto aparece abaixo da imagem.
const grupos = [
  { nome: 'Frutas', itens: [
    ['Morango'], ['Banana'], ['Manga'], ['Acerola']
  ] },
  { nome: 'Cremes', itens: [
    ['Creme de leite em pó', 'Leite em pó'], ['Creme de cajá-umbu', 'Cajá-umbu'],
    ['Creme de coco', 'Coco'], ['Creme de avelã', 'Avelã']
  ] },
  { nome: 'Crocantes', itens: [
    ['Granola'], ['Biscoito em flor', 'Biscoito'], ['Cocada'], ['Castanha-de-caju', 'Castanha']
  ] },
  { nome: 'Caldas', itens: [
    ['Leite condensado'], ['Calda de morango', 'Morango'], ['Calda de chocolate', 'Chocolate']
  ] }
];

const ingredientes = grupos.flatMap((grupo, linha) => grupo.itens.map(([nome, curto], coluna) =>
  ({ nome, curto: curto || nome, imagem: linha * 4 + coluna, grupo: linha })));
const medidas = [300, 500, 700];
const porcoes = { 300: 4, 500: 5, 700: 7 };
