import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  AtSign,
  BadgeCheck,
  CalendarCheck,
  Check,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  LockKeyhole,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRoundCheck,
  X,
  Zap,
} from 'lucide-react';
import { siteConfig } from './config';

const opportunities = [
  { hospital: 'Hospital Santa Helena', specialty: 'Clínica médica', city: 'Curitiba, PR', date: '22 jun', period: '07h–19h', value: 'R$ 1.800', tag: 'Novo' },
  { hospital: 'UPA Central', specialty: 'Pronto atendimento', city: 'São José dos Pinhais, PR', date: '24 jun', period: '19h–07h', value: 'R$ 1.650', tag: 'Alta procura' },
  { hospital: 'Clínica Horizonte', specialty: 'Ambulatório', city: 'Curitiba, PR', date: '26 jun', period: '13h–19h', value: 'R$ 980', tag: '6 horas' },
];

const faqs = [
  ['Quem pode se cadastrar na Escaleasy?', 'Médicos com CPF válido e CRM ativo na UF das vagas. Algumas oportunidades de especialidade também exigem RQE compatível.'],
  ['Como encontro plantões?', 'Após completar seu perfil, você visualiza oportunidades organizadas por local, data, especialidade, duração e valor. Use os filtros para encontrar o que combina com sua rotina.'],
  ['Consigo ver o valor antes de aceitar?', 'Sim. Antes da confirmação, a Escaleasy apresenta o valor bruto, a taxa aplicável, o valor líquido previsto e a data proposta para depósito.'],
  ['A Escaleasy substitui grupos de mensagens?', 'Essa é a ideia: concentrar oportunidades, critérios, agenda e acompanhamento em um ambiente próprio, sem depender de mensagens dispersas para encontrar plantões.'],
  ['Como funciona a segurança do cadastro?', 'O cadastro considera validação de identidade, CRM e requisitos profissionais. A plataforma aplica controles de acesso e não processa dados de pacientes.'],
  ['Posso cancelar um plantão?', 'Cancelamentos com mais de 72 horas de antecedência não geram multa. As demais condições são apresentadas com clareza antes da confirmação.'],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formSent, setFormSent] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goToSignup = () => {
    window.location.href = `${siteConfig.appUrl}/register-doctor`;
  };

  const submitDemo = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormSent(true);
    event.currentTarget.reset();
  };

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container nav-wrap">
          <a className="logo-link" href="#inicio" aria-label="Escaleasy - início">
            <img src="/assets/escaleasy-logo.png" alt="Escaleasy" />
          </a>
          <nav className={menuOpen ? 'nav-links is-open' : 'nav-links'} aria-label="Navegação principal">
            <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Como funciona</a>
            <a href="#beneficios" onClick={() => setMenuOpen(false)}>Benefícios</a>
            <a href="#seguranca" onClick={() => setMenuOpen(false)}>Segurança</a>
            <a href="#duvidas" onClick={() => setMenuOpen(false)}>Dúvidas</a>
          </nav>
          <div className="nav-actions">
            <a className="text-link" href={`${siteConfig.appUrl}/login`}>Entrar</a>
            <button className="button button-small" onClick={goToSignup}>Criar conta</button>
          </div>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu" aria-expanded={menuOpen}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <div className="eyebrow"><Sparkles size={15} /> Tecnologia humana para sua escala</div>
              <h1>Seu próximo plantão começa com uma <span>escolha melhor.</span></h1>
              <p>Encontre oportunidades compatíveis com seu perfil, organize sua agenda e acompanhe seus ganhos sem depender de conversas perdidas em grupos.</p>
              <div className="hero-actions">
                <button className="button button-primary" onClick={goToSignup}>Criar minha conta <ArrowRight size={18} /></button>
                <a className="button button-secondary" href="#demonstracao">Agendar demonstração</a>
              </div>
              <div className="hero-trust">
                <span><Check size={16} /> Cadastro gratuito</span>
                <span><Check size={16} /> Oportunidades organizadas</span>
                <span><Check size={16} /> Transparência no aceite</span>
              </div>
            </div>

            <div className="hero-product reveal reveal-delay">
              <div className="floating-note note-top"><BadgeCheck size={18} /><div><strong>CRM verificado</strong><small>Perfil pronto para oportunidades</small></div></div>
              <div className="phone-shell">
                <div className="phone-screen">
                  <div className="app-top">
                    <img src="/assets/escaleasy-mark-light.png" alt="" />
                    <span>ESCALEASY</span>
                    <div className="avatar-mini">JS</div>
                  </div>
                  <div className="app-welcome"><small>Bom dia, Dr. João</small><h3>Encontre seu próximo plantão</h3></div>
                  <div className="search-bar"><Search size={16} /><span>Especialidade ou cidade</span></div>
                  <div className="app-label"><span>Oportunidades para você</span><small>Ver todas</small></div>
                  <div className="app-shift featured">
                    <div className="shift-head"><span className="shift-tag">NOVO</span><strong>R$ 1.800</strong></div>
                    <h4>Hospital Santa Helena</h4><p>Clínica médica</p>
                    <div className="shift-details"><span><CalendarCheck size={13} />22 jun</span><span><Clock3 size={13} />07h–19h</span></div>
                    <div className="shift-location"><MapPin size={13} />Curitiba, PR</div>
                  </div>
                  <div className="app-shift muted"><div><h4>UPA Central</h4><p>Pronto atendimento</p></div><strong>R$ 1.650</strong></div>
                  <div className="app-tabs"><span className="active"><Search size={16} />Buscar</span><span><CalendarCheck size={16} />Agenda</span><span><UserRoundCheck size={16} />Perfil</span></div>
                </div>
              </div>
              <div className="floating-note note-bottom"><CalendarCheck size={18} /><div><strong>Agenda atualizada</strong><small>Plantão confirmado para 22 jun</small></div></div>
            </div>
          </div>
        </section>

        <section className="trust-strip">
          <div className="container trust-grid">
            <div><ShieldCheck /><span><strong>Seguro</strong>Proteção dos seus dados</span></div>
            <div><Zap /><span><strong>Simples</strong>Da busca ao aceite</span></div>
            <div><BadgeCheck /><span><strong>Profissional</strong>Critérios claros</span></div>
            <div><Stethoscope /><span><strong>Feito para médicos</strong>Rotina no centro</span></div>
          </div>
        </section>

        <section className="section problem-section" id="beneficios">
          <div className="container">
            <div className="section-heading centered"><span className="eyebrow">UMA ROTINA MAIS LEVE</span><h2>Menos mensagens dispersas.<br /><span>Mais controle sobre sua escala.</span></h2><p>A Escaleasy reúne o que você precisa para tomar decisões com segurança e organizar sua vida profissional.</p></div>
            <div className="benefit-grid">
              <article className="benefit-card large"><div className="icon-box"><Search /></div><div><span className="card-kicker">OPORTUNIDADES</span><h3>Plantões que fazem sentido para você</h3><p>Filtre por cidade, data, especialidade, duração e valor. Veja os requisitos antes de decidir.</p><div className="mini-filters"><span>Curitiba</span><span>Clínica médica</span><span>12 horas</span></div></div></article>
              <article className="benefit-card"><div className="icon-box"><CalendarCheck /></div><span className="card-kicker">AGENDA</span><h3>Tudo organizado em um calendário</h3><p>Plantões aceitos, horários e locais sempre à mão.</p></article>
              <article className="benefit-card dark"><div className="icon-box"><CircleDollarSign /></div><span className="card-kicker">TRANSPARÊNCIA</span><h3>Saiba quanto e quando vai receber</h3><p>Valor bruto, taxa, líquido previsto e data proposta para depósito antes do aceite.</p></article>
              <article className="benefit-card"><div className="icon-box"><UserRoundCheck /></div><span className="card-kicker">PERFIL PROFISSIONAL</span><h3>Seus documentos no lugar certo</h3><p>CRM, RQE, certificados e dados cadastrais organizados para novas oportunidades.</p></article>
              <article className="benefit-card"><div className="icon-box"><Clock3 /></div><span className="card-kicker">ROTINA SAUDÁVEL</span><h3>Escala com limites claros</h3><p>Apoio às regras de jornada e descanso para evitar conflitos de agenda.</p></article>
            </div>
          </div>
        </section>

        <section className="section opportunities-section">
          <div className="container split-heading"><div><span className="eyebrow">DESCUBRA POSSIBILIDADES</span><h2>Oportunidades claras,<br /><span>antes de você aceitar.</span></h2></div><p>Informações essenciais reunidas para você comparar e escolher com tranquilidade.</p></div>
          <div className="container opportunity-grid">
            {opportunities.map((item) => <article className="opportunity-card" key={item.hospital}>
              <div className="opportunity-top"><span className="opportunity-tag">{item.tag}</span><span className="opportunity-value">{item.value}</span></div>
              <h3>{item.hospital}</h3><p>{item.specialty}</p>
              <div className="opportunity-meta"><span><MapPin />{item.city}</span><span><CalendarCheck />{item.date}</span><span><Clock3 />{item.period}</span></div>
              <button onClick={goToSignup}>Ver oportunidade <ArrowRight /></button>
            </article>)}
          </div>
        </section>

        <section className="section steps-section" id="como-funciona">
          <div className="container steps-wrap">
            <div className="steps-intro"><span className="eyebrow light">COMECE SEM COMPLICAÇÃO</span><h2>Da criação do perfil ao próximo plantão.</h2><p>Uma jornada simples, com critérios profissionais e informações claras em cada etapa.</p><button className="button button-light" onClick={goToSignup}>Criar conta gratuita <ArrowRight size={18} /></button></div>
            <div className="steps-list">
              {[['01','Crie seu perfil','Informe seus dados pessoais, CRM, especialidades e preferências.'],['02','Valide suas informações','Envie os documentos necessários para deixar o perfil pronto.'],['03','Encontre oportunidades','Use filtros e compare local, horário, requisitos e valor.'],['04','Aceite e acompanhe','Confirme com transparência e mantenha sua agenda organizada.']].map(([number,title,text]) => <div className="step-item" key={number}><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div></div>)}
            </div>
          </div>
        </section>

        <section className="section finance-section">
          <div className="container finance-grid">
            <div className="finance-card">
              <div className="finance-card-head"><div><small>RESUMO DO PLANTÃO</small><h3>Hospital Santa Helena</h3></div><BadgeCheck /></div>
              <div className="finance-line"><span>Valor do plantão</span><strong>R$ 1.800,00</strong></div>
              <div className="finance-line"><span>Taxa da plataforma</span><strong>R$ 90,00</strong></div>
              <div className="finance-line total"><span>Valor líquido previsto</span><strong>R$ 1.710,00</strong></div>
              <div className="deposit-date"><CalendarCheck /><span>Depósito proposto<strong>02 de julho de 2026</strong></span></div>
              <button><Check /> Informações conferidas</button>
            </div>
            <div className="finance-copy"><span className="eyebrow">TRANSPARÊNCIA DE VERDADE</span><h2>Confirme sabendo exatamente <span>o que esperar.</span></h2><p>Antes de aceitar, você visualiza a composição financeira e a previsão de depósito. Sem informação escondida no meio de conversas.</p><ul><li><Check />Valor do plantão em destaque</li><li><Check />Taxas discriminadas antes da confirmação</li><li><Check />Previsão de depósito em 7 dias úteis</li><li><Check />Histórico organizado para acompanhamento</li></ul></div>
          </div>
        </section>

        <section className="section security-section" id="seguranca">
          <div className="container security-grid">
            <div><span className="eyebrow">CONFIANÇA EM CADA ETAPA</span><h2>Seu trabalho é sério.<br />A plataforma também.</h2><p>Regras claras e proteção de dados para você usar a Escaleasy com tranquilidade.</p></div>
            <div className="security-list">
              <div><span><LockKeyhole /></span><section><h3>Dados protegidos</h3><p>Controle de acesso e cuidado com suas informações pessoais e profissionais.</p></section></div>
              <div><span><BadgeCheck /></span><section><h3>Critérios profissionais</h3><p>CRM ativo e requisitos de especialidade verificados conforme a vaga.</p></section></div>
              <div><span><ShieldCheck /></span><section><h3>Sem dados de pacientes</h3><p>A Escaleasy organiza escalas e não armazena informações clínicas de pacientes.</p></section></div>
            </div>
          </div>
        </section>

        <section className="section demo-section" id="demonstracao">
          <div className="container demo-wrap">
            <div className="demo-copy"><span className="eyebrow light">CONHEÇA A ESCALEASY</span><h2>Veja como organizar seus plantões em poucos minutos.</h2><p>Agende uma apresentação da plataforma. Nossa equipe entra em contato por telefone ou e-mail no horário escolhido.</p><div className="demo-points"><span><Check />Sem compromisso</span><span><Check />Demonstração personalizada</span><span><Check />Focada na rotina médica</span></div></div>
            <div className="demo-form-card">
              {formSent ? <div className="success-state"><div><Check /></div><h3>Solicitação recebida</h3><p>Obrigado pelo interesse. Nossa equipe usará os dados informados para combinar a demonstração.</p><button className="button button-secondary" onClick={() => setFormSent(false)}>Enviar outra solicitação</button></div> : <form onSubmit={submitDemo}><div className="form-title"><span>Demonstração</span><h3>Conte um pouco sobre você</h3><p>Campos marcados com * são obrigatórios.</p></div><div className="form-grid"><label>Nome completo *<input required name="name" autoComplete="name" placeholder="Seu nome" /></label><label>CRM / UF *<input required name="crm" placeholder="Ex.: 123456 / PR" /></label><label>E-mail *<input required type="email" name="email" autoComplete="email" placeholder="voce@email.com" /></label><label>Telefone *<input required type="tel" name="phone" autoComplete="tel" placeholder="(00) 00000-0000" /></label><label>Especialidade<select name="specialty" defaultValue=""><option value="" disabled>Selecione</option><option>Clínica médica</option><option>Medicina de emergência</option><option>Pediatria</option><option>Anestesiologia</option><option>Outra</option></select></label><label>Melhor período<select name="period" defaultValue=""><option value="" disabled>Selecione</option><option>Manhã</option><option>Tarde</option><option>Noite</option></select></label></div><label className="privacy-check"><input type="checkbox" required /><span>Concordo em fornecer estes dados para contato sobre a demonstração, conforme o aviso de privacidade.</span></label><button className="button button-primary form-submit" type="submit">Agendar demonstração <ArrowRight size={18} /></button></form>}
            </div>
          </div>
        </section>

        <section className="section faq-section" id="duvidas">
          <div className="container faq-grid"><div className="faq-intro"><span className="eyebrow">DÚVIDAS FREQUENTES</span><h2>Antes de começar,<br /><span>vale saber.</span></h2><p>As principais respostas para conhecer a experiência Escaleasy.</p><a href={`mailto:${siteConfig.email}`}><Mail size={17} />Ainda tem dúvidas? Fale conosco</a></div><div className="faq-list">{faqs.map(([question,answer],index) => <div className={`faq-item ${openFaq === index ? 'open' : ''}`} key={question}><button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span>{question}</span><ChevronDown /></button><div className="faq-answer"><p>{answer}</p></div></div>)}</div></div>
        </section>

        <section className="final-cta"><div className="cta-orb" /><div className="container final-cta-inner"><img src="/assets/escaleasy-mark-light.png" alt="" /><div><span>PRONTO PARA UMA ESCALA MAIS FÁCIL?</span><h2>Encontre oportunidades.<br />Escolha com confiança.</h2></div><button className="button button-light" onClick={goToSignup}>Criar minha conta <ArrowRight size={18} /></button></div></section>
      </main>

      <footer>
        <div className="container footer-main"><div className="footer-brand"><img src="/assets/escaleasy-logo.png" alt="Escaleasy" /><p>Tecnologia humana para médicos encontrarem, escolherem e organizarem seus plantões.</p><a className="instagram" href={siteConfig.instagram} target="_blank" rel="noreferrer"><AtSign size={18} />@escaleasy.plantoes</a></div><div className="footer-links"><div><strong>Plataforma</strong><a href="#como-funciona">Como funciona</a><a href="#beneficios">Benefícios</a><a href="#seguranca">Segurança</a><a href="#duvidas">Dúvidas</a></div><div><strong>Acesso</strong><a href={`${siteConfig.appUrl}/register-doctor`}>Criar conta</a><a href={`${siteConfig.appUrl}/login`}>Entrar</a><a href="#demonstracao">Agendar demonstração</a></div><div><strong>Contato</strong><a href={`mailto:${siteConfig.email}`}><Mail size={15} />{siteConfig.email}</a><a href={`tel:${siteConfig.phone.replace(/\D/g, '')}`}><Phone size={15} />{siteConfig.phone}</a><small>Dados provisórios para substituição após definição do domínio.</small></div></div></div>
        <div className="container footer-bottom"><span>© 2026 Escaleasy. Todos os direitos reservados.</span><div><a href="/termos.html">Termos de uso</a><a href="/privacidade.html">Privacidade</a></div></div>
      </footer>
    </>
  );
}

export default App;
