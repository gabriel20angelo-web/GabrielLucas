const WA = 'https://api.whatsapp.com/message/CSYNIVCQDVFOE1?autoload=1&app_absent=0';

/* WhatsApp: copia a mensagem pronta e abre o link dele (o link de mensagem não aceita texto) */
const toast = document.getElementById('toast');
function avisar(){ if(!toast) return; toast.classList.add('on'); setTimeout(()=>toast.classList.remove('on'), 3200); }
document.addEventListener('click', e => {
  const a = e.target.closest('.js-wa'); if(!a) return;
  e.preventDefault();
  const msg = a.dataset.msg;
  if (msg && navigator.clipboard) { navigator.clipboard.writeText(msg).then(avisar).catch(()=>{}); }
  setTimeout(()=>window.open(WA, '_blank', 'noopener'), msg ? 450 : 0);
});

/* nav sólida ao rolar */
const nav = document.getElementById('nav');
const navOk = () => nav && nav.classList.toggle('solida', scrollY > 60);
addEventListener('scroll', navOk, {passive:true}); navOk();

/* A textura da capa se move enquanto está à vista. */
const ceu = document.querySelector('.hero-ceu');
if (ceu) {
  const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)');
  let visivel = false;
  function atualizarCeu() {
    if (!visivel || document.hidden || movimentoReduzido.matches) {
      ceu.pause();
      return;
    }
    if (!ceu.hasAttribute('src')) ceu.src = ceu.dataset.src;
    ceu.loop = true;
    ceu.play().catch(() => {});
  }
  new IntersectionObserver(([entrada]) => {
    visivel = entrada.isIntersecting;
    atualizarCeu();
  }).observe(ceu);
  movimentoReduzido.addEventListener('change', atualizarCeu);
  document.addEventListener('visibilitychange', atualizarCeu);
}

/* revelação */
const io = new IntersectionObserver(es => es.forEach(x => { if(x.isIntersecting){ x.target.classList.add('on'); io.unobserve(x.target);} }), {threshold:.12});
document.querySelectorAll('[data-rev]').forEach((el,i) => { el.style.transitionDelay = (i%4)*90+'ms'; io.observe(el); });

/* serviços: conteúdo dos modais */
const SERV = {
  avaliacao:{sc:'Serviço 01', t:'Avaliação neuropsicológica',
    sub:'Um retrato claro de como você pensa, aprende, lembra e se organiza, e do que fazer com isso.',
    o:'É uma investigação aprofundada do funcionamento cognitivo, comportamental e emocional. Com entrevistas, observação e testes padronizados, analiso habilidades como atenção, memória, linguagem, raciocínio, velocidade de processamento e funções executivas (planejar, organizar, controlar impulsos), sempre em diálogo com a história e o contexto de cada pessoa.',
    p:['Dificuldades de aprendizagem ou queda no rendimento escolar','Suspeita de TEA, TDAH ou outras condições do neurodesenvolvimento','Queixas de memória, atenção ou organização em adultos e idosos','Mudanças após AVC, traumatismo craniano ou outras condições neurológicas','Necessidade de um documento técnico para escola, médico ou outros profissionais'],
    r:'Uma devolutiva explicada com calma, um documento técnico com os resultados e orientações práticas para casa, escola, trabalho e equipe de saúde.',
    msg:'Olá, Gabriel! Vim pelo site e gostaria de saber mais sobre a avaliação neuropsicológica.'},
  neuro:{sc:'Serviço 02', t:'Investigação de TEA, TDAH e neurodivergências',
    sub:'Dar nome ao que você sente há anos, ou ao que percebe no seu filho, muda a forma de cuidar.',
    o:'É uma avaliação voltada a compreender características relacionadas ao Transtorno do Espectro Autista (TEA), ao Transtorno de Déficit de Atenção e Hiperatividade (TDAH) e a outras condições do neurodesenvolvimento. Mais do que confirmar ou descartar uma hipótese, o objetivo é entender o perfil da pessoa: suas dificuldades, mas também suas forças.',
    p:['Crianças com atraso na fala, pouca interação, rigidez ou agitação intensa','Adolescentes com dificuldades escolares, sociais ou emocionais persistentes','Adultos que se identificam com características de TDAH ou autismo e nunca foram avaliados','Famílias que buscam um diagnóstico bem fundamentado para planejar o cuidado'],
    r:'Uma compreensão fundamentada do funcionamento da pessoa, o documento técnico que embasa as hipóteses diagnósticas e um plano de próximos passos, em diálogo com médicos, escola e terapeutas quando necessário.',
    msg:'Olá, Gabriel! Vim pelo site e gostaria de saber como funciona a investigação de TEA/TDAH.'},
  reabilitacao:{sc:'Serviço 03', t:'Reabilitação neuropsicológica',
    sub:'Transformar o que a avaliação mostrou em mudanças reais no dia a dia.',
    o:'É uma intervenção planejada a partir dos resultados da avaliação, com metas concretas e acompanhamento da evolução. Trabalha o desenvolvimento ou a recuperação de habilidades cognitivas e funcionais, com estratégias práticas e orientação à família, à escola e às pessoas próximas, fundamentada em TCC e na Análise do Comportamento.',
    p:['Crianças e adolescentes neurodivergentes que precisam desenvolver habilidades','Pessoas com dificuldades de atenção, memória, organização ou planejamento','Recuperação de funções após lesões ou doenças neurológicas','Idosos que buscam preservar autonomia e funcionalidade'],
    r:'Um plano de intervenção com objetivos claros, estratégias para a rotina e acompanhamento contínuo do progresso.',
    msg:'Olá, Gabriel! Vim pelo site e gostaria de saber mais sobre a reabilitação neuropsicológica.'},
  terapia:{sc:'Serviço 04', t:'Psicoterapia individual',
    sub:'Um espaço seguro para entender o que você sente e construir novas formas de lidar com a vida.',
    o:'Acompanhamento psicológico individual, com base na Terapia Cognitivo-Comportamental, uma abordagem com forte respaldo científico. Juntos, entendemos como pensamentos, emoções e comportamentos se conectam, e desenvolvemos estratégias para os desafios que você vive hoje, sempre respeitando a sua história e o seu ritmo.',
    p:['Ansiedade, preocupação excessiva e estresse','Tristeza, desânimo e baixa autoestima','Conflitos nos relacionamentos, no trabalho ou nos estudos','Adaptação a um diagnóstico de TEA ou TDAH','Autoconhecimento e desenvolvimento pessoal'],
    r:'Sessões estruturadas, objetivos definidos em conjunto e um processo que você entende do começo ao fim.',
    msg:'Olá, Gabriel! Vim pelo site e gostaria de começar a psicoterapia.'}
};
const modal = document.getElementById('modal'), corpo = document.getElementById('modal-corpo');
function abrir(id){
  const s = SERV[id]; if(!s || !modal) return;
  corpo.innerHTML = `<span class="sc">${s.sc}</span><h3>${s.t}</h3><p class="sub">${s.sub}</p>
    <h4>O que é</h4><p>${s.o}</p><h4>Para quem é indicado</h4><ul>${s.p.map(x=>`<li>${x}</li>`).join('')}</ul>
    <h4>O que você recebe</h4><p>${s.r}</p>
    <a class="btn btn-ouro js-wa" href="#" data-msg="${s.msg}"><svg><use href="#wa"/></svg>Conversar sobre este serviço</a>`;
  modal.classList.add('aberto'); document.body.style.overflow='hidden';
}
function fechar(){ modal.classList.remove('aberto'); document.body.style.overflow=''; }
document.querySelectorAll('[data-modal]').forEach(c => c.addEventListener('click', () => abrir(c.dataset.modal)));
document.querySelectorAll('[data-abre]').forEach(c => c.addEventListener('click', () => setTimeout(()=>abrir(c.dataset.abre), 500)));
if (modal){
  modal.addEventListener('click', e => { if(e.target === modal || e.target.closest('.modal-fechar')) fechar(); });
  addEventListener('keydown', e => e.key === 'Escape' && fechar());
}
/* abrir pelo endereço: index.html#s-avaliacao (usado pela /bio) */
const h = location.hash.replace('#s-',''); if (SERV[h]) setTimeout(()=>abrir(h), 600);

/* FAQ: sanfona + busca */
document.querySelectorAll('.q button').forEach(b => b.addEventListener('click', () => {
  const q = b.parentElement, r = q.querySelector('.r'), aberta = q.classList.toggle('aberta');
  r.style.maxHeight = aberta ? r.scrollHeight + 'px' : 0;
}));
const busca = document.getElementById('busca');
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
if (busca) busca.addEventListener('input', () => {
  const t = norm(busca.value.trim()); let n = 0;
  document.querySelectorAll('.q').forEach(q => { const ok = !t || norm(q.textContent).includes(t); q.style.display = ok ? '' : 'none'; n += ok; });
  document.getElementById('faq-vazio').style.display = n ? 'none' : 'block';
});
