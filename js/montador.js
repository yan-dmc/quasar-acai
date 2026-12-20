(() => {
  const el = id => document.getElementById(id);
  const painel = el('painel');
  const monte = el('monte');
  const canvas = el('copo-3d');
  const copo = new CopoAcai(canvas);
  const botoes = new Map();
  const puro = 15;
  let camadas = [], tamanho = 500, mensagem = '', aviso;
  const maximo = () => porcoes[tamanho];
  const cheio = () => camadas.length >= maximo();

  function mostrar(id,titulo) {
    el('guia').hidden = id !== 'guia';
    el('resultado').hidden = id !== 'resultado';
    el('titulo-painel').textContent = titulo;
    if (!painel.open) painel.showModal();
    painel.scrollTop = 0;
    painel.querySelector('.fechar').focus({preventScroll:true});
  }

  function avisar(texto) {
    clearTimeout(aviso);
    el('anuncio').textContent = texto;
    el('instrucao').textContent = texto;
    aviso = setTimeout(instruir, 2400);
  }

  function instruir() {
    clearTimeout(aviso);
    el('instrucao').textContent = cheio() ? 'Copo cheio! Confira sua combinação.'
      : camadas.length ? 'Escolha a próxima camada ou complete com açaí.'
      : 'Toque nos ingredientes para encher o copo.';
  }

  function atualizar(animar=false) {
    if (!animar) document.querySelectorAll('.voando').forEach(n=>n.remove());
    canvas.dataset.ml=tamanho;
    const volume = Math.round(tamanho*camadas.length/maximo());
    el('quantidade').textContent = volume+' / '+tamanho+' ml';
    const nivel = el('nivel');
    nivel.setAttribute('aria-valuemax',tamanho);
    nivel.setAttribute('aria-valuenow',volume);
    nivel.setAttribute('aria-valuetext',volume+' de '+tamanho+' ml');
    nivel.replaceChildren();
    for(let i=0;i<maximo();i++){
      const parte=document.createElement('span');
      parte.classList.toggle('ocupada',i<camadas.length);
      nivel.append(parte);
    }
    for(const [id,botao] of botoes) {
      const n=camadas.filter(i=>i===id).length;
      botao.querySelector('b').textContent = n ? '×'+n : '';
      botao.setAttribute('aria-label','Adicionar '+ingredientes[id].nome+(n?', '+n+' no copo':''));
      botao.setAttribute('aria-disabled',String(cheio()));
    }
    el('desfazer').disabled = el('limpar').disabled = !camadas.length;
    el('concluir').textContent = cheio() ? 'Ver combinação' : 'Completar com açaí';
    for (const botao of el('tamanhos').children){
      botao.setAttribute('aria-pressed',String(+botao.value===tamanho));
      botao.setAttribute('aria-disabled',String(porcoes[botao.value]<camadas.length));
    }
    canvas.setAttribute('aria-label', 'Copo transparente de '+tamanho+' ml, '+(camadas.length?volume+' ml de açaí':'vazio'));
    instruir();
    copo.atualizar(camadas,maximo(),animar);
  }

  function categoria(indice) {
    [...el('grupos').children].forEach((grupo,i) => grupo.classList.toggle('escolhido',i===indice));
    [...el('categorias').children].forEach((botao,i)=>botao.setAttribute('aria-pressed',String(i===indice)));
  }

  function navegar() {
    const aberto = location.hash === '#faca-o-seu';
    if (painel.open) painel.close();
    document.body.classList.toggle('montando',aberto);
    monte.hidden = !aberto;
    el('mostruario').hidden = aberto;
    el('inicio').setAttribute('aria-label',aberto?'Monte seu açaí':'Sabores da 40 graus Açaí');
    document.title = (aberto?'Faça o seu · ':'')+'40° Açaí · Quasar Studio';
    for(const a of el('navegacao').querySelectorAll('a')){
      if ((a.id==='nav-monte')===aberto) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    if(aberto) {
      atualizar();
      if (el('navegacao').contains(document.activeElement)) el('titulo-monte').focus({preventScroll:true});
    } else {
      document.querySelectorAll('.voando').forEach(n=>n.remove());
    }
    window.scrollTo(0,0);
  }

  function personalizar(ml=500) {
    const sabor = sabores[Number(el('cena').dataset.sabor)];
    tamanho = ml;
    camadas = sabor.itens.map(nome=>ingredientes.find(i=>i.nome===nome).imagem);
    categoria(0);
    location.hash='faca-o-seu';
  }

  function mudarTamanho(ml) {
    if (camadas.length > porcoes[ml]) {
      avisar('Desfaça algumas camadas para usar um copo menor.');
      return;
    }
    tamanho=ml;
    atualizar();
    el('anuncio').textContent=el('quantidade').textContent;
  }

  // O alimento percorre a curva até a boca do copo. Os recipientes ficam na bancada.
  function lancar(id) {
    if(copo.reduzir.matches) return;
    const alvo=copo.boca();
    const origem=botoes.get(id)?.querySelector('.foto') || el('concluir');
    const de=origem.getBoundingClientRect();
    const x=de.left+de.width/2, y=de.top+de.height/2;
    const dx=alvo.x-x;
    const dy=alvo.y-y;
    const calda=id>=12 && id<=14;
    const variante=document.createElement('span');
    variante.className='foto voando';
    variante.setAttribute('aria-hidden','true');
    imagem(variante,id);
    const lado=calda ? 30 : Math.min(88,alvo.escala*98);
    Object.assign(variante.style,{left:(x-lado/2)+'px',top:(y-lado/2)+'px',width:lado+'px'});
    if(id>=4 && id<8) variante.classList.add('colher');
    if(calda){
      variante.classList.add('pingo');
      variante.style.backgroundColor=coresCopo[id];
    }
    document.body.append(variante);
    const quadros=[];
    const altura=Math.min(110,alvo.escala*92);
    for(let i=0; i<=24; i++){
      const t=i/24, parte=Math.min(t/.78,1);
      const px=dx*parte*(2-parte);
      const py=dy*parte - 4*altura*parte*(1-parte) + Math.max(t-.78,0)**2*alvo.escala*170;
      quadros.push({offset:t,opacity:t<.77?1:(1-t)/.23,
        transform:'translate('+px+'px,'+py+'px) rotate('+(t*30*Math.sign(dx))+'deg) scale('+(1-.52*t*t)+')'});
    }
    const movimento=variante.animate(quadros,{duration:383});
    movimento.onfinish=movimento.oncancel=()=>variante.remove();
  }

  function adicionar(id) {
    if(cheio()) { avisar('Copo cheio. Desfaça uma camada para trocar.'); return; }
    lancar(id);
    camadas.push(id);
    atualizar(true);
    el('anuncio').textContent = 'Nova camada de '+ingredientes[id].nome+'. '+el('quantidade').textContent+(cheio()?'. Copo cheio.':'');
  }

  function imagem(no,id) {
    no.style.setProperty('--foto-x',(id%4)*100/3+'%');
    no.style.setProperty('--foto-y',Math.floor(id/4)*100/3+'%');
  }

  grupos.forEach(({nome},i)=>{
    const trocar = document.createElement('button');
    trocar.type='button';
    trocar.textContent=nome;
    trocar.onclick=()=>categoria(i);
    el('categorias').append(trocar);

    const secao=document.createElement('section');
    secao.className='grupo grupo-'+i;
    secao.setAttribute('aria-label',nome);
    const titulo=document.createElement('h2');
    titulo.textContent=nome;
    secao.append(titulo);
    const opcoes=document.createElement('div');
    opcoes.className='opcoes';
    for(const item of ingredientes.filter(ing=>ing.grupo===i)) {
      const id=item.imagem;
      const botao=document.createElement('button');
      botao.type='button';
      botao.className='ingrediente';
      botao.title=item.nome;
      const foto=document.createElement('span');
      foto.className='foto';
      imagem(foto,id);
      foto.style.animationDelay=(-.6*(id%7))+'s';
      const label=document.createElement('span');
      label.textContent=item.curto;
      botao.append(foto,label,document.createElement('b'));
      botao.onclick=()=>adicionar(id);
      botoes.set(id,botao);
      opcoes.append(botao);
    }
    secao.append(opcoes);
    el('grupos').append(secao);
  });
  categoria(0);

  for (const ml of medidas) {
    const escolha = document.createElement('button');
    escolha.type='button';
    escolha.value=ml;
    escolha.textContent=ml+' ml';
    escolha.onclick=()=>mudarTamanho(ml);
    el('tamanhos').append(escolha);
    const comparar=escolha.cloneNode(true);
    const mini=document.createElement('div');
    mini.className='copo';
    mini.setAttribute('aria-hidden','true');
    mini.style.setProperty('--escala',Math.cbrt(ml/700));
    mini.append(document.querySelector('.marca img').cloneNode());
    comparar.prepend(mini);
    comparar.onclick=()=>{
      painel.close();
      if(monte.hidden) personalizar(ml);
      else mudarTamanho(ml);
    };
    el('comparar').append(comparar);
  }

  el('limpar').onclick=()=>{
    camadas=[];
    atualizar();
    el('anuncio').textContent='Copo vazio.';
  };
  el('desfazer').onclick=()=>{
    camadas.pop();
    atualizar();
    el('anuncio').textContent='Última camada removida. '+el('quantidade').textContent;
  };
  el('concluir').onclick=()=>{
    if(!cheio()) {
      lancar(puro);
      while(!cheio()) camadas.push(puro);
      atualizar(true);
      el('anuncio').textContent='Copo cheio. Selecione Ver combinação.';
      return;
    }
    const nomes=[...new Set(camadas)].filter(id=>id!==puro).map(id=>{
      const qtd=camadas.filter(i=>i===id).length;
      return ingredientes[id].nome.toLocaleLowerCase('pt-BR')+(qtd>1?' ('+qtd+'×)':'');
    });
    const lista=new Intl.ListFormat('pt-BR').format(nomes);
    mensagem='Açaí de '+tamanho+' ml'+(lista?' com '+lista:' sem complementos')+'.';
    el('medida-final').textContent='Açaí de '+tamanho+' ml';
    el('lista-final').textContent=lista?lista[0].toUpperCase()+lista.slice(1)+'.':'Sem complementos.';
    copo.atualizar(camadas,maximo());
    const resumo=el('copo-final').getContext('2d');
    resumo.clearRect(0,0,330,400);
    resumo.drawImage(canvas,0,0,330,400);
    el('manual').hidden=true;
    el('status').textContent='';
    mostrar('resultado','Sua combinação');
  };
  el('editar').onclick=()=>painel.close();
  el('copiar').onclick=async()=>{
    try {
      await navigator.clipboard.writeText(mensagem);
      el('status').textContent='Receita copiada!';
    } catch {
      el('manual').value=mensagem;
      el('manual').hidden=false;
      el('manual').focus();
      el('manual').select();
      el('status').textContent='Copie o texto selecionado abaixo.';
    }
  };

  document.querySelector('[data-abrir="personalizar"]').onclick=()=>personalizar();
  document.querySelector('[data-abrir="guia"]').onclick=()=>mostrar('guia','Guia de tamanhos');
  painel.querySelector('.fechar').onclick=()=>painel.close();
  painel.addEventListener('click',e=>{
    const r=painel.getBoundingClientRect();
    if(e.target===painel && (e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)) painel.close();
  });
  painel.addEventListener('close',()=>{
    if(document.activeElement===document.body && getComputedStyle(el('navegacao')).display==='none') el('abrir-menu').focus({preventScroll:true});
  });
  window.addEventListener('hashchange',navegar);
  navegar();
})();
