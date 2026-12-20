(() => {
  const el = id => document.getElementById(id);
  const painel = el('painel');
  const cores = Object.assign({}, ...Object.values(complementos));
  const copo = el('copo');
  const itens = new Set();
  let inicio = [], tamanho = 500, tamanhoInicial, base, mensagem = '';

  function mostrar(id, titulo) {
    for (const nome of ['guia', 'montador', 'resultado']) el(nome).hidden = nome !== id;
    el('titulo-painel').textContent = titulo;
    if (!painel.open) painel.showModal();
    painel.scrollTop = 0;
    painel.querySelector('.fechar').focus({preventScroll:true});
  }

  function atualizar() {
    const n = itens.size;
    el('quantidade').textContent = tamanho + ' ml · ' + (n ? n + (n > 1 ? ' complementos' : ' complemento') : 'Só açaí');
    el('limpar').disabled = !n;
    copo.style.setProperty('--escala',Math.cbrt(tamanho/700));
    const camadas = copo.querySelector('.recheio');
    camadas.replaceChildren();
    for (const item of itens) {
      const faixa = document.createElement('i');
      faixa.style.background = cores[item];
      camadas.append(faixa);
    }
    painel.querySelectorAll('[name="ml"]').forEach(i => i.checked = +i.value === tamanho);
    painel.querySelectorAll('[name="extra"]').forEach(i => i.checked = itens.has(i.value));
  }

  function restaurar() {
    tamanho = tamanhoInicial;
    itens.clear();
    for (const item of inicio) itens.add(item);
    atualizar();
  }

  function montar(personalizar, ml = 500) {
    const sabor = sabores[+el('cena').dataset.sabor];
    tamanhoInicial = ml;
    base = personalizar ? sabor.nome : 'Do seu jeito';
    inicio = personalizar ? sabor.itens : [];
    el('nome-base').textContent = base;
    restaurar();
    mostrar('montador',personalizar ? 'Personalizar' : 'Faça o seu');
  }

  function opcao(pai, grupo, valor, nome, cor) {
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.name = grupo;
    input.value = valor;
    input.type = grupo === 'ml' ? 'radio' : 'checkbox';
    const span = document.createElement('span');
    span.textContent = nome;
    if (cor) span.style.setProperty('--amostra', cor);
    label.append(input,span);
    pai.append(label);
    input.onchange = () => {
      if (grupo === 'ml') tamanho = +valor;
      else if (input.checked) itens.add(valor);
      else itens.delete(valor);
      atualizar();
    };
  }

  for (const ml of medidas) {
    opcao(el('tamanhos'),'ml',ml,ml+' ml');
    const button = document.createElement('button');
    button.type = 'button';
    const mini = copo.cloneNode(true);
    mini.removeAttribute('id');
    mini.style.setProperty('--escala',Math.cbrt(ml/700));
    button.append(mini, ml+' ml');
    button.onclick = () => montar(true,ml);
    el('comparar').append(button);
  }

  for (const [grupo, opcoes] of Object.entries(complementos)) {
    const campo = document.createElement('fieldset');
    const titulo = document.createElement('legend');
    titulo.textContent = grupo;
    const lista = document.createElement('div');
    lista.className = 'itens';
    for (const [nome, cor] of Object.entries(opcoes)) opcao(lista,'extra',nome,nome,cor);
    campo.append(titulo,lista);
    el('ingredientes').append(campo);
  }

  document.querySelectorAll('[data-abrir]').forEach(botao => {
    botao.onclick = () => {
      if (botao.dataset.abrir === 'guia') mostrar('guia','Guia de tamanhos');
      else montar(botao.dataset.abrir === 'personalizar');
    };
  });
  el('limpar').onclick = () => { itens.clear(); atualizar(); };
  el('restaurar').onclick = restaurar;
  el('concluir').onclick = () => {
    const novo = copo.cloneNode(true);
    novo.id = 'copo-final';
    el('copo-final').replaceWith(novo);
    const nomes = [...itens];
    const lista = new Intl.ListFormat('pt-BR').format(nomes.map(n => n.toLocaleLowerCase('pt-BR')));
    mensagem = 'Açaí de ' + tamanho + ' ml' + (lista ? ' com '+lista : ' sem complementos') + '.';
    el('medida-final').textContent = 'Açaí de ' + tamanho + ' ml';
    el('lista-final').textContent = lista ? lista[0].toUpperCase()+lista.slice(1)+'.' : 'Sem complementos.';
    el('manual').hidden = true;
    el('status').textContent = '';
    mostrar('resultado','Sua combinação');
  };
  el('editar').onclick = () => mostrar('montador', inicio.length ? 'Personalizar' : 'Faça o seu');
  el('copiar').onclick = async () => {
    try {
      await navigator.clipboard.writeText(mensagem);
      el('status').textContent = 'Receita copiada!';
    } catch {
      el('manual').value = mensagem;
      el('manual').hidden = false;
      el('manual').focus();
      el('manual').select();
      el('status').textContent = 'Copie o texto selecionado abaixo.';
    }
  };
  painel.querySelector('.fechar').onclick = () => painel.close();
  painel.addEventListener('click', e => {
    const r = painel.getBoundingClientRect();
    if (e.target === painel && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) painel.close();
  });
  painel.addEventListener('close', () => {
    if (getComputedStyle(el('navegacao')).display === 'none') el('abrir-menu').focus({preventScroll:true});
  });
})();
