(() => {
  const procurar = selector => document.querySelector(selector);
  const cena = procurar('#cena');
  const trilha = procurar('#produtos');
  const seletor = procurar('#seletor');
  const rotulos = procurar('#rotulos');
  const painel = procurar('#painel');
  const botaoMenu = procurar('#abrir-menu');
  const menu = procurar('#navegacao');
  const avaliacao = procurar('.avaliacao');
  const estrelas = procurar('.estrelas');
  const paginas = procurar('#paginas-nota');
  const reduzir = matchMedia('(prefers-reduced-motion: reduce)');
  const emPe = matchMedia('(max-width:740px) and (orientation:portrait),(max-aspect-ratio:11/10)');
  const total = sabores.length;
  const indice = n => ((n % total) + total) % total;
  const limite = n => Math.max(0, Math.min(1, n));
  const suave = n => limite(n) ** 2 * (3 - 2 * limite(n));
  const letra = s => './assets/imagens/letra-' + s.id + '.webp';
  const dois = n => String(n).padStart(2, '0');

  let posicao = 0, alvo = 0, atual = -1, quadro = 0, gesto, pagina = 0;
  let largura, altura, raio;

  const elementos = sabores.map((s, i) => {
    const fundo = document.createElement('div');
    fundo.style.background = 'linear-gradient(156deg,' + s.cores.join(',') + ')';
    procurar('#cores').append(fundo);

    const produto = document.createElement('div');
    produto.className = 'produto';
    produto.dataset.sabor = i;
    const foto = new Image();
    foto.alt = '';
    foto.src = './assets/imagens/' + s.id + '.webp';
    foto.draggable = false;
    produto.append(foto);
    trilha.append(produto);

    const rotulo = document.createElement('button');
    rotulo.type = 'button';
    rotulo.className = 'sabor';
    rotulo.dataset.sabor = i;
    const logo = new Image();
    logo.src = letra(s);
    logo.alt = s.nome;
    rotulo.append(logo);
    rotulos.append(rotulo);
    return { fundo, produto, rotulo };
  });

  function mostrarAvaliacao(numero, animar) {
    const {nome, avaliacoes} = sabores[atual];
    pagina = numero % avaliacoes.length;
    const {autor, nota, texto} = avaliacoes[pagina];
    procurar('#iniciais').textContent = autor[0];
    procurar('#autor').textContent = autor;
    procurar('#comentario').textContent = '“' + texto + '”';
    estrelas.setAttribute('aria-label', nota + ' de 5 estrelas');
    estrelas.querySelectorAll('use').forEach((estrela,i)=>estrela.classList.toggle('vazia', i>=nota));
    avaliacao.setAttribute('aria-label', 'Próxima avaliação de ' + nome);
    avaliacao.title = 'Ver outra avaliação de ' + nome;
    paginas.replaceChildren(...avaliacoes.map((_, i)=>{
      const ponto = document.createElement('span');
      ponto.classList.toggle('ativa',i === pagina);
      return ponto;
    }));
    if (!animar || reduzir.matches) return;
    avaliacao.getAnimations().forEach(a=>a.cancel());
    avaliacao.animate([
      {opacity:0, transform:'translate(16%, -8%) rotate(7deg)'},
      {opacity:1, transform:'translate(-1%, 1%) rotate(-1deg)', offset:.72},
      {transform:'none'}
    ], {duration:380, easing:'ease-out'});
  }
  avaliacao.onclick = () => mostrarAvaliacao(pagina + 1, true);

  function trocarConteudo(i) {
    if (atual === i) return;
    const animar = atual >= 0 && !reduzir.matches;
    atual = i;
    cena.dataset.sabor = i;
    const s = sabores[i];
    const nome = procurar('#nome');
    nome.src = letra(s);
    nome.alt = s.nome;
    procurar('#receita').textContent = s.receita;
    mostrarAvaliacao(0, animar);
    procurar('#indice').textContent = dois(i + 1) + ' / ' + dois(total);
    document.documentElement.style.setProperty('--destaque', s.destaque);
    document.documentElement.style.setProperty('--cor', s.cores[1]);
    elementos.forEach(({fundo, rotulo}, j) => {
      fundo.classList.toggle('ativo', i === j);
      rotulo.setAttribute('aria-current', String(i === j));
      rotulo.setAttribute('aria-label', (i === j ? 'Personalizar ' : 'Ver ') + sabores[j].nome);
    });
    if (animar) {
      procurar('.texto').animate([{opacity:0, translate:'0 10px'}, {opacity:1, translate:'0 0'}], {duration:330,easing:'ease-out'});
    }
  }

  // Um único ângulo controla a roda de nomes e o arco maior dos copos.
  function desenhar() {
    const vertical = emPe.matches;
    const compacto = vertical && altura < 780 && largura < 480;
    const selecionado = indice(Math.round(posicao));
    trocarConteudo(selecionado);
    const passo = vertical ? 31 : 29;
    seletor.style.setProperty('--rot', (-passo * posicao) + 'deg');
    elementos.forEach(({produto, rotulo}, i) => {
      const u = indice(i - posicao + total / 2) - total / 2;
      const d = Math.abs(u);
      const visivel = d < 1.68;
      produto.hidden = rotulo.hidden = !visivel;
      if (!visivel) return;
      const lateral = suave(d);
      const opacidade = 1 - suave((d - 1) / .68);
      const x = vertical ? .421 + .53*u + .028*u*u : .521 + .293*u - .038*u*u;
      const y = vertical
        ? (compacto ? .622 : .607) - .078*u + .029*u*u + .055*limite(u)*(1-limite(u))
        : .527 - .352*u + .144*u*u + .21*limite(u)*(1-limite(u));
      const tamanho = vertical ? Math.min(.795*largura, (compacto ? .37 : .393)*altura) : Math.min(.422*largura, .741*altura);
      const escala = 1 - lateral * (vertical ? .565 : u < 0 ? .427 : .59);
      const blur = lateral * (vertical ? .007 : .0055) * largura;
      produto.style.width = tamanho + 'px';
      produto.style.transform = 'translate3d('+(x*largura)+'px,'+(y*altura)+'px,0) translate(-50%,-50%) scale('+escala+')';
      produto.style.filter = blur > .02 ? 'blur('+blur+'px)' : 'none';
      produto.style.opacity = opacidade * (1 - .14*lateral);
      produto.style.zIndex = Math.round(50 - d*20);
      produto.classList.toggle('foco', d < .005);

      const angulo = (44 + passo*u) * Math.PI / 180;
      const r = raio * (vertical ? 1.395 : 1.29);
      const w = raio * (vertical ? 1 - .32*lateral : .795 - .205*lateral);
      rotulo.style.width = w + 'px';
      rotulo.style.opacity = opacidade * (1 - lateral*.09);
      rotulo.style.transform = 'translate(-50%,-50%) translate(' + (-r*Math.cos(angulo)) + 'px,' + (-r*Math.sin(angulo)) + 'px) rotate(' + (-u*5.3) + 'deg)';
    });
    // Desocupa a passagem dos copos enquanto eles cruzam o texto.
    const entre = Math.abs(posicao-Math.round(posicao));
    const clareza = 1 - suave((entre-.07)/.29);
    for (const node of cena.querySelectorAll('.apresentacao, .bilhete')) {
      node.style.opacity = vertical ? 1 : clareza;
      node.style.pointerEvents = !vertical && clareza < .3 ? 'none' : '';
    }
  }

  function medir() {
    largura = cena.clientWidth;
    altura = cena.clientHeight;
    raio = seletor.clientWidth;
    desenhar();
  }

  function girar(destino) {
    cancelAnimationFrame(quadro);
    const de = posicao;
    alvo = destino;
    const inicio = performance.now();
    const duracao = reduzir.matches ? 0 : 580 * Math.min(1.35, Math.sqrt(Math.abs(destino-de)));
    function animar(agora) {
      const t = duracao ? limite((agora-inicio)/duracao) : 1;
      posicao = de + (destino-de) * (.5 - .5*Math.cos(Math.PI*t));
      if (t === 1) posicao = alvo = indice(destino);
      desenhar();
      if (t < 1) quadro = requestAnimationFrame(animar);
    }
    animar(inicio);
  }

  function passo(n) { girar(alvo+n); }
  function selecionar(i) {
    if (i === indice(alvo) && i === atual) return procurar('.personalizar').click();
    const delta = indice(i - alvo + total/2) - total/2;
    girar(alvo+delta);
  }

  procurar('.anterior').onclick = () => passo(-1);
  procurar('.proximo').onclick = () => passo(1);
  for (const {rotulo} of elementos) rotulo.onclick = () => selecionar(Number(rotulo.dataset.sabor));
  trilha.onclick = event => {
    const produto = event.target.closest('.produto');
    if (produto) selecionar(Number(produto.dataset.sabor));
  };

  // Só captura o ponteiro depois do primeiro movimento para preservar cliques e toques.
  for (const area of [seletor,trilha]) {
    area.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      gesto = { id:e.pointerId, x:e.clientX, y:e.clientY, de:posicao, movido:false };
    });
    area.addEventListener('pointermove', e => {
      if (gesto?.id !== e.pointerId) return;
      const dx = gesto.x - e.clientX;
      const dy = e.clientY - gesto.y;
      const distancia = area === seletor ? (dx+dy)*.76 : dx;
      if (!gesto.movido && Math.abs(distancia) < 7) return;
      if (!gesto.movido) {
        area.setPointerCapture(e.pointerId);
        cancelAnimationFrame(quadro);
        gesto.movido = true;
      }
      const trecho = area === seletor ? raio*.61 : Math.min(largura*.42,320);
      posicao = gesto.de + distancia/trecho;
      desenhar();
    });
    function fim(e) {
      if (gesto?.id !== e.pointerId) return;
      if (gesto.movido) {
        const delta = posicao-gesto.de;
        const destino = Math.abs(delta) > .21 && Math.abs(delta) < .5
          ? Math.round(gesto.de) + Math.sign(delta) : Math.round(posicao);
        girar(destino);
        const impedirClique = ev => { ev.preventDefault(); ev.stopImmediatePropagation(); };
        area.addEventListener('click', impedirClique, {capture:true,once:true});
        setTimeout(() => area.removeEventListener('click', impedirClique, true), 200);
      }
      gesto = null;
    }
    area.addEventListener('pointerup',fim);
    area.addEventListener('pointercancel',fim);
    area.addEventListener('lostpointercapture',fim);
  }
  let ultimo = -Infinity;
  seletor.addEventListener('wheel', e => {
    if (e.ctrlKey || Math.abs(e.deltaY) < 2) return;
    e.preventDefault();
    if (performance.now() - ultimo < 500) return;
    ultimo = performance.now();
    passo(Math.sign(e.deltaY));
  }, {passive:false});

  function abrirMenu(aberto) {
    botaoMenu.setAttribute('aria-expanded',String(aberto));
    botaoMenu.setAttribute('aria-label',aberto ? 'Fechar menu' : 'Abrir menu');
  }
  botaoMenu.onclick = () => abrirMenu(botaoMenu.getAttribute('aria-expanded') !== 'true');
  document.addEventListener('click', e => {
    if (!botaoMenu.contains(e.target)) abrirMenu(false);
    if (e.target.closest('.marca') && procurar('#monte').hidden) girar(Math.round(posicao/total)*total);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && botaoMenu.getAttribute('aria-expanded') === 'true') {
      abrirMenu(false);
      botaoMenu.focus();
    }
    if (!procurar('#monte').hidden || painel.open || e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      passo(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  function atualizarOnda() {
    const onda = procurar('.onda');
    if (reduzir.matches) onda.pauseAnimations();
    else onda.unpauseAnimations();
  }
  atualizarOnda();
  reduzir.addEventListener('change', atualizarOnda);
  menu.addEventListener('focusout', e=>{
    if (e.relatedTarget && !menu.contains(e.relatedTarget) && e.relatedTarget !== botaoMenu) abrirMenu(false);
  });
  emPe.addEventListener('change', () => { abrirMenu(false); medir(); });
  const dimensoes = new ResizeObserver(medir);
  dimensoes.observe(cena);
  dimensoes.observe(seletor);
  medir();
})();
