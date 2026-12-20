// Modelo de revolução em 3D. A câmera projeta os anéis do copo e das
// porções no canvas. Desenhamos o fundo, o recheio e só então a parede frontal.
class CopoAcai {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.ctx.scale(canvas.width / 330, canvas.height / 400);
    this.giro = 0;
    this.inclinacao = 0.206;
    this.nivel = 0;
    this.fecho = 0;
    this.camadas = [];
    this.quedas = [];
    this.maximo = 5;
    this.reduzir = matchMedia('(prefers-reduced-motion: reduce)');
    this.marca = document.querySelector('.marca img');
    this.fotos = this.carregar('./assets/montagem/ingredientes.webp');
    this.texturas = this.carregar('./assets/montagem/texturas.webp');
    this.marca.addEventListener('load', () => this.desenhar());
    this.interagir();
  }

  carregar(src) {
    const img = new Image();
    img.onload = () => this.desenhar();
    img.src = src;
    return img;
  }

  // Coordenadas locais em torno do eixo vertical. O ângulo zero olha para o usuário.
  projetar(a, r, y) {
    const x = r * Math.sin(a), z = r * Math.cos(a);
    const sen = Math.sin(this.inclinacao), cos = Math.cos(this.inclinacao);
    const k = 1750 / (1750 - z*cos + y*sen);
    return [165 + x*k, 196 + (y*cos + z*sen)*k, z*cos - y*sen];
  }

  raio(y) { return 118 - 0.12*y; }

  anel(y, r, arco = 'todo', onda = 0) {
    const frente = arco === 'frente';
    const inicio = frente ? -1.51 : 1.51;
    const fim = frente ? 1.51 : arco === 'tras' ? Math.PI*2 - 1.51 : inicio + Math.PI*2;
    const n = arco === 'todo' ? 96 : 48;
    const pontos = [];
    for (let i = 0; i <= n; i++) {
      const a = inicio + (fim - inicio)*i/n;
      const u = a - this.giro;
      const dy = onda * (Math.sin(5*u+y) + 0.48*Math.cos(9*u-y) + .2*Math.sin(15*u+y));
      pontos.push(this.projetar(a, r, y+dy));
    }
    return pontos;
  }

  caminho(pontos, fundo, traco, largura) {
    const g = this.ctx;
    g.beginPath();
    for (const p of pontos) g.lineTo(p[0],p[1]);
    if (fundo) { g.closePath(); g.fillStyle = fundo; g.fill(); }
    if (traco) { g.lineJoin = 'round'; g.strokeStyle = traco; g.lineWidth = largura; g.stroke(); }
  }

  luz(x0,x1,cores) {
    const grad = this.ctx.createLinearGradient(x0,0,x1,0);
    for (const [t,cor] of cores) grad.addColorStop(t,cor);
    return grad;
  }

  parede(frente) {
    const g = this.ctx, arco = frente ? 'frente' : 'tras';
    const linha = (y,d = 0) => this.anel(y,this.raio(y)+d,arco);
    const casco = [...linha(-148), ...linha(146).reverse()];
    this.caminho(casco, frente ? '#fffaff12' : '#effaff48', null);
    g.save();
    g.clip();
    // Reflexos verticais das luzes de estúdio na superfície cônica.
    const faixas = frente ? [
      [0,'#48244983'], [.016,'#fffcecde'], [.045,'#fffefd46'], [.056,'#77385147'],
      [.08,'#ffffff00'], [.108,'#ffffff14'], [.115,'#ffffffab'], [.132,'#ffffff49'],
      [.20,'#ffffff09'], [.33,'#ffffff00'], [.67,'#fffcf110'], [.73,'#ffffff00'],
      [.815,'#fff2e637'], [.828,'#fffbfd91'], [.875,'#ffffff4f'], [.9,'#ffffff00'],
      [.947,'#40133154'], [.963,'#ffffff1c'], [.982,'#fffde1c9'], [1,'#572e435d']
    ] : [[0,'#6b376053'],[.12,'#fffeeb55'],[.35,'#ffffff16'],[.72,'#ffffff20'],[.95,'#ac879653'],[1,'#fffeedd1']];
    for (let i=0; i<faixas.length-1; i++) {
      const [l,cor]=faixas[i], [r,c]=faixas[i+1];
      const pts=(valor,y) => this.projetar(Math.asin((valor*2-1)*.998),this.raio(y),y);
      const a=pts(l,-156),b=pts(r,-156),d=pts(l,156),e=pts(r,156);
      // Orienta o degradê paralelamente à geratriz de cada faixa.
      const dx = (d[0]-a[0])/(d[1]-a[1]);
      const w = (b[0]-a[0] - dx*(b[1]-a[1]))/(1+dx*dx);
      const grad = g.createLinearGradient(a[0],a[1],a[0]+w,a[1]-dx*w);
      grad.addColorStop(0,cor);grad.addColorStop(1,c);
      this.caminho([a,b,e,d],grad);
    }
    g.restore();
    if (!frente) { this.rotulo(true); return; }
    for (const a of [-1.51,1.51]) {
      const lado=(ang,t,b,cor,esp)=>this.caminho([this.projetar(ang,this.raio(t),t),this.projetar(ang,this.raio(b),b)],null,cor,esp);
      lado(a,-148,146,'#70405f9a',1.2);
      lado(a*.913,-148,145,'#fff9ebdf',2.1);
      lado(a*.83,-143,144,'#481b3766',.85);
      lado(a*.74,-103,105,'#ffffffe6',1.1);
    }
    for(const y of [-138,-133,133,138]){
      this.caminho(linha(y),null,'#592a462e',1.1);
      this.caminho(linha(y-1.2),null,'#ffffff7a',1.3);
    }
    this.rotulo();
    this.gotas();
  }

  borda(frente) {
    const arco = frente?'frente':'tras';
    const metal = this.luz(20,310,[[0,'#fff'],[.085,'#795971'],[.16,'#fffdf6'],[.28,'#f7f2e3'],[.48,'#a48585'],[.65,'#fff'],[.84,'#966c67'],[.96,'#ffffff'],[1,'#675561']]);
    for(const [y,r,w,cor] of [[-145,139,4,'#632b4a69'],[-149,139,10,'#553144aa'],[-149,139,8,metal],[-148,139,2,'#6a345976'],[-152,139,2.1,'#ffffff'],[-153.5,136,1,'#91566d85']]){
      this.caminho(this.anel(y,r,arco),null,cor,w);
    }
  }

  // A aba da tampa envolve a borda. O arco de trás fica atrás das frutas.
  tampa(frente, distancia, opacidade) {
    const g=this.ctx, y=-158-distancia, arco=frente?'frente':'tras';
    g.save();
    g.globalAlpha=opacidade;
    if (frente) this.cupula(y);
    const aba=this.luz(17,313,[
      [0,'#522640b0'],[.035,'#fffffff2'],[.16,'#fffaf38c'],[.28,'#8c667164'],
      [.47,'#fffef6bb'],[.65,'#d8f8ff88'],[.86,'#82596763'],[.96,'#ffffffed'],[1,'#5b3849aa']
    ]);
    const linha=(dy,r)=>this.anel(y+dy,r,arco);
    this.caminho([...linha(0,134),...linha(3,143).reverse()],aba,'#6a3d5266',1);
    this.caminho([...linha(3,143),...linha(13,144).reverse()],aba,'#63314d99',1.1);
    this.caminho(linha(3,143),null,'#fffefa',2.5);
    this.caminho(linha(10,144),null,'#5a25386e',1.5);
    this.caminho(linha(11.5,144),null,'#fffbf1de',1.7);
    g.restore();
  }

  cupula(y) {
    const g=this.ctx, r=134, altura=108;
    const ponto=(a,b)=>this.projetar(a,r*Math.cos(b),y-altura*Math.sin(b));
    const [direita,base]=ponto(1.51,0), raio=direita-165;
    const topo=ponto(0,Math.PI/2)[1]-2;
    const perfil=Array.from({length:65},(_,i)=>{
      const t=i*Math.PI/64;
      return [165-raio*Math.cos(t),base-(base-topo)*Math.sin(t)];
    });
    const vidro=this.luz(165-raio,direita,[
      [0,'#5523448f'],[.02,'#fffffff2'],[.068,'#fffaf879'],[.17,'#f5f9ff3d'],
      [.39,'#ffffff17'],[.66,'#eef5ff0d'],[.86,'#e6faff46'],[.94,'#82556359'],
      [.975,'#fffdf3da'],[1,'#63364f86']
    ]);
    g.save();
    this.caminho([...perfil,...this.anel(y,r,'frente').reverse()],vidro,'#623351a3',1.7);
    g.clip();
    const brilho=g.createLinearGradient(0,topo,0,base);
    brilho.addColorStop(0,'#ffffffff');
    brilho.addColorStop(.055,'#fffcf480');
    brilho.addColorStop(.25,'#f6f4ff20');
    brilho.addColorStop(.8,'#ffffff00');
    brilho.addColorStop(1,'#7539561c');
    g.fillStyle=brilho;
    g.fillRect(0,topo,330,base-topo+50);
    this.caminho(perfil.map(([x,v])=>[165+(x-165)*.979,v+3.4]),null,'#ffffffd9',2.2);
    this.caminho(perfil.map(([x,v])=>[165+(x-165)*.957,v+5.3]),null,'#81445b44',.9);
    // As reflexões das luzes se curvam sobre a superfície da cúpula.
    const reflexo=(a,b,inicio,fim,cor)=>{
      const lado=ang=>Array.from({length:25},(_,i)=>ponto(ang,inicio+(fim-inicio)*i/24));
      this.caminho([...lado(a),...lado(b).reverse()],cor);
    };
    reflexo(-1.14,-1.08,.10,1.06,'#ffffffdb');
    reflexo(-1.04,-.76,.22,1.13,'#fffefa9e');
    reflexo(-.74,-.71,.24,1.14,'#ffffffe0');
    reflexo(.66,.76,.28,.84,'#ffffff6e');
    reflexo(1.2,1.27,.07,1.14,'#fffeecc9');
    for(let i=1;i<=48;i++) {
      const a=(i*2.4+this.giro)%(2*Math.PI)-Math.PI;
      if(Math.abs(a)>1.33) continue;
      const [x,v]=ponto(a,.11+.93*Math.sin(37.6*i*i)**2);
      const tam=.65+1.4*Math.cos(i*17)**6;
      g.fillStyle='#58324543';g.beginPath();g.arc(x,v,tam,0,2*Math.PI);g.fill();
      g.fillStyle='#ffffffec';g.beginPath();g.arc(x-.25*tam,v-.33*tam,.61*tam,0,2*Math.PI);g.fill();
    }
    g.restore();
  }

  // Textura cilíndrica do adesivo. Cada fatia acompanha a profundidade da parede.
  rotulo(verso=false) {
    if (!this.marca.naturalWidth) return;
    const g=this.ctx, img=this.marca, n=88;
    const pos=(i,y)=>this.projetar((i/n-.5)*1.48+this.giro,this.raio(y)+.55,y);
    g.save();
    if (verso) g.globalAlpha=.26;
    for(let i=0;i<n;i++){
      const a=pos(i,-35), b=pos(i+1,-35), d=pos(i,29);
      if ((b[0] <= a[0]) !== verso) continue;
      g.save();
      g.transform(b[0]-a[0],b[1]-a[1],d[0]-a[0],d[1]-a[1],a[0],a[1]);
      g.drawImage(img,i*img.naturalWidth/n,0,img.naturalWidth/n,img.naturalHeight,0,0,1.26,1);
      g.restore();
    }
    g.restore();
  }

  gotas() {
    const g=this.ctx;
    for (let i=1;i<=125;i++) {
      const a=((i*2.39996+this.giro)%6.283+6.283)%6.283-3.1416;
      const y=134*Math.sin(i*54.31);
      if (Math.abs(a)>1.34 || (Math.abs(a-this.giro)<.85 && Math.abs(y)<44)) continue;
      const [x,v]=this.projetar(a,this.raio(y),y);
      const r=(.45+2.2*Math.pow((1+Math.cos(i*13.55))*.5,5))*Math.cos(a);
      g.fillStyle='#59314d32';g.beginPath();g.arc(x,v,r,0,2*Math.PI);g.fill();
      g.fillStyle='#ffffffd9';g.beginPath();g.arc(x-.23*r,v-.33*r,.55*r,0,2*Math.PI);g.fill();
    }
  }

  // Mesmo volume em cada porção, compensando a abertura do tronco de cone.
  altura(fracao) {
    const inferior=this.raio(137), superior=this.raio(-141);
    return (118 - Math.cbrt(inferior**3 + fracao*(superior**3-inferior**3))) / .12;
  }

  textura(tile,x,y,w,h) {
    const img=this.texturas;
    if (!img.naturalWidth) return;
    const n=img.width/2;
    this.ctx.drawImage(img,(tile%2)*n+3,Math.floor(tile/2)*n+3,n-6,n-6,x,y,w,h);
  }

  porcao(id,x,y,tam,rot=0) {
    if (!this.fotos.naturalWidth) return;
    const g=this.ctx, lado=this.fotos.width/4;
    g.save();g.translate(x,y);g.rotate(rot);
    g.drawImage(this.fotos,(id%4)*lado,Math.floor(id/4)*lado,lado,lado,-tam/2,-tam/2,tam,tam);
    g.restore();
  }

  faixa(y0,y1,id,idx) {
    const g=this.ctx, raio=y=>this.raio(y)-3;
    const baixo=this.anel(y0,raio(y0),'frente',idx===0?0:2.3);
    const cima=this.anel(y1,raio(y1),'frente',2.3);
    const fruta=id<4, crocante=id>=8&&id<=11;
    const borda=raio(y1);
    const x=165-borda-3,w=2*borda+6;
    const y=cima[0][1]-9,h=baixo[24][1]-y+10;
    const parte = id === 15 ? 0 : id >= 12 ? .24 : .40;
    const meioY=y1+parte*(y0-y1);
    const meio=this.anel(meioY,raio(meioY),'frente',4.2);
    g.save();
    this.caminho([...cima,...baixo.reverse()],'#471034');
    g.clip();
    this.textura(0,x,y,w,h);
    if (id!==15) {
      g.save();
      this.caminho([...cima,...meio.reverse()],coresCopo[id]);
      g.clip();
      if (crocante) this.textura(3,x,y,w,h);
      else if(!fruta) {
        g.globalAlpha = id===4 || id===6 || id===12 ? .44 : .16;
        this.textura(1,x,y,w,h);
        g.globalAlpha=1;
      }
      if(crocante || fruta) {
        const passo=borda*.38, ajuste=((this.giro*borda)%passo + passo)%passo;
        for(let i=0; i<=7; i++) {
          const cx=x+(i-1)*passo+ajuste;
          const ang=Math.asin(Math.max(-1,Math.min(1,(cx-165)/borda)));
          const cy=this.projetar(ang,borda,(y1+meioY)*.5)[1];
          this.porcao(id,cx,cy,passo*1.42,Math.sin(idx+i*5)*.8);
        }
      }
      g.restore();
    }
    g.fillStyle=this.luz(x,x+w,[[0,'#21081fa6'],[.17,'#1c0a2738'],[.42,'#ffdab510'],[.6,'#1c0a2700'],[.89,'#17062337'],[1,'#2e0d28b3']]);
    g.fillRect(x-5,y-5,w+10,h+10);
    g.restore();
  }

  topo(y, id) {
    const g=this.ctx, r=this.raio(y)-3;
    const pontos=this.anel(y,r,'todo',1.35);
    const meio=this.projetar(0,0,y), altura=this.projetar(0,r,y)[1]-meio[1]+4;
    const creme=id>=4 && id<=7, calda=id>=12 && id<=14;
    g.save();
    this.caminho(pontos,'#520432');
    g.clip();
    g.translate(meio[0],meio[1]);g.scale(r+4,altura);
    g.rotate(-this.giro);
    this.textura(id===8?3:2,-1.5,-1.5,3,3);
    if(creme || calda) {
      g.beginPath();
      for(let i=0;i<170;i++){
        const t=i*.144, rad=.96*(1-i/175);
        g.lineTo(Math.sin(t)*rad,Math.cos(t)*rad);
      }
      g.lineCap='round';g.lineJoin='round';
      g.strokeStyle=coresCopo[id];g.lineWidth=creme ? .245 : .093;g.stroke();
      g.strokeStyle='#ffffff58';g.lineWidth=creme ? .065 : .026;g.stroke();
    }
    g.restore();
    if (id<4 || (id>=8 && id<=11)) {
      const frutas=[];
      for(let i=0; i<7; i++) {
        const a=i*2*Math.PI/7+this.giro;
        frutas.push(this.projetar(a,r*.62,y-3));
      }
      frutas.push(this.projetar(0,0,y-7));
      frutas.sort((a,b)=>a[2]-b[2]);
      for(const [i,[x,v,z]] of frutas.entries()){
        this.porcao(id,x,v,r*(.48+z*.00065),.7*Math.sin(3.2+i*2));
      }
    }
  }

  // A primeira parte do voo é livre. Na boca, a porção entra no espaço
  // do copo, onde cai atrás da marca e da parede frontal, até a camada anterior.
  boca() {
    const ret = this.canvas.getBoundingClientRect();
    const escala = Math.min(ret.width/330,ret.height/400);
    const y = this.projetar(0,0,-146)[1];
    return { x:ret.left+ret.width/2, y:ret.top+ret.height/2+(y-200)*escala, escala };
  }

  queda(agora) {
    this.quedas = this.quedas.filter(({inicio,duracao}) => agora < inicio + duracao);
    for (const {inicio,duracao,id,destino} of this.quedas) {
      const t=(agora-inicio)/duracao;
      if (t<0) continue;
      const [x,y]=this.projetar(.2,0,-146+(destino+146)*t*t);
      const g=this.ctx;
      g.save();
      g.globalAlpha = Math.min(1, (1-t)*4);
      if ((id>=4 && id<8) || (id>=12 && id<15)) {
        g.fillStyle=coresCopo[id];
        g.beginPath();
        g.ellipse(x,y,id<8?16:8,13+5*t,0,0,2*Math.PI);
        g.fill();
      } else this.porcao(id,x,y,52-7*t,.4+t*.7);
      g.restore();
    }
  }

  // Espelha também os últimos quadros se o resumo abrir durante o encaixe.
  mostrarEm(canvas) {
    this.resumo=canvas?.getContext('2d');
    if (this.resumo) this.desenhar();
  }

  desenhar() {
    const g=this.ctx;
    g.clearRect(0,0,330,400);
    // Abre espaço no enquadramento sem deslocar o pé do copo.
    const suave=t=>t<=0?0:t>=1?1:t*t*(3-2*t);
    const escala=1-.188*suave(this.fecho/.38);
    const opacidade=suave((this.fecho-.24)/.15);
    const distancia=this.fecho<.81 ? 122*(1-suave((this.fecho-.24)/.57))
      : 2.8*Math.sin(Math.PI*(this.fecho-.81)/.19);
    g.save();
    g.translate(165,368);g.scale(escala,escala);g.translate(-165,-368);
    g.save();
    g.translate(165,361);g.scale(1,.17);
    const sombra=g.createRadialGradient(0,0,5,0,0,151);
    sombra.addColorStop(0,'#4d112b74');sombra.addColorStop(.5,'#62162e52');sombra.addColorStop(1,'#61092e00');
    g.fillStyle=sombra;g.fillRect(-155,-155,310,310);
    g.restore();
    const base=this.anel(146,this.raio(146));
    this.caminho(base,'#efe9e66e','#73404b75',4);
    this.caminho(this.anel(143,99),'#fff5eb33','#ffffffe0',2);
    this.caminho(this.anel(144,88),null,'#6644606a',1.75);
    this.caminho(this.anel(141,88),null,'#ffffffc7',2);
    this.parede(false);
    this.borda(false);
    if(opacidade) this.tampa(false,distancia,opacidade);
    const ativas=Math.min(this.camadas.length,Math.ceil(this.nivel));
    for(let i=0; i<ativas; i++) {
      const baixo=this.altura(i/this.maximo);
      while (i+1<ativas && this.camadas[i]===15 && this.camadas[i+1]===15) i++;
      const alto=this.altura(Math.min(i+1,this.nivel)/this.maximo);
      this.faixa(baixo,alto,this.camadas[i],i);
      if(i===ativas-1) this.topo(alto,this.camadas[i]);
    }
    this.queda(performance.now());
    this.parede(true);
    this.caminho(this.anel(146,this.raio(146),'frente'),null,'#fffef2ba',2.2);
    this.borda(true);
    if(opacidade) this.tampa(true,distancia,opacidade);
    g.restore();
    if(this.resumo) {
      this.resumo.clearRect(0,0,this.resumo.canvas.width,this.resumo.canvas.height);
      this.resumo.drawImage(this.canvas,0,0,this.resumo.canvas.width,this.resumo.canvas.height);
    }
  }

  tampar() {
    const inicio=performance.now();
    const quadro=tempo=>{
      this.fecho=this.reduzir.matches?1:Math.min(1,Math.max(0,(tempo-inicio)/820));
      this.desenhar();
      if(this.fecho<1) this.quadro=requestAnimationFrame(quadro);
    };
    this.quadro=requestAnimationFrame(quadro);
  }

  atualizar(camadas,maximo,animar=false) {
    cancelAnimationFrame(this.quadro);
    const cheio=camadas.length===maximo;
    this.fecho=cheio && (this.reduzir.matches || this.fecho===1) ? 1 : 0;
    this.camadas=[...camadas];
    this.maximo=maximo;
    if(!animar || this.reduzir.matches || camadas.length<=this.nivel){
      this.quedas=[];
      this.nivel=camadas.length;
      this.desenhar();
      if(cheio && !this.fecho) this.tampar();
      return;
    }
    const origem=this.nivel;
    const destino=this.altura(origem/maximo);
    const duracao=Math.sqrt((destino+146)/283)*220;
    const entrada=performance.now()+299;
    this.quedas.push({id:camadas.at(-1),inicio:entrada,duracao,destino});
    const inicio=entrada+duracao*.78;
    const quadro = tempo => {
      const t=Math.min(1,Math.max(0,(tempo-inicio)/350));
      if (t>0) {
        this.nivel=origem+(camadas.length-origem)*(1-(1-t)**3);
      }
      if(t>0 || this.quedas.length) this.desenhar();
      if(t<1) this.quadro=requestAnimationFrame(quadro);
      else if(cheio) this.tampar();
    };
    this.quadro=requestAnimationFrame(quadro);
  }

  interagir() {
    let toque;
    const c=this.canvas;
    const girar=(giro,inclinacao)=>{
      this.giro=giro%(2*Math.PI);
      this.inclinacao=Math.min(.31,Math.max(.105,inclinacao));
      this.desenhar();
    };
    c.addEventListener('pointerdown',e=>{
      if(!e.isPrimary || e.button!==0) return;
      c.setPointerCapture(e.pointerId);
      toque={id:e.pointerId,x:e.clientX,y:e.clientY,giro:this.giro,inclinacao:this.inclinacao};
    });
    c.addEventListener('pointermove',e=>{
      if(toque?.id!==e.pointerId) return;
      girar(toque.giro+(e.clientX-toque.x)*5/c.clientWidth,toque.inclinacao+(e.clientY-toque.y)*.001);
    });
    c.addEventListener('lostpointercapture',()=>{toque=null;});
    c.addEventListener('dblclick',()=>girar(0,.206));
    c.addEventListener('keydown',e=>{
      const teclas={ArrowLeft:[-.18,0],ArrowRight:[.18,0],ArrowUp:[0,.025],ArrowDown:[0,-.025]};
      if(e.key==='Home') { e.preventDefault();girar(0,.206); }
      if(!teclas[e.key]) return;
      e.preventDefault();
      const [x,y]=teclas[e.key];
      girar(this.giro+x,this.inclinacao+y);
    });
  }
}

// Mesma ordem do atlas de ingredientes, incluindo o açaí puro no último quadro.
const coresCopo=['#dd1a39','#ffe1a4','#ffad11','#db2a1c','#fffbe8','#ff9c02','#fffef8','#703017',
  '#ad6524','#ffc464','#fae5bc','#dd9245','#fff0be','#da102a','#511f19','#470a34'];
