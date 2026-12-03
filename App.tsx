import { useState, useRef, useEffect, useMemo, useCallback, useContext, useReducer, useLayoutEffect, useImperativeHandle } from 'react';
import { Globe, Megaphone, Clapperboard, Instagram, Mail, Phone, MessageCircle, ArrowRight, ArrowUpRight, Check, Star, Camera, Video, Monitor, Palette, Clock, ChevronDown, ChevronUp, ChevronRight, ChevronLeft, Sparkles, MapPin, Send, ExternalLink, Play, Pause, X, Menu, Search, Heart, Eye, ThumbsUp, Share2, Link, Calendar, User, Users, Zap, Target, TrendingUp, Award, Briefcase, Building, Home, ShoppingBag, UtensilsCrossed, Scissors, Car, GraduationCap, HeartPulse, Dumbbell, Plane, Music, Film, Image, FileText, Download, Upload, Settings, HelpCircle, Info, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import imgImobiliario from './assets/3ab02893429e7e71-image_20261202_175710.webp';
import imgComercial from './assets/9079215ba7d37931-image_20261202_175709_1.webp';
import imgCampanha from './assets/f0ecd2a3fe170c4f-image_20261202_175713.webp';
import imgCosmeticos from './assets/38b7c2022cd874c8-image_20261202_175709.webp';
import imgGastronomia from './assets/5094e2863dd126fa-image_20261202_175709_2.webp';
import logoImg from './assets/2c6343616ce2dbe3-logo_creative_opus_transparente.png';



type Category = 'Todos' | 'Sites' | 'Vídeos' | 'Conteúdo';
type Model = { id:string; title:string; category:Exclude<Category,'Todos'>; days:string; desc:string; image?:string; includes:string[]; detail:string };

const MODELS: Model[] = [
  {id:'imobiliario',title:'Site Imobiliário de Luxo',category:'Sites',days:'7 dias',desc:'Uma vitrine digital à altura de empreendimentos exclusivos, com navegação leve e foco em conversão.',image:imgImobiliario,detail:'Pensado para quem vende exclusividade antes de vender um imóvel. Fotografia em destaque, busca intuitiva e contato sem fricção.',includes:['Design sob medida para a marca','Páginas de empreendimentos e captação','Formulário inteligente de atendimento','Otimização para celular e velocidade','Textos pensados para conversão']},
  {id:'ecommerce',title:'Site E-commerce Premium',category:'Sites',days:'10 dias',desc:'Loja elegante, rápida e confiável, com jornada de compra pensada para transformar visita em venda.',detail:'Uma experiência de compra que parece uma boutique: clara, refinada e sem distrações no caminho até o checkout.',includes:['Vitrine com curadoria visual','Páginas de produto completas','Checkout claro e seguro','Integração com formas de pagamento','Estrutura pronta para campanhas']},
  {id:'comercial',title:'Comercial Cinematográfico',category:'Vídeos',days:'10 dias',desc:'Narrativa visual com ritmo, luz e som de cinema para posicionar sua marca em outro patamar.',image:imgComercial,detail:'Um filme curto com alma de cinema. Cada cena constrói desejo, autoridade e lembrança de marca.',includes:['Roteiro e direção criativa','Captação em alta qualidade','Trilha, cor e montagem refinadas','Versão principal + cortes verticais','Entrega pronta para anúncios']},
  {id:'campanha',title:'Campanha de Marca Dourada',category:'Vídeos',days:'8 dias',desc:'Uma campanha com estética premium para lançar, reposicionar ou celebrar a sua marca.',image:imgCampanha,detail:'Conceito visual forte e mensagem precisa. A campanha nasce para ser lembrada — e compartilhada.',includes:['Conceito criativo da campanha','Filme principal de marca','Variações para redes sociais','Direção de arte dourada','Guia de uso da campanha']},
  {id:'cosmeticos',title:'Conteúdo Cosméticos de Luxo',category:'Conteúdo',days:'Entrega contínua',desc:'Conteúdo sensorial e sofisticado que traduz textura, ritual e desejo em cada publicação.',image:imgCosmeticos,detail:'Um calendário editorial que transforma cuidado em desejo e constrói uma comunidade em torno da marca.',includes:['Calendário editorial mensal','Produção fotográfica e em vídeo','Legendas com voz de marca','Cobertura de lançamentos','Relatório mensal de performance']},
  {id:'gastronomia',title:'Conteúdo Gastronomia Premium',category:'Conteúdo',days:'Entrega contínua',desc:'Histórias visuais que abrem o apetite e colocam o seu restaurante no roteiro das pessoas certas.',image:imgGastronomia,detail:'Do prato à atmosfera da casa: conteúdo que faz as pessoas sentirem o sabor antes mesmo de reservar.',includes:['Calendário editorial mensal','Ensaios de pratos e ambiente','Reels com narrativa gastronômica','Conteúdo para datas especiais','Relatório mensal de performance']},
];

const SERVICES = [
  {icon:Globe,title:'Sites',desc:'Sites que unem estética, velocidade e estratégia comercial.',items:['Sites institucionais premium','E-commerce de alto padrão','Landing pages para campanhas']},
  {icon:Megaphone,title:'Marketing',desc:'Estratégia e mídia com foco em crescimento real e mensurável.',items:['Posicionamento de marca','Campanhas e mídia paga','Funis de venda e conteúdo']},
  {icon:Clapperboard,title:'Vídeos & Produção Audiovisual',desc:'Filmes e campanhas com linguagem cinematográfica e alma de marca.',items:['Comerciais e filmes de marca','Conteúdo para redes sociais','Cobertura de eventos e lançamentos']},
  {icon:Instagram,title:'Conteúdo para Redes Sociais',desc:'Conteúdo consistente, bonito e pensado para construir desejo.',items:['Calendário editorial','Produção foto e vídeo','Gestão criativa de conteúdo']},
];

async function api(action:string, args:Record<string,unknown>){
  const res = await fetch('actions',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({action,args})});
  const json = await res.json().catch(()=>({}));
  if(!res.ok || json?.error) throw new Error(json?.error || 'Não foi possível concluir a operação.');
  return json.data;
}

function Logo({variant='header'}:{variant?:'header'|'footer'}){
  if(variant==='footer'){
    return <a href="#inicio" className="inline-block shrink-0 bg-transparent leading-none" aria-label="Creative Opus — início">
      <img src={logoImg} alt="Creative Opus" width={195} height={78} decoding="async" className="block h-auto w-[195px] bg-transparent object-contain" />
    </a>;
  }
  return <a href="#inicio" className="flex shrink-0 items-center bg-transparent leading-none" aria-label="Creative Opus — início">
    <img src={logoImg} alt="Creative Opus" width={300} height={130} decoding="async" fetchPriority="high" className="block h-[96px] w-auto bg-transparent object-contain lg:h-[130px]" />
  </a>;
}

export default function App(){
  const [menuOpen,setMenuOpen]=useState(false);
  const [filter,setFilter]=useState<Category>('Todos');
  const [selected,setSelected]=useState<Model|null>(null);
  const [form,setForm]=useState({name:'',whatsapp:'',service:'Sites',budget:'R$ 3.000 – R$ 6.000',model:'',message:''});
  const [status,setStatus]=useState<'idle'|'saving'|'error'|'success'>('idle');
  const [errorMsg,setErrorMsg]=useState('');
  const [savedCount,setSavedCount]=useState<number|null>(null);
  const [backendOk,setBackendOk]=useState(true);
  const formRef=useRef<HTMLDivElement>(null);

  useEffect(()=>{
    const els=document.querySelectorAll('.reveal');
    const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting) e.target.classList.add('is-visible')}),{threshold:.12});
    els.forEach(el=>io.observe(el)); return ()=>io.disconnect();
  },[filter]);

  useEffect(()=>{
    api('records.list',{collection:'project_requests',limit:1}).then(()=>setBackendOk(true)).catch(()=>setBackendOk(false));
  },[]);

  const filtered=useMemo(()=> filter==='Todos'?MODELS:MODELS.filter(m=>m.category===filter),[filter]);

  const goToForm=(model?:Model)=>{
    if(model) setForm(f=>({...f,model:model.title,service:model.category==='Vídeos'?'Vídeos & Produção Audiovisual':model.category==='Conteúdo'?'Conteúdo':model.category==='Sites'?'Sites':f.service}));
    setSelected(null); setMenuOpen(false);
    document.getElementById('contato')?.scrollIntoView({behavior:'smooth'});
    setTimeout(()=>document.getElementById('nome')?.focus({preventScroll:true}),650);
  };
  const openDetail=(m:Model)=>{setSelected(m); document.body.style.overflow='hidden';};
  const closeDetail=()=>{setSelected(null); document.body.style.overflow='';};

  const submit=async(e:React.FormEvent)=>{
    e.preventDefault();
    if(!form.name.trim()||!form.whatsapp.trim()||!form.message.trim()){
      setErrorMsg('Preencha nome, WhatsApp e conte um pouco sobre o projeto.'); setStatus('error'); return;
    }
    setStatus('saving'); setErrorMsg('');
    const key=`project-${Date.now()}-${Math.random().toString(36).slice(2,8)}`;
    try{
      await api('records.create',{collection:'project_requests',idempotency_key:key,value:{...form,submitted_at:new Date().toISOString(),status:'new'}});
      try{ const r:any=await api('records.list',{collection:'project_requests',limit:1}); if(Array.isArray(r?.records)) setSavedCount(r.records.length);}catch{}
      setStatus('success');
    }catch(err){ setErrorMsg(err instanceof Error?err.message:'Não foi possível enviar agora. Tente novamente.'); setStatus('error'); }
  };

  return <div data-safe-area-inset-root className="min-h-screen bg-[var(--bg)] text-white overflow-x-clip" style={{boxSizing:'border-box',paddingTop:'var(--safe-area-inset-top)'}}>
    {/* HEADER */}
    <header data-safe-area-sticky-top className="sticky z-40 border-b border-[#D4AF37] bg-[#0A0A0A]" style={{top:'var(--safe-area-inset-top)'}}>
      <div className="relative mx-auto flex h-[112px] max-w-7xl items-center justify-between px-4 sm:h-[128px] sm:px-6 lg:h-[148px] lg:px-8">
        <Logo/>
        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 text-[12px] font-semibold tracking-[0.16em] text-white lg:flex" aria-label="Navegação principal">
          <a className="transition hover:text-[#D4AF37]" href="#inicio">INÍCIO</a><a className="transition hover:text-[#D4AF37]" href="#servicos">SERVIÇOS</a><a className="transition hover:text-[#D4AF37]" href="#modelos">MODELOS</a><a className="transition hover:text-[#D4AF37]" href="#como-funciona">COMO FUNCIONA</a><a className="transition hover:text-[#D4AF37]" href="#contato">CONTATO</a>
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={()=>goToForm()} className="hidden rounded-full bg-[#D4AF37] px-4 py-2 text-[12px] font-extrabold tracking-wide text-black shadow-[0_8px_24px_rgba(212,175,55,.22)] transition hover:bg-[#F5E6B8] sm:block">Solicitar Projeto</button>
          <button onClick={()=>setMenuOpen(v=>!v)} aria-label={menuOpen?'Fechar menu':'Abrir menu'} className="grid h-10 w-10 place-items-center rounded-full border border-[rgba(212,175,55,.45)] lg:hidden">{menuOpen?<X size={20}/>:<Menu size={20}/>}</button>
        </div>
      </div>
      {menuOpen && <div className="border-t border-[rgba(212,175,55,.18)] bg-[#0A0A0A] px-5 py-5 lg:hidden">
        <nav className="grid gap-1 font-serif-lux text-2xl"><a onClick={()=>setMenuOpen(false)} href="#inicio">Início</a><a onClick={()=>setMenuOpen(false)} href="#servicos">Serviços</a><a onClick={()=>setMenuOpen(false)} href="#modelos">Modelos</a><a onClick={()=>setMenuOpen(false)} href="#como-funciona">Como Funciona</a><a onClick={()=>setMenuOpen(false)} href="#contato">Contato</a></nav>
        <button onClick={()=>goToForm()} className="mt-5 w-full rounded-full bg-[var(--gold)] py-3.5 font-bold text-black">Solicitar Projeto</button>
      </div>}
    </header>

    <main>
      {/* HERO */}
      <section id="inicio" className="relative overflow-hidden bg-[#0A0A0A]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute left-1/2 top-[46%] h-[560px] w-[min(900px,120vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(212,175,55,.18),rgba(212,175,55,.06)_55%,transparent_75%)] blur-[40px]" />
          <div className="absolute inset-x-0 top-[132px] h-px bg-[rgba(212,175,55,.14)]" />
          <div className="absolute inset-x-0 bottom-[168px] hidden h-px bg-[rgba(212,175,55,.12)] sm:block" />
          <div className="absolute bottom-0 left-[12%] top-24 hidden w-px bg-[rgba(212,175,55,.10)] lg:block" />
          <div className="absolute bottom-0 right-[12%] top-24 hidden w-px bg-[rgba(212,175,55,.10)] lg:block" />
        </div>
        <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-20 text-center sm:px-6 sm:pb-24 sm:pt-28 lg:pb-28 lg:pt-32">
          <div className="rise flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[rgba(212,175,55,.55)] sm:w-12" aria-hidden="true" />
            <p className="text-[10px] font-bold tracking-[0.28em] text-[#D4AF37] sm:text-[11px]">AGÊNCIA CRIATIVA PREMIUM • SITES • MARKETING • VÍDEOS • CONTEÚDO</p>
            <span className="h-px w-8 bg-[rgba(212,175,55,.55)] sm:w-12" aria-hidden="true" />
          </div>
          <h1 className="rise rise-1 font-serif-lux mt-8 text-[clamp(2.75rem,8.5vw,6.25rem)] leading-[0.98] tracking-[-0.02em]">
            <span className="block text-white">Criamos Sites, Vídeos e</span>
            <span className="gold-text block italic">Conteúdo que vendem por você.</span>
          </h1>
          <p className="rise rise-2 mx-auto mt-7 max-w-xl text-base leading-relaxed text-[#E9E2D2] sm:text-lg">Design refinado, narrativa cinematográfica e estratégia comercial para sua marca parecer premium — e vender todos os dias.</p>
          <div className="rise rise-3 mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#modelos" className="w-full rounded-full bg-[#D4AF37] px-8 py-4 text-center text-sm font-extrabold text-black transition hover:bg-[#F5E6B8] sm:w-auto">Ver Modelos <ArrowRight className="inline" size={16}/></a>
            <button onClick={()=>goToForm()} className="w-full rounded-full border border-[#D4AF37] px-8 py-4 text-sm font-bold text-[#F5E6B8] transition hover:bg-[rgba(212,175,55,.1)] sm:w-auto">Solicitar Projeto</button>
          </div>
          <dl className="rise rise-4 mx-auto mt-16 grid max-w-3xl grid-cols-3 divide-x divide-[rgba(212,175,55,.4)] border-y border-[rgba(212,175,55,.4)] py-6 sm:mt-20">
            <div className="px-2"><dt className="font-serif-lux text-2xl text-[#F5E6B8] sm:text-4xl">+120</dt><dd className="mt-2 text-[10px] leading-tight tracking-wide text-[#C9C2B4] sm:text-xs">Projetos</dd></div>
            <div className="px-2"><dt className="font-serif-lux text-2xl text-[#F5E6B8] sm:text-4xl">98%</dt><dd className="mt-2 text-[10px] leading-tight tracking-wide text-[#C9C2B4] sm:text-xs">Clientes Satisfeitos</dd></div>
            <div className="px-2"><dt className="font-serif-lux text-2xl text-[#F5E6B8] sm:text-4xl">7 Dias</dt><dd className="mt-2 text-[10px] leading-tight tracking-wide text-[#C9C2B4] sm:text-xs">Prazo Médio</dd></div>
          </dl>
        </div>
      </section>

      {/* SERVICES */}
      <section id="servicos" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal max-w-3xl"><p className="text-xs font-bold tracking-[0.28em] text-[var(--gold)]">SERVIÇOS</p><h2 className="mt-4 font-serif-lux text-4xl leading-tight sm:text-5xl">Tudo o que sua marca precisa para <span className="gold-text italic">ser desejada.</span></h2><p className="mt-4 leading-relaxed text-[#C9C2B4]">Quatro frentes, um mesmo padrão: sofisticação, clareza e resultado.</p></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s,i)=><article key={s.title} className="reveal card-hover rounded-3xl border border-[rgba(255,255,255,.09)] bg-[#111110] p-6 sm:p-7" style={{transitionDelay:`${i*40}ms`}}><div className="grid h-12 w-12 place-items-center rounded-full border border-[rgba(212,175,55,.45)] bg-[rgba(212,175,55,.08)] text-[var(--gold)]"><s.icon size={22}/></div><h3 className="mt-5 font-serif-lux text-[22px] leading-snug">{s.title}</h3><p className="mt-2 text-sm leading-relaxed text-[#C9C2B4]">{s.desc}</p><ul className="mt-5 space-y-2 border-t border-[rgba(255,255,255,.08)] pt-4">{s.items.map(x=><li key={x} className="flex gap-2 text-[13px] text-[#E4DCCB]"><Check size={15} className="mt-0.5 shrink-0 text-[var(--gold)]"/>{x}</li>)}</ul></article>)}
        </div>
      </section>

      {/* MODELS */}
      <section id="modelos" className="border-y border-[rgba(212,175,55,.18)] bg-[#0D0D0B] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="reveal flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"><div><p className="text-xs font-bold tracking-[0.28em] text-[var(--gold)]">PORTFÓLIO / MODELOS</p><h2 className="mt-4 font-serif-lux text-4xl leading-tight sm:text-5xl">Comece de um modelo.<br/><span className="gold-text italic">Termine com a sua marca.</span></h2></div><p className="max-w-md leading-relaxed text-[#C9C2B4]">Escolha um ponto de partida. A gente personaliza cores, textos, imagens e estrutura para a sua marca — sem começar do zero.</p></div>
          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar modelos">{(['Todos','Sites','Vídeos','Conteúdo'] as Category[]).map(c=><button key={c} role="tab" aria-selected={filter===c} onClick={()=>setFilter(c)} className={`rounded-full border px-5 py-2.5 text-sm font-bold transition ${filter===c?'border-[var(--gold)] bg-[var(--gold)] text-black':'border-[rgba(255,255,255,.16)] text-[#DAD2BE] hover:border-[var(--gold)]'}`}>{c}</button>)}</div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map(m=><article key={m.id} className="group card-hover overflow-hidden rounded-3xl border border-[rgba(255,255,255,.09)] bg-[#121210]">
              <button onClick={()=>openDetail(m)} className="block w-full text-left" aria-label={`Ver detalhes de ${m.title}`}>
                {m.image?<div className="relative aspect-[16/10] overflow-hidden"><img src={m.image} alt={m.title} className="img-zoom h-full w-full object-cover"/><span className="absolute left-4 top-4 rounded-full bg-[rgba(10,10,10,.82)] px-3 py-1 text-[11px] font-bold tracking-widest text-[var(--gold-light)] backdrop-blur">{m.category.toUpperCase()}</span></div>:<div className="relative flex aspect-[16/10] flex-col justify-end overflow-hidden bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,.28),transparent_45%),#171713] p-6"><span className="absolute left-4 top-4 rounded-full bg-[rgba(10,10,10,.82)] px-3 py-1 text-[11px] font-bold tracking-widest text-[var(--gold-light)]">{m.category.toUpperCase()}</span><Sparkles className="text-[var(--gold)]"/><p className="mt-3 font-serif-lux text-2xl leading-tight">Sua loja, com cara de boutique.</p></div>}
              </button>
              <div className="p-5 sm:p-6"><h3 className="font-serif-lux text-[22px] leading-tight">{m.title}</h3><p className="mt-3 min-h-[66px] text-sm leading-relaxed text-[#C9C2B4]">{m.desc}</p><div className="mt-4 flex items-center gap-2 border-t border-[rgba(255,255,255,.08)] pt-4"><Clock className="shrink-0 text-[var(--gold)]" size={18}/><div><p className="text-[11px] tracking-widest text-[#9C957F]">PRAZO ESTIMADO</p><p className="mt-0.5 text-sm font-bold text-[#E4DCCB]">{m.days}</p></div></div><div className="mt-5 flex flex-col items-center gap-2.5"><button onClick={()=>goToForm(m)} className="rounded-[999px] border border-[var(--gold)] bg-[var(--gold)] px-[18px] py-[10px] text-[12px] font-medium uppercase tracking-[1.5px] text-black transition hover:bg-[var(--gold-light)] hover:border-[var(--gold-light)] sm:text-[13px]">Quero um igual a esse</button><button onClick={()=>openDetail(m)} className="py-1 text-center text-[12px] font-medium uppercase tracking-[1.5px] text-[var(--gold)] underline decoration-1 underline-offset-4 transition hover:text-[var(--gold-light)] sm:text-[13px]">Ver detalhes</button></div></div>
            </article>)}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="como-funciona" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="reveal text-center"><p className="text-xs font-bold tracking-[0.28em] text-[var(--gold)]">COMO FUNCIONA</p><h2 className="mx-auto mt-4 max-w-2xl font-serif-lux text-4xl leading-tight sm:text-5xl">Um processo simples, <span className="gold-text italic">sem complicação.</span></h2></div>
        <div className="relative mt-12 grid gap-8 md:grid-cols-3"><div className="absolute left-[16%] right-[16%] top-10 hidden h-px bg-[rgba(212,175,55,.35)] md:block"/>{[{n:'01',t:'Você escolhe o modelo',d:'Explore o portfólio e escolha o modelo que mais combina com o momento da sua marca.'},{n:'02',t:'A gente personaliza para sua marca',d:'Adaptamos cores, textos, imagens e estrutura para que tudo pareça — e seja — seu.'},{n:'03',t:'Você aprova e publica',d:'Você revisa cada detalhe, aprova com confiança e a gente publica para o mundo ver.'}].map((s,i)=><div key={s.n} className="reveal relative text-center"><div className="relative z-10 mx-auto grid h-20 w-20 place-items-center rounded-full border border-[var(--gold)] bg-[#0A0A0A] font-serif-lux text-2xl gold-text">{s.n}</div><h3 className="mt-5 font-serif-lux text-2xl">{s.t}</h3><p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-[#C9C2B4]">{s.d}</p></div>)}</div>
        <div className="reveal mt-12 rounded-3xl border border-[rgba(212,175,55,.3)] bg-[#15140F] p-6 text-center sm:p-8"><div className="flex flex-wrap items-center justify-center gap-2 text-sm text-[#E7DFCB]"><Star size={16} className="text-[var(--gold)]"/> Revisão guiada <span className="text-[var(--gold)]">•</span> Comunicação direta <span className="text-[var(--gold)]">•</span> Entrega dentro do prazo</div><button onClick={()=>goToForm()} className="mt-5 rounded-full bg-[var(--gold)] px-7 py-3.5 text-sm font-extrabold text-black">Começar meu projeto</button></div>
      </section>

      {/* FORM */}
      <section id="contato" ref={formRef} className="border-t border-[rgba(212,175,55,.18)] bg-[#0D0D0B] py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
          <div className="reveal"><p className="text-xs font-bold tracking-[0.28em] text-[var(--gold)]">SOLICITAR PROJETO</p><h2 className="mt-4 font-serif-lux text-4xl leading-[1.05] sm:text-5xl">Vamos criar algo <span className="gold-text italic">inesquecível?</span></h2><p className="mt-4 leading-relaxed text-[#C9C2B4]">Conte sobre a sua marca e o que você imagina. Respondemos com uma proposta clara, prazo e próximos passos.</p><div className="mt-8 space-y-4"><a href="https://instagram.com/creativeopusagency" target="_blank" rel="noopener" className="flex items-center gap-3 rounded-2xl border border-[rgba(255,255,255,.09)] bg-[#111110] p-4 hover:border-[var(--gold)]"><Instagram className="text-[var(--gold)]"/><span><span className="block text-xs text-[#9C957F]">Instagram</span><span className="font-bold">@creativeopusagency</span></span></a><a href="mailto:creativeopusagency@gmail.com" target="_blank" rel="noopener" className="flex items-center gap-3 rounded-2xl border border-[rgba(255,255,255,.09)] bg-[#111110] p-4 hover:border-[var(--gold)]"><Mail className="text-[var(--gold)]"/><span><span className="block text-xs text-[#9C957F]">E-mail</span><span className="font-bold [overflow-wrap:anywhere]">creativeopusagency@gmail.com</span></span></a><a href="https://wa.me/554891155722?text=Ol%C3%A1%20Creative%20Opus!%20Quero%20um%20projeto" target="_blank" rel="noopener" className="flex items-center gap-3 rounded-2xl border border-[rgba(255,255,255,.09)] bg-[#111110] p-4 hover:border-[var(--gold)]"><MessageCircle className="shrink-0 text-[var(--gold)]"/><span><span className="block text-xs text-[#9C957F]">WhatsApp</span><span className="font-bold [overflow-wrap:anywhere]">+55 48 9115-5722</span></span></a></div><div className="mt-4 grid gap-3 sm:grid-cols-2"><a href="https://wa.me/554891155722?text=Ol%C3%A1%20Creative%20Opus!%20Quero%20um%20projeto" target="_blank" rel="noopener" className="flex items-center justify-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3.5 text-sm font-extrabold text-black transition hover:bg-[var(--gold-light)]"><MessageCircle size={17}/> Chamar no WhatsApp</a><a href="mailto:creativeopusagency@gmail.com" target="_blank" rel="noopener" className="flex items-center justify-center gap-2 rounded-full border border-[var(--gold)] px-5 py-3.5 text-sm font-bold text-[var(--gold-light)] transition hover:bg-[rgba(212,175,55,.1)]"><Mail size={17}/> Enviar E-mail</a></div>{!backendOk && <p className="mt-4 rounded-xl border border-[rgba(212,175,55,.35)] bg-[rgba(212,175,55,.08)] px-4 py-3 text-sm text-[#E7DFCB]">O formulário está temporariamente indisponível para salvar. Você ainda pode falar pelo Instagram ou e-mail acima.</p>}</div>

          <div className="reveal rounded-[28px] border border-[rgba(212,175,55,.32)] bg-[#121210] p-5 shadow-[0_30px_70px_rgba(0,0,0,.45)] sm:p-8">
            {status==='success'?<div className="pop py-8 text-center"><div className="mx-auto grid h-20 w-20 place-items-center rounded-full border-2 border-[var(--gold)] bg-[rgba(212,175,55,.12)]"><BadgeCheck size={38} className="text-[var(--gold)]"/></div><h3 className="mt-6 font-serif-lux text-3xl">Recebemos seu projeto!</h3><p className="mx-auto mt-3 max-w-sm leading-relaxed text-[#C9C2B4]">Obrigado, {form.name.split(' ')[0] || 'você'}. Sua solicitação foi registrada e em breve a equipe Creative Opus retorna com os próximos passos.</p>{savedCount!==null && <p className="mt-3 text-xs text-[#9C957F]">Solicitação registrada com sucesso.</p>}<div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row"><button onClick={()=>{setForm({name:'',whatsapp:'',service:'Sites',budget:'R$ 3.000 – R$ 6.000',model:'',message:''});setStatus('idle')}} className="rounded-full bg-[var(--gold)] px-6 py-3.5 text-sm font-extrabold text-black">Enviar outro projeto</button><a href="https://instagram.com/creativeopusagency" target="_blank" rel="noopener" className="rounded-full border border-[var(--gold)] px-6 py-3.5 text-sm font-bold text-[var(--gold-light)]">Instagram</a></div></div>:<form onSubmit={submit} noValidate>
              <h3 className="font-serif-lux text-2xl">Conte sobre o seu projeto</h3><p className="mt-1 text-sm text-[#A8A08D]">Preenchimento rápido — cerca de 1 minuto.</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="grid gap-2 text-sm font-semibold">Nome completo<input id="nome" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Seu nome" className="rounded-xl px-4 py-3.5" required/></label><label className="grid gap-2 text-sm font-semibold">WhatsApp<input value={form.whatsapp} onChange={e=>setForm({...form,whatsapp:e.target.value})} placeholder="(00) 00000-0000" className="rounded-xl px-4 py-3.5" required/></label></div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2"><label className="grid gap-2 text-sm font-semibold">Tipo de serviço<select value={form.service} onChange={e=>setForm({...form,service:e.target.value})} className="rounded-xl px-4 py-3.5"><option>Sites</option><option>Marketing</option><option>Vídeos & Produção Audiovisual</option><option>Conteúdo</option></select></label><label className="grid gap-2 text-sm font-semibold">Orçamento<select value={form.budget} onChange={e=>setForm({...form,budget:e.target.value})} className="rounded-xl px-4 py-3.5"><option>Até R$ 1.500</option><option>R$ 1.500 – R$ 3.000</option><option>R$ 3.000 – R$ 6.000</option><option>Acima de R$ 6.000</option></select></label></div>
              <label className="mt-4 grid gap-2 text-sm font-semibold">Modelo de interesse<select value={form.model} onChange={e=>setForm({...form,model:e.target.value})} className="rounded-xl px-4 py-3.5"><option value="">Ainda não sei / quero uma indicação</option>{MODELS.map(m=><option key={m.id} value={m.title}>{m.title}</option>)}</select></label>
              <label className="mt-4 grid gap-2 text-sm font-semibold">Mensagem<textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} rows={4} placeholder="Conte sobre sua marca, objetivo e prazo ideal..." className="resize-none rounded-xl px-4 py-3.5" required/></label>
              {status==='error' && <p role="alert" className="mt-4 rounded-xl border border-[rgba(212,175,55,.4)] bg-[rgba(212,175,55,.08)] px-4 py-3 text-sm">{errorMsg}</p>}
              <button disabled={status==='saving'} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--gold)] py-4 text-sm font-extrabold text-black transition disabled:opacity-60 hover:bg-[var(--gold-light)]">{status==='saving'?'Enviando...':'Solicitar Projeto'} <ArrowRight size={16}/></button>
              <p className="mt-3 text-center text-xs text-[#8F8879]">Ao enviar, sua solicitação fica registrada para a equipe Creative Opus.</p>
            </form>}
          </div>
        </div>
      </section>
    </main>

    <footer className="border-t border-[rgba(212,175,55,.22)] bg-[#070707] px-4 py-12 sm:px-6 lg:px-8"><div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_.8fr_.8fr]"><div><Logo variant="footer"/><p className="mt-4 max-w-sm leading-relaxed text-[#BDB6A7]">Sites, vídeos e conteúdo com padrão premium — feitos para vender por você.</p><div className="mt-5 flex gap-2"><a href="https://instagram.com/creativeopusagency" target="_blank" rel="noopener" aria-label="Instagram Creative Opus" className="grid h-10 w-10 place-items-center rounded-full border border-[rgba(212,175,55,.4)] text-[var(--gold)]"><Instagram size={18}/></a><a href="mailto:creativeopusagency@gmail.com" target="_blank" rel="noopener" aria-label="E-mail Creative Opus — creativeopusagency@gmail.com" className="grid h-10 w-10 place-items-center rounded-full border border-[rgba(212,175,55,.4)] text-[var(--gold)]"><Mail size={18}/></a><a href="https://wa.me/554891155722?text=Ol%C3%A1%20Creative%20Opus!%20Quero%20um%20projeto" target="_blank" rel="noopener" aria-label="WhatsApp Creative Opus — +55 48 9115-5722" className="grid h-10 w-10 place-items-center rounded-full border border-[rgba(212,175,55,.4)] text-[var(--gold)]"><MessageCircle size={18}/></a></div></div><div><h3 className="text-xs font-bold tracking-[0.22em] text-[var(--gold)]">NAVEGAÇÃO</h3><nav className="mt-4 grid gap-2 text-sm text-[#D5CCB8]"><a href="#inicio">Início</a><a href="#servicos">Serviços</a><a href="#modelos">Modelos</a><a href="#como-funciona">Como Funciona</a><a href="#contato">Contato</a></nav></div><div><h3 className="text-xs font-bold tracking-[0.22em] text-[var(--gold)]">CONTATO</h3><div className="mt-4 grid gap-2 text-sm text-[#D5CCB8]"><a href="https://instagram.com/creativeopusagency" target="_blank" rel="noopener">Instagram @creativeopusagency</a><a href="mailto:creativeopusagency@gmail.com" target="_blank" rel="noopener" className="[overflow-wrap:anywhere]">creativeopusagency@gmail.com</a><a href="https://wa.me/554891155722?text=Ol%C3%A1%20Creative%20Opus!%20Quero%20um%20projeto" target="_blank" rel="noopener" className="[overflow-wrap:anywhere]">WhatsApp +55 48 9115-5722</a></div></div></div><div className="mx-auto mt-10 max-w-7xl border-t border-[rgba(255,255,255,.08)] pt-5 text-center text-xs text-[#8F8879]">© {new Date().getFullYear()} Creative Opus. Todos os direitos reservados.</div></footer>

    {/* FLOATING WHATSAPP */}
    <a href="https://wa.me/554891155722?text=Ol%C3%A1%20Creative%20Opus!%20Quero%20um%20projeto" target="_blank" rel="noopener" aria-label="Chamar no WhatsApp — Creative Opus +55 48 9115-5722" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[var(--gold)] text-black shadow-[0_16px_40px_rgba(0,0,0,.55),0_0_0_1px_rgba(212,175,55,.45)] transition hover:bg-[var(--gold-light)] sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"><MessageCircle size={28} strokeWidth={2.2}/></a>

    {/* DETAIL MODAL */}
    {selected && <div className="fixed inset-0 z-50 overflow-y-auto bg-[rgba(0,0,0,.88)] backdrop-blur-sm pt-[max(1rem,var(--safe-area-inset-top))] pb-6" role="dialog" aria-modal="true" aria-label={`Detalhes de ${selected.title}`} onClick={closeDetail}><div className="min-h-full flex items-start sm:items-center justify-center px-3 sm:px-6"><div className="w-full max-w-3xl overflow-hidden rounded-[26px] border border-[rgba(212,175,55,.35)] bg-[#111110] shadow-2xl" onClick={e=>e.stopPropagation()}>
      <div className="relative">{selected.image?<img src={selected.image} alt={selected.title} className="max-h-[380px] w-full object-cover"/>:<div className="flex h-56 flex-col justify-end bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,.28),transparent_45%),#171713] p-6"><Sparkles className="text-[var(--gold)]"/><p className="mt-3 font-serif-lux text-2xl">Sua loja, com cara de boutique.</p></div>}<button onClick={closeDetail} className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-black/70 text-white" aria-label="Fechar detalhes"><X size={20}/></button><span className="absolute bottom-4 left-4 rounded-full bg-[rgba(10,10,10,.85)] px-3 py-1 text-[11px] font-bold tracking-widest text-[var(--gold-light)]">{selected.category.toUpperCase()}</span></div>
      <div className="p-5 sm:p-8"><h3 className="font-serif-lux text-3xl leading-tight sm:text-4xl">{selected.title}</h3><p className="mt-3 leading-relaxed text-[#C9C2B4]">{selected.detail}</p><div className="mt-6 grid gap-3 sm:grid-cols-2"><div className="rounded-2xl border border-[rgba(255,255,255,.09)] p-4"><p className="text-[11px] tracking-widest text-[#9C957F]">PRAZO ESTIMADO</p><p className="mt-1 font-serif-lux text-xl">{selected.days}</p></div><div className="rounded-2xl border border-[rgba(212,175,55,.35)] bg-[rgba(212,175,55,.07)] p-4"><p className="text-[11px] tracking-widest text-[#9C957F]">INVESTIMENTO</p><p className="mt-1 font-serif-lux text-xl gold-text">Investimento sob consulta</p><p className="mt-1 text-sm leading-relaxed text-[#C9C2B4]">Valor personalizado de acordo com o escopo do seu projeto.</p></div></div><h4 className="mt-7 flex items-center gap-2 font-serif-lux text-xl"><ChevronDown className="text-[var(--gold)]" size={18}/> O que está incluso</h4><ul className="mt-4 grid gap-2 sm:grid-cols-2">{selected.includes.map(x=><li key={x} className="flex gap-2 text-sm text-[#E2DAC7]"><Check size={17} className="mt-0.5 shrink-0 text-[var(--gold)]"/>{x}</li>)}</ul><div className="mt-8 flex flex-col gap-3 sm:flex-row"><button onClick={()=>goToForm(selected)} className="flex-1 rounded-full bg-[var(--gold)] py-4 text-sm font-extrabold text-black">Solicitar este modelo</button><button onClick={closeDetail} className="flex items-center justify-center gap-2 rounded-full border border-[rgba(255,255,255,.2)] px-6 py-4 text-sm font-bold"><ArrowLeft size={16}/> Voltar</button></div></div>
    </div></div></div>}
  </div>;
}
