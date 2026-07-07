type SocialLink = {
  label: string;
  url: string;
};

type Experience = {
  role: string;
  company: string;
  period: string;
  description: string;
};

type Education = {
  title: string;
  institution: string;
  period: string;
};

type Project = {
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
};

const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    url: "https://github.com/VictorRuuan",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/victor-ruan-76b39a270/",
  },
  {
    label: "Email",
    url: "mailto:victor.ruan.reis@gmail.com",
  },
];

const skills: string[] = [
  "React",
  "React Native",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Python",
  "FastAPI",
  "Django",
  "Flask",
  "SQL",
  "PostgreSQL",
  "MySQL",
  "Supabase",
  "Git",
  "GitHub",
];

const experiences: Experience[] = [
  {
    role: "Desenvolvedor Full Stack",
    company: "The Galindo Consulting Group, Inc.",
    period: "Abril de 2026 - Presente",
    description:
      "Atuo no desenvolvimento e manutencao de aplicacoes web modernas, com foco em frontend, backend, APIs RESTful, banco de dados e experiencia do usuario.",
  },
  {
    role: "Estagiario de TI / Redes",
    company: "Voy Internet Ltda",
    period: "Abril de 2025 - 2026",
    description:
      "Prestei suporte tecnico em provedor de internet, com diagnostico de falhas, configuracao de roteadores, testes de conectividade e documentacao tecnica.",
  },
  {
    role: "Auxiliar Tecnico de Informatica",
    company: "Marinha do Brasil",
    period: "2021 - 2025",
    description:
      "Realizei suporte a usuarios em ambiente Windows, instalacao de softwares, manutencao preventiva e corretiva de computadores e apoio em infraestrutura de redes.",
  },
];

const education: Education[] = [
  {
    title: "Analise e Desenvolvimento de Sistemas",
    institution: "Centro Universitario Jorge Amado (UNIJORGE)",
    period: "2024 - 2026",
  },
  {
    title: "Tecnico em Desenvolvimento de Sistemas",
    institution: "SENAI",
    period: "2021 - 2023",
  },
];

const projects: Project[] = [
  {
    title: "Aprova Planner",
    subtitle: "Plataforma de estudos para concursos",
    description:
      "Aplicacao web para organizacao de estudos, concursos, cargos, bancas, materias, cronogramas e relatorios.",
    technologies: ["React", "TypeScript", "Vite", "Supabase", "PostgreSQL"],
  },
  {
    title: "Beepr",
    subtitle: "Aplicativo mobile com geolocalizacao",
    description:
      "Aplicativo mobile com autenticacao, busca por localizacao, favoritos, dados em tempo real e funcionalidades baseadas em latitude e longitude.",
    technologies: ["React Native", "Expo", "TypeScript", "Supabase"],
  },
  {
    title: "Finance Control",
    subtitle: "Sistema de controle financeiro",
    description:
      "Sistema web para gerenciamento de receitas, despesas, saldo e visualizacao de informacoes financeiras por dashboard.",
    technologies: ["Python", "FastAPI", "SQLAlchemy", "SQLite", "Chart.js"],
  },
];

function App() {
  return (
    <main className="page">
      <header className="siteHeader">
        <a className="brand" href="#inicio">
          Victor Ruan
        </a>

        <nav className="navLinks" aria-label="Navegacao principal">
          <a href="#sobre">Sobre</a>
          <a href="#experiencia">Experiencia</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="heroContent">
          <p className="eyebrow">Desenvolvedor Full Stack Junior</p>
          <h1>Construo aplicacoes web e mobile com foco em codigo limpo.</h1>
          <p className="heroDescription">
            Sou Victor Ruan, desenvolvedor em formacao com experiencia pratica
            em React, TypeScript, Python, Node.js, APIs REST, bancos de dados e
            interfaces responsivas.
          </p>

          <div className="heroActions">
            <a className="primaryButton" href="#projetos">
              Ver projetos
            </a>
            <a className="secondaryButton" href="#contato">
              Falar comigo
            </a>
          </div>
        </div>

        <div className="heroVisual" aria-label="Imagem de destaque">
          <img src="/MinhaFoto.png" alt="Foto de perfil de Victor Ruan" />
        </div>
      </section>

      <section className="section" id="sobre">
        <div className="sectionIntro">
          <p className="eyebrow">Sobre mim</p>
          <h2>Perfil profissional</h2>
        </div>

        <p className="aboutText">
          Desenvolvedor Full Stack Junior com experiencia no desenvolvimento de
          aplicações web e mobile, criacão de APIs REST, autenticação de
          usuarios, CRUD, dashboards, integracao com banco de dados e construcao
          de interfaces responsivas. Tenho vivencia tambem com suporte tecnico e
          infraestrutura de TI, o que fortalece minha capacidade de analisar
          falhas, documentar solucoes e resolver problemas com clareza.
        </p>

        <div className="skillsGrid" aria-label="Lista de tecnologias">
          {skills.map((skill) => (
            <span className="skillPill" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="section splitSection" id="experiencia">
        <div className="sectionIntro">
          <p className="eyebrow">Trajetoria</p>
          <h2>Experiência e formação</h2>
        </div>

        <div className="timeline">
          na
          {experiences.map((experience) => (
            <article className="timelineItem" key={experience.role}>
              <span>{experience.period}</span>
              <h3>{experience.role}</h3>
              <p className="company">{experience.company}</p>
              <p>{experience.description}</p>
            </article>
          ))}
        </div>

        <div className="educationList">
          {education.map((item) => (
            <article className="educationItem" key={item.title}>
              <span>{item.period}</span>
              <h3>{item.title}</h3>
              <p>{item.institution}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="projetos">
        <div className="sectionIntro">
          <p className="eyebrow">Portfolio</p>
          <h2>Projetos em destaque</h2>
        </div>

        <div className="projectsGrid">
          {projects.map((project) => (
            <article className="projectCard" key={project.title}>
              <p>{project.subtitle}</p>
              <h3>{project.title}</h3>
              <span>{project.description}</span>

              <div className="projectTechs">
                {project.technologies.map((technology) => (
                  <small key={technology}>{technology}</small>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="contactSection" id="contato">
        <div>
          <p className="eyebrow">Contato</p>
          <h2>Vamos construir algo juntos?</h2>
          <p>
            Estou aberto a oportunidades, colaboracoes e projetos onde eu possa
            evoluir como desenvolvedor e entregar solucoes reais.
          </p>
        </div>

        <div className="contactLinks">
          {socialLinks.map((link) => (
            <a href={link.url} key={link.label} target="_blank">
              {link.label}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}

export default App;
