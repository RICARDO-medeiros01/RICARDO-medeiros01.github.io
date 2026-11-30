/* ==========================================================================
   DATA.JS — TODO O CONTEÚDO DO PORTFÓLIO FICA AQUI
   --------------------------------------------------------------------------
   Para atualizar o site você só precisa editar este arquivo.
   - Novo projeto?     Adicione um objeto na lista "projetos".
   - Novo emprego?     Adicione um objeto no TOPO da lista "experiencias".
   - Nova habilidade?  Adicione o texto no grupo certo de "habilidades".
   - Deixe um campo como "" (vazio) para escondê-lo do site.
   Cuidado só com as vírgulas e aspas: cada item termina com vírgula.
   ========================================================================== */

const PORTFOLIO = {
  pessoal: {
    nome: "Ricardo Medeiros",
    iniciais: "RM",
    cargo: "Infraestrutura, Cloud & Desenvolvimento",
    idade: 25,
    cidade: "Barra Mansa – RJ",
    // Frase curta que aparece em destaque no topo
    chamada:
      "Tecnologia é sobre pessoas, não sobre máquinas. Eu cuido da infraestrutura e do código para que elas trabalhem sem interrupção.",
    // Caminho da sua foto (ex.: "assets/img/foto.jpg"). Vazio = mostra as iniciais.
    foto: "assets/img/foto.jpg",
    // Caminho do currículo em PDF (ex.: "assets/curriculo.pdf"). Vazio = esconde o botão.
    curriculoPdf: "",
  },

  // Cada string vira um parágrafo da seção "Sobre"
  sobre: [
    "Tenho 25 anos, sou de Barra Mansa (RJ) e tenho dupla formação em TI: sou Analista de sistemas e estou cursando Engenharia de Software.",
    "Construí uma base que vai do diagnóstico de hardware à configuração de redes TCP/IP, passando por suporte N1 e infraestrutura Windows e Linux. Hoje meu foco está em infraestrutura, cloud e programação: subir e manter servidores Linux e desenvolver aplicações web.",
    "Minha abordagem é prática: identificar o problema rápido, comunicar o status com clareza e resolver com eficiência para que o usuário volte a trabalhar o quanto antes.",
  ],

  // Números de destaque na seção "Sobre"
  destaques: [
    { valor: "2", rotulo: "formações em TI" },
    { valor: "1+", rotulo: "ano de experiência em suporte" },
    { valor: "2", rotulo: "projetos publicados" },
  ],

  habilidades: [
    {
      grupo: "Desenvolvimento",
      itens: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Python 3", "OpenCV", "SQL", "LocalStorage", "Git", "Google Places API", "LLMs e IA"],
    },
    {
      grupo: "Infraestrutura & Redes",
      itens: ["TCP/IP", "DHCP", "DNS", "VPN", "LAN / Wi-Fi", "Switches e roteadores", "Cabeamento T568A/B", "Firebase", "Cloud Functions", "Vercel", "GitHub Actions"],
    },
    {
      grupo: "Sistemas Operacionais",
      itens: ["Linux (Ubuntu / Debian)", "Windows 7–11", "Pacote Office"],
    },
    {
      grupo: "Suporte & Hardware",
      itens: ["Helpdesk N1/N2", "Acesso remoto", "Sistemas de chamados", "Documentação técnica", "Diagnóstico e manutenção", "Backup e formatação"],
    },
  ],

  // Do mais recente para o mais antigo
  experiencias: [
    {
      cargo: "Assistente de Infraestrutura, Cloud e Suporte de TI",
      empresa: "Tython",
      periodo: "2026 – atual",
      descricao:
        "Suporte técnico aos usuários e manutenção da infraestrutura da empresa: servidores, redes, acessos e ambientes em nuvem, com monitoramento e documentação das soluções. A vaga também envolve programação: desenvolvo scripts e automações e atuo no código das aplicações, unindo infraestrutura e desenvolvimento no dia a dia.",
    },
    {
      cargo: "Estagiário de TI",
      empresa: "Prefeitura de Barra Mansa",
      periodo: "Jul 2024 – Abr 2025",
      descricao:
        "Suporte técnico N1 com registro e acompanhamento de chamados. Instalação, configuração e manutenção de softwares e equipamentos, controle de ativos de TI e apoio em demandas de redes, acessos e sistemas internos, sempre documentando as soluções.",
    },
  ],

  projetos: [
    {
      titulo: "Sistema de Controle de Estoque",
      ano: "2026",
      descricao:
        "CRUD completo para gestão de estoque, desenvolvido como projeto pessoal e publicado em produção na Vercel.",
      tecnologias: ["HTML", "CSS", "JavaScript", "SQL", "Vercel"],
      demo: "https://sistema-de-controle-de-estoque-v100.vercel.app/",
      codigo: "", // cole aqui o link do repositório no GitHub
    },
    {
      titulo: "Reconhecimento Facial",
      ano: "2026",
      descricao:
        "Sistema de visão computacional para detecção e reconhecimento facial em tempo real. Envolveu configuração de ambiente Linux, gestão de dependências, versionamento com Git e documentação técnica.",
      tecnologias: ["Python", "OpenCV", "Linux", "Git"],
      demo: "",
      codigo: "", // cole aqui o link do repositório no GitHub
    },
    {
      titulo: "Maratona dos Estudos",
      ano: "2026",
      descricao:
        "Painel de estudos para concurseiros, publicado em produção na Vercel. Reúne cadastro de matérias, ciclos semanais, mapa de calor dos dias estudados com sequência (streak), Pomodoro e lista de metas, tudo salvo no navegador.",
      tecnologias: ["HTML", "CSS", "JavaScript", "LocalStorage", "Vercel"],
      demo: "https://maratona-dos-estudos.vercel.app/",
      codigo: "",
    },
  ],

  // Projetos ainda em construção (aparecem em "Projetos em desenvolvimento").
  // Mesmos campos dos projetos; deixe demo/codigo vazios se ainda não houver link.
  projetosEmDesenvolvimento: [
    {
      titulo: "Mó Fome",
      ano: "2026",
      descricao:
        "App (PWA) para quem nunca sabe o que comer: uma roleta sorteia a categoria de comida e mostra restaurantes perto de você com nota, distância e link para o Maps. Login com Google, regras de negócio no backend e deploy automático.",
      tecnologias: ["React", "TypeScript", "Firebase", "Cloud Functions", "Google Places", "GitHub Actions"],
      demo: "",
      codigo: "",
    },
    {
      titulo: "JAB",
      ano: "2026",
      descricao:
        "Rede social no estilo \"swipe\" para lutadores: encontre atletas por modalidade (MMA, Jiu-Jitsu, Muay Thai, Boxe…), desafie para um treino e acompanhe os matches. Próxima etapa: mapa de academias e atletas próximos.",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      demo: "",
      codigo: "",
    },
  ],

  // Artigos do Blog (blog.html). O mais novo fica no TOPO da lista.
  // "arquivo" pode ser: uma página do próprio site (ex.: "blog/meu-post.html"),
  // um PDF em assets/artigos/ ou um link externo (Google Drive, Medium...).
  // "tipo" é opcional (ex.: "Resenha", "Artigo") e aparece no selo e no botão.
  // Exemplo (copie o bloco, tire as barras // e preencha):
  // {
  //   titulo: "Virtualização e containers na infraestrutura moderna",
  //   data: "nov/2026",
  //   resumo: "Comparação entre máquinas virtuais e containers: custo, desempenho e casos de uso.",
  //   palavrasChave: ["Infraestrutura", "Docker", "Virtualização"],
  //   arquivo: "assets/artigos/virtualizacao-e-containers.pdf",
  // },
  artigos: [
    {
      tipo: "Resenha",
      titulo: "Integrais na simulação computacional de fenômenos",
      data: "nov/2026",
      resumo:
        "Resenha do resumo expandido que mostra como integrais e o método de Euler fazem a física dos jogos funcionar em tempo real, e o eterno dilema entre precisão e desempenho.",
      palavrasChave: ["Cálculo II", "Integração numérica", "Método de Euler", "Jogos digitais"],
      arquivo: "blog/integrais-na-simulacao-computacional.html",
    },
    {
      tipo: "Resenha",
      titulo: "O papel das derivadas no aprendizado de máquina",
      data: "nov/2026",
      resumo:
        "Resenha do trabalho em grupo que mostra como o Cálculo I sustenta a inteligência artificial: limite, derivada, gradiente descendente e a regra da cadeia no backpropagation.",
      palavrasChave: ["Cálculo", "Machine Learning", "Gradiente descendente", "IA"],
      arquivo: "blog/derivadas-no-aprendizado-de-maquina.html",
    },
  ],

  formacao: [
    { curso: "Engenharia de Software", instituicao: "UBM — presencial", status: "previsão 2028" },
    { curso: "Análise de Sistemas", instituicao: "Unesa", status: "Concluído" },
    { curso: "Inglês técnico", instituicao: "Idioma", status: "Leitura de documentação" },
  ],

  contato: {
    email: "rsmedeiros01@gmail.com",
    github: "https://github.com/RICARDO-medeiros01",
    linkedin: "https://www.linkedin.com/in/ricardo-medeiros-783904409/",
    x: "https://x.com/Destrava_INC",
  },
};
