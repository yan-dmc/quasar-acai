// A ordem determina a posição na roda. Os depoimentos são fictícios.
const sabores = [
  {
    id: 'tradicional', nome: 'Tradicional',
    receita: 'Açaí com banana, morango, granola e leite condensado.',
    itens: ['Banana', 'Morango', 'Granola', 'Leite condensado'],
    avaliacoes: [
      { autor: 'Bia M.', nota: 5, texto: 'Tem morango até na última colherada!' },
      { autor: 'João R.', nota: 5, texto: 'A granola faz aquele croc que eu amo.' },
      { autor: 'Lia S.', nota: 4, texto: 'Só faltou mais um tiquinho de banana.' }
    ],
    cores: ['#ffa610', '#ffc315', '#ffda44', '#f4a209'], destaque: '#b7420b'
  },
  {
    id: 'linda-flor', nome: 'Linda Flor',
    receita: 'Açaí com banana, creme de leite em pó e biscoito em flor.',
    itens: ['Banana', 'Creme de leite em pó', 'Biscoito em flor'],
    avaliacoes: [
      { autor: 'Luana P.', nota: 5, texto: 'Guardei a florzinha pra comer no fim.' },
      { autor: 'Rafa A.', nota: 4, texto: 'Eu colocaria dois biscoitos desses!' },
      { autor: 'Iara F.', nota: 5, texto: 'Esse creme com banana é bom demais.' }
    ],
    cores: ['#ed7590', '#ff9fac', '#ffbcb6', '#ee8e96'], destaque: '#b51543'
  },
  {
    id: 'frutilandia', nome: 'Frutilândia',
    receita: 'Açaí com manga, banana, acerola e granola.',
    itens: ['Manga', 'Banana', 'Acerola', 'Granola'],
    avaliacoes: [
      { autor: 'Caio V.', nota: 5, texto: 'A manga tava doce que só!' },
      { autor: 'Nina L.', nota: 5, texto: 'Acerola me lembra o quintal de vó.' },
      { autor: 'Davi N.', nota: 4, texto: 'Gostei mais com uma dose de granola.' }
    ],
    cores: ['#99c737', '#d1e84e', '#fff176', '#d5de32'], destaque: '#bd202b'
  },
  {
    id: 'sol-a-pino', nome: 'Sol a Pino',
    receita: 'Açaí com creme de cajá-umbu e leite condensado.',
    itens: ['Creme de cajá-umbu', 'Leite condensado'],
    avaliacoes: [
      { autor: 'Lara D.', nota: 5, texto: 'Nesse calor, só um cajá bem gelado!' },
      { autor: 'Isa T.', nota: 5, texto: 'O azedinho do cajá me ganhou.' },
      { autor: 'Beto F.', nota: 4, texto: 'Pra mim, vai bem com menos calda.' }
    ],
    cores: ['#ff6948', '#ff8150', '#ffbe6a', '#ff7140'], destaque: '#b12615'
  },
  {
    id: 'piato', nome: 'Piató',
    receita: 'Açaí com creme de coco, cocada e castanha-de-caju.',
    itens: ['Creme de coco', 'Cocada', 'Castanha-de-caju'],
    avaliacoes: [
      { autor: 'Mari C.', nota: 5, texto: 'A cocada é igualzinha à da feira!' },
      { autor: 'Leo G.', nota: 4, texto: 'Gostei, mas queria mais castanha.' },
      { autor: 'Luna B.', nota: 5, texto: 'Vim pelo coco, voltei pela castanha.' }
    ],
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
