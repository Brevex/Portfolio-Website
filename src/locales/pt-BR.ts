export const ptBR = {
  lang: 'pt-BR',
  name: 'Português',
  path: '',

  profile: {
    role: 'Desenvolvedor de IA e visão computacional',
    summary:
      'Desenvolvimento de sistemas de inteligência artificial, com atuação em treinamento de modelos, processamento de imagens e back-end. Experiência em automação industrial, processos corporativos de TI e pesquisa científica.',
    expertise: ['IA', 'VISÃO COMPUTACIONAL', 'BACK-END'],
  },

  sections: {
    experience: 'experiência',
    projects: 'projetos',
    education: 'formação',
    contact: 'contato',
  },

  experience: {
    assistant: {
      title: 'Desenvolvedor de IA e back-end',
      organization: 'Instituto Metrópole Digital',
      summary: 'Assistente conversacional baseado em agentes de IA para processos internos de TI.',
      description:
        'Desenvolvimento de um assistente conversacional, baseado em agentes de IA, para simplificar processos internos de TI em uma multinacional. A solução interpreta pedidos em linguagem natural, identifica o procedimento correspondente em um catálogo, coleta e valida as informações com o usuário e encaminha a solicitação para execução, que pode ser automatizada.',
      highlights: [
        'Fine-tuning de LLMs para um ambiente corporativo com regras e procedimentos próprios.',
        'Desenvolvimento do back-end em Python, com FastAPI e Postgres.',
        'Redução da burocracia e ganho de eficiência em uma infraestrutura de larga escala.',
      ],
    },
    inspection: {
      title: 'Desenvolvedor de IA',
      organization: 'Instituto Metrópole Digital',
      summary: 'Visão computacional para detecção e classificação de falhas em tecido em tempo real.',
      description:
        'Desenvolvimento de um sistema de automação industrial para detecção de falhas em tecido, aplicado à produção em larga escala de uma indústria têxtil. O sistema processa imagens em tempo real e classifica cada falha por tipo, gravidade e localização.',
      highlights: [
        'Modelo de visão computacional desenvolvido do zero para a aplicação.',
        'Processamento de imagens em tempo real, otimizado para GPUs NVIDIA com CUDA.',
        'Integração do sistema com dispositivos de borda.',
      ],
    },
    research: {
      title: 'Iniciação científica em IA',
      organization: 'Instituto do Cérebro',
      summary: 'Análise comportamental de primatas com inteligência artificial e visão computacional.',
      description:
        'Pesquisa acadêmica em análise comportamental de primatas em ambientes complexos. Aplicação de modelos de inteligência artificial e visão computacional para analisar e catalogar o comportamento dos indivíduos, com foco na identificação de padrões de vocalização em diferentes circunstâncias e no estudo da comunicação entre eles.',
      highlights: [
        'Integração dos modelos a um sistema web que atende diferentes laboratórios de pesquisa.',
        'Atuação em equipe multidisciplinar, na interface entre pesquisadores e desenvolvedores.',
      ],
    },
  },

  education: {
    computerScience: {
      title: 'Bacharelado em Ciência da Computação',
      organization: 'Universidade Federal do Rio Grande do Norte',
      summary: 'Segundo ciclo: teoria da computação, compiladores, IA e visão computacional.',
      description:
        'Segundo ciclo da graduação, uma das opções oferecidas pela UFRN após o bacharelado em Tecnologia da Informação. Abrange linguagens formais, compiladores, organização de computadores, estruturas algébricas, inteligência artificial e visão computacional.',
      highlights: [],
    },
    informationTechnology: {
      title: 'Bacharelado em Tecnologia da Informação',
      organization: 'Universidade Federal do Rio Grande do Norte',
      summary: 'Primeiro ciclo: programação, estruturas de dados, redes e sistemas operacionais.',
      description:
        'Primeiro ciclo da graduação, com os fundamentos de programação, estruturas de dados, bancos de dados, redes e sistemas operacionais. Disciplinas optativas em aprendizado de máquina, ciência de dados, programação concorrente, desenvolvimento web e internet das coisas.',
      highlights: [],
    },
  },

  projects: {
    argos: {
      summary: 'Recuperação de fotos apagadas de HDs e SSDs, inclusive quando estão fragmentadas.',
      description:
        'Ferramenta que recupera imagens a partir da leitura direta do disco. O conteúdo de uma foto apagada permanece gravado até ser sobrescrito, às vezes dividido em fragmentos. O Argos percorre o disco em modo somente leitura, identifica esses fragmentos e reconstrói a imagem. Dados já sobrescritos não são recuperáveis.',
      facts: [
        {
          label: 'Segurança',
          value:
            'Acesso ao disco somente para leitura. Cada foto recuperada inclui a posição de origem e um hash SHA-256.',
        },
        {
          label: 'Precisão',
          value:
            'Nos testes automatizados, reconstrói pelo menos 85% das fotos divididas em 2 ou 3 fragmentos, sem falsos positivos.',
        },
        {
          label: 'Compatibilidade',
          value: 'NTFS, ext2/3/4, FAT32, exFAT, APFS e btrfs, em Linux, Windows e macOS.',
        },
        {
          label: 'Tecnologias',
          value: 'Rust no motor; Tauri, Svelte e TypeScript na interface.',
        },
      ],
    },
  },

  ui: {
    skipToContent: 'Pular para o conteúdo',
    backToStart: 'voltar ao início',
    backToTop: 'voltar ao topo',
    mainMenu: 'Principal',
    introduction: 'Apresentação',
    talkOnLinkedin: 'falar no LinkedIn',
    view: 'ver',
    monitor: 'Monitor antigo que inspeciona um tecido e enquadra as falhas',
    technologies: 'Tecnologias',
    highlights: 'Destaques',
    present: 'presente',
    showDetails: 'mostrar detalhes',
    hideDetails: 'esconder detalhes',
    viewCode: 'ver código no GitHub',
    diskScan:
      'Uma leitura percorre o mapa de um disco, encontra pedaços de uma foto espalhados e remonta a imagem.',
    diskScanCaption: 'Demonstração com um disco simulado.',
    footerNote: 'Feito em pixels.',
  },
};
