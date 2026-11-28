// Arquivo gerado automaticamente por conteudo/converter.py a partir de conteudo/sala_treinamento.xlsx.
// Não edite à mão: altere a planilha e rode ATUALIZAR_SALA.bat.
window.SALA_VERSAO = "2026.11.28-21efc6";
window.MODULOS_GRADE = [
 {
  "id": "folha",
  "nome": "Folha",
  "icone": "👥",
  "cor": "#00e5ff"
 },
 {
  "id": "fiscal",
  "nome": "Escrita Fiscal",
  "icone": "🏛️",
  "cor": "#ff2bd6"
 },
 {
  "id": "contabil",
  "nome": "Contabilidade",
  "icone": "📊",
  "cor": "#ffe14d"
 }
];
window.GRADE = [
 {
  "id": "folha-basico",
  "modulo": "folha",
  "nome": "Folha · Básico",
  "nivel": "BÁSICO",
  "topicos": [
   {
    "n": 1,
    "t": "Importação do perfil 101 ou 102 e revisão dos parâmetros",
    "cam": "Controle > Empresas > Importação",
    "dica": "Perfil 101 para optantes do Simples Nacional e 102 para não optantes. Depois revisar Controle > Parâmetros: configuração de envio (certificado), geral, cálculo (rubricas 9995, unidade e proporcionalidade), personaliza (data de pagamento) e regime.",
    "p": 1.6
   },
   {
    "n": 2,
    "t": "Serviço: revisão e manutenção",
    "cam": "Arquivo > Serviços",
    "dica": "Revisar o cadastro de serviços da empresa.",
    "p": 1
   },
   {
    "n": 3,
    "t": "Filiais: FAP",
    "cam": "Arquivo > Filiais > aba FAP",
    "dica": "Revisar o FAP na aba própria do cadastro de filiais.",
    "p": 1
   },
   {
    "n": 4,
    "t": "Importação de dados do eSocial",
    "cam": "Utilitários > Importação de dados do eSocial",
    "dica": "Importar os dados do eSocial.",
    "p": 1.3
   },
   {
    "n": 5,
    "t": "Empregados, cargos, funções, departamentos, sindicato, horário, jornada e dependentes",
    "cam": "Arquivo > Empregados",
    "dica": "O menu Arquivo é o menu de qualquer cadastro. Atalho do bonequinho para empregados. Revisar os dados importados.",
    "p": 1.6
   },
   {
    "n": 6,
    "t": "Cadastro de contribuintes (demonstração)",
    "cam": "Arquivo > Contribuintes",
    "dica": "Pró-labore, sócios e contribuintes.",
    "p": 0.6
   },
   {
    "n": 7,
    "t": "Cadastro de estagiários (demonstração)",
    "cam": "Arquivo > Estagiários",
    "dica": "Demonstrar o cadastro de estagiários.",
    "p": 0.6
   },
   {
    "n": 8,
    "t": "Relatórios admissionais",
    "cam": "Relatórios > Cadastrais > Admissionais",
    "dica": "Emissão dos documentos de admissão.",
    "p": 1
   },
   {
    "n": 9,
    "t": "Atualização cadastral: períodos aquisitivos",
    "cam": "Processos > Férias > Períodos aquisitivos",
    "dica": "Ou no cadastro do colaborador, botão de reticências, informando o gozo de cada período aquisitivo.",
    "p": 1
   },
   {
    "n": 10,
    "t": "Atualização cadastral: salário",
    "cam": "Processos > Alteração salarial > Individual",
    "dica": "Atualizar o histórico de salários.",
    "p": 1
   },
   {
    "n": 11,
    "t": "Avisos de cálculos",
    "cam": "Controle > Avisos de cálculos",
    "dica": "",
    "p": 0.6
   },
   {
    "n": 12,
    "t": "Avisos de vencimentos",
    "cam": "Controle > Avisos de vencimentos",
    "dica": "",
    "p": 0.6
   },
   {
    "n": 13,
    "t": "Cadastro de feriados",
    "cam": "Arquivo > Outros > Feriados",
    "dica": "",
    "p": 0.6
   },
   {
    "n": 14,
    "t": "Cadastro de responsáveis (empresa/contabilidade)",
    "cam": "Arquivo > Outros > Responsáveis",
    "dica": "",
    "p": 0.6
   },
   {
    "n": 15,
    "t": "Folha de adiantamento (básico)",
    "cam": "Processos > Cálculo",
    "dica": "Ou atalho da calculadora: escolher o mês e a folha de adiantamento.",
    "p": 1.3
   },
   {
    "n": 16,
    "t": "Folha mensal (básico)",
    "cam": "Processos > Cálculo",
    "dica": "Ou atalho da calculadora: escolher o mês e a folha mensal.",
    "p": 1.3
   }
  ]
 },
 {
  "id": "folha-inter",
  "modulo": "folha",
  "nome": "Folha · Intermediário",
  "nivel": "INTERMEDIÁRIO",
  "topicos": [
   {
    "n": 1,
    "t": "Criar rubricas com as particularidades de empresas e sindicatos",
    "cam": "Arquivo > Rubricas",
    "dica": "Ou o atalho E.",
    "p": 1.4
   },
   {
    "n": 2,
    "t": "Lançamentos por empregado, por rubrica, em grupo e automáticos",
    "cam": "Processos > Lançamentos",
    "dica": "Escolher o tipo: por empregado, por rubrica, em grupo, automáticos, fixos ou mensais.",
    "p": 1.3
   },
   {
    "n": 3,
    "t": "Lançamentos por importação de planilha",
    "cam": "Utilitários > Importação > Arquivo texto > Lançamentos",
    "dica": "A planilha sai de Relatórios > Gerenciador de relatórios > Importação de eventos. O cliente preenche e transforma em TXT.",
    "p": 1
   },
   {
    "n": 4,
    "t": "Regime caixa ou competência nas rubricas de base de IRRF do adiantamento",
    "cam": null,
    "dica": "Regime caixa: rubricas 234 e 235. Competência: rubricas 264 e 265.",
    "p": 1,
    "rel": false
   },
   {
    "n": 5,
    "t": "Empréstimo consignado",
    "cam": "Processos > Empréstimo consignado",
    "dica": "",
    "p": 1
   },
   {
    "n": 6,
    "t": "RPA",
    "cam": "Processos > RPA",
    "dica": "",
    "p": 0.7
   },
   {
    "n": 7,
    "t": "Cálculos: folha de adiantamento e mensal",
    "cam": "Processos > Cálculo",
    "dica": "Ou atalho da calculadora: escolher o mês e o tipo de folha.",
    "p": 1
   },
   {
    "n": 8,
    "t": "Demais cálculos (complementar, 13º, PLR)",
    "cam": "Processos > Cálculo",
    "dica": "Os demais cálculos ficam na mesma tela de cálculo.",
    "p": 1,
    "rel": false
   },
   {
    "n": 9,
    "t": "Atalhos: consulta de recibos",
    "cam": null,
    "dica": "A lupa é o atalho para consulta de recibo. Na consulta, o botão direito leva a lançamentos e recálculos.",
    "p": 0.7,
    "rel": false
   },
   {
    "n": 10,
    "t": "Alterar cálculo",
    "cam": "Utilitários > Alteração de cálculo",
    "dica": "Ajuste manual para bater valores com o sistema anterior.",
    "p": 1
   },
   {
    "n": 11,
    "t": "Relatórios mensais (extrato, líquidos, recibos)",
    "cam": "Relatórios > Folha > Extrato",
    "dica": "Líquidos em Relatórios > Folha > Líquidos. Recibos em Relatórios > Recibos > Folha.",
    "p": 1
   },
   {
    "n": 12,
    "t": "Afastamentos",
    "cam": "Processos > Afastamentos",
    "dica": "",
    "p": 1
   },
   {
    "n": 13,
    "t": "Conferência das rubricas importadas para médias",
    "cam": null,
    "dica": "Conferir as médias importadas no cálculo das férias.",
    "p": 1,
    "rel": false
   },
   {
    "n": 14,
    "t": "Férias (aviso, cálculo, recibo, programação)",
    "cam": "Processos > Férias",
    "dica": "",
    "p": 1.4
   },
   {
    "n": 15,
    "t": "Rescisão (aviso e cálculo)",
    "cam": "Processos > Rescisões",
    "dica": "",
    "p": 1.4
   },
   {
    "n": 16,
    "t": "Rescisão (recibo)",
    "cam": "Relatórios > Recibos > Rescisões",
    "dica": "Termo e recibo de rescisão.",
    "p": 1
   },
   {
    "n": 17,
    "t": "Requerimento de seguro-desemprego",
    "cam": "Relatórios > Requerimento seguro-desemprego",
    "dica": "",
    "p": 1
   },
   {
    "n": 18,
    "t": "Rescisão: conferência do sindicato",
    "cam": "Arquivo > Sindicatos > Empregados > Convenções coletivas",
    "dica": "Conferir Geral > Outros dados > dias de indenização da data-base e a aba Aviso prévio (aviso prévio misto e Lei 12.506).",
    "p": 1
   },
   {
    "n": 19,
    "t": "Simulador de férias e rescisão",
    "cam": "Utilitários > Simuladores",
    "dica": "",
    "p": 1
   }
  ]
 },
 {
  "id": "folha-avancado",
  "modulo": "folha",
  "nome": "Folha · Avançado",
  "nivel": "AVANÇADO",
  "topicos": [
   {
    "n": 1,
    "t": "Validação e manutenção da fase 1 e 2 · Painel de pendências",
    "cam": "Relatórios > eSocial > Cadastramento inicial",
    "dica": "Fase 1 e 2 do eSocial e painel de pendências.",
    "p": 1.5
   },
   {
    "n": 2,
    "t": "Envio de eventos periódicos",
    "cam": "Relatórios > eSocial > Eventos periódicos",
    "dica": "",
    "p": 1.5
   },
   {
    "n": 3,
    "t": "Relatórios de conferência do eSocial (INSS, IRRF, FGTS, PIS)",
    "cam": "Relatórios > eSocial > Demonstrativo",
    "dica": "Demonstrativos sistema x eSocial.",
    "p": 1
   },
   {
    "n": 4,
    "t": "Conferência adicional: extrator DIRF e retorno do fechamento",
    "cam": "Relatórios > Gerenciador de relatórios > Personalizados",
    "dica": "",
    "p": 1
   },
   {
    "n": 5,
    "t": "Emissão de guias",
    "cam": "Relatórios > Guias",
    "dica": "",
    "p": 1
   },
   {
    "n": 6,
    "t": "Rotinas automáticas",
    "cam": "Processos > Rotinas automáticas",
    "dica": "O cadastro da rotina fica em Arquivo > Rotinas automáticas.",
    "p": 1
   },
   {
    "n": 7,
    "t": "Layout bancário e arquivo de crédito",
    "cam": "Relatórios > Folha > Crédito em conta",
    "dica": "",
    "p": 1
   },
   {
    "n": 8,
    "t": "Provisão de férias e 13º",
    "cam": "Processos > Provisões",
    "dica": "",
    "p": 1
   }
  ]
 },
 {
  "id": "folha-acomp",
  "modulo": "folha",
  "nome": "Acompanhamento · Folha",
  "nivel": "ACOMPANHAMENTO",
  "topicos": [
   {
    "n": 1,
    "t": "Particularidades de sindicato",
    "cam": "Arquivo > Sindicatos > Empregados > Convenções coletivas",
    "dica": "",
    "p": 1.3
   },
   {
    "n": 2,
    "t": "Gerenciador de relatórios",
    "cam": "Relatórios > Gerenciador de relatórios",
    "dica": "",
    "p": 1
   },
   {
    "n": 3,
    "t": "Acompanhamento geral",
    "cam": null,
    "dica": "Demais particularidades do cliente.",
    "p": 1.8,
    "rel": false
   }
  ]
 },
 {
  "id": "fiscal-sn1",
  "modulo": "fiscal",
  "nome": "Simples Nacional · Escrita I",
  "nivel": "SIMPLES NACIONAL",
  "topicos": [
   {
    "n": 1,
    "t": "Importação de perfil Simples Nacional",
    "cam": "Controle > Empresas > Importação",
    "dica": "Importar dados conforme cadastro de perfis e explicar a diferença dos perfis 1, 2, 7, 8, 14 e 15.",
    "p": 1.3
   },
   {
    "n": 2,
    "t": "Parâmetros: revisar e ajustar",
    "cam": "Controle > Parâmetros",
    "dica": "Criação de vigências, regras tributárias e data de início efetivo das atividades.",
    "p": 1.2
   },
   {
    "n": 3,
    "t": "Receita bruta acumulada dos últimos 12 meses (RBT12)",
    "cam": "Movimentos > Outros > Simples Nacional > Receita Bruta Acumulada",
    "dica": "Orientar o cliente a salvar os PDFs do extrato do Simples Nacional para a importação.",
    "p": 1
   },
   {
    "n": 4,
    "t": "Valor da folha dos últimos 12 meses",
    "cam": null,
    "dica": "Se tiver anexo IV ou V, mesmo processo com os extratos.",
    "p": 0.7,
    "rel": false
   },
   {
    "n": 5,
    "t": "Acumuladores: cadastro e conceito",
    "cam": "Arquivos > Acumuladores",
    "dica": "Vigências, regras tributárias e integração contábil (conceito completo).",
    "p": 1.4
   },
   {
    "n": 6,
    "t": "Importação de notas: NF-e XML",
    "cam": "Utilitários > Importação > Importação padrão",
    "dica": "NF-e arquivo XML ou Docs Fiscais.",
    "p": 1.2
   },
   {
    "n": 7,
    "t": "Importação de notas: NFS-e Padrão Nacional",
    "cam": "Utilitários > Importação > Importação padrão",
    "dica": "NFS-e arquivo XML Padrão Nacional ou Docs Fiscais.",
    "p": 1,
    "rel": false
   },
   {
    "n": 8,
    "t": "Importação de notas: NFS-e ABRASF",
    "cam": "Utilitários > Importação > Importação padrão",
    "dica": "NFS-e arquivo XML ABRASF ou Docs Fiscais.",
    "p": 1,
    "rel": false
   },
   {
    "n": 9,
    "t": "Importação de notas: CT-e ou CT-e OS XML",
    "cam": "Utilitários > Importação > Importação padrão",
    "dica": "CT-e / CT-e OS arquivo XML ou Docs Fiscais.",
    "p": 1,
    "rel": false
   },
   {
    "n": 10,
    "t": "Conceito das configurações de importação",
    "cam": "Arquivos > Configuração de importação",
    "dica": "Regras de importação, como exceções por fornecedor, produto ou NCM.",
    "p": 1
   },
   {
    "n": 11,
    "t": "Manutenção dos impostos",
    "cam": "Arquivos > Impostos",
    "dica": "Ajuste de vencimentos e códigos de recolhimento.",
    "p": 1
   },
   {
    "n": 12,
    "t": "Apuração (cálculo dos impostos)",
    "cam": "Movimentos > Apuração",
    "dica": "",
    "p": 1
   },
   {
    "n": 13,
    "t": "Relatórios de conferência dos impostos: DAS",
    "cam": null,
    "dica": "Após a apuração, botão direito no imposto > Relatório, ou ícone amarelo ao lado do valor.",
    "p": 1,
    "rel": false
   },
   {
    "n": 14,
    "t": "Geração de guias: DAS",
    "cam": "Relatórios > Guias > Federais > DAS",
    "dica": "Ou, após a conferência, botão direito no imposto > Emitir guia.",
    "p": 1
   }
  ]
 },
 {
  "id": "fiscal-sn-acomp",
  "modulo": "fiscal",
  "nome": "Acompanhamento · Simples Nacional",
  "nivel": "ACOMPANHAMENTO",
  "topicos": [
   {
    "n": 1,
    "t": "Apoio às dúvidas do atendimento anterior",
    "cam": null,
    "dica": "Fez as tarefas? Ficou com dúvidas?",
    "p": 1,
    "rel": false
   },
   {
    "n": 2,
    "t": "Alteração de lançamentos e manutenção manual",
    "cam": "Movimentos > Entradas",
    "dica": "Entradas, saídas e serviços: botão Listagem, como apagar e como alterar lançamentos.",
    "p": 1.3
   },
   {
    "n": 3,
    "t": "Relatório de conferência: notas e impostos",
    "cam": "Relatórios > Acompanhamentos",
    "dica": "Entradas, saídas, serviços, resumo por acumulador ou demonstrativos.",
    "p": 1.2
   },
   {
    "n": 4,
    "t": "Particularidades de outros anexos",
    "cam": null,
    "dica": "Validar a troca de anexo e o relatório de conferência.",
    "p": 1,
    "rel": false
   },
   {
    "n": 5,
    "t": "Geração de guias estaduais",
    "cam": "Relatórios > Guias > Estaduais",
    "dica": "Ou, após a apuração, botão direito no imposto > Emitir guia (GARE).",
    "p": 1
   },
   {
    "n": 6,
    "t": "Informativo: DeSTDA",
    "cam": "Relatórios > Informativos > Federais > DeSTDA",
    "dica": "",
    "p": 1
   },
   {
    "n": 7,
    "t": "Informativo: DEFIS",
    "cam": "Relatórios > Informativos > Federais > DEFIS",
    "dica": "",
    "p": 1
   },
   {
    "n": 8,
    "t": "Dicas de implantação do Escrita Fiscal",
    "cam": null,
    "dica": "",
    "p": 1,
    "rel": false
   },
   {
    "n": 9,
    "t": "Particularidades de empresas",
    "cam": null,
    "dica": "",
    "p": 1,
    "rel": false
   },
   {
    "n": 10,
    "t": "Baixa de impostos",
    "cam": "Movimentos > Pagamentos de impostos",
    "dica": "Pagamentos de impostos via e-CAC.",
    "p": 1
   },
   {
    "n": 11,
    "t": "Parcelamento do Simples Nacional",
    "cam": "Movimentos > Parcelamentos do Simples Nacional",
    "dica": "",
    "p": 1
   },
   {
    "n": 12,
    "t": "Rotinas automáticas do Escrita Fiscal",
    "cam": "Arquivos > Rotinas automáticas",
    "dica": "Execução em Movimentos > Rotinas automáticas.",
    "p": 1
   }
  ]
 },
 {
  "id": "fiscal-lp1",
  "modulo": "fiscal",
  "nome": "Lucro Presumido · Básico",
  "nivel": "PRESUMIDO BÁSICO",
  "topicos": [
   {
    "n": 1,
    "t": "Importação de perfil Lucro Presumido",
    "cam": "Controle > Empresas > Importação",
    "dica": "Importar conforme cadastro de perfis e orientar a diferença dos perfis 5, 6, 11, 12, 18 e 19.",
    "p": 1.2
   },
   {
    "n": 2,
    "t": "Parâmetros: ajustar e revisar",
    "cam": "Controle > Parâmetros",
    "dica": "Orientar sobre os SPED.",
    "p": 1.2
   },
   {
    "n": 3,
    "t": "Acumulador: revisão",
    "cam": "Arquivos > Acumuladores",
    "dica": "",
    "p": 1.2
   },
   {
    "n": 4,
    "t": "Importação de notas de entradas, saídas, serviços, CT-e e NFC-e",
    "cam": "Utilitários > Importação > Importação padrão",
    "dica": "",
    "p": 1.4
   },
   {
    "n": 5,
    "t": "Configurações de importação: revisão",
    "cam": "Arquivos > Configuração de importação",
    "dica": "Ajuste de regras.",
    "p": 1
   },
   {
    "n": 6,
    "t": "Apuração (cálculo dos impostos)",
    "cam": "Movimentos > Apuração",
    "dica": "",
    "p": 1
   },
   {
    "n": 7,
    "t": "Geração de guias federais",
    "cam": "Relatórios > Guias > Federais",
    "dica": "DARFs. Ou, após a conferência, botão direito no imposto > Emitir guia.",
    "p": 1
   },
   {
    "n": 8,
    "t": "Geração de guias estaduais",
    "cam": "Relatórios > Guias > Estaduais",
    "dica": "GARE. Ou, após a apuração, botão direito no imposto > Emitir guia.",
    "p": 1
   }
  ]
 },
 {
  "id": "fiscal-lp2",
  "modulo": "fiscal",
  "nome": "Lucro Presumido · Intermediário",
  "nivel": "PRESUMIDO INTERMEDIÁRIO",
  "topicos": [
   {
    "n": 1,
    "t": "Incentivos fiscais federais e/ou estaduais",
    "cam": null,
    "dica": "Redução de ICMS, monofásico de PIS e COFINS, redução de base.",
    "p": 1.3,
    "rel": false
   },
   {
    "n": 2,
    "t": "Outros lançamentos",
    "cam": "Movimentos > Outros",
    "dica": "Impostos calculados e lançados.",
    "p": 1
   },
   {
    "n": 3,
    "t": "Relatório de conferência",
    "cam": "Relatórios > Acompanhamentos",
    "dica": "",
    "p": 1
   },
   {
    "n": 4,
    "t": "Demonstrativo dos impostos",
    "cam": "Relatórios > Impostos",
    "dica": "",
    "p": 1
   },
   {
    "n": 5,
    "t": "Informativo: EFD Contribuições",
    "cam": "Relatórios > Informativos > Federais > EFD Contribuições",
    "dica": "",
    "p": 1.3
   },
   {
    "n": 6,
    "t": "Informativo: EFD-Reinf",
    "cam": "Relatórios > Informativos > Federais > Reinf",
    "dica": "",
    "p": 1
   },
   {
    "n": 7,
    "t": "Informativo: MIT",
    "cam": "Relatórios > Informativos > Federais > MIT",
    "dica": "",
    "p": 1
   },
   {
    "n": 8,
    "t": "Informativo: SPED Fiscal",
    "cam": "Relatórios > Informativos > Federais > SPED",
    "dica": "",
    "p": 1.3
   },
   {
    "n": 9,
    "t": "Informativo: DIMOB",
    "cam": "Relatórios > Informativos > Federais > DIMOB",
    "dica": "",
    "p": 1
   },
   {
    "n": 10,
    "t": "Informativo: DMED",
    "cam": "Relatórios > Informativos > Federais > DMED",
    "dica": "",
    "p": 1
   }
  ]
 },
 {
  "id": "fiscal-lp3",
  "modulo": "fiscal",
  "nome": "Lucro Presumido · Avançado",
  "nivel": "PRESUMIDO AVANÇADO",
  "topicos": [
   {
    "n": 1,
    "t": "Impostos e notas: contabilização no acumulador",
    "cam": "Arquivos > Acumuladores > aba Contabilidade",
    "dica": "",
    "p": 1.3
   },
   {
    "n": 2,
    "t": "Ajuste de PIS e COFINS no cadastro de produtos",
    "cam": "Utilitários > Alterar produtos para o cálculo de PIS e COFINS > Cadastro",
    "dica": "",
    "p": 1
   },
   {
    "n": 3,
    "t": "Alteração de PIS e COFINS nas notas",
    "cam": "Utilitários > Alterar produtos para o cálculo de PIS e COFINS > Notas",
    "dica": "Quando definido o cálculo simplificado por nota nos parâmetros.",
    "p": 1
   },
   {
    "n": 4,
    "t": "Alteração de ICMS nas notas",
    "cam": "Utilitários > Alterar impostos nas notas",
    "dica": "",
    "p": 1
   },
   {
    "n": 5,
    "t": "Alteração de informações gerais nas notas",
    "cam": "Utilitários > Alteração de notas",
    "dica": "",
    "p": 1
   },
   {
    "n": 6,
    "t": "Baixa de impostos",
    "cam": "Movimentos > Baixas",
    "dica": "",
    "p": 1
   },
   {
    "n": 7,
    "t": "Parcelamento de impostos",
    "cam": "Movimentos > Parcelamento",
    "dica": "",
    "p": 1
   },
   {
    "n": 8,
    "t": "Rotinas automáticas do Escrita Fiscal",
    "cam": "Movimentos > Rotinas automáticas",
    "dica": "",
    "p": 1
   }
  ]
 },
 {
  "id": "fiscal-lr1",
  "modulo": "fiscal",
  "nome": "Lucro Real · Básico",
  "nivel": "REAL BÁSICO",
  "topicos": [
   {
    "n": 1,
    "t": "Importação de perfil Lucro Real",
    "cam": "Controle > Empresas > Importação",
    "dica": "Importar conforme cadastro de perfis e orientar a diferença dos perfis 3, 4, 9, 10, 16 e 17.",
    "p": 1.2
   },
   {
    "n": 2,
    "t": "Parâmetros: ajustar e revisar",
    "cam": "Controle > Parâmetros",
    "dica": "",
    "p": 1
   },
   {
    "n": 3,
    "t": "Parâmetros: revisar a aba Impostos",
    "cam": "Controle > Parâmetros > aba Impostos",
    "dica": "Impostos 17 e 19.",
    "p": 1
   },
   {
    "n": 4,
    "t": "Acumulador: revisão",
    "cam": "Arquivos > Acumuladores > aba Impostos",
    "dica": "",
    "p": 1.2
   },
   {
    "n": 5,
    "t": "Importação de notas de entradas, saídas, serviços, CT-e e NFC-e",
    "cam": "Utilitários > Importação > Importação padrão",
    "dica": "",
    "p": 1.4
   },
   {
    "n": 6,
    "t": "Configurações de importação: revisão",
    "cam": "Arquivos > Configuração de importação",
    "dica": "",
    "p": 1
   },
   {
    "n": 7,
    "t": "Apuração",
    "cam": "Movimentos > Apuração",
    "dica": "",
    "p": 1.2
   },
   {
    "n": 8,
    "t": "Geração de guias federais",
    "cam": "Relatórios > Guias > Federais",
    "dica": "",
    "p": 1
   },
   {
    "n": 9,
    "t": "Geração de guias estaduais",
    "cam": "Relatórios > Guias > Estaduais",
    "dica": "",
    "p": 1
   }
  ]
 },
 {
  "id": "fiscal-lr2",
  "modulo": "fiscal",
  "nome": "Lucro Real · Intermediário",
  "nivel": "REAL INTERMEDIÁRIO",
  "topicos": [
   {
    "n": 1,
    "t": "Incentivos fiscais federais e/ou estaduais",
    "cam": null,
    "dica": "Redução de base, monofásico, isenção.",
    "p": 1.3,
    "rel": false
   },
   {
    "n": 2,
    "t": "Outros lançamentos",
    "cam": "Movimentos > Outros > Lançamentos",
    "dica": "",
    "p": 1
   },
   {
    "n": 3,
    "t": "Relatório de conferência: notas e notas não lançadas",
    "cam": "Relatórios > Acompanhamentos",
    "dica": "",
    "p": 1
   },
   {
    "n": 4,
    "t": "Demonstrativo dos impostos",
    "cam": "Relatórios > Impostos > Demonstrativos",
    "dica": "",
    "p": 1
   },
   {
    "n": 5,
    "t": "Informativo: EFD Contribuições",
    "cam": "Relatórios > Informativos > Federais > EFD Contribuições",
    "dica": "",
    "p": 1.3
   },
   {
    "n": 6,
    "t": "Informativo: EFD-Reinf",
    "cam": "Relatórios > Informativos > Federais > Reinf",
    "dica": "",
    "p": 1
   },
   {
    "n": 7,
    "t": "Informativo: MIT",
    "cam": "Relatórios > Informativos > Federais > MIT",
    "dica": "",
    "p": 1
   },
   {
    "n": 8,
    "t": "Informativo: SPED Fiscal",
    "cam": "Relatórios > Informativos > Federais > SPED",
    "dica": "",
    "p": 1.3
   },
   {
    "n": 9,
    "t": "Informativo: DIMOB",
    "cam": "Relatórios > Informativos > Federais > DIMOB",
    "dica": "",
    "p": 1
   },
   {
    "n": 10,
    "t": "Informativo: DMED",
    "cam": "Relatórios > Informativos > Federais > DMED",
    "dica": "",
    "p": 1
   }
  ]
 },
 {
  "id": "fiscal-lr3",
  "modulo": "fiscal",
  "nome": "Lucro Real · Avançado",
  "nivel": "REAL AVANÇADO",
  "topicos": [
   {
    "n": 1,
    "t": "Impostos e notas",
    "cam": "Arquivos > Impostos",
    "dica": "",
    "p": 1.3
   },
   {
    "n": 2,
    "t": "Ajuste de PIS e COFINS",
    "cam": "Utilitários > Alterar produtos para o cálculo de PIS e COFINS",
    "dica": "",
    "p": 1.3
   },
   {
    "n": 3,
    "t": "Alteração de ICMS nas notas",
    "cam": "Utilitários > Alterar impostos nas notas",
    "dica": "",
    "p": 1
   },
   {
    "n": 4,
    "t": "Baixa de impostos",
    "cam": "Movimentos > Baixas",
    "dica": "",
    "p": 1
   },
   {
    "n": 5,
    "t": "Parcelamento de impostos",
    "cam": "Movimentos > Parcelamento",
    "dica": "",
    "p": 1
   },
   {
    "n": 6,
    "t": "Rotinas automáticas do Escrita Fiscal",
    "cam": "Movimentos > Rotinas automáticas",
    "dica": "",
    "p": 1
   }
  ]
 },
 {
  "id": "contabil-1",
  "modulo": "contabil",
  "nome": "Contábil · Básico",
  "nivel": "BÁSICO",
  "topicos": [
   {
    "n": 1,
    "t": "Importação de perfil tributário",
    "cam": "Controle > Empresas > Importação",
    "dica": "Importar conforme cadastro de perfis e orientar a diferença dos perfis.",
    "p": 1
   },
   {
    "n": 2,
    "t": "Parâmetros: revisão e ajuste",
    "cam": "Controle > Parâmetros",
    "dica": "",
    "p": 1
   },
   {
    "n": 3,
    "t": "Configuração de matriz e filial",
    "cam": "Controle > Parâmetros > Opções",
    "dica": "Compartilhar o plano de contas e centralizar a contabilidade.",
    "p": 1
   },
   {
    "n": 4,
    "t": "Centro de custo",
    "cam": "Controle > Parâmetros > Definições",
    "dica": "Contabilidade por centro de custos. Cadastros em Arquivos > Departamentos e Arquivos > Centro de custos. Botão Rateio em Arquivos > Contas.",
    "p": 1
   },
   {
    "n": 5,
    "t": "Inclusão manual de novas contas contábeis",
    "cam": "Arquivos > Contas contábeis",
    "dica": "Ou tecla F4. Manter o plano de contas único com a empresa padrão geral.",
    "p": 1.2
   },
   {
    "n": 6,
    "t": "Impactos de alterar o plano de contas",
    "cam": null,
    "dica": "Ao trocar o plano, ajustar demonstrativos contábeis e as configurações de integração fiscal e folha.",
    "p": 1,
    "rel": false
   },
   {
    "n": 7,
    "t": "Teclas F4 e F6",
    "cam": null,
    "dica": "F4 consulta e cria contas. F6 consulta e edita lançamentos.",
    "p": 1,
    "rel": false
   },
   {
    "n": 8,
    "t": "Cadastro de lançamentos padrões",
    "cam": "Arquivos > Lançamentos padrões",
    "dica": "Deixar os lançamentos recorrentes ágeis.",
    "p": 1
   },
   {
    "n": 9,
    "t": "Configuração de históricos",
    "cam": "Arquivos > Históricos",
    "dica": "Variáveis como #M trazem o mês/ano. A legenda aparece no F1.",
    "p": 1
   },
   {
    "n": 10,
    "t": "Metodologia de lançamentos e implantação de saldos anteriores",
    "cam": null,
    "dica": "Saldo pode entrar em um único lançamento múltiplo (vários débitos para vários créditos), por planilha ou por arquivo ECD.",
    "p": 1.2,
    "rel": false
   },
   {
    "n": 11,
    "t": "Importação de saldo",
    "cam": "Utilitários > Importação > Importador",
    "dica": "",
    "p": 1
   },
   {
    "n": 12,
    "t": "Diário, razão, DRE e livros contábeis",
    "cam": "Relatórios > Razão",
    "dica": "Também Relatórios > Balancete e Relatórios > Diário.",
    "p": 1
   },
   {
    "n": 13,
    "t": "Alteração de lançamentos",
    "cam": "Utilitários > Alterar lançamentos",
    "dica": "Individual em Movimentos > Lançamentos; em lote em Utilitários > Alterar lançamentos.",
    "p": 1
   },
   {
    "n": 14,
    "t": "Alteração de datas do cadastro de contas",
    "cam": "Utilitários > Alterar data de cadastro de contas",
    "dica": "Conta nova vem com a data corrente. Ajustar sempre.",
    "p": 1
   },
   {
    "n": 15,
    "t": "Alteração da estrutura do plano de contas",
    "cam": "Utilitários > Alteração de estrutura de plano de contas",
    "dica": "",
    "p": 0.8
   },
   {
    "n": 16,
    "t": "Ajuste de lançamentos para o SPED ECF",
    "cam": "Utilitários > Ajuste de lançamentos para o SPED ECF",
    "dica": "",
    "p": 0.7
   },
   {
    "n": 17,
    "t": "Ajuste de lançamentos para o LCDPR",
    "cam": "Utilitários > Ajuste de lançamentos para LCDPR",
    "dica": "",
    "p": 0.7
   },
   {
    "n": 18,
    "t": "Vínculo do plano referencial às contas",
    "cam": "Utilitários > Vincular plano referencial às contas contábeis",
    "dica": "",
    "p": 0.8
   },
   {
    "n": 19,
    "t": "Replicação do vínculo do plano referencial",
    "cam": "Utilitários > Replicar vínculo do plano referencial do SPED ECF",
    "dica": "Replicar de um plano pronto para outro, desde que seja o mesmo plano.",
    "p": 0.7
   },
   {
    "n": 20,
    "t": "Apuração do CMV / CPV",
    "cam": "Utilitários > Apuração do custo das mercadorias vendidas",
    "dica": "",
    "p": 1
   },
   {
    "n": 21,
    "t": "Excluir, reincluir e eliminar período",
    "cam": "Utilitários > Exclusão > Lançamentos",
    "dica": "O sistema recupera só a última exclusão em lote.",
    "p": 1
   }
  ]
 },
 {
  "id": "contabil-2",
  "modulo": "contabil",
  "nome": "Contábil · Intermediário",
  "nivel": "INTERMEDIÁRIO",
  "topicos": [
   {
    "n": 1,
    "t": "Importação de lançamentos por TXT",
    "cam": "Utilitários > Importação > Importador",
    "dica": "Escolher o tipo de arquivo e o conjunto de dados.",
    "p": 1
   },
   {
    "n": 2,
    "t": "Extratos OFX, OFC e TXT",
    "cam": "Utilitários > Importação > Extrato bancário",
    "dica": "Regras em Arquivos > Configuração para contabilizar extrato bancário.",
    "p": 1.5
   },
   {
    "n": 3,
    "t": "Conciliação com o extrato bancário",
    "cam": "Movimentos > Conciliação > Bancária",
    "dica": "",
    "p": 1.3
   },
   {
    "n": 4,
    "t": "Conciliação de lançamentos contábeis",
    "cam": "Movimentos > Conciliação > Lançamentos",
    "dica": "",
    "p": 1
   },
   {
    "n": 5,
    "t": "Parâmetros do SPED ECD",
    "cam": "Controle > Parâmetros > Informativos > SPED contábil",
    "dica": "",
    "p": 1
   },
   {
    "n": 6,
    "t": "Parâmetros do SPED ECF",
    "cam": "Controle > Parâmetros > Informativos > Dados SPED",
    "dica": "",
    "p": 1
   },
   {
    "n": 7,
    "t": "Integração da folha",
    "cam": "Processos > Integração contábil",
    "dica": "No módulo Folha.",
    "p": 1,
    "mod": "folha"
   },
   {
    "n": 8,
    "t": "Integração da escrita fiscal",
    "cam": "Movimentos > Integração contábil",
    "dica": "No módulo Escrita Fiscal.",
    "p": 1,
    "mod": "fiscal"
   },
   {
    "n": 9,
    "t": "Integração dos demais módulos (Patrimônio, Lalur, Honorários)",
    "cam": null,
    "dica": "Patrimônio: Processos > Integração contábil. Lalur: Movimentos > Integração contábil. Honorários: Processos > Integração contábil.",
    "p": 1,
    "rel": false
   },
   {
    "n": 10,
    "t": "Apuração do resultado do exercício",
    "cam": "Utilitários > Zeramento",
    "dica": "",
    "p": 1
   }
  ]
 },
 {
  "id": "contabil-3",
  "modulo": "contabil",
  "nome": "Contábil · Avançado",
  "nivel": "AVANÇADO",
  "topicos": [
   {
    "n": 1,
    "t": "Folha: parâmetros",
    "cam": "Controle > Parâmetros > guia Contabilidade",
    "dica": "",
    "p": 1,
    "mod": "folha"
   },
   {
    "n": 2,
    "t": "Folha: configuração de integração",
    "cam": "Arquivo > Contabilidade > Configurar integração",
    "dica": "",
    "p": 1.4,
    "mod": "folha"
   },
   {
    "n": 3,
    "t": "Folha: rotinas automáticas",
    "cam": "Arquivo > Rotinas automáticas",
    "dica": "Execução em Processos > Rotinas automáticas.",
    "p": 1,
    "mod": "folha"
   },
   {
    "n": 4,
    "t": "Folha: pagamentos",
    "cam": "Processos > Pagamentos",
    "dica": "",
    "p": 1,
    "mod": "folha"
   },
   {
    "n": 5,
    "t": "Folha: integração contábil",
    "cam": "Processos > Integração contábil",
    "dica": "",
    "p": 1.3,
    "mod": "folha"
   },
   {
    "n": 6,
    "t": "Folha: provisão",
    "cam": "Processos > Provisão férias e 13º",
    "dica": "",
    "p": 1,
    "mod": "folha"
   },
   {
    "n": 7,
    "t": "Folha: relatório de integração",
    "cam": "Relatórios > Outros > Integração contábil",
    "dica": "",
    "p": 1,
    "mod": "folha"
   },
   {
    "n": 8,
    "t": "Escrita: parâmetros",
    "cam": "Controle > Parâmetros > aba Contabilidade",
    "dica": "",
    "p": 1,
    "mod": "fiscal"
   },
   {
    "n": 9,
    "t": "Escrita: clientes e fornecedores",
    "cam": "Controle > Parâmetros > aba Contabilidade",
    "dica": "Cada fornecedor ou cliente gera uma conta.",
    "p": 1,
    "mod": "fiscal",
    "rel": false
   },
   {
    "n": 10,
    "t": "Escrita: configuração de históricos",
    "cam": "Arquivos > Configuração de históricos",
    "dica": "",
    "p": 1,
    "mod": "fiscal"
   },
   {
    "n": 11,
    "t": "Escrita: acumuladores",
    "cam": "Arquivos > Acumuladores > guia Contabilidade",
    "dica": "",
    "p": 1.3,
    "mod": "fiscal"
   },
   {
    "n": 12,
    "t": "Escrita: impostos",
    "cam": "Arquivos > Impostos > guia Contabilidade",
    "dica": "",
    "p": 1,
    "mod": "fiscal"
   },
   {
    "n": 13,
    "t": "Escrita: ajustes",
    "cam": "Arquivos > Ajustes",
    "dica": "",
    "p": 0.8,
    "mod": "fiscal"
   },
   {
    "n": 14,
    "t": "Escrita: rotinas automáticas",
    "cam": "Arquivos > Rotinas automáticas",
    "dica": "Execução em Movimentos > Rotinas automáticas.",
    "p": 0.8,
    "mod": "fiscal"
   },
   {
    "n": 15,
    "t": "Escrita: baixas de parcelas",
    "cam": "Movimentos > Baixas",
    "dica": "",
    "p": 1,
    "mod": "fiscal"
   },
   {
    "n": 16,
    "t": "Escrita: pagamentos de impostos",
    "cam": "Movimentos > Pagamentos de impostos",
    "dica": "",
    "p": 1,
    "mod": "fiscal"
   },
   {
    "n": 17,
    "t": "Escrita: regerar lançamentos",
    "cam": "Utilitários > Regerar > Lançamentos contábeis",
    "dica": "",
    "p": 1,
    "mod": "fiscal"
   },
   {
    "n": 18,
    "t": "Honorários: parâmetros",
    "cam": "Controle > Parâmetros > guia Contabilidade",
    "dica": "",
    "p": 0.7,
    "mod": "honorarios"
   },
   {
    "n": 19,
    "t": "Honorários: eventos",
    "cam": "Arquivos > Eventos > guia Contabilidade",
    "dica": "",
    "p": 0.7,
    "mod": "honorarios"
   },
   {
    "n": 20,
    "t": "Honorários: categorias de contas a pagar",
    "cam": "Arquivos > Categorias de contas a pagar > guia Contabilidade",
    "dica": "",
    "p": 0.7,
    "mod": "honorarios"
   },
   {
    "n": 21,
    "t": "Honorários: pagamentos",
    "cam": "Processos > Pagamentos de impostos",
    "dica": "E Arquivos > Contas financeiras.",
    "p": 0.7,
    "mod": "honorarios"
   },
   {
    "n": 22,
    "t": "Honorários: contas financeiras",
    "cam": "Arquivos > Contas financeiras",
    "dica": "",
    "p": 0.7,
    "mod": "honorarios"
   }
  ]
 }
];
window.CLIENTES = {
 "marta": {
  "id": "marta",
  "nome": "Marta",
  "genero": "f",
  "perfil": "insegura",
  "rotulo": "A INSEGURA",
  "origem": "Contmatic",
  "cor": "#00e5ff",
  "descricao": "Escritório pequeno. Sabia o sistema antigo de cor e tem muito medo de errar.",
  "dica": "Paciência: ela precisa operar e se sentir segura.",
  "tempoDecisao": 35,
  "tempoRelampago": 13,
  "velocidadeFala": 30,
  "tema": "insegura",
  "mult": {
   "conf": 1.3,
   "ent": 1,
   "tempo": 1
  },
  "extraTempo": 0,
  "avatar": {
   "pele": "#e9b48a",
   "sombra": "#c98e66",
   "cabelo": "#3b2414",
   "cabeloFrente": "#4a2c18",
   "estilo": "longo",
   "roupa": [
    "#1fc9bf",
    "#0b7f7a"
   ],
   "oculos": "#ff2bd6",
   "fundo": [
    "#3b2a8f",
    "#1a0f4a"
   ]
  },
  "prefixos": [
   "",
   "Desculpa perguntar... ",
   "Tô com medo de fazer errado: "
  ],
  "relampago": [
   "Me mostra de novo: onde fica {t}?",
   "E {t}? Onde eu acho isso, mesmo?",
   "Deixa eu anotar: {t} fica em qual menu?"
  ],
  "relBom": [
   "Anotei! Assim fica fácil.",
   "Achei! Obrigada.",
   "Ufa, é aí mesmo."
  ],
  "relErro": [
   "Hum... não achei isso aqui.",
   "Tem certeza? Não tô vendo...",
   "Acho que não é aí..."
  ],
  "espera": "Hum... você ainda está aí?",
  "humorEspera": "confusa",
  "grade": {
   "falas": [
    "Agora é {t}? Vai devagar comigo, tá?",
    "{t}... isso eu nunca fiz sozinha.",
    "Tô anotando tudo no caderno. Agora é {t}, né?"
   ],
   "bom": [
    {
     "texto": "Mostro {onde}, explico para que serve e peço que a {nome} faça sozinha enquanto eu acompanho",
     "reacao": "Fiz! E fui eu que fiz!",
     "feedback": "Para a cliente insegura, quem opera é ela. Mostrar, explicar o porquê e passar o controle é o que fixa o conteúdo e dá segurança.",
     "pratica": "Prática hands-on do cliente",
     "evidencia": "Condução: o cliente opera o sistema em 1.304 sessões bem avaliadas · Prática hands-on (oportunidade em ≈2%)"
    },
    {
     "texto": "Faço junto com ela, passo a passo, e no fim peço que repita o caminho com as palavras dela",
     "reacao": "Deixa eu repetir... é isso! Entendi.",
     "feedback": "Validar o entendimento aos poucos, pedindo que a cliente repita e execute, evita a dúvida que só apareceria quando ela estivesse sozinha.",
     "pratica": "Validação de entendimento incremental",
     "evidencia": "Condução: Validação de entendimento incremental (oportunidade em ≈10%)"
    }
   ],
   "ok": [
    {
     "texto": "Faço eu mesmo {onde} na tela dela, explicando cada passo com calma enquanto ela assiste",
     "reacao": "Tá... você faz tão rápido.",
     "feedback": "O tópico foi dado, mas ela só assistiu. Treinamento expositivo demais deixa a cliente insegura depois.",
     "pratica": "Prática hands-on do cliente",
     "evidencia": "Condução: o cliente opera o sistema em 1.304 sessões bem avaliadas · Prática hands-on (oportunidade em ≈2%)"
    },
    {
     "texto": "Prometo mandar um passo a passo por escrito de {onde} e sigo para o próximo tópico",
     "reacao": "Manda, por favor... eu vou precisar.",
     "feedback": "Material de apoio ajuda, mas não substitui a prática. Primeiro ela faz, depois você manda o material.",
     "pratica": "Prática hands-on do cliente",
     "evidencia": "Condução: Fornecimento de material de apoio (≈4%) · Prática hands-on (oportunidade em ≈2%)"
    }
   ],
   "armadilha": [
    {
     "texto": "Digo que esse tópico é bem simples e passo rápido, para sobrar mais tempo para a prática",
     "reacao": "Simples pra você, né...",
     "feedback": "Avançar sem confirmar o entendimento só adia a dúvida. Para quem já está insegura, \"é simples\" soa como \"você deveria saber\".",
     "pratica": "Validação de entendimento incremental",
     "evidencia": "Condução: Validação de entendimento incremental (oportunidade em ≈10%)"
    },
    {
     "texto": "Aproveito e já mostro todas as exceções e casos raros desse tópico, para ela não ser pega de surpresa",
     "reacao": "Nossa... agora misturou tudo.",
     "feedback": "Começar pelos detalhes antes da visão geral confunde. Primeiro o caminho principal, com ela operando.",
     "pratica": "Sequenciamento e estruturação do conteúdo",
     "evidencia": "Condução: Sequenciamento e estruturação do conteúdo (oportunidade em ≈3%)",
     "efeitos": {
      "conf": -6,
      "ent": -4,
      "tempo": 8
     }
    }
   ]
  },
  "abertura": {
   "tag": "Abertura",
   "contexto": "Bom dia, Marta! Tudo pronto para o {treino}?",
   "fala": "Oi... olha, já aviso: tenho muito medo de errar. No {origem} eu já fazia tudo de cabeça.",
   "humorInicial": "confusa",
   "pergunta": "Como você abre a sessão?",
   "pratica": "Adaptação ao contexto e perfil do cliente",
   "evidencia": "Condução: Adaptação ao contexto e perfil do cliente (≈14% dos registros)",
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Acolho, combino que ela vai operar e começamos fechando algo real logo no primeiro tópico",
     "feedback": "Para cliente insegura, o melhor é ela operar desde o começo e fechar algo real logo. A confiança vem da prática, não da teoria.",
     "reacao": "Ah, se eu for fazendo junto fica mais fácil.",
     "efeitos": {
      "conf": 12,
      "ent": 6,
      "tempo": 1
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Apresento a pauta completa, tópico por tópico, para ela saber exatamente tudo o que vamos ver antes de abrir o sistema",
     "feedback": "Mostrar o roteiro organiza, mas uma lista longa assusta quem está insegura. Combine o objetivo do dia e vá para a prática.",
     "reacao": "Nossa... é bastante coisa.",
     "efeitos": {
      "conf": 0,
      "ent": 3,
      "tempo": 5
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Tranquilizo dizendo que o Domínio é bem mais fácil que o {origem} e que em poucos dias ela se acostuma com tudo",
     "feedback": "Minimizar o medo não tranquiliza, e comparar sistemas com julgamento não ajuda. Acolha a insegurança e mostre o caminho na prática.",
     "reacao": "Hum... tá bom, né.",
     "efeitos": {
      "conf": -8,
      "ent": 0,
      "tempo": 0
     },
     "humor": "confusa"
    }
   ]
  },
  "comportamento": {
   "tag": "Receio do cliente",
   "contexto": "Então, nesse ponto você confere os campos, grava e o sistema já...",
   "fala": "Desculpa... me perdi. Pode repetir? Tô tentando anotar tudo no caderno.",
   "humorInicial": "confusa",
   "pergunta": "A Marta se perdeu. E agora?",
   "pratica": "Validação de entendimento incremental",
   "evidencia": "Condução: Validação de entendimento incremental (oportunidade em ≈10%)",
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Paro, recapitulo em 3 passos e peço que ela mesma faça o próximo enquanto eu acompanho",
     "feedback": "Validar o entendimento aos poucos e colocar a cliente para operar é o que mais fixa o conteúdo. Avançar sem confirmar só adia a dúvida para quando ela estiver sozinha.",
     "reacao": "Assim eu consigo! Deixa eu tentar.",
     "efeitos": {
      "conf": 10,
      "ent": 10,
      "tempo": 3
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Prometo mandar a gravação e um passo a passo por escrito depois da sessão e sigo para não atrasar a pauta",
     "feedback": "Material de apoio é ótimo, mas não resolve a dúvida de agora. Primeiro recapitule e deixe ela fazer.",
     "reacao": "Tá... ajuda.",
     "efeitos": {
      "conf": 2,
      "ent": 2,
      "tempo": 0
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Repito a explicação inteira desde o começo, num ritmo mais rápido, para recuperar o tempo que perdemos",
     "feedback": "Mais rápido, para quem já se perdeu, é a receita para ela desistir. Desacelere, recapitule e passe o controle para ela.",
     "reacao": "...",
     "efeitos": {
      "conf": -10,
      "ent": -6,
      "tempo": 2
     },
     "humor": "confusa"
    }
   ]
  },
  "fechamento": {
   "tag": "Fechamento",
   "contexto": "Marta, estamos chegando no horário.",
   "fala": "E agora, o que eu faço até a próxima vez? Tenho medo de esquecer tudo.",
   "pergunta": "Como você encerra?",
   "pratica": "Gestão de agenda e próximos passos",
   "evidencia": "Condução: Gestão de agenda (≈14%) · Ensino de recursos de autoatendimento (≈5%)",
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Combino uma lição de casa concreta com o que vimos, agendo o {proximo} e mostro a Central de Soluções",
     "feedback": "Fechar com próximos passos claros e ensinar o autoatendimento (Central de Soluções, Academy) dá autonomia, principalmente para a cliente insegura.",
     "reacao": "Perfeito! Já sei o que fazer amanhã.",
     "efeitos": {
      "conf": 10,
      "ent": 6,
      "tempo": 2
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Digo que qualquer dúvida é só abrir um chamado no suporte, que eles ajudam no dia a dia até a próxima sessão",
     "feedback": "O suporte existe, mas sem lição de casa e próxima data a cliente sai sem rumo.",
     "reacao": "Tá... tomara que eu lembre.",
     "efeitos": {
      "conf": 0,
      "ent": 0,
      "tempo": 0
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Aproveito os minutos finais para adiantar o conteúdo do {proximo}, assim ela já chega na próxima sabendo mais",
     "feedback": "Tópicos demais e sessão estourando o tempo é uma das oportunidades mais vistas (≈15%). Cada treinamento tem a sua grade.",
     "reacao": "Agora misturou tudo na minha cabeça...",
     "efeitos": {
      "conf": -6,
      "ent": -8,
      "tempo": 12
     },
     "humor": "confusa"
    }
   ]
  }
 },
 "rogerio": {
  "id": "rogerio",
  "nome": "Rogério",
  "genero": "m",
  "perfil": "comparador",
  "rotulo": "O COMPARADOR",
  "origem": "SCI",
  "cor": "#ff2bd6",
  "descricao": "Contador experiente e cético. Compara cada tela com o sistema antigo.",
  "dica": "Ele se convence com resultado e com o porquê.",
  "tempoDecisao": 28,
  "tempoRelampago": 11,
  "velocidadeFala": 26,
  "tema": "comparador",
  "mult": {
   "conf": 1.15,
   "ent": 1.15,
   "tempo": 1
  },
  "extraTempo": 0,
  "avatar": {
   "pele": "#b97a56",
   "sombra": "#9a6243",
   "cabelo": "#2b2b33",
   "cabeloFrente": "#3a3a44",
   "estilo": "curto",
   "roupa": [
    "#2d6cdf",
    "#17327e"
   ],
   "gola": true,
   "barba": true,
   "fundo": [
    "#3a1a5a",
    "#170a33"
   ]
  },
  "prefixos": [
   "",
   "Vou comparar com o que eu fazia no {origem}. ",
   "Me convence: "
  ],
  "relampago": [
   "E {t}? Fica onde aqui?",
   "No {origem} eu sabia de cor. Aqui, {t} fica onde?",
   "Quero ver se você sabe: onde fica {t}?"
  ],
  "relBom": [
   "Tá. Pelo menos é rápido de achar.",
   "Certo, anotado.",
   "Hum, fácil. Próximo."
  ],
  "relErro": [
   "Não é aí, não. Não achei.",
   "Viu? Nem você achou.",
   "Isso não abre o que eu pedi."
  ],
  "espera": "E aí? Vai responder ou não?",
  "humorEspera": "irritada",
  "grade": {
   "falas": [
    "{t}. Quero ver se é melhor que o {origem}.",
    "Tá, {t}. E por que é desse jeito aqui?",
    "{t}... no {origem} eu resolvia rápido. Mostra."
   ],
   "bom": [
    {
     "texto": "Mostro {onde} e explico o porquê da configuração, ligando ao resultado que ele vai conferir depois",
     "reacao": "Tá... faz sentido. Gostei do porquê.",
     "feedback": "Cliente cético se convence pelo motivo. Conectar a configuração ao resultado prático tira o \"trabalho a mais\" da frente dele.",
     "pratica": "Explicação do porquê das configurações",
     "evidencia": "Condução: Explicação do \"porquê\" das configurações (≈18% dos registros)"
    },
    {
     "texto": "Faço com um caso real da empresa dele e combinamos conferir o resultado com o {origem}",
     "reacao": "Assim sim. Vamos ver se bate.",
     "feedback": "Usar a base real e combinar a conferência com o sistema anterior transforma desconfiança em prova.",
     "pratica": "Uso de exemplos práticos e casos reais",
     "evidencia": "Condução: Uso de exemplos práticos e casos reais (≈4%) · Ensino de conferências e validações (≈4%)"
    }
   ],
   "ok": [
    {
     "texto": "Mostro {onde} e sigo para o próximo tópico, sem entrar no porquê da configuração",
     "reacao": "Tá. Vamos ver.",
     "feedback": "O tópico foi dado, mas para o cliente cético o porquê é o que convence. Sem ele, a resistência volta no próximo passo.",
     "pratica": "Explicação do porquê das configurações",
     "evidencia": "Condução: Explicação do \"porquê\" das configurações (≈18% dos registros)"
    },
    {
     "texto": "Explico em detalhes como era no {origem} antes de mostrar o Domínio, para ele fazer a ponte",
     "reacao": "Isso eu já sei, né.",
     "feedback": "Comparar ajuda, mas gastar tempo no sistema antigo não ensina o novo. Mostre o Domínio e cite só a diferença que importa.",
     "pratica": "Adaptação ao contexto e perfil do cliente",
     "evidencia": "Condução: Adaptação ao contexto e perfil do cliente (≈14% dos registros)",
     "efeitos": {
      "conf": -2,
      "ent": 2,
      "tempo": 6
     }
    }
   ],
   "armadilha": [
    {
     "texto": "Mostro {onde} e digo que no Domínio esse processo é melhor, então ele não precisa se preocupar com o motivo",
     "reacao": "Hum. Todo mundo fala isso.",
     "feedback": "Julgar o sistema anterior e pular o porquê gera resistência. Sobre outros sistemas, descreva as diferenças de forma factual e respeitosa.",
     "pratica": "Adaptação ao contexto e perfil do cliente",
     "evidencia": "Condução: Adaptação ao contexto e perfil do cliente (≈14% dos registros)"
    },
    {
     "texto": "Entro na discussão sobre qual sistema é melhor, para defender o Domínio com argumentos",
     "reacao": "Então vamos discutir mesmo...",
     "feedback": "Discutir com o cliente consome a sessão e não ensina nada. Mostre o resultado na base dele.",
     "pratica": "Gestão de tempo e escopo da sessão",
     "evidencia": "Condução: Gestão de tempo e escopo da sessão (oportunidade em ≈15%)",
     "efeitos": {
      "conf": -8,
      "ent": -2,
      "tempo": 6
     }
    }
   ]
  },
  "abertura": {
   "tag": "Abertura",
   "contexto": "Boa tarde, Rogério! Vamos começar o {treino}?",
   "fala": "Vou ser sincero: no {origem} eu fazia isso tudo na metade do tempo. Me convence de que vale a pena.",
   "humorInicial": "irritada",
   "pergunta": "Como você abre a sessão?",
   "pratica": "Adaptação ao contexto e perfil do cliente",
   "evidencia": "Condução: Adaptação ao contexto e perfil do cliente (≈14% dos registros) · Exemplos reais (≈4%)",
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Proponho começar por algo real da empresa dele e, no fim, comparamos o resultado com o {origem}",
     "feedback": "Cliente cético se convence com resultado, não com discurso. Usar a base real dele e combinar a conferência com o sistema anterior cria confiança.",
     "reacao": "Gostei. Prova na prática, então.",
     "efeitos": {
      "conf": 12,
      "ent": 4,
      "tempo": 1
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Peço um voto de confiança, explico que a transição leva um tempo e sigo o roteiro padrão do treinamento",
     "feedback": "Não cria atrito, mas também não conquista. Comece por um resultado concreto na base dele.",
     "reacao": "Tá. Vamos ver.",
     "efeitos": {
      "conf": 0,
      "ent": 2,
      "tempo": 0
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Apresento os motivos pelos quais o Domínio é superior ao {origem}, com os recursos que o sistema antigo não tem",
     "feedback": "Discutir com o cliente e criticar o concorrente gera resistência. Sobre outros sistemas, descreva as diferenças de forma factual e respeitosa.",
     "reacao": "Hum. Todo mundo fala isso.",
     "efeitos": {
      "conf": -10,
      "ent": 0,
      "tempo": 4
     },
     "humor": "irritada"
    }
   ]
  },
  "comportamento": {
   "tag": "Receio do cliente",
   "contexto": "Pronto, essa parte já fica configurada.",
   "fala": "Sinceramente? No {origem} isso era mais direto. Esse sistema é mais burocrático.",
   "humorInicial": "irritada",
   "pergunta": "O Rogério comparou de novo. Como você reage?",
   "pratica": "Explicação do porquê das configurações",
   "evidencia": "Condução: Explicação do \"porquê\" das configurações (≈18% dos registros)",
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Reconheço a diferença sem julgar o {origem} e mostro o porquê: o que configuramos agora automatiza o trabalho dos próximos meses",
     "feedback": "Explicar o porquê conecta o \"trabalho a mais\" de agora ao ganho depois. Falar do concorrente com respeito mantém você do lado do cliente.",
     "reacao": "Tá... se depois sai sozinho, aí muda o jogo.",
     "efeitos": {
      "conf": 10,
      "ent": 6,
      "tempo": 2
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Deixo o comentário passar sem entrar na discussão e sigo para o próximo passo, para não perder o ritmo da sessão",
     "feedback": "Ignorar não resolve a objeção. Ela volta no próximo passo.",
     "reacao": "...",
     "efeitos": {
      "conf": -3,
      "ent": 0,
      "tempo": 0
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Concordo com ele que o processo aqui é mais burocrático mesmo e digo que com o tempo ele pega o jeito, para não criar atrito agora",
     "feedback": "Concordar sem contexto reforça a resistência. Mostre o motivo por trás do processo.",
     "reacao": "Então eu tinha razão...",
     "efeitos": {
      "conf": -6,
      "ent": -4,
      "tempo": 0
     },
     "humor": "irritada"
    }
   ]
  },
  "fechamento": {
   "tag": "Fechamento",
   "contexto": "Rogério, estamos no fim da sessão.",
   "fala": "E aí, o que fica pra mim até a próxima?",
   "humorInicial": "neutra",
   "pergunta": "Como você encerra?",
   "pratica": "Gestão de agenda e próximos passos",
   "evidencia": "Condução: Gestão de agenda e próximos passos (≈14% dos registros)",
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Lição de casa com o que vimos, conferência com o {origem} combinada e o {proximo} já agendado",
     "feedback": "Tarefas claras, próxima pauta definida e conferência com o sistema anterior combinada: o cliente cético sai com um objetivo que dá para medir.",
     "reacao": "Fechado. Na próxima quero ver tudo batendo.",
     "efeitos": {
      "conf": 10,
      "ent": 6,
      "tempo": 2
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Digo que na próxima sessão a gente continua exatamente de onde parou, sem ele precisar fazer nada até lá",
     "feedback": "Sem tarefa e sem conferência combinada, a próxima sessão começa do zero.",
     "reacao": "Tá. Me manda o horário.",
     "efeitos": {
      "conf": 0,
      "ent": 0,
      "tempo": 0
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Aproveito os minutos finais para mostrar correndo mais um tópico, para ele sair com mais conteúdo",
     "feedback": "Correr no fim gera erro, e erro vira munição para o cliente cético. Respeite o tempo e o escopo.",
     "reacao": "Isso tá certo? Não deu pra conferir nada.",
     "efeitos": {
      "conf": -6,
      "ent": -8,
      "tempo": 12
     },
     "humor": "irritada"
    }
   ]
  }
 },
 "bia": {
  "id": "bia",
  "nome": "Bia",
  "genero": "f",
  "perfil": "apressada",
  "rotulo": "A APRESSADA",
  "origem": "Questor",
  "cor": "#ffe14d",
  "descricao": "Analista com agenda lotada. Quer sair fazendo e pular etapas.",
  "dica": "Objetividade: decisões rápidas e foco no essencial.",
  "tempoDecisao": 18,
  "tempoRelampago": 9,
  "velocidadeFala": 18,
  "tema": "apressada",
  "mult": {
   "conf": 1,
   "ent": 1,
   "tempo": 1.5
  },
  "extraTempo": 0,
  "avatar": {
   "pele": "#f1c7a3",
   "sombra": "#d9a57e",
   "cabelo": "#1d1420",
   "cabeloFrente": "#2a1d2e",
   "estilo": "coque",
   "roupa": [
    "#ff7a00",
    "#b34a00"
   ],
   "brinco": true,
   "fundo": [
    "#4a1a3a",
    "#1a0a22"
   ]
  },
  "prefixos": [
   "",
   "Rapidinho: ",
   "Sem enrolar: "
  ],
  "relampago": [
   "Rápido: onde fica {t}?",
   "{t}. Qual menu?",
   "Me fala só o caminho: {t}."
  ],
  "relBom": [
   "Isso! Próximo.",
   "Achei. Bora.",
   "Perfeito, rápido."
  ],
  "relErro": [
   "Não é aí! Perdi tempo.",
   "Errado, cadê?",
   "Isso não é o que eu pedi."
  ],
  "espera": "Alô? Eu tô com pressa!",
  "humorEspera": "irritada",
  "grade": {
   "falas": [
    "{t}? Rápido, por favor.",
    "Isso é obrigatório mesmo? {t}...",
    "Vai direto ao ponto: {t}."
   ],
   "bom": [
    {
     "texto": "Vou direto: mostro {onde}, ela executa uma vez e o detalhe fica como tarefa",
     "reacao": "Isso! Fiz e já entendi.",
     "feedback": "Com cliente apressada, o tópico da grade continua obrigatório, mas dá para ser objetivo: caminho principal, ela executa, detalhe vira tarefa.",
     "pratica": "Gestão de tempo e escopo da sessão",
     "evidencia": "Condução: Gestão de tempo e escopo da sessão (oportunidade em ≈15%)",
     "efeitos": {
      "conf": 6,
      "ent": 7,
      "tempo": -2
     }
    },
    {
     "texto": "Explico em uma frase para que serve, mostro {onde} e ela faz na sequência",
     "reacao": "Assim eu gosto. Próximo!",
     "feedback": "Uma frase de porquê e a prática imediata: objetivo sem pular a grade.",
     "pratica": "Explicação do porquê das configurações",
     "evidencia": "Condução: Explicação do \"porquê\" das configurações (≈18% dos registros)",
     "efeitos": {
      "conf": 6,
      "ent": 7,
      "tempo": -1
     }
    }
   ],
   "ok": [
    {
     "texto": "Explico {onde} com calma, com todos os detalhes, mesmo ela olhando o relógio",
     "reacao": "Tá... mas acelera, por favor.",
     "feedback": "O conteúdo passou, mas o ritmo não respeitou a cliente. Priorize o essencial e transforme o resto em tarefa.",
     "pratica": "Adaptação ao contexto e perfil do cliente",
     "evidencia": "Condução: Adaptação ao contexto e perfil do cliente (≈14% dos registros)",
     "efeitos": {
      "conf": -4,
      "ent": 5,
      "tempo": 6
     }
    },
    {
     "texto": "Faço eu mesmo {onde}, rapidinho, enquanto ela acompanha pela tela compartilhada",
     "reacao": "Ok, foi rápido.",
     "feedback": "Foi rápido, mas ela não executou. Na primeira vez sozinha, a dúvida volta.",
     "pratica": "Prática hands-on do cliente",
     "evidencia": "Condução: o cliente opera o sistema em 1.304 sessões bem avaliadas · Prática hands-on (oportunidade em ≈2%)"
    }
   ],
   "armadilha": [
    {
     "texto": "Pulo esse tópico porque ela está com pressa e deixo o caminho anotado no resumo",
     "reacao": "Ótimo, próximo!",
     "feedback": "A Grade Oficial prevalece: o tópico é obrigatório. Dá para ser rápido, não dá para pular.",
     "pratica": "Gestão de tempo e escopo da sessão",
     "evidencia": "Grade Oficial · Condução: Gestão de tempo e escopo da sessão (oportunidade em ≈15%)",
     "efeitos": {
      "conf": 3,
      "ent": -10,
      "tempo": -3
     },
     "pula": true
    },
    {
     "texto": "Combino de mandar um vídeo sobre esse tópico depois, para ela assistir quando tiver tempo",
     "reacao": "Manda que eu vejo.",
     "feedback": "Material de apoio não substitui o tópico obrigatório. Dois minutos com ela executando resolveriam.",
     "pratica": "Gestão de tempo e escopo da sessão",
     "evidencia": "Condução: Fornecimento de material de apoio (≈4%) · Prática hands-on (oportunidade em ≈2%)",
     "efeitos": {
      "conf": 2,
      "ent": -6,
      "tempo": -2
     },
     "pula": true
    }
   ]
  },
  "abertura": {
   "tag": "Abertura",
   "contexto": "Oi, Bia! Pronta para o {treino}?",
   "fala": "Oi! Minha agenda tá lotada e preciso sair daqui fazendo. Bora?",
   "humorInicial": "neutra",
   "pergunta": "Como você abre a sessão?",
   "pratica": "Gestão de tempo e escopo da sessão",
   "evidencia": "Condução: Gestão de agenda e próximos passos (≈14% dos registros) · Condução: Gestão de tempo e escopo da sessão (oportunidade em ≈15%)",
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Combino o objetivo (sair fazendo), mostro a ordem da pauta e já aviso o que vira tarefa",
     "feedback": "Com cliente apressada, alinhar objetivo e escopo logo de cara evita frustração dos dois lados.",
     "reacao": "Isso! Gostei da objetividade.",
     "efeitos": {
      "conf": 12,
      "ent": 4,
      "tempo": 1
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Peço que ela reserve mais tempo na agenda das próximas sessões, porque o conteúdo de hoje é extenso",
     "feedback": "Não resolve a sessão de hoje. Trabalhe com o tempo disponível e priorize.",
     "reacao": "Mais tempo eu não tenho...",
     "efeitos": {
      "conf": -4,
      "ent": 0,
      "tempo": 0
     },
     "humor": "irritada"
    },
    {
     "nivel": "armadilha",
     "texto": "Prometo passar por todos os tópicos bem rápido, para ela conseguir sair mais cedo da reunião",
     "feedback": "Prometer pressa é a receita para pular tópico e não ensinar nada direito. Combine o escopo, não a velocidade.",
     "reacao": "Então acelera!",
     "efeitos": {
      "conf": 2,
      "ent": -8,
      "tempo": 0
     },
     "humor": "neutra"
    }
   ]
  },
  "comportamento": {
   "tag": "Receio do cliente",
   "contexto": "Agora vamos detalhar essa configuração...",
   "fala": "Tá, tá, entendi. Pula essa parte, eu me viro depois.",
   "humorInicial": "irritada",
   "pergunta": "A Bia quer pular um pedaço. E você?",
   "pratica": "Explicação do porquê das configurações",
   "evidencia": "Condução: Explicação do \"porquê\" das configurações (≈18% dos registros) · Grade Oficial",
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Mostro em 2 minutos, com ela operando, o ganho de tempo que essa parte traz depois",
     "feedback": "Com cliente apressada, mostre o ganho de tempo. O que está na grade não dá para pular, mas dá para ser rápido.",
     "reacao": "Ah, então isso me poupa tempo. Valeu.",
     "efeitos": {
      "conf": 8,
      "ent": 8,
      "tempo": 1
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Combino de mandar um vídeo explicando essa parte depois e sigo para o próximo tópico",
     "feedback": "Material de apoio ajuda, mas o conteúdo fica sem prática. Dois minutos com ela operando resolveriam.",
     "reacao": "Manda que eu vejo.",
     "efeitos": {
      "conf": 2,
      "ent": 2,
      "tempo": 0
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Pulo essa parte como ela pediu, afinal a cliente conhece a própria rotina e prefere ver sozinha",
     "feedback": "A Grade Oficial prevalece. Pular agora vira retrabalho quando ela estiver sozinha.",
     "reacao": "Ótimo, próximo!",
     "efeitos": {
      "conf": 4,
      "ent": -10,
      "tempo": -2
     },
     "humor": "feliz"
    }
   ]
  },
  "fechamento": {
   "tag": "Fechamento",
   "contexto": "Bia, deu o horário.",
   "fala": "Acabou o tempo! Tenho que correr, me fala rápido o que eu faço.",
   "humorInicial": "irritada",
   "pergunta": "Como você encerra?",
   "pratica": "Gestão de agenda e próximos passos",
   "evidencia": "Condução: Gestão de agenda e próximos passos (≈14% dos registros)",
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Em 1 minuto: recapitulo 3 pontos, deixo a lição de casa e já marco o {proximo}",
     "feedback": "Um fechamento curto e objetivo, do jeito que a cliente apressada gosta, com tarefa clara e próxima data marcada.",
     "reacao": "Perfeito, anotado. Até a próxima!",
     "efeitos": {
      "conf": 10,
      "ent": 6,
      "tempo": 1
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Digo que mando por e-mail o resumo e os próximos passos assim que a reunião acabar",
     "feedback": "É rápido, mas sem lição de casa combinada a cliente não sabe por onde começar.",
     "reacao": "Tá, manda.",
     "efeitos": {
      "conf": 2,
      "ent": 0,
      "tempo": 0
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Peço mais 20 minutos para terminar o que faltou, assim ela não fica com nada pendente",
     "feedback": "Estourar o tempo de uma cliente apressada é perder a confiança dela. Respeite a agenda e marque a continuação.",
     "reacao": "Eu avisei que estava com pressa!",
     "efeitos": {
      "conf": -10,
      "ent": -6,
      "tempo": 20
     },
     "humor": "irritada"
    }
   ]
  }
 },
 "jorge": {
  "id": "jorge",
  "nome": "Jorge",
  "genero": "m",
  "perfil": "curioso",
  "rotulo": "O CURIOSO",
  "origem": "Alterdata",
  "cor": "#22d37a",
  "descricao": "Dono do escritório, fã de tecnologia. Pergunta tudo e puxa assunto de outros módulos.",
  "dica": "Cuidado com o relógio: as conversas paralelas comem a sessão.",
  "tempoDecisao": 30,
  "tempoRelampago": 11,
  "velocidadeFala": 22,
  "tema": "curioso",
  "mult": {
   "conf": 1,
   "ent": 1,
   "tempo": 1.4
  },
  "extraTempo": 0,
  "avatar": {
   "pele": "#d9a27c",
   "sombra": "#b98260",
   "cabelo": "#9aa0ad",
   "cabeloFrente": "#b4bac6",
   "estilo": "curto",
   "roupa": [
    "#22d37a",
    "#0e7a45"
   ],
   "oculos": "#00e5ff",
   "fundo": [
    "#123a4a",
    "#081a2a"
   ]
  },
  "prefixos": [
   "",
   "Pergunta curiosa: ",
   "Antes que eu esqueça: "
  ],
  "relampago": [
   "E {t}? Fica onde? Tô adorando!",
   "Opa, {t}! Qual é o caminho?",
   "Me ensina: onde fica {t}?"
  ],
  "relBom": [
   "Que legal! Anotado.",
   "Show! E é rapidinho.",
   "Adorei, próximo!"
  ],
  "relErro": [
   "Ué, apareceu outra coisa aqui.",
   "Hum, acho que não é esse.",
   "Ih, abriu outra tela!"
  ],
  "espera": "Oi? Travou aí? Enquanto isso, deixa eu te contar uma coisa...",
  "humorEspera": "neutra",
  "grade": {
   "falas": [
    "Ah, {t}! E isso conversa com os outros módulos? Me conta tudo!",
    "{t}... e se eu quiser automatizar isso? E se...",
    "Adoro essa parte! {t}. Posso perguntar umas coisas?"
   ],
   "bom": [
    {
     "texto": "Mostro {onde}, respondo o essencial e anoto as perguntas fora da pauta para o treinamento certo",
     "reacao": "Justo! Anota aí que eu cobro depois.",
     "feedback": "Com o cliente curioso, a pauta é sua. Responder o essencial e estacionar o resto garante a grade sem cortar o entusiasmo dele.",
     "pratica": "Gestão de tempo e escopo da sessão",
     "evidencia": "Condução: Gestão de tempo e escopo da sessão (oportunidade em ≈15%)"
    },
    {
     "texto": "Mostro o caminho, ele executa e deixo as curiosidades para o fim, se sobrar tempo",
     "reacao": "Fechado, no fim a gente conversa!",
     "feedback": "Prática primeiro e curiosidades no fim: o conteúdo da grade fica garantido e o cliente não se sente cortado.",
     "pratica": "Gestão de agenda e próximos passos",
     "evidencia": "Condução: Gestão de agenda e próximos passos (≈14% dos registros)"
    }
   ],
   "ok": [
    {
     "texto": "Respondo todas as curiosidades dele na hora, uma por uma, antes de seguir com {onde}",
     "reacao": "Que aula! E aquela outra coisa?",
     "feedback": "Ele adorou, mas a sessão perdeu tempo. Conversas paralelas extensas são o que mais estoura o horário.",
     "pratica": "Gestão de tempo e escopo da sessão",
     "evidencia": "Condução: Gestão de tempo e escopo da sessão (oportunidade em ≈15%)",
     "efeitos": {
      "conf": 4,
      "ent": 2,
      "tempo": 10
     }
    },
    {
     "texto": "Faço eu mesmo {onde} enquanto converso com ele sobre os outros assuntos que ele trouxe",
     "reacao": "Ah, já foi? Nem vi.",
     "feedback": "O tópico passou sem ele executar e com a atenção dividida.",
     "pratica": "Prática hands-on do cliente",
     "evidencia": "Condução: o cliente opera o sistema em 1.304 sessões bem avaliadas · Prática hands-on (oportunidade em ≈2%)"
    }
   ],
   "armadilha": [
    {
     "texto": "Aproveito a curiosidade dele e já mostro os tópicos de outros treinamentos que ele perguntou",
     "reacao": "Uau! Mas... onde a gente estava mesmo?",
     "feedback": "Pular entre treinamentos tira a ordem lógica e estoura o tempo. Cada treinamento tem a sua grade.",
     "pratica": "Sequenciamento e estruturação do conteúdo",
     "evidencia": "Condução: Sequenciamento e estruturação do conteúdo (oportunidade em ≈3%)",
     "efeitos": {
      "conf": 2,
      "ent": -8,
      "tempo": 12
     }
    },
    {
     "texto": "Corto as perguntas dele com um \"isso não está na pauta de hoje\" e sigo com o tópico",
     "reacao": "Ah... tá bom. Desculpa.",
     "feedback": "Cortar seco esfria o cliente. Anote as perguntas e diga em qual treinamento cada uma entra.",
     "pratica": "Adaptação ao contexto e perfil do cliente",
     "evidencia": "Condução: Adaptação ao contexto e perfil do cliente (≈14% dos registros)",
     "efeitos": {
      "conf": -8,
      "ent": 0,
      "tempo": -1
     }
    }
   ]
  },
  "abertura": {
   "tag": "Abertura",
   "contexto": "Olá, Jorge! Pronto para o {treino}?",
   "fala": "Prontíssimo! Antes de começar: posso te mostrar um monte de coisa que eu quero automatizar no escritório?",
   "humorInicial": "feliz",
   "pergunta": "Como você abre a sessão?",
   "pratica": "Contextualização e mapeamento de necessidades",
   "evidencia": "Condução: Contextualização e mapeamento de necessidades (oportunidade em ≈11%)",
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Ouço por 2 minutos, anoto as prioridades dele e mostro onde cada uma entra na pauta",
     "feedback": "Mapear as necessidades do cliente no início ajuda a priorizar e dar exemplos reais, sem perder o controle da pauta.",
     "reacao": "Perfeito! Então hoje já resolvo uma delas.",
     "efeitos": {
      "conf": 10,
      "ent": 6,
      "tempo": 2
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Deixo ele contar tudo o que quer automatizar antes de começar, para conhecer bem o escritório",
     "feedback": "Conhecer o cliente é ótimo, mas sem limite de tempo a abertura engole o primeiro tópico.",
     "reacao": "...e tem mais uma coisa!",
     "efeitos": {
      "conf": 4,
      "ent": 0,
      "tempo": 12
     },
     "humor": "feliz"
    },
    {
     "nivel": "armadilha",
     "texto": "Explico que hoje não vai dar tempo para isso e vou direto para o primeiro tópico da grade",
     "feedback": "Pular o contexto do cliente é oportunidade de melhoria (≈11%). Dois minutos de escuta direcionam a sessão inteira.",
     "reacao": "Ah... tá. Achei que ia ajudar.",
     "efeitos": {
      "conf": -8,
      "ent": 0,
      "tempo": 0
     },
     "humor": "confusa"
    }
   ]
  },
  "comportamento": {
   "tag": "Receio do cliente",
   "contexto": "Pronto, essa parte já está configurada.",
   "fala": "Legal! E já que estamos aqui: dá pra integrar com o meu banco? E o portal do cliente? E o aplicativo?",
   "humorInicial": "feliz",
   "pergunta": "O Jorge puxou três assuntos fora da pauta. E você?",
   "pratica": "Gestão de tempo e escopo da sessão",
   "evidencia": "Condução: Gestão de tempo e escopo da sessão (oportunidade em ≈15%)",
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Anoto as três perguntas, digo em qual treinamento cada uma entra e volto para a pauta",
     "feedback": "Estacionar as perguntas e dizer onde cada uma entra mantém o entusiasmo do cliente e protege a grade de hoje.",
     "reacao": "Justo! Pelo menos já sei quando vou ver.",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 1
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Respondo rapidinho cada uma das três perguntas, por cima, para ele ficar satisfeito, e seguimos",
     "feedback": "Respostas por cima consomem tempo e não ensinam. Melhor anotar e tratar no treinamento certo.",
     "reacao": "Que legal! E aquela outra...",
     "efeitos": {
      "conf": 4,
      "ent": 0,
      "tempo": 10
     },
     "humor": "feliz"
    },
    {
     "nivel": "armadilha",
     "texto": "Aproveito o interesse dele, abro o outro módulo e mostro as integrações agora mesmo",
     "feedback": "Sair da pauta para atender curiosidades estoura a sessão e deixa a grade de hoje pela metade.",
     "reacao": "Uau! Mas... e o que a gente estava vendo?",
     "efeitos": {
      "conf": 2,
      "ent": -8,
      "tempo": 20
     },
     "humor": "surpresa"
    }
   ]
  },
  "fechamento": {
   "tag": "Fechamento",
   "contexto": "Jorge, estamos no fim do horário.",
   "fala": "Já? Passou voando! E aquelas perguntas que eu fiz, quando a gente vê?",
   "humorInicial": "feliz",
   "pergunta": "Como você encerra?",
   "pratica": "Gestão de agenda e próximos passos",
   "evidencia": "Condução: Gestão de agenda e próximos passos (≈14% dos registros)",
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Recapitulo o que vimos, passo a lição de casa e mostro em qual treinamento entra cada pergunta dele, começando pelo {proximo}",
     "feedback": "Fechar ligando as curiosidades do cliente às próximas sessões dá rumo e mantém o engajamento.",
     "reacao": "Show! Já tenho a agenda das próximas.",
     "efeitos": {
      "conf": 10,
      "ent": 6,
      "tempo": 2
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Digo que ele pode tirar essas dúvidas com o suporte quando quiser, pelo chat ou telefone, que eles respondem rapidinho no dia a dia",
     "feedback": "Sem próximos passos, as perguntas dele viram chamados soltos.",
     "reacao": "Ah, tá. Vou mandar tudo lá então.",
     "efeitos": {
      "conf": 0,
      "ent": 0,
      "tempo": 0
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Fico mais meia hora depois do horário respondendo todas as perguntas, já que ele está tão interessado",
     "feedback": "Estourar o horário para conversar não respeita a agenda de ninguém. Marque a continuação.",
     "reacao": "Nossa, já é essa hora?",
     "efeitos": {
      "conf": 2,
      "ent": -6,
      "tempo": 25
     },
     "humor": "feliz"
    }
   ]
  }
 }
};
window.CLIENTES_ORDEM = [
 "marta",
 "rogerio",
 "bia",
 "jorge"
];
window.CONTEUDO = {
 "folha-basico": {
  "checklist": {
   "crise": "cert",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Verificação prévia de pré-requisitos técnicos (oportunidade em ≈15% dos registros)",
   "itens": [
    {
     "id": "cert",
     "certo": true,
     "texto": "Certificado digital configurado em Controle > Parâmetros (configuração de envio)",
     "explica": "Sem certificado não há importação de dados do eSocial nem envio de eventos."
    },
    {
     "id": "conv",
     "certo": true,
     "texto": "Conversão do sistema anterior concluída e conferida",
     "explica": "Treinar em base não convertida gera retrabalho e insegurança."
    },
    {
     "id": "perfil",
     "certo": true,
     "texto": "Perfil da empresa pronto para importar (101 Simples / 102 não optante)",
     "explica": "É o primeiro tópico da Grade do Folha Básico."
    },
    {
     "id": "slides",
     "certo": false,
     "texto": "Montar 30 slides sobre a história do eSocial",
     "explica": "Treinamento expositivo demais é oportunidade de melhoria vista em campo."
    },
    {
     "id": "holerite",
     "certo": false,
     "texto": "Personalizar o holerite com o logo do escritório",
     "explica": "Não é pré-requisito do Folha Básico."
    },
    {
     "id": "rescisao",
     "certo": false,
     "texto": "Preparar exemplos de rescisão com aviso prévio misto",
     "explica": "Rescisão é conteúdo do Folha Intermediário."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "surpresa",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 4,
   "contexto": "Agora vamos importar os dados: Utilitários > Importação de Dados do eSocial.",
   "fala": "Apareceu uma mensagem aqui: \"Não foi encontrado certificado\". Eu estraguei alguma coisa?!",
   "pratica": "Gestão de problemas técnicos e contingências",
   "caminho": "Remover certificados vencidos (Opções da Internet > Certificados) e reinstalar o A1 no Gerenciador de Certificados",
   "evidencia": "Ficha: Certificado digital para eSocial (visto em 196) · Condução: Gestão de contingências (oportunidade em ≈17%)",
   "tela": {
    "menu": "Utilitários",
    "janelas": [
     {
      "titulo": "Importação de Dados do eSocial",
      "x": 16,
      "y": 10,
      "w": 400,
      "corpo": [
       {
        "c": "Tipo de acesso",
        "v": "Procuração",
        "lista": true
       },
       {
        "c": "Importar",
        "v": "Colaboradores",
        "lista": true
       },
       {
        "chk": "Importar todas as alterações do cadastro",
        "on": true
       }
      ],
      "botoes": [
       {
        "t": "Iniciar",
        "pri": true
       }
      ]
     },
     {
      "tipo": "erro",
      "titulo": "Domínio Folha",
      "x": 150,
      "y": 120,
      "w": 310,
      "msg": "Não foi encontrado certificado",
      "botoes": [
       {
        "t": "OK",
        "pri": true,
        "alvo": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "Importou! Já apareceu o cadastro dos funcionários aqui.",
    "texto": "Você conferiu o certificado digital antes da reunião. A importação do eSocial funcionou de primeira.",
    "tela": {
     "menu": "Utilitários",
     "janelas": [
      {
       "titulo": "Importação de Dados do eSocial",
       "x": 30,
       "y": 16,
       "w": 420,
       "corpo": [
        {
         "tab": {
          "cols": [
           "CPF",
           "Admissão",
           "Importado"
          ],
          "rows": [
           [
            "***.***.***-01",
            "03/11/2026",
            "Sim"
           ],
           [
            "***.***.***-02",
            "10/11/2026",
            "Sim"
           ]
          ],
          "sel": 0
         }
        },
        {
         "txt": "Processamento concluído."
        }
       ],
       "botoes": [
        {
         "t": "Fechar",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Tranquilizo, explico a causa provável (certificado vencido ou não instalado), deixo como tarefa para ela e a TI e sigo com o que não depende dele",
     "feedback": "A causa mais comum é certificado vencido no repositório ou não instalado no Gerenciador. Diagnostique, registre a tarefa e siga com o roteiro, sem deixar o problema técnico engolir a sessão.",
     "reacao": "Ah, então não fui eu! Anotei pra TI.",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Encerro a reunião por aqui e remarco o treinamento para quando o certificado estiver instalado e funcionando",
     "feedback": "Remarcar desperdiça a agenda. Dava para seguir com cadastros e cálculo, que não dependem do certificado.",
     "reacao": "Ah... tá. Fica pra outro dia então.",
     "efeitos": {
      "conf": -6,
      "ent": 0,
      "tempo": 3
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Uso o resto da sessão para reinstalar o certificado ao vivo com ela e com a TI, até a importação do eSocial funcionar, e só depois seguimos a pauta",
     "feedback": "É a oportunidade de melhoria nº 1 dos treinamentos: problema técnico consumindo a sessão sem estratégia de contorno. Registre, delegue e siga com o conteúdo.",
     "reacao": "Já faz meia hora nisso...",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 25
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 1,
    "tag": "Parâmetros",
    "fala": "No Contmatic eu tinha que ativar a competência todo mês. Aqui eu ativo onde?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Controle > Parâmetros · a competência exibida é informativa",
    "evidencia": "Ficha: Configuração inicial de parâmetros da empresa (visto em 490)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Aqui não existe ativar competência: a que aparece na tela é só informativa. A competência é escolhida na hora do cálculo",
      "feedback": "No Domínio a competência exibida é informativa (último cálculo). Não precisa ativar ou desativar mês como no Contmatic.",
      "reacao": "Sério? Menos uma coisa pra eu esquecer!",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Não lembro onde fica no Domínio. Vou confirmar com a equipe e te respondo no fim da sessão",
      "feedback": "Melhor do que inventar, mas é uma diferença clássica de quem vem do Contmatic e vale saber de cor.",
      "reacao": "Tá bom...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Em Controle > Parâmetros ela ativa a competência do mês antes de cada cálculo, do mesmo jeito que fazia no Contmatic",
      "feedback": "Esse passo não existe no Domínio. Inventar caminho de tela é o erro mais caro: a cliente vai procurar uma opção que não existe.",
      "reacao": "Ah, então é igual... vou anotar.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ],
    "origem": "Contmatic",
    "tela": {
     "menu": "Controle",
     "janelas": [
      {
       "titulo": "Parâmetros",
       "x": 30,
       "y": 14,
       "w": 420,
       "abas": [
        "eSocial",
        "Geral",
        "Cálculo",
        "Personaliza",
        "Regime"
       ],
       "aba": "Personaliza",
       "corpo": [
        {
         "c": "Competência",
         "v": "11/2026",
         "w": 90,
         "nota": "informativa",
         "foco": true,
         "alvo": true
        },
        {
         "c": "Data de pagamento",
         "v": "Quinto dia útil (regime caixa)",
         "lista": true
        }
       ],
       "botoes": [
        {
         "t": "Fechar"
        },
        {
         "t": "Gravar",
         "pri": true
        }
       ]
      }
     ]
    }
   },
   {
    "tipo": "duvida",
    "n": 1,
    "tag": "Parâmetros · Rubricas",
    "fala": "Na aba Cálculo tem esse campo de rubricas da empresa 9995. Se eu não gostar, troco depois?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Controle > Parâmetros > aba Cálculo > Rubricas: Empresa Padrão 9995",
    "evidencia": "Ficha: Configuração inicial de parâmetros da empresa (visto em 490)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Explico que é decisão para antes da conversão: depois de um cálculo validado, o sistema não permite mais alterar",
      "feedback": "Rubricas = Empresa Padrão 9995. Após o cálculo validado, a troca dá \"Alteração não permitida\". Decida antes da conversão.",
      "reacao": "Ainda bem que você avisou!",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Digo que essa decisão pode ficar para mais adiante, quando ela já estiver usando o sistema",
      "feedback": "Adiar uma decisão que trava depois do primeiro cálculo é arriscado. Vale decidir agora.",
      "reacao": "Tá, depois a gente vê.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Digo que pode trocar a tabela de rubricas da empresa quando quiser, a qualquer momento, sem nenhum impacto nos cálculos",
      "feedback": "Depois do cálculo validado o sistema bloqueia: \"Alteração não permitida\".",
      "reacao": "Então vou deixar pra decidir depois.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ],
    "tela": {
     "menu": "Controle",
     "janelas": [
      {
       "titulo": "Parâmetros",
       "x": 30,
       "y": 14,
       "w": 420,
       "abas": [
        "eSocial",
        "Geral",
        "Cálculo",
        "Personaliza",
        "Regime"
       ],
       "aba": "Cálculo",
       "corpo": [
        {
         "c": "Rubricas",
         "v": "Empresa Padrão 9995",
         "lista": true,
         "foco": true,
         "alvo": true
        },
        {
         "c": "Lançamento horas",
         "v": "Horas minuto",
         "lista": true
        },
        {
         "c": "Proporcionalidade",
         "v": "Conforme dias do mês",
         "lista": true
        }
       ],
       "botoes": [
        {
         "t": "Fechar"
        },
        {
         "t": "Gravar",
         "pri": true
        }
       ]
      }
     ]
    }
   },
   {
    "tipo": "duvida",
    "n": 2,
    "tag": "Serviços",
    "fala": "Criei a vigência nova do serviço e apareceram vários \"duplicados\" no painel. Fiz besteira?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Arquivo > Serviços > nova vigência · excluir as vigências antigas duplicadas no painel",
    "evidencia": "Ficha: Configuração de serviços e lotação tributária (visto em 460)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: são as vigências antigas, já enviadas pelo sistema anterior. Excluímos as antigas e mantemos a nova",
      "feedback": "Ao trocar de sistema, cria-se a vigência nova para subir a tabela do Domínio. As antigas voltam como \"duplicado\" e podem ser excluídas.",
      "reacao": "Ufa! Então tá certo.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Deixo os duplicados no painel, porque não atrapalham os envios do mês e somem sozinhos depois do próximo fechamento",
      "feedback": "Ficar com pendência no painel confunde a cliente nos próximos envios. Melhor resolver agora.",
      "reacao": "Hum, vou ficar olhando aquilo vermelho...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Excluo a vigência nova que criamos, já que foi ela que gerou os duplicados no painel",
      "feedback": "Sem a vigência nova o Domínio não sobe a tabela ao eSocial e não envia a folha.",
      "reacao": "Pronto, sumiu o aviso.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 3,
    "tag": "FAP",
    "fala": "O FAP é o mesmo do ano passado. Preciso mesmo criar vigência nova?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Arquivo > Filiais > aba FAP > vigência a partir do mês de início no Domínio",
    "evidencia": "Ficha: Configuração de FAP e código de terceiros (visto em 320)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Sim: criamos a vigência a partir do mês de início no Domínio. Sem ela, não validam o S-1005/S-1020 nem saem os eventos periódicos",
      "feedback": "Mesmo com o fator igual, a vigência nova valida S-1005/S-1020 pelo Domínio. E a partir do mês de início, não janeiro, para não duplicar o que o sistema anterior já enviou.",
      "reacao": "Ah, então é pelo eSocial. Entendi.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Criamos a vigência nova a partir de janeiro, para o ano ficar organizado do começo ao fim",
      "feedback": "Janeiro duplica os eventos que o sistema anterior já enviou. A vigência começa no mês de início no Domínio.",
      "reacao": "Janeiro, então.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Não precisa: se o fator é igual ao do ano passado, mantemos a vigência que já está cadastrada e o eSocial continua aceitando os eventos",
      "feedback": "Sem vigência nova, o Domínio não gera S-1200/S-1210/S-1299.",
      "reacao": "Ótimo, menos trabalho.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 5,
    "tag": "Cadastro de empregados",
    "fala": "Espera... o código de uma funcionária mudou de 446 para 511! Vou ter que corrigir todo mundo?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Arquivo > Empregados > campo Matrícula eSocial",
    "evidencia": "Ficha: Cadastro de colaborador empregado (visto em 659)",
    "pergunta": "O que você responde?",
    "humorInicial": "surpresa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Explico que o código interno pode mudar. O que precisa ser idêntico ao sistema anterior é a Matrícula eSocial, e conferimos juntos",
      "feedback": "O Domínio usa sequência separada para CLT, sócios e estagiários. A Matrícula eSocial é que precisa ser exatamente a do sistema anterior.",
      "reacao": "Ufa! A matrícula tá igual, olha aqui.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Digo que isso é normal na conversão e que depois olhamos com calma, para não atrasar a pauta",
      "feedback": "Adiar deixa o cliente inseguro justamente num ponto crítico. Em um minuto dava para mostrar a Matrícula eSocial.",
      "reacao": "Hum... tá.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Altero a Matrícula eSocial para 511, assim o código interno e a matrícula ficam iguais e ela não precisa decorar dois números",
      "feedback": "Matrícula diferente do portal duplica o trabalhador no eSocial (erro 723, matrícula divergente).",
      "reacao": "Tá... mas isso não vai dar problema no eSocial?",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ],
    "tela": {
     "menu": "Arquivo",
     "janelas": [
      {
       "titulo": "Empregados",
       "x": 30,
       "y": 12,
       "w": 420,
       "abas": [
        "Contrato",
        "Profissionais",
        "Pessoais",
        "Dependentes"
       ],
       "aba": "Contrato",
       "corpo": [
        {
         "c": "Código",
         "v": "511",
         "w": 70
        },
        {
         "c": "Matrícula eSocial",
         "v": "446",
         "w": 120,
         "foco": true,
         "alvo": true
        },
        {
         "c": "Nome",
         "v": "FUNCIONÁRIA EXEMPLO"
        },
        {
         "c": "Vínculo",
         "v": "Celetista",
         "w": 140,
         "lista": true
        }
       ],
       "botoes": [
        {
         "t": "Novo"
        },
        {
         "t": "Gravar",
         "pri": true
        }
       ]
      }
     ]
    }
   },
   {
    "tipo": "duvida",
    "n": 5,
    "tag": "Dados importados",
    "fala": "A importação do eSocial trouxe tudo, né? PIS, RG, nome da mãe...",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Arquivo > Empregados · completar os dados que não vêm do eSocial",
    "evidencia": "Ficha: Importação de dados do eSocial (visto em 732)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: PIS, RG, nome dos pais, férias, afastamentos e médias não vêm na importação. Completamos a partir do sistema anterior",
      "feedback": "A importação do eSocial traz o cadastro. PIS, RG, filiação, férias, afastamentos, médias e folhas calculadas ficam de fora.",
      "reacao": "Ainda bem! Ia faltar coisa no cadastro.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Digo que o que faltar ela vai descobrindo quando precisar, e completa no cadastro na hora, conforme os cálculos forem pedindo",
      "feedback": "Descobrir a falta na hora de uma férias ou rescisão gera retrabalho e insegurança.",
      "reacao": "Hum, tá...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Confirmo que sim: a importação do eSocial traz o cadastro completo dos empregados",
      "feedback": "Errado: vários dados não vêm na importação e vão faltar nos cálculos.",
      "reacao": "Que bom, então tá pronto!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 9,
    "tag": "Períodos aquisitivos",
    "fala": "Os períodos de férias vieram junto na importação do eSocial, né?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Processos > Férias > Períodos aquisitivos",
    "evidencia": "Ficha: Período aquisitivo de férias (visto em 129)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não vêm: preenchemos a partir do sistema anterior e conferimos antes de calcular as folhas oficiais",
      "feedback": "Os períodos não vêm do eSocial. Conferir antes das folhas oficiais é crítico: um erro descoberto 3 ou 4 meses depois exige exclusão e recálculo.",
      "reacao": "Ainda bem que vamos conferir agora.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Conferimos os períodos de férias depois de rodar as primeiras folhas, quando ela já estiver mais segura",
      "feedback": "Tarde demais: erro descoberto depois de algumas folhas exige excluir e recalcular.",
      "reacao": "Tá, depois a gente vê.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Confirmo que sim: os períodos aquisitivos vêm completos junto com a importação do eSocial",
      "feedback": "Os períodos aquisitivos não vêm do eSocial. As férias vão sair erradas.",
      "reacao": "Ótimo, menos uma coisa!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 10,
    "tag": "Alteração salarial",
    "fala": "Fui lançar um reajuste antigo e o sistema diz que já existe alteração com data posterior!",
    "pratica": "Resolução de problemas técnicos em tempo real",
    "caminho": "Processos > Alteração salarial > Individual · excluir posteriores, incluir a que falta, reincluir posteriores",
    "evidencia": "Ficha: Alteração salarial individual (visto em 394)",
    "pergunta": "O que você responde?",
    "humorInicial": "surpresa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Excluímos as alterações posteriores, incluímos a que falta e reincluímos as posteriores, na ordem",
      "feedback": "O sistema não aceita alteração com data anterior a outra já cadastrada. A saída é excluir as posteriores, incluir e reincluir (ou usar o botão Histórico do cadastro).",
      "reacao": "Deu certo! Ficou na ordem.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Lanço a diferença do reajuste como rubrica na folha deste mês, assim o valor fica certo",
      "feedback": "Resolve o valor, mas o histórico de salário fica errado para férias, 13º e rescisão.",
      "reacao": "Tá... funciona por enquanto.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Mudo a data do reajuste para depois da última alteração salarial, só para o sistema deixar gravar o valor novo",
      "feedback": "A data errada distorce o histórico e os cálculos retroativos.",
      "reacao": "Gravou! Resolvido.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 13,
    "tag": "Feriados",
    "fala": "Preciso cadastrar todos os feriados do ano agora?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Arquivo > Outros > Feriados · validar municipais",
    "evidencia": "Ficha: Cadastro de feriados municipais e estaduais (visto em 105)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: fixos e móveis já estão cadastrados até 2100. Só validamos os municipais e os criados depois",
      "feedback": "Os feriados já vêm cadastrados até 2100. Valide os municipais (fora de SP podem faltar). E nunca exclua feriado: impacta DSR e vencimentos em todos os módulos.",
      "reacao": "Até 2100? Que alívio!",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Cadastramos todos os feriados do ano de novo, para garantir que nenhum ficou faltando",
      "feedback": "Retrabalho: eles já existem. Basta validar os municipais.",
      "reacao": "Nossa, vai dar trabalho...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Excluímos os feriados que a empresa não usa, para a lista ficar mais limpa e fácil de conferir",
      "feedback": "Nunca excluir feriado: impacta DSR e vencimentos em todos os módulos.",
      "reacao": "Pronto, ficou mais limpinho.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 15,
    "tag": "Adiantamento",
    "fala": "Calculei o adiantamento! Já posso mandar pro eSocial? Tô com medo de duplicar.",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Processos > Cálculo > Adiantamento · o S-1210 sobe junto com a folha mensal",
    "evidencia": "Ficha: Cálculo de adiantamento quinzenal (visto em 159) · Grade Folha Básico, item 15",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Explico que o pagamento do adiantamento (S-1210) só sobe junto com a folha mensal (S-1200), e seguimos para a mensal",
      "feedback": "Primeiro o adiantamento, depois a mensal. O S-1210 nunca vai isolado: enviado antes do S-1200, duplica no eSocial.",
      "reacao": "Então não duplica! Entendi.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Antes de responder, explico toda a teoria de rubricas e eventos, para ela entender o contexto",
      "feedback": "Conteúdo certo na hora errada: rubricas são do Folha Intermediário. Bastava explicar quando o S-1210 sobe.",
      "reacao": "Rubrica... incidência... nossa.",
      "efeitos": {
       "conf": -2,
       "ent": 2,
       "tempo": 10
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Enviamos o S-1210 do adiantamento agora, separado da folha, para adiantar e não acumular tantos eventos no fim do mês",
      "feedback": "Enviado isolado, antes do S-1200, o S-1210 duplica no eSocial e precisa ser excluído e reenviado.",
      "reacao": "Enviado! Era isso, né?",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ],
    "tela": {
     "menu": "Processos",
     "janelas": [
      {
       "titulo": "Cálculo",
       "x": 30,
       "y": 22,
       "w": 400,
       "corpo": [
        {
         "c": "Competência",
         "v": "11/2026",
         "w": 90
        },
        {
         "c": "Tipo",
         "v": "Adiantamento",
         "foco": true,
         "lista": true
        },
        {
         "chk": "Calcular adiantamento salarial conforme percentual do empregado"
        }
       ],
       "botoes": [
        {
         "t": "Fechar"
        },
        {
         "t": "Calcular",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    }
   },
   {
    "tipo": "duvida",
    "n": 16,
    "tag": "Folha mensal",
    "fala": "O INSS deu uns centavos de diferença do sistema antigo! Tá errado?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Processos > Cálculo · diferença de arredondamento entre sistemas",
    "evidencia": "Ficha: Cálculo de folha mensal (visto em 1039) · Ficha: Ajuste manual de cálculo (visto em 217)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Explico que é arredondamento entre sistemas: até 10 reais não se ajusta; acima disso, uma rubrica sem incidências",
      "feedback": "Divergência de centavos no INSS/líquido é arredondamento. Até R$ 10 não ajustar.",
      "reacao": "Ah, centavos não importam então.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Abro um chamado no suporte para investigar a diferença do INSS e retorno com a resposta",
      "feedback": "É uma diferença conhecida e explicável na hora. Chamado só atrasa.",
      "reacao": "Tá, aguardo.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Ajusto o valor do INSS na alteração de cálculo, para bater exatamente com o sistema antigo, centavo por centavo, neste mês",
      "feedback": "Nunca alterar INSS, FGTS ou IR em meses que serão enviados ao eSocial: o eSocial recalcula e diverge.",
      "reacao": "Bateu! Ótimo.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   }
  ]
 },
 "folha-inter": {
  "checklist": {
   "crise": "vinculo",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Verificação prévia de pré-requisitos técnicos (oportunidade em ≈15% dos registros)",
   "itens": [
    {
     "id": "vinculo",
     "certo": true,
     "texto": "Conferir o vínculo dos empregados convertidos (Celetista, não \"Determinado\")",
     "explica": "Vínculo errado faz a rescisão sair sem aviso, férias e 13º."
    },
    {
     "id": "sindicato",
     "certo": true,
     "texto": "Revisar sindicatos e convenções coletivas antes das rescisões",
     "explica": "É o maior cadastro da folha e afeta aviso prévio e médias."
    },
    {
     "id": "medias",
     "certo": true,
     "texto": "Pedir holerites ou ficha financeira do sistema anterior para conferir médias",
     "explica": "Médias não vêm do eSocial. Holerite, não extrato (que omite horas)."
    },
    {
     "id": "eventos",
     "certo": false,
     "texto": "Preparar o envio dos eventos periódicos (S-1200/S-1299)",
     "explica": "Envio de eventos é conteúdo do Folha Avançado."
    },
    {
     "id": "provisao",
     "certo": false,
     "texto": "Montar o relatório de provisão de férias e 13º",
     "explica": "Provisão é conteúdo do Folha Avançado."
    },
    {
     "id": "perfil",
     "certo": false,
     "texto": "Importar o perfil 101/102 de novo",
     "explica": "Já foi feito no Folha Básico."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "surpresa",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 15,
   "contexto": "Agora o cálculo da rescisão: Processos > Rescisões.",
   "fala": "Calculei a rescisão... saiu sem aviso prévio, sem férias e sem 13º! Cadê o resto?",
   "pratica": "Resolução de problemas técnicos em tempo real",
   "caminho": "Arquivo > Empregados > Vínculo: Celetista > recalcular a rescisão",
   "evidencia": "Ficha: Cadastro de colaborador empregado (visto em 659) · Ficha: Cálculo de rescisão individual (visto em 306)",
   "alerta": "A rescisão saiu sem aviso prévio, férias e 13º proporcionais.",
   "tela": {
    "menu": "Processos",
    "janelas": [
     {
      "titulo": "Rescisão",
      "x": 24,
      "y": 10,
      "w": 430,
      "corpo": [
       {
        "c": "Demissão",
        "v": "28/11/2026",
        "w": 100
       },
       {
        "c": "Motivo",
        "v": "Dispensa sem justa causa",
        "lista": true
       },
       {
        "tab": {
         "cols": [
          "Verba",
          "Valor"
         ],
         "rows": [
          [
           "Saldo de salário",
           "2.240,00"
          ],
          [
           "Aviso prévio indenizado",
           "0,00"
          ],
          [
           "Férias proporcionais + 1/3",
           "0,00"
          ],
          [
           "13º proporcional",
           "0,00"
          ]
         ],
         "sel": 1,
         "aviso": true
        }
       }
      ],
      "botoes": [
       {
        "t": "Fechar"
       },
       {
        "t": "Recalcular",
        "pri": true,
        "alvo": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "Calculou tudo: aviso, férias e 13º. Bateu com o que eu esperava!",
    "texto": "Você conferiu os vínculos dos empregados convertidos antes da reunião. A rescisão calculou todas as verbas.",
    "tela": {
     "menu": "Processos",
     "janelas": [
      {
       "titulo": "Rescisão",
       "x": 30,
       "y": 14,
       "w": 420,
       "corpo": [
        {
         "tab": {
          "cols": [
           "Verba",
           "Valor"
          ],
          "rows": [
           [
            "Saldo de salário",
            "2.240,00"
           ],
           [
            "Aviso prévio indenizado",
            "3.200,00"
           ],
           [
            "Férias proporcionais + 1/3",
            "2.844,44"
           ],
           [
            "13º proporcional",
            "2.933,33"
           ]
          ],
          "sel": 1
         }
        }
       ],
       "botoes": [
        {
         "t": "Gravar",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Confiro o cadastro: o vínculo veio \"Determinado\". Altero para Celetista e recalculamos a rescisão",
     "feedback": "Rescisão sem aviso, férias e 13º costuma ser vínculo \"Determinado\" em vez de Celetista. Experiência se marca em Celetista + reticências, não em Prazo Determinado.",
     "reacao": "Era o vínculo! Agora calculou tudo.",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Abro um chamado no suporte para investigar o cálculo e deixamos a rescisão para outro dia",
     "feedback": "É um erro conhecido, resolvido no cadastro em um minuto. Escalar é para o que você não consegue resolver.",
     "reacao": "Mas eu preciso pagar essa rescisão...",
     "efeitos": {
      "conf": -6,
      "ent": 0,
      "tempo": 3
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Lanço o aviso prévio, as férias e o 13º à mão com rubricas na rescisão, para o valor fechar com o que ela esperava",
     "feedback": "Mascara a causa: as próximas rescisões vão sair erradas de novo, e o eSocial recebe dados inconsistentes.",
     "reacao": "Fechou o valor... mas deu um trabalhão.",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 25
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 1,
    "tag": "Rubricas",
    "fala": "As rubricas do sistema antigo vieram na conversão, né? Vou usar as mesmas.",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Arquivo > Rubricas · copiar uma rubrica parecida",
    "evidencia": "Ficha: Criação e configuração de rubrica (visto em 1162)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não vêm: a tabela é a nova (padrão 9995). Criamos conforme a demanda, sempre copiando uma rubrica parecida",
      "feedback": "Médias vêm na conversão, rubricas não. Copiar uma similar evita esquecer incidências.",
      "reacao": "Copiar uma parecida, anotado.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Recriamos agora, uma por uma, todas as rubricas que ela usava no sistema antigo",
      "feedback": "Retrabalho: crie conforme a demanda, copiando rubricas parecidas.",
      "reacao": "Nossa, são muitas...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 12
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Altero as rubricas padrão do Domínio para ficarem iguais às que ela usava no sistema antigo, com os mesmos códigos",
      "feedback": "Nunca alterar as rubricas padrão: o sistema avisa ao gravar. Copie e crie a sua.",
      "reacao": "Pronto, igualzinho ao antigo.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 2,
    "tag": "Lançamento fixo",
    "fala": "O valor da insalubridade mudou. É só editar o lançamento fixo, né?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Processos > Lançamentos · determinar fim no antigo e incluir um novo",
    "evidencia": "Ficha: Lançamento fixo mensal (visto em 355)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não editamos: marcamos \"Determinar fim\" no lançamento antigo e incluímos um novo com a nova data e valor",
      "feedback": "Alterar o valor existente apaga o histórico usado em reprocessamentos. Determinar fim e incluir novo preserva tudo.",
      "reacao": "Assim o histórico fica certinho.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Excluo o lançamento fixo e passamos a lançar a insalubridade como mensal, com o valor novo",
      "feedback": "Funciona, mas vira trabalho manual todo mês e pode ser esquecido.",
      "reacao": "Todo mês? Hum.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Edito o valor direto no lançamento fixo existente, que é o jeito mais rápido de atualizar a insalubridade",
      "feedback": "Perde o histórico: um reprocessamento de meses passados sai com o valor novo.",
      "reacao": "Feito, rapidinho.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 3,
    "tag": "Importação por planilha",
    "fala": "Posso importar a planilha que eu já tinha do sistema antigo direto?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Utilitários > Importação > Arquivo texto > Lançamentos · layout do Domínio",
    "evidencia": "Ficha: Importação de lançamentos via planilha (visto em 216)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: o layout é fechado. Usamos a planilha do Domínio, com o código do empregado no Domínio, ou adaptamos a dela",
      "feedback": "O layout do Domínio é fechado e lê o código do cadastro, não a matrícula eSocial nem o código do sistema anterior.",
      "reacao": "Então eu adapto a minha. Beleza.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Digitamos os valores à mão este mês, para não travar a folha, e deixamos a importação para depois",
      "feedback": "Resolve hoje, mas o tópico é justamente a importação.",
      "reacao": "À mão de novo...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Uso a Matrícula eSocial como código do empregado na planilha antiga, que assim o sistema reconhece cada um",
      "feedback": "O código é o do cadastro no Domínio, não a matrícula eSocial.",
      "reacao": "Pronto, preenchi.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 5,
    "tag": "Consignado",
    "fala": "Posso usar qualquer rubrica de desconto para o empréstimo consignado?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Processos > Empréstimo consignado · rubricas de natureza 9254/9255",
    "evidencia": "Ficha: Configuração de empréstimo consignado (visto em 65)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: só rubricas com natureza eSocial 9254/9255. E o desconto vai até 35% do líquido",
      "feedback": "O consignado só aceita naturezas 9254/9255, desconta até 35% do líquido e tem parametrização própria para rescisão.",
      "reacao": "Anotei: 9254 e 9255.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Uso a rubrica genérica de desconto que já existe, testamos num empregado e vemos se o eSocial aceita",
      "feedback": "Testar no escuro com dado de trabalhador é arriscado. A regra é clara: naturezas 9254/9255.",
      "reacao": "Vamos ver...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Crio uma rubrica nova de desconto, sem natureza específica, só para o consignado",
      "feedback": "Sem natureza 9254/9255, o consignado não é aceito.",
      "reacao": "Criada!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 10,
    "tag": "Alterar cálculo",
    "fala": "Vou usar a alteração de cálculo todo mês para acertar os valores, pode?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Utilitários > Alteração de cálculo · só para espelhar folhas já pagas",
    "evidencia": "Ficha: Ajuste manual de cálculo (visto em 217)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Só para espelhar folhas já pagas pelo sistema anterior. No dia a dia, corrigimos a configuração, não o valor",
      "feedback": "A alteração de cálculo serve para bater o passado. No dia a dia, valor errado é sinal de configuração errada.",
      "reacao": "Entendi, é só para o passado.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Pode, desde que seja só para diferenças pequenas, de alguns reais, e anotando o motivo",
      "feedback": "Abre um precedente perigoso: o problema de configuração continua escondido.",
      "reacao": "Tá, só nas pequenas.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode, inclusive para ajustar INSS e IR quando o valor não bater com o que ela calculava no sistema antigo, todo mês",
      "feedback": "Nunca alterar INSS, FGTS ou IR em meses enviados ao eSocial: o eSocial recalcula e diverge.",
      "reacao": "Ótimo, resolve tudo!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 12,
    "tag": "Afastamentos",
    "fala": "O atestado é de 10/11 a 14/11. A data de retorno é dia 14, né?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Processos > Afastamentos · retorno no dia seguinte ao fim do atestado",
    "evidencia": "Ficha: Cadastro de afastamento e atestado médico (visto em 120)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: o retorno é no dia seguinte ao fim do atestado, 15/11. Se a folha já foi calculada, recalculamos",
      "feedback": "Data de retorno = dia seguinte à data final do atestado. Lançou depois do cálculo? Recalcule.",
      "reacao": "15/11, anotado.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Pergunto ao contador qual data usar e lançamos o afastamento depois que ele responder",
      "feedback": "É regra simples do cadastro de afastamento; dava para resolver agora.",
      "reacao": "Tá, eu pergunto.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim, o retorno é no próprio dia 14, que é a data final informada no atestado médico",
      "feedback": "Retorno é no dia seguinte ao fim do atestado; com 14/11 os dias saem errados.",
      "reacao": "Lançado!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 13,
    "tag": "Médias",
    "fala": "As médias vieram do eSocial, né? Já posso calcular as férias?",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Conferir as médias com o sistema anterior antes de calcular",
    "evidencia": "Ficha: Cálculo de médias de férias e rescisão (visto em 195)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não vêm do eSocial: conferimos com os holerites do sistema anterior (não o extrato, que omite horas) antes de calcular",
      "feedback": "Médias não vêm do eSocial. Horas extras se informam em horas, comissões em valor. Confira antes de calcular férias e 13º.",
      "reacao": "Vou separar os holerites.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Calculamos as férias agora e, se o valor não bater com o sistema antigo, revisamos as médias",
      "feedback": "Descobrir depois do cálculo gera retrabalho. Confira antes.",
      "reacao": "Calculando...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim: as médias vieram junto na importação do eSocial, então já dá para calcular as férias direto, sem precisar conferir nada",
      "feedback": "Médias não vêm do eSocial: as férias vão sair sem as médias.",
      "reacao": "Calculei!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 14,
    "tag": "Férias",
    "fala": "As férias deram uns centavos de diferença do sistema antigo! O Domínio calcula errado?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Processos > Férias · \"Informar médias manualmente\" para o valor exato",
    "evidencia": "Ficha: Cálculo de férias (visto em 323)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "São centavos de arredondamento ou do divisor (30 x 31). Para valor exato, \"Informar médias manualmente\"",
      "feedback": "Diferença de centavos é arredondamento ou divisor. Para espelhar um valor já pago, informe as médias manualmente.",
      "reacao": "Ah, é o divisor. Faz sentido.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Recalculo as férias algumas vezes, conferindo os dados do cadastro, até o valor bater com o sistema antigo",
      "feedback": "Recalcular não muda o divisor. Explique a causa.",
      "reacao": "Continua igual...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Digo que é um erro de cálculo do sistema e abro um chamado no suporte para corrigirem",
      "feedback": "Não é erro: é arredondamento ou divisor, uma diferença conhecida.",
      "reacao": "Então tá errado mesmo!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 17,
    "tag": "Seguro-desemprego",
    "fala": "Vou usar o meu login de contador no requerimento do seguro-desemprego, ok?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Relatórios > Requerimento seguro-desemprego · login do empregador",
    "evidencia": "Ficha: Seguro-desemprego (visto em 47)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: login e senha são do empregador. E conferimos o complemento do endereço e o telefone com DDD, que são obrigatórios",
      "feedback": "O login é do empregador e bloqueia após 3 tentativas. Sem complemento e telefone com DDD o requerimento volta com erro.",
      "reacao": "Vou pedir o login da empresa.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Tentamos primeiro com o seu login de contador e, se não funcionar, pedimos o do empregador",
      "feedback": "Bloqueia após 3 tentativas. A regra é conhecida.",
      "reacao": "Vamos tentar...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode usar o seu login de contador, que tem acesso a todas as empresas, e o complemento do endereço pode ficar em branco por enquanto",
      "feedback": "Login errado e complemento vazio: dois erros garantidos.",
      "reacao": "Beleza!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 19,
    "tag": "Simulador",
    "fala": "Se eu simular a rescisão, já vai pro eSocial?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Utilitários > Simuladores · o cálculo oficial é em Processos",
    "evidencia": "Ficha: Simulação de férias e rescisão (visto em 102)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: a simulação não envia ao eSocial, não mexe no cadastro e não dá baixa. O oficial é em Processos",
      "feedback": "Simule à vontade: as simulações ficam como histórico e não afetam nada.",
      "reacao": "Então posso testar sem medo!",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Melhor nem simular por enquanto, para não arriscar mandar nada errado ao eSocial",
      "feedback": "Perde uma ferramenta segura e útil para o cliente.",
      "reacao": "Tá, não mexo.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Para testar, calculamos direto em Processos e depois excluímos a rescisão, que não fica nenhum registro no sistema",
      "feedback": "Calcular a rescisão em Processos desliga o funcionário automaticamente.",
      "reacao": "Calculei aqui!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   }
  ]
 },
 "folha-avancado": {
  "checklist": {
   "crise": "matricula",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Verificação prévia de pré-requisitos técnicos (oportunidade em ≈15% dos registros)",
   "itens": [
    {
     "id": "matricula",
     "certo": true,
     "texto": "Conferir se as Matrículas eSocial são idênticas às do sistema anterior",
     "explica": "Matrícula diferente do portal gera erro 723 e duplicidade."
    },
    {
     "id": "cert",
     "certo": true,
     "texto": "Certificado e procurações do eSocial válidos (a procuração do FGTS é separada)",
     "explica": "Sem procuração correta, envio e guias travam."
    },
    {
     "id": "demo",
     "certo": true,
     "texto": "Combinar a conferência dos demonstrativos do eSocial antes do fechamento",
     "explica": "Conferir antes do fechamento evita retrabalho."
    },
    {
     "id": "rubricas",
     "certo": false,
     "texto": "Criar rubricas novas para os sindicatos",
     "explica": "Rubricas são conteúdo do Folha Intermediário."
    },
    {
     "id": "feriados",
     "certo": false,
     "texto": "Cadastrar os feriados municipais",
     "explica": "Feriados são do Folha Básico."
    },
    {
     "id": "simulador",
     "certo": false,
     "texto": "Treinar o simulador de férias e rescisão",
     "explica": "Simulador é do Folha Intermediário."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "surpresa",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 1,
   "contexto": "Vamos abrir o Painel de Pendências do eSocial.",
   "fala": "O painel ficou vermelho: \"Erro 723, matrícula divergente\". O que eu fiz?",
   "pratica": "Resolução de problemas técnicos em tempo real",
   "caminho": "Arquivo > Empregados > apagar a matrícula divergente > gravar > reenviar",
   "evidencia": "Ficha: Cadastro de colaborador empregado (visto em 659) · Ficha: Erro de duplicidade de matrícula (visto em 35)",
   "alerta": "O eSocial rejeitou o trabalhador: a matrícula no Domínio é diferente da do portal.",
   "tela": {
    "menu": "Relatórios",
    "janelas": [
     {
      "titulo": "Painel de Pendências · eSocial",
      "x": 20,
      "y": 10,
      "w": 440,
      "abas": [
       "Pendentes",
       "Advertências",
       "Erros",
       "Validados"
      ],
      "aba": "Erros",
      "corpo": [
       {
        "tab": {
         "cols": [
          "Evento",
          "Trabalhador",
          "Retorno"
         ],
         "rows": [
          [
           "S-2200",
           "FUNCIONÁRIO EXEMPLO",
           "723 Matrícula divergente"
          ],
          [
           "S-1200",
           "FUNCIONÁRIO EXEMPLO",
           "Aguardando"
          ]
         ],
         "sel": 0,
         "aviso": true
        }
       }
      ],
      "botoes": [
       {
        "t": "Detalhes",
        "alvo": true
       },
       {
        "t": "Reenviar",
        "pri": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "Painel verdinho! Tudo validado de primeira.",
    "texto": "Você conferiu as Matrículas eSocial antes da reunião. Nenhum trabalhador foi rejeitado.",
    "tela": {
     "menu": "Relatórios",
     "janelas": [
      {
       "titulo": "Painel de Pendências · eSocial",
       "x": 30,
       "y": 14,
       "w": 420,
       "abas": [
        "Pendentes",
        "Advertências",
        "Erros",
        "Validados"
       ],
       "aba": "Validados",
       "corpo": [
        {
         "tab": {
          "cols": [
           "Evento",
           "Situação"
          ],
          "rows": [
           [
            "S-2200",
            "Validado"
           ],
           [
            "S-1200",
            "Validado"
           ],
           [
            "S-1210",
            "Validado"
           ]
          ],
          "sel": 0
         }
        }
       ],
       "botoes": [
        {
         "t": "Fechar",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Explico a causa: a matrícula no Domínio difere do portal. Apagamos a matrícula no Domínio, gravamos e reenviamos",
     "feedback": "Erro 723 é matrícula Domínio ≠ portal. Apagar a matrícula divergente, gravar e reenviar resolve.",
     "reacao": "Validou! Era só a matrícula.",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Abro um chamado para o suporte analisar o erro 723 e seguimos com outro tópico enquanto isso",
     "feedback": "É um erro conhecido, com solução rápida. Resolver ao vivo também ensina.",
     "reacao": "Tá, fico esperando o suporte.",
     "efeitos": {
      "conf": -6,
      "ent": 0,
      "tempo": 3
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Crio um novo cadastro do trabalhador com outra matrícula e reenviamos o evento, assim o painel fica verde ainda hoje",
     "feedback": "O eSocial aceita o mesmo CPF com código diferente: você acabou de duplicar o trabalhador no portal.",
     "reacao": "Foi! Mas agora tem dois dele...",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 25
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 2,
    "tag": "Eventos periódicos",
    "fala": "Preciso marcar os eventos todo mês para enviar? Posso mandar tudo junto?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Relatórios > eSocial > Eventos periódicos · S-1200 e S-1210, depois S-1299",
    "evidencia": "Ficha: Envio de eventos periódicos (visto em 660) · Envio de fechamento (visto em 356)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Marcamos todo mês: primeiro S-1200 e S-1210 e, depois de validados, o S-1299",
      "feedback": "O S-1299 só envia depois de S-1200 e S-1210 validados; o sistema trava em cinza se tentar junto.",
      "reacao": "Primeiro os dois, depois o fechamento.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Deixo tudo numa rotina automática mensal e não precisa mais conferir os envios",
      "feedback": "Rotina ajuda, mas o fechamento depende da validação dos anteriores. Conferir é parte do processo.",
      "reacao": "Tá, automático.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Mandamos S-1200, S-1210 e S-1299 todos juntos, de uma vez, para fechar o mês mais rápido",
      "feedback": "O S-1299 só vai depois dos outros validados.",
      "reacao": "Mandei tudo!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 2,
    "tag": "Fechamento",
    "fala": "O fechamento (S-1299) foi para Advertências! Deu erro?",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Relatórios > eSocial > Eventos periódicos · advertência com recibo",
    "evidencia": "Ficha: Envio de fechamento eSocial (visto em 356)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: é o padrão. A advertência traz o recibo de sucesso; se quiser, conferimos no e-CAC",
      "feedback": "S-1299 em Advertências com recibo não é erro. Confirme no e-CAC se necessário.",
      "reacao": "Ufa, então fechou!",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Reenviamos o fechamento para ver se ele sai verde desta vez, para ficar tudo certinho no painel do eSocial",
      "feedback": "Reenviar um fechamento já aceito pode dar \"Período já fechado\". Não precisa.",
      "reacao": "Reenviando...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Excluímos o fechamento e fazemos de novo, conferindo os eventos antes de reenviar",
      "feedback": "Era sucesso. Excluir gera retrabalho e risco.",
      "reacao": "Excluí.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 3,
    "tag": "Demonstrativo eSocial",
    "fala": "Esse demonstrativo eu confiro depois de fechar, né?",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Relatórios > eSocial > Demonstrativo · conferir antes do fechamento",
    "evidencia": "Ficha: Conferência de demonstrativo eSocial (visto em 138)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Antes do fechamento: evita retrabalho. E diferença de base de IR, mesmo sem mexer na guia, afeta a DIRF",
      "feedback": "Conferir antes do fechamento evita retrabalho. Divergências comuns vêm de rubrica sem incidência no sistema mas com incidência na natureza do eSocial.",
      "reacao": "Antes, então.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Depois do fechamento, comparando Encargos > Apuração com o retorno do eSocial",
      "feedback": "É possível conferir depois, mas corrigir após o fechamento dá mais trabalho.",
      "reacao": "Tá, depois.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Não precisa conferir: o que o sistema calculou é exatamente o que vai para o eSocial, então está certo",
      "feedback": "Divergências de natureza e incidência acontecem. A conferência é obrigatória na rotina.",
      "reacao": "Ótimo!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 5,
    "tag": "Guias",
    "fala": "Posso emitir o DARF antes de transmitir a DCTFWeb?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "DARF via DCTFWeb · transmitir antes de emitir",
    "evidencia": "Ficha: Geração de DARF via DCTFWeb (visto em 330)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: o sistema busca os débitos no e-CAC depois da transmissão. E a transmissão automática fica marcada nos parâmetros",
      "feedback": "O DARF depende da DCTFWeb transmitida. Marcar só \"fechar\" nos parâmetros não transmite ao e-CAC.",
      "reacao": "Primeiro transmite, entendi.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Gero o DARF direto no e-CAC, à mão, e depois transmitimos a DCTFWeb pelo Domínio",
      "feedback": "Funciona, mas perde a automação que o sistema oferece.",
      "reacao": "À mão, tá.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode: emitimos o DARF agora pelo Domínio, para não perder o vencimento, e transmitimos a DCTFWeb depois, no fim do dia, sem problema",
      "feedback": "Sem transmissão não há débito para o DARF.",
      "reacao": "Vou emitir!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 6,
    "tag": "Rotinas automáticas",
    "fala": "Agendei a rotina para a madrugada. Posso desligar o computador?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Processos > Rotinas automáticas · sistema aberto e logado no horário",
    "evidencia": "Ficha: Agendamento de rotinas automáticas (visto em 646)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: o sistema precisa estar aberto e logado no horário (exceto Domínio Web). E o S-1299 vai numa rotina separada",
      "feedback": "Sem o sistema aberto a rotina não roda. Cálculo e envio na mesma rotina não é recomendado.",
      "reacao": "Vou deixar ligado então.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Pode: quando ligar o computador de manhã, o sistema pergunta se quer executar a rotina que ficou pendente da madrugada",
      "feedback": "É verdade que ele pergunta ao abrir, mas aí a rotina deixou de ser automática.",
      "reacao": "Tá, eu executo depois.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode desligar, e coloco o cálculo e o S-1299 na mesma rotina para ganhar tempo",
      "feedback": "Duas armadilhas: sistema fechado não executa, e o S-1299 só vai depois da validação.",
      "reacao": "Agendado!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 8,
    "tag": "Provisão",
    "fala": "Gerei o relatório de provisão e veio com o valor do mês passado!",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Processos > Provisões · calcular antes de emitir o relatório",
    "evidencia": "Ficha: Cálculo de provisão de férias e décimo terceiro (visto em 140)",
    "pergunta": "O que você responde?",
    "humorInicial": "surpresa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Rodamos o cálculo da provisão antes do relatório. E, vindo de outro sistema, o saldo inicial é obrigatório",
      "feedback": "Sem calcular, o relatório sai com o último mês calculado. Na migração, alimente o saldo inicial.",
      "reacao": "Calculei e agora bateu.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Exporto o relatório para o Excel e ajusto os valores da provisão antes de mandar para o contador",
      "feedback": "Corrige o relatório, mas não a provisão no sistema.",
      "reacao": "Excel resolve...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Lanço a provisão do mês direto na contabilidade, à mão, com o valor que ela calcular na planilha",
      "feedback": "Perde a integração e esconde o problema de origem.",
      "reacao": "Lançado.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   }
  ]
 },
 "folha-acomp": {
  "checklist": {
   "crise": "sind",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Verificação prévia de pré-requisitos técnicos (oportunidade em ≈15% dos registros)",
   "itens": [
    {
     "id": "sind",
     "certo": true,
     "texto": "Conferir se os sindicatos vieram corretos da conversão (sem cadastro \"exemplo\")",
     "explica": "Sindicato genérico faz rescisões e convenções saírem erradas."
    },
    {
     "id": "tarefas",
     "certo": true,
     "texto": "Revisar as tarefas combinadas no último atendimento",
     "explica": "Acompanhamento começa pelo que ficou pendente."
    },
    {
     "id": "lista",
     "certo": true,
     "texto": "Pedir a lista de dúvidas que o cliente juntou desde a última sessão",
     "explica": "Aproveita a sessão no que importa para ele."
    },
    {
     "id": "perfil",
     "certo": false,
     "texto": "Refazer a importação do perfil 101/102",
     "explica": "Já foi feito no Folha Básico."
    },
    {
     "id": "slides",
     "certo": false,
     "texto": "Preparar 30 slides sobre a história do eSocial",
     "explica": "Expositivo demais."
    },
    {
     "id": "cad",
     "certo": false,
     "texto": "Refazer o cadastramento inicial do eSocial do zero",
     "explica": "Sem motivo, só gera duplicidade."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "surpresa",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 1,
   "contexto": "Vamos ver as particularidades do sindicato: Arquivo > Sindicatos.",
   "fala": "Fui calcular uma rescisão e o sindicato do funcionário aparece como \"EXEMPLO\"!",
   "pratica": "Resolução de problemas técnicos em tempo real",
   "caminho": "Arquivo > Sindicatos > cadastrar o sindicato específico > atualizar os empregados (Utilitários > Alteração de cadastro)",
   "evidencia": "Ficha: Cadastro de sindicato e convenção coletiva (visto em 233)",
   "alerta": "O sindicato veio genérico da conversão.",
   "tela": {
    "menu": "Arquivo",
    "janelas": [
     {
      "titulo": "Sindicatos",
      "x": 30,
      "y": 12,
      "w": 420,
      "corpo": [
       {
        "c": "Código",
        "v": "1",
        "w": 60
       },
       {
        "c": "Nome",
        "v": "SINDICATO EXEMPLO",
        "foco": true,
        "alvo": true
       },
       {
        "c": "CNPJ",
        "v": "",
        "w": 160
       },
       {
        "c": "Data-base",
        "v": "01",
        "w": 60
       }
      ],
      "botoes": [
       {
        "t": "Novo"
       },
       {
        "t": "Gravar",
        "pri": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "O sindicato certo já está aqui, com a convenção vinculada.",
    "texto": "Você conferiu os sindicatos da conversão antes da reunião. A rescisão usou a convenção certa.",
    "tela": {
     "menu": "Arquivo",
     "janelas": [
      {
       "titulo": "Sindicatos",
       "x": 30,
       "y": 14,
       "w": 420,
       "corpo": [
        {
         "c": "Nome",
         "v": "SINDICATO DOS EMPREGADOS DO COMÉRCIO",
         "alvo": true
        },
        {
         "c": "Data-base",
         "v": "05",
         "w": 60
        }
       ],
       "botoes": [
        {
         "t": "Gravar",
         "pri": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Cadastramos o sindicato específico e atualizamos os empregados em lote (Utilitários > Alteração de cadastro)",
     "feedback": "Sindicato \"exemplo\" vem quando o sistema de origem é diferente. Cadastre os específicos e atualize os empregados manualmente ou em lote.",
     "reacao": "Agora sim, sindicato certo.",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Corrijo o sindicato só no cadastro deste funcionário e calculamos a rescisão dele agora",
     "feedback": "Resolve hoje, mas os outros empregados continuam no sindicato genérico.",
     "reacao": "Esse resolveu...",
     "efeitos": {
      "conf": -6,
      "ent": 0,
      "tempo": 3
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Calculamos a rescisão assim mesmo, para não travar o desligamento do funcionário, e ajustamos o sindicato depois com calma",
     "feedback": "Rescisão com sindicato genérico sai com aviso, médias e verbas erradas.",
     "reacao": "Calculou... será que tá certo?",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 25
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 2,
    "tag": "Gerenciador de relatórios",
    "fala": "Para exportar o relatório, preciso informar o mês todas as vezes?",
    "pratica": "Ensino de atalhos e teclas de função",
    "caminho": "Relatórios > Gerenciador de relatórios · puxa a última folha calculada",
    "evidencia": "Ficha: Exportação de relatórios (visto em 109)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: sempre puxa a última folha calculada; só se informa o mês em retroativa. E salvamos local antes da nuvem",
      "feedback": "A exportação usa a última folha calculada. Na unidade em nuvem pode demorar: salve local e copie depois.",
      "reacao": "Bem mais simples do que eu pensava.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Por garantia, informe sempre o mês da competência, assim você tem certeza de qual folha está saindo no relatório",
      "feedback": "Não faz mal, mas é passo desnecessário.",
      "reacao": "Tá, informo.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim, todo mês informamos a competência, e se esquecer o relatório sai em branco",
      "feedback": "Informação inventada: o relatório puxa a última folha calculada.",
      "reacao": "Vou sempre lembrar então.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 3,
    "tag": "Dissídio",
    "fala": "Saiu o dissídio! Lanço uma rubrica manual com a diferença da convenção?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Dissídio coletivo por convenção · rubrica 19 (diferença de salário)",
    "evidencia": "Ficha: Dissídio coletivo por convenção (visto em 66)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Usamos a rotina de dissídio coletivo, que lança a rubrica 19 nas competências. Se já lançou à mão, não executa",
      "feedback": "O dissídio recalcula automaticamente e lança a rubrica 19. Rubrica manual de CCT não é o caminho.",
      "reacao": "Automático? Melhor ainda.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Recalculo folha por folha à mão, com o percentual novo da convenção, desde a data-base até a competência atual",
      "feedback": "Dá muito trabalho e o sistema faz isso sozinho.",
      "reacao": "Vai demorar...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Lanço uma rubrica manual de CCT com a diferença para todos os empregados da convenção, de uma vez só, no mês atual",
      "feedback": "Rubrica manual de CCT não é o caminho. Use a rotina de dissídio.",
      "reacao": "Lançado para todos.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 3,
    "tag": "Convenções",
    "fala": "A atualização automática da convenção já traz tudo, estabilidade, PLR e médias?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Atualização de convenções coletivas · só percentual, piso e data-base",
    "evidencia": "Ficha: Atualização de convenções coletivas (visto em 40)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: traz percentual, piso e data-base. Estabilidade, PLR e médias são manuais. E ativamos depois da primeira folha",
      "feedback": "A atualização importa percentual, piso e data-base. Acordos coletivos não vêm.",
      "reacao": "Então o resto eu confiro.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Traz quase tudo da convenção, e o que faltar a gente vai ajustando quando aparecer",
      "feedback": "Impreciso: o resto fica sem conferência.",
      "reacao": "Hum, ok.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Traz tudo: percentual, piso, estabilidade, PLR e médias, então pode confiar e ativar hoje mesmo, antes da primeira folha",
      "feedback": "Só percentual, piso e data-base. O resto é manual.",
      "reacao": "Que maravilha!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 3,
    "tag": "Reajuste em grupo",
    "fala": "Vou fazer o reajuste em grupo para os 80 funcionários de uma vez!",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Processos > Alteração salarial > em grupo · testar com 2 ou 3 antes",
    "evidencia": "Ficha: Alteração salarial individual (visto em 394)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Testamos com 2 ou 3 antes: a alteração em grupo envia automaticamente ao eSocial para todos",
      "feedback": "Em massa, o erro também é em massa e já sobe para o eSocial. Teste pequeno primeiro.",
      "reacao": "Boa! Vou testar com três.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Faço o reajuste um por um, nos 80 cadastros, para garantir que nenhum saia errado",
      "feedback": "Seguro, mas demorado. Teste em grupo pequeno e depois aplique a todos.",
      "reacao": "Um por um...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode fazer todos de uma vez, a alteração em grupo existe justamente para quem tem muitos funcionários",
      "feedback": "Se algo estiver errado, os 80 sobem errados ao eSocial.",
      "reacao": "Feito! 80 de uma vez.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   }
  ]
 },
 "fiscal-sn1": {
  "checklist": {
   "crise": "xml",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Preparação de dados pelo cliente (oportunidade em ≈8%) · Verificação prévia de pré-requisitos (≈15%)",
   "itens": [
    {
     "id": "perfil",
     "certo": true,
     "texto": "Perfil do Simples Nacional pronto para importar (Controle > Empresas > Importação)",
     "explica": "É o primeiro tópico da Grade do Simples Nacional – Escrita I."
    },
    {
     "id": "xml",
     "certo": true,
     "texto": "Pedir os XMLs do mês (podem vir zipados, mas soltos, sem subpastas)",
     "explica": "O sistema lê apenas XML, não PDF, e os arquivos precisam estar soltos."
    },
    {
     "id": "pgdas",
     "certo": true,
     "texto": "Pedir os extratos do PGDAS em PDF para a RBT12",
     "explica": "A Grade orienta salvar os PDFs do extrato do Simples para a importação."
    },
    {
     "id": "dctf",
     "certo": false,
     "texto": "Revisar as DCTFWeb do ano passado",
     "explica": "Não é tópico do Simples Nacional – Escrita I."
    },
    {
     "id": "comparativo",
     "certo": false,
     "texto": "Preparar uma tabela mostrando o que o Domínio faz melhor que o sistema antigo",
     "explica": "Sobre concorrentes, a regra é descrever diferenças sem julgamento."
    },
    {
     "id": "sped",
     "certo": false,
     "texto": "Gerar um SPED Fiscal de teste",
     "explica": "SPED não faz parte deste treinamento."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "irritada",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 6,
   "contexto": "Agora as notas de entrada do mês que você mandou.",
   "fala": "Selecionei a pasta que te mandei... e não veio nada! No sistema antigo isso funcionava.",
   "pratica": "Preparação de dados e materiais pelo cliente",
   "caminho": "XMLs soltos (zip sem subpastas) > Utilitários > Importação > Importação padrão > NF-e arquivo XML",
   "evidencia": "Ficha: Importação de NF-e por XML (visto em 1690) · Condução: Preparação de dados pelo cliente (oportunidade em ≈8%)",
   "alerta": "A pasta do cliente tem os DANFEs em PDF, separados em subpastas por fornecedor.",
   "tela": {
    "menu": "Utilitários",
    "janelas": [
     {
      "tipo": "explorer",
      "titulo": "Selecionar pasta",
      "x": 40,
      "y": 14,
      "w": 400,
      "arv": [
       {
        "n": 0,
        "t": "📁 NOTAS_DO_MES"
       },
       {
        "n": 1,
        "t": "📁 FORNECEDOR_A"
       },
       {
        "n": 2,
        "t": "📄 danfe_000981.pdf",
        "ruim": true
       },
       {
        "n": 2,
        "t": "📄 danfe_000982.pdf",
        "ruim": true
       },
       {
        "n": 1,
        "t": "📁 FORNECEDOR_B"
       },
       {
        "n": 2,
        "t": "📄 danfe_004410.pdf",
        "ruim": true,
        "alvo": true
       }
      ],
      "botoes": [
       {
        "t": "Cancelar"
       },
       {
        "t": "Selecionar",
        "pri": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "Os XMLs que você pediu já estão aqui, soltinhos. Importou tudo!",
    "texto": "Você pediu os XMLs no formato certo antes da reunião. A importação funcionou de primeira.",
    "tela": {
     "menu": "Utilitários",
     "janelas": [
      {
       "titulo": "Importação Padrão · NF-e Arquivo XML",
       "x": 30,
       "y": 14,
       "w": 420,
       "abas": [
        "Notas",
        "Advertências"
       ],
       "aba": "Notas",
       "corpo": [
        {
         "tab": {
          "cols": [
           "Nota",
           "Tipo",
           "Situação"
          ],
          "rows": [
           [
            "004.410",
            "Entrada",
            "Importada"
           ],
           [
            "004.411",
            "Entrada",
            "Importada"
           ],
           [
            "000.981",
            "Entrada",
            "Importada"
           ]
          ]
         }
        }
       ],
       "botoes": [
        {
         "t": "Gravar",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Explico que o sistema lê só XML (pode ser zipado, mas sem subpastas), deixo a exportação como tarefa e sigo com outro tópico",
     "feedback": "O Domínio lê apenas XML, não PDF, e os arquivos precisam estar soltos no ZIP, sem subpastas. Explique, transforme em tarefa e siga com o que não depende das notas.",
     "reacao": "Entendi. Eu exporto os XMLs certinho e te mando.",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Peço para o cliente procurar e exportar os XMLs agora, enquanto espero, e importamos assim que chegarem",
     "feedback": "Resolve, mas a sessão para. Melhor deixar como tarefa e adiantar outro tópico.",
     "reacao": "Peraí que eu vou achar...",
     "efeitos": {
      "conf": -2,
      "ent": 2,
      "tempo": 12
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Digitamos as notas manualmente ao vivo a partir dos DANFEs em PDF, assim o cliente não perde o conteúdo da sessão de hoje",
     "feedback": "Digitar à mão consome a sessão e ainda deixa de lado as regras do acumulador. O problema está no arquivo, não no sistema.",
     "reacao": "Digitar nota por nota?",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 30
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 1,
    "tag": "Perfil",
    "fala": "Perfil? Eu sempre configurei empresa por empresa, na mão. Pra que isso?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Controle > Empresas > Importação > Importar dados: conforme cadastro de perfis",
    "evidencia": "Grade Oficial: Simples Nacional – Escrita I, item 1",
    "pergunta": "O que você responde?",
    "humorInicial": "neutra",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Importo \"conforme cadastro de perfis\" e explico a diferença entre os perfis do Simples (1, 2, 7, 8, 14 e 15) antes",
      "feedback": "O perfil traz a parametrização pronta e evita configurar empresa por empresa. A Grade pede explicar a diferença entre os perfis 1, 2, 7, 8, 14 e 15.",
      "reacao": "Então já vem tudo configurado? Isso eu não tinha.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Importo um perfil qualquer do Simples para ganhar tempo e ajustamos os parâmetros depois",
      "feedback": "É rápido, mas sem explicar os perfis a chance de retrabalho é grande, e a Grade pede essa explicação.",
      "reacao": "E se eu escolher errado?",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Configuro tudo manualmente, empresa por empresa, do jeito que ele fazia antes, para ele se sentir em casa",
      "feedback": "Repetir o processo manual desperdiça o principal ganho: o perfil já traz parâmetros, impostos e acumuladores.",
      "reacao": "Pois é... demorado igual.",
      "efeitos": {
       "conf": -2,
       "ent": -8,
       "tempo": 15
      },
      "humor": "confusa"
     }
    ],
    "tela": {
     "menu": "Controle",
     "janelas": [
      {
       "titulo": "Empresas · Importação",
       "x": 30,
       "y": 12,
       "w": 420,
       "corpo": [
        {
         "c": "Importar dados",
         "v": "Conforme cadastro de perfis",
         "foco": true,
         "lista": true,
         "alvo": true
        }
       ],
       "botoes": [
        {
         "t": "Cancelar"
        },
        {
         "t": "Importar",
         "pri": true
        }
       ]
      }
     ]
    }
   },
   {
    "tipo": "duvida",
    "n": 2,
    "tag": "Parâmetros",
    "fala": "Agora mudei de ideia sobre o período inicial. Se eu alterar, apaga todo o movimento?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Controle > Parâmetros · nova vigência para mudanças",
    "evidencia": "Ficha: Configuração de parâmetros fiscais empresa (visto em 794)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não apaga as notas, só o cálculo: refazemos a apuração. E, se já houver apuração, criamos nova vigência",
      "feedback": "Mudar o período inicial não apaga notas. Com apurações feitas, o caminho é nova vigência.",
      "reacao": "Ufa, não perco as notas.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Melhor nunca mais mexer no parâmetro depois de gravado, para não correr o risco de perder o movimento já lançado",
      "feedback": "Exagero: existe o jeito certo de mudar (nova vigência).",
      "reacao": "Não mexo mais, então.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim, apaga todo o movimento: vamos ter que refazer a empresa do zero com o período certo",
      "feedback": "Informação errada que gera retrabalho enorme: notas não são apagadas.",
      "reacao": "Do zero?!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 3,
    "tag": "RBT12",
    "fala": "E essa receita bruta dos 12 meses? Vou ter que preencher todo mês?",
    "pratica": "Demonstração de múltiplos caminhos e alternativas",
    "caminho": "Movimentos > Outros > Simples Nacional > Receita Bruta Acumulada > Importar do PGDAS",
    "evidencia": "Ficha: Importação de receita bruta acumulada PGDAS (visto em 574)",
    "pergunta": "O que você responde?",
    "humorInicial": "neutra",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: é só no primeiro mês. Importamos do PGDAS e depois o sistema alimenta sozinho com as notas importadas",
      "feedback": "A RBT12 é preenchida uma única vez por empresa, no primeiro mês (pelo PGDAS, por lote de PDFs ou à mão). Depois o sistema alimenta sozinho, e voltar na tela pode apagar valores.",
      "reacao": "Só uma vez? Isso eu vou gostar.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Mostro como digitar os 12 meses na mão, copiando os valores do extrato do Simples Nacional, mês a mês",
      "feedback": "É uma opção válida, mas importar do PGDAS (ou em lote, por PDF) é mais rápido. E vale reforçar que é só no primeiro mês.",
      "reacao": "Funciona, mas é bastante digitação.",
      "efeitos": {
       "conf": 0,
       "ent": 4,
       "tempo": 10
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim, todo mês ele confere e digita a receita de novo, para o DAS sair certo",
      "feedback": "Errado: essa tela só é acessada no primeiro mês. Mexer de novo pode apagar valores e errar o DAS.",
      "reacao": "Então é trabalhoso...",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ],
    "tela": {
     "menu": "Movimentos",
     "janelas": [
      {
       "titulo": "Receita Bruta Acumulada",
       "x": 30,
       "y": 10,
       "w": 420,
       "corpo": [
        {
         "c": "Competência inicial",
         "v": "01/2026",
         "w": 90
        },
        {
         "tab": {
          "cols": [
           "Mês",
           "Mercado interno",
           "Exportação"
          ],
          "rows": [
           [
            "01/2025",
            "—",
            "—"
           ],
           [
            "02/2025",
            "—",
            "—"
           ],
           [
            "…",
            "",
            ""
           ],
           [
            "12/2025",
            "—",
            "—"
           ]
          ]
         }
        }
       ],
       "botoes": [
        {
         "t": "Importar do PGDAS",
         "pri": true,
         "alvo": true
        },
        {
         "t": "Gravar"
        }
       ]
      }
     ]
    }
   },
   {
    "tipo": "duvida",
    "n": 5,
    "tag": "Acumuladores",
    "fala": "Esse acumulador está com o anexo errado. Vou só editar e trocar o anexo, rapidinho.",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Arquivos > Acumuladores > Editar > Nova Vigência > aba Impostos > reticências do Simples",
    "evidencia": "Ficha: Cadastro e manutenção de acumuladores (visto em 1380)",
    "pergunta": "O que você responde?",
    "humorInicial": "neutra",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Peço para criar uma Nova Vigência (nunca alterar a antiga) e ajustar o anexo nas reticências do Simples",
      "feedback": "O acumulador é o \"coração da nota\": define impostos, anexo do Simples, retenções e contas contábeis. O caminho é Editar > Nova Vigência, porque alterar a vigência antiga muda o passado.",
      "reacao": "Faz sentido, assim não estraga o histórico.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Peço para não mexer em acumulador hoje e anotamos para ver isso numa próxima sessão",
      "feedback": "Acumuladores são tópico obrigatório da Grade. Era a chance de ensinar a Nova Vigência na prática.",
      "reacao": "Mas tá errado...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Deixo editar a vigência atual e trocar o anexo, que é mais rápido e já resolve as próximas apurações do Simples",
      "feedback": "Armadilha! Alterar a vigência antiga reescreve a regra dos meses anteriores.",
      "reacao": "Pronto, resolvido.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ],
    "tela": {
     "menu": "Arquivos",
     "janelas": [
      {
       "titulo": "Acumuladores",
       "x": 30,
       "y": 12,
       "w": 420,
       "abas": [
        "Impostos",
        "Contabilidade",
        "CFOP"
       ],
       "aba": "Impostos",
       "corpo": [
        {
         "c": "Código",
         "v": "1",
         "w": 60
        },
        {
         "c": "Descrição",
         "v": "VENDA DE MERCADORIA"
        },
        {
         "c": "Vigência",
         "v": "01/2018",
         "w": 90,
         "foco": true
        },
        {
         "tab": {
          "cols": [
           "Imposto",
           ""
          ],
          "rows": [
           [
            "Simples Nacional",
            "…"
           ]
          ]
         }
        }
       ],
       "botoes": [
        {
         "t": "Editar"
        },
        {
         "t": "Nova vigência",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    }
   },
   {
    "tipo": "duvida",
    "n": 7,
    "tag": "Advertências da importação",
    "fala": "Importou! Mas tem um monte de advertência amarela. Posso só gravar, né?",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Importação > aba Advertências > Todos > Gravar",
    "evidencia": "Ficha: Advertências e erros na importação (visto em 570) · Ficha: Importação de NF-e por XML (visto em 1690)",
    "pergunta": "O que você responde?",
    "humorInicial": "neutra",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Leio as advertências com o cliente, marco \"Todos\" e gravo. Erro vermelho a gente anota, corrige e reimporta",
      "feedback": "Advertências (amarelo) não impedem a importação, mas precisam ser marcadas em \"Todos\". Sem isso as notas não são escrituradas e o faturamento não bate. Erros (vermelho) impedem a gravação.",
      "reacao": "Ah, então se eu não marcar, a nota nem entra?",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Excluímos as notas que vieram com advertência e importamos de novo depois de revisar",
      "feedback": "Retrabalho desnecessário: as advertências só precisam ser conferidas e marcadas.",
      "reacao": "Excluir tudo? Mas eu vou precisar delas.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode gravar direto: advertência amarela é só um aviso e não impede a importação das notas, diferente do erro vermelho",
      "feedback": "Armadilha clássica: sem marcar as advertências, as notas não são escrituradas e, na apuração, o faturamento não bate.",
      "reacao": "Beleza, gravado!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ],
    "tela": {
     "menu": "Utilitários",
     "janelas": [
      {
       "titulo": "Importação Padrão · Arquivo XML",
       "x": 24,
       "y": 10,
       "w": 440,
       "abas": [
        "Notas",
        "Advertências"
       ],
       "aba": "Advertências",
       "corpo": [
        {
         "tab": {
          "cols": [
           "",
           "Nota",
           "Tipo"
          ],
          "rows": [
           [
            "⚠",
            "000.123",
            "Advertência"
           ],
           [
            "⚠",
            "000.124",
            "Advertência"
           ],
           [
            "⚠",
            "000.131",
            "Advertência"
           ]
          ],
          "aviso": true
         }
        }
       ],
       "botoes": [
        {
         "t": "Todos",
         "alvo": true
        },
        {
         "t": "Relatório"
        },
        {
         "t": "Gravar",
         "pri": true
        }
       ]
      }
     ]
    }
   },
   {
    "tipo": "duvida",
    "n": 10,
    "tag": "Configuração de importação",
    "fala": "Esse fornecedor me vende mercadoria para revenda e material de uso e consumo. Crio uma exceção por fornecedor?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Arquivos > Configuração de importação · exceção por produto ou NCM",
    "evidencia": "Ficha: Cadastro e vinculação de CFOP (visto em 593)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: a exceção por fornecedor vale para tudo dele. Para separar revenda de uso e consumo, a exceção é por produto",
      "feedback": "Exceção por fornecedor aplica uma regra única. Se ele vende revenda e uso/consumo, a separação é por produto/NCM.",
      "reacao": "Por produto, então. Faz sentido.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Ajusto as notas desse fornecedor à mão, todo mês, separando o que é revenda do que é uso e consumo",
      "feedback": "Funciona, mas a configuração existe justamente para não fazer isso todo mês.",
      "reacao": "Todo mês? Hum.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim: criamos uma exceção por fornecedor com a regra de revenda e as notas dele já ficam configuradas certinhas",
      "feedback": "Errado: todas as notas dele cairiam na mesma regra, revenda e uso/consumo juntos.",
      "reacao": "Criei a exceção!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 12,
    "tag": "Apuração do Simples",
    "fala": "O DAS deu 1 centavo de diferença do PGDAS! Está errado?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Movimentos > Apuração · memória de cálculo",
    "evidencia": "Ficha: Apuração de impostos Simples Nacional (visto em 897)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "É arredondamento: o Domínio arredonda para cima. Diferença maior aí sim é RBT12 ou data de início das atividades",
      "feedback": "1 centavo é arredondamento. Diferenças maiores costumam ser RBT12 incompleta ou data de início efetivo errada.",
      "reacao": "Centavo é arredondamento, beleza.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Recalculamos a apuração do mês e conferimos o faturamento até o valor do DAS bater com o PGDAS, centavo por centavo",
      "feedback": "Recalcular não muda o arredondamento.",
      "reacao": "Recalculando...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Ajustamos o valor da guia à mão para ficar igual ao PGDAS e emitimos",
      "feedback": "Esconde a causa quando a diferença for real.",
      "reacao": "Ajustei!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 13,
    "tag": "Conferência do DAS",
    "fala": "Como eu sei que o anexo está certo antes de emitir a guia?",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Após a apuração: botão direito no imposto > Relatório (memória de cálculo)",
    "evidencia": "Ficha: Extrato e demonstrativo Simples Nacional (visto em 164)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Abro a memória de cálculo: ela mostra a separação por anexo e identifica CFOP no anexo errado",
      "feedback": "A calculadora da apuração mostra a separação por anexo (ex.: 5101 em comércio aparecendo no anexo errado).",
      "reacao": "Agora sei onde conferir.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Comparo o total do Domínio com o PGDAS: se o total bater, o anexo está certo",
      "feedback": "O total pode bater com anexo errado. A memória mostra a separação.",
      "reacao": "Total bateu...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Emito a guia e vejo se a Receita aceita o pagamento: se não der erro, o anexo está certo",
      "feedback": "A Receita aceita valor errado; a conferência é sua.",
      "reacao": "Emitida!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 14,
    "tag": "Guia DAS",
    "fala": "O e-CAC está bloqueando a emissão da guia! Erro de conexão.",
    "pratica": "Resolução de problemas técnicos em tempo real",
    "caminho": "Relatórios > Guias > Federais > DAS · após as 18h ou código de acesso",
    "evidencia": "Ficha: Emissão e transmissão de guia DAS (visto em 529)",
    "pergunta": "O que você responde?",
    "humorInicial": "surpresa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "O e-CAC bloqueia robôs das 8h às 18h: emitimos depois das 18h, com o código de acesso ou limpando os cookies",
      "feedback": "Bloqueio de robô é comum. Código de acesso é mais rápido que certificado. Há o botão Limpar Cookies na tela do DAS.",
      "reacao": "Código de acesso, vou cadastrar.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Emito a guia direto no portal do Simples, à mão, para não perder o vencimento",
      "feedback": "Funciona, mas perde a integração do sistema.",
      "reacao": "No portal, então.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Reinstalo o certificado digital da empresa no computador, que provavelmente é a causa do erro de conexão com o e-CAC",
      "feedback": "Não é o certificado: é bloqueio do e-CAC.",
      "reacao": "Reinstalando...",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   }
  ]
 },
 "fiscal-sn-acomp": {
  "checklist": {
   "crise": "certificado",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Verificação prévia de pré-requisitos técnicos (oportunidade em ≈15% dos registros)",
   "itens": [
    {
     "id": "certificado",
     "certo": true,
     "texto": "Conferir a validade do certificado (ou procuração) usado no e-CAC",
     "explica": "Certificado vencido trava a baixa de impostos."
    },
    {
     "id": "tarefas",
     "certo": true,
     "texto": "Revisar as tarefas combinadas no último atendimento",
     "explica": "É o primeiro tópico do acompanhamento."
    },
    {
     "id": "anexo",
     "certo": true,
     "texto": "Separar uma empresa com outro anexo para a demonstração",
     "explica": "A grade pede as particularidades de outros anexos."
    },
    {
     "id": "perfil",
     "certo": false,
     "texto": "Importar o perfil do Simples de novo",
     "explica": "Já foi feito no Escrita I."
    },
    {
     "id": "efd",
     "certo": false,
     "texto": "Configurar a EFD Contribuições",
     "explica": "Não é obrigação do Simples Nacional neste treinamento."
    },
    {
     "id": "dimob",
     "certo": false,
     "texto": "Gerar a DIMOB",
     "explica": "Não faz parte desta grade."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "surpresa",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 10,
   "contexto": "Vamos baixar os impostos pagos: Movimentos > Pagamentos de impostos, via e-CAC.",
   "fala": "Deu erro: \"Certificado expirado\". E agora? Tenho trinta empresas para baixar!",
   "pratica": "Gestão de problemas técnicos e contingências",
   "caminho": "Cadastro da empresa > aba Certificado > remover o vencido · usar a procuração",
   "evidencia": "Ficha: Baixa manual de impostos (visto em 189) · Condução: Gestão de contingências (oportunidade em ≈17%)",
   "alerta": "O e-CAC recusou o certificado cadastrado na empresa.",
   "tela": {
    "menu": "Movimentos",
    "janelas": [
     {
      "titulo": "Pagamentos de impostos · e-CAC",
      "x": 24,
      "y": 12,
      "w": 420,
      "corpo": [
       {
        "c": "Competência",
        "v": "10/2026",
        "w": 90
       },
       {
        "c": "Acesso",
        "v": "Certificado da empresa",
        "lista": true
       }
      ],
      "botoes": [
       {
        "t": "Buscar",
        "pri": true
       }
      ]
     },
     {
      "tipo": "erro",
      "titulo": "Domínio Escrita Fiscal",
      "x": 150,
      "y": 120,
      "w": 310,
      "msg": "Certificado expirado",
      "botoes": [
       {
        "t": "OK",
        "pri": true,
        "alvo": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "Buscou os pagamentos de todas as empresas! Baixou certinho.",
    "texto": "Você conferiu o certificado e a procuração antes da reunião. A baixa via e-CAC funcionou de primeira.",
    "tela": {
     "menu": "Movimentos",
     "janelas": [
      {
       "titulo": "Pagamentos de impostos · e-CAC",
       "x": 30,
       "y": 14,
       "w": 420,
       "corpo": [
        {
         "tab": {
          "cols": [
           "Imposto",
           "Competência",
           "Situação"
          ],
          "rows": [
           [
            "DAS",
            "10/2026",
            "Baixado"
           ],
           [
            "DAS",
            "09/2026",
            "Baixado"
           ]
          ],
          "sel": 0
         }
        }
       ],
       "botoes": [
        {
         "t": "Fechar",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Removemos o certificado vencido da aba Certificado da empresa e usamos a procuração. A troca do certificado fica como tarefa",
     "feedback": "\"Certificado expirado\" é certificado vencido no cadastro da empresa. Remover e usar a procuração destrava a baixa. E o e-CAC instável pede ir competência por competência.",
     "reacao": "Com a procuração foi! Ufa.",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Fazemos as baixas manualmente, empresa por empresa, direto no portal, para ele não ficar com nenhuma guia pendente no dia de hoje",
     "feedback": "Funciona, mas é lento e a causa continua lá.",
     "reacao": "Trinta empresas à mão...",
     "efeitos": {
      "conf": -6,
      "ent": 0,
      "tempo": 3
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Passamos a sessão tentando renovar o certificado ao vivo com ele, para resolver de vez o problema",
     "feedback": "Problema técnico consumindo a sessão é a oportunidade nº 1. Contorne e registre a tarefa.",
     "reacao": "Já foi meia hora nisso...",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 25
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 1,
    "tag": "Dúvidas do atendimento anterior",
    "fala": "Fiz as tarefas! Mas a nota que eu alterei sumiu do relatório. Eu estraguei alguma coisa?",
    "pratica": "Validação de entendimento incremental",
    "caminho": "Revisar com o cliente o que ele fez desde a última sessão",
    "evidencia": "Grade Oficial: Acompanhamento Simples Nacional, item 1 · Condução: Validação incremental (≈10%)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Peço para ele mostrar, na tela dele, o que fez. Assim encontramos juntos o passo que faltou",
      "feedback": "No acompanhamento, ver o cliente refazer o caminho mostra exatamente onde está a dúvida.",
      "reacao": "Olha, eu fiz assim...",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Faço eu mesmo a correção da nota, rapidinho, para ele não perder tempo com isso",
      "feedback": "Resolve a nota, mas ele não descobre o que errou.",
      "reacao": "Ah, foi rápido.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Digo que deve ter sido uma falha do sistema e que, reimportando a nota, ela volta para o relatório",
      "feedback": "Sem investigar, a dúvida volta no próximo mês.",
      "reacao": "Então não foi eu!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 2,
    "tag": "Manutenção manual",
    "fala": "Posso alterar a data de emissão desta nota que veio errada?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Movimentos > Entradas/Saídas · a data de emissão vem do XML",
    "evidencia": "Ficha: Alteração manual de nota fiscal (visto em 421)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: a data de emissão vem do XML. O que se altera é a data de saída",
      "feedback": "Data de emissão é do XML. Ajustes são na data de saída.",
      "reacao": "Só a de saída, entendi.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Excluo a nota e lanço de novo à mão, com a data de emissão correta",
      "feedback": "Lançar à mão diverge do XML.",
      "reacao": "À mão, então.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode alterar a data de emissão na nota, que é só um campo do lançamento",
      "feedback": "A data de emissão é do XML e não deve ser alterada.",
      "reacao": "Alterei!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 3,
    "tag": "Relatório de conferência",
    "fala": "Quantas notas foram importadas? Quero conferir pela quantidade.",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Relatórios > Acompanhamentos · conferir pelo valor total",
    "evidencia": "Ficha: Relatório de acompanhamento de entradas (visto em 349)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Explico que a conferência é pelo valor total: comparamos o total do relatório com o portal ou o sistema anterior",
      "feedback": "O Domínio não mostra a quantidade de notas importadas; a conferência é pelo valor total de faturamento.",
      "reacao": "Pelo total, então. Fácil.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Contamos as notas uma a uma na listagem e comparamos com a pasta de XMLs",
      "feedback": "Demorado e sem necessidade: o valor total já confere.",
      "reacao": "Uma, duas, três...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Digo que, se a importação terminou sem nenhum erro na tela, todas as notas da pasta entraram e o mês está completo",
      "feedback": "Pode faltar XML na pasta (zip dentro de zip, arquivo corrompido). Sempre confira o total.",
      "reacao": "Então não preciso conferir!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 4,
    "tag": "Outros anexos",
    "fala": "Essa empresa tem serviço e comércio. Como eu confiro se cada nota caiu no anexo certo?",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Memória de cálculo da apuração · separação por anexo",
    "evidencia": "Ficha: Extrato e demonstrativo Simples Nacional (visto em 164)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Abrimos a memória de cálculo da apuração: ela mostra a separação por anexo e denuncia CFOP no anexo errado",
      "feedback": "A separação por anexo aparece na memória de cálculo. CFOP errado aparece no anexo errado.",
      "reacao": "Agora eu sei conferir.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Confiro só o total do DAS com o PGDAS, que é o que importa no fim do mês",
      "feedback": "O total pode bater com anexo trocado.",
      "reacao": "O total bateu...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Confio no acumulador: se ele foi configurado certo no início, cada nota cai sozinha no anexo certo",
      "feedback": "A conferência é parte da grade deste acompanhamento.",
      "reacao": "Confio!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 6,
    "tag": "DeSTDA",
    "fala": "O Domínio transmite a DeSTDA direto para a SEFAZ?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Relatórios > Informativos > Federais > DeSTDA · transmissão no programa da SEFAZ",
    "evidencia": "Ficha: Geração de DeSTDA substituição tributária (visto em 44)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: o Domínio gera o arquivo e a transmissão é pelo programa da SEFAZ. A empresa precisa de inscrição estadual",
      "feedback": "Só gera o arquivo. Não altere a extensão .txt ao renomear.",
      "reacao": "Gera aqui, transmite lá.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Gero o arquivo e mando para o contador transmitir, sem entrar em detalhes",
      "feedback": "Também funciona, mas ele precisa saber que transmite fora do Domínio.",
      "reacao": "Mando pra ele.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim, o Domínio transmite a DeSTDA direto para a SEFAZ junto com a geração do arquivo, sem precisar de programa externo",
      "feedback": "Informação errada: a obrigação fica sem entrega.",
      "reacao": "Então já foi!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 7,
    "tag": "DEFIS",
    "fala": "Comecei no Domínio no meio do ano. Consigo gerar a DEFIS por aqui?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Relatórios > Informativos > Federais > DEFIS · RBT12 com 12 meses",
    "evidencia": "Ficha: Importação de receita bruta acumulada PGDAS (visto em 574)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Consegue, desde que a receita bruta do ano esteja completa na RBT12, inclusive os meses antes do Domínio",
      "feedback": "Preencher o ano completo na RBT12 permite gerar a DEFIS. Sem os 12 meses, os valores saem incompletos.",
      "reacao": "Vou completar os meses.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Este ano fazemos a DEFIS direto no portal e no ano que vem passamos para o Domínio",
      "feedback": "É uma saída, mas completar a RBT12 resolve pelo Domínio.",
      "reacao": "No portal, então.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Gera normalmente com os meses que tiver no Domínio, os anteriores não fazem falta",
      "feedback": "Sai incompleta sem os meses anteriores.",
      "reacao": "Gerada!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 11,
    "tag": "Parcelamento do Simples",
    "fala": "O Domínio faz o parcelamento do Simples?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Movimentos > Parcelamentos do Simples Nacional",
    "evidencia": "Ficha: Parcelamento de tributos (visto em 77)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "O parcelamento é negociado no e-CAC. O Domínio controla e gera as guias das parcelas já negociadas",
      "feedback": "Parcelamento é feito na Receita; o sistema controla as parcelas já negociadas.",
      "reacao": "Negocia lá, controla aqui.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Controlamos as parcelas numa planilha à parte e emitimos as guias no e-CAC",
      "feedback": "Perde o controle integrado.",
      "reacao": "Planilha...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim, o Domínio faz o pedido de parcelamento direto com a Receita e já gera as guias de todas as parcelas",
      "feedback": "Informação errada.",
      "reacao": "Que prático!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 12,
    "tag": "Rotinas automáticas",
    "fala": "Se eu cadastrar uma empresa nova, a rotina já importa as notas dela?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Rotina > aba Empresas · incluir manualmente",
    "evidencia": "Ficha: Cadastro de rotina automática (visto em 666)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: incluímos a empresa nova manualmente na aba Empresas da execução",
      "feedback": "A rotina não inclui empresas novas sozinha.",
      "reacao": "Tenho que incluir. Anotado.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Criamos uma rotina nova só para essa empresa, separada das outras",
      "feedback": "Desnecessário: basta incluir na aba Empresas.",
      "reacao": "Uma por empresa...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim, toda empresa nova entra automaticamente na rotina de importação",
      "feedback": "Empresa nova fica sem importação até ser incluída.",
      "reacao": "Ótimo, nem preciso fazer nada!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   }
  ]
 },
 "fiscal-lp1": {
  "checklist": {
   "crise": "cumulativo",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Verificação prévia de pré-requisitos técnicos (oportunidade em ≈15% dos registros)",
   "itens": [
    {
     "id": "perfilLP",
     "certo": true,
     "texto": "Perfil do Lucro Presumido pronto para importar (5, 6, 11, 12, 18 ou 19)",
     "explica": "É o primeiro tópico da grade."
    },
    {
     "id": "xmls",
     "certo": true,
     "texto": "Pedir os XMLs de entradas, saídas, serviços, CT-e e NFC-e do mês",
     "explica": "A importação é o coração deste treinamento."
    },
    {
     "id": "cumulativo",
     "certo": true,
     "texto": "Conferir a tributação de PIS e COFINS dos produtos (cumulativo no Presumido)",
     "explica": "Produto importado como não cumulativo zera a apuração."
    },
    {
     "id": "dimob",
     "certo": false,
     "texto": "Preparar a DIMOB do ano",
     "explica": "Informativo é conteúdo do Presumido Intermediário."
    },
    {
     "id": "parcel",
     "certo": false,
     "texto": "Treinar o parcelamento de impostos",
     "explica": "É conteúdo do Presumido Avançado."
    },
    {
     "id": "sped",
     "certo": false,
     "texto": "Gerar o SPED Fiscal do mês",
     "explica": "SPED Fiscal é do Presumido Intermediário."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "surpresa",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 6,
   "contexto": "Hora de apurar: Movimentos > Apuração.",
   "fala": "Apurei... e o PIS e a COFINS saíram praticamente zerados! Com esse faturamento?",
   "pratica": "Resolução de problemas técnicos em tempo real",
   "caminho": "Utilitários > Alterar produtos para o cálculo de PIS e COFINS > filtrar por NCM > cumulativo (CST 70 entrada, CST 02 saída) > atualizar",
   "evidencia": "Ficha: Apuração de PIS e COFINS (visto em 650)",
   "alerta": "A apuração de PIS e COFINS do Presumido saiu zerada.",
   "tela": {
    "menu": "Movimentos",
    "janelas": [
     {
      "titulo": "Apuração",
      "x": 30,
      "y": 12,
      "w": 420,
      "corpo": [
       {
        "c": "Período",
        "v": "10/2026",
        "w": 90
       },
       {
        "tab": {
         "cols": [
          "Imposto",
          "Valor"
         ],
         "rows": [
          [
           "PIS",
           "0,00"
          ],
          [
           "COFINS",
           "0,00"
          ],
          [
           "IRPJ",
           "4.812,30"
          ]
         ],
         "sel": 0,
         "aviso": true
        }
       }
      ],
      "botoes": [
       {
        "t": "Relatório",
        "alvo": true
       },
       {
        "t": "Fechar",
        "pri": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "Apuração saiu certinha, PIS e COFINS batendo com o faturamento.",
    "texto": "Você conferiu a tributação dos produtos antes da reunião. A apuração do Presumido saiu correta.",
    "tela": {
     "menu": "Movimentos",
     "janelas": [
      {
       "titulo": "Apuração",
       "x": 30,
       "y": 14,
       "w": 420,
       "corpo": [
        {
         "tab": {
          "cols": [
           "Imposto",
           "Valor"
          ],
          "rows": [
           [
            "PIS",
            "1.105,00"
           ],
           [
            "COFINS",
            "5.100,00"
           ],
           [
            "IRPJ",
            "4.812,30"
           ]
          ],
          "sel": 0
         }
        }
       ],
       "botoes": [
        {
         "t": "Fechar",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Explico a causa provável: produtos importados como não cumulativos. Filtramos por NCM, alteramos para cumulativo e reapuramos",
     "feedback": "No Presumido, apuração zerada ou muito baixa costuma ser produto importado como não cumulativo. Ajuste por NCM (CST 70 entrada, CST 02 saída) e reapure.",
     "reacao": "Agora sim, valores reais.",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Lanço o PIS e a COFINS à mão, em outros lançamentos, calculando sobre o faturamento do mês, para fechar a apuração de hoje",
     "feedback": "Resolve o mês, mas os próximos saem zerados de novo.",
     "reacao": "À mão de novo no mês que vem?",
     "efeitos": {
      "conf": -6,
      "ent": 0,
      "tempo": 3
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Explico que no Presumido essas vendas não pagam PIS e COFINS, então o resultado da apuração está correto",
     "feedback": "Afirmação errada e perigosa: o problema é de configuração.",
     "reacao": "Que ótimo! Economia!",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 25
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 1,
    "tag": "Perfil",
    "fala": "Qual perfil eu uso? Tem um monte de Lucro Presumido aqui.",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Controle > Empresas > Importação · perfis 5, 6, 11, 12, 18 e 19",
    "evidencia": "Grade Oficial: Lucro Presumido Básico, item 1",
    "pergunta": "O que você responde?",
    "humorInicial": "neutra",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Explico a diferença entre os perfis do Presumido (5, 6, 11, 12, 18 e 19) e escolhemos juntos o da atividade dela",
      "feedback": "A Grade pede orientar a diferença dos perfis antes da importação.",
      "reacao": "Agora eu sei qual escolher.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Escolho o primeiro perfil do Presumido da lista e ajustamos os parâmetros depois",
      "feedback": "Rápido, mas aumenta o retrabalho de parâmetros e acumuladores.",
      "reacao": "Tá...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Escolho um perfil do Simples, que é mais completo, e depois mudamos o regime para Lucro Presumido nos parâmetros",
      "feedback": "Perfil de outro regime traz parametrização errada.",
      "reacao": "Ok!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ],
    "tela": {
     "menu": "Controle",
     "janelas": [
      {
       "titulo": "Empresas · Importação",
       "x": 30,
       "y": 12,
       "w": 420,
       "corpo": [
        {
         "c": "Importar dados",
         "v": "Conforme cadastro de perfis",
         "foco": true,
         "lista": true,
         "alvo": true
        }
       ],
       "botoes": [
        {
         "t": "Cancelar"
        },
        {
         "t": "Importar",
         "pri": true
        }
       ]
      }
     ]
    }
   },
   {
    "tipo": "duvida",
    "n": 3,
    "tag": "Acumulador",
    "fala": "Tenho consulta com presunção de 16% e cirurgia com 8%. Como separo isso?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Arquivos > Acumuladores · copiar e alterar os percentuais",
    "evidencia": "Ficha: Parametrização Lucro Presumido (visto em 201)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Criamos um acumulador para cada presunção, copiando o existente e alterando o percentual",
      "feedback": "Apuração com presunções diferentes se divide por acumulador. A majoração de 10% acima de R$ 60 mil/trimestre é automática.",
      "reacao": "Um acumulador para cada. Claro!",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Lanço tudo num acumulador só e ajusto a diferença de presunção à mão na apuração",
      "feedback": "Ajuste manual todo mês e risco de erro.",
      "reacao": "Ajuste todo mês...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Uso a média dos dois percentuais num acumulador só, que no fim do mês dá o mesmo resultado de imposto",
      "feedback": "Presunção errada é imposto errado.",
      "reacao": "Média, resolvido!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 4,
    "tag": "Importação",
    "fala": "Posso importar entradas e saídas juntas, de uma vez?",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Utilitários > Importação > Importação padrão · conferir advertências",
    "evidencia": "Ficha: Importação de NF-e por XML (visto em 1690)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Podemos, e depois conferimos as advertências (marcar \"Todos\") e o total pelo relatório de acompanhamento",
      "feedback": "Importar junto é possível; o que não pode é pular as advertências e a conferência por valor total.",
      "reacao": "Junto e conferido. Ótimo.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Separo e importo um tipo por vez, sempre: primeiro entradas e depois saídas",
      "feedback": "Funciona, mas é mais lento sem necessidade.",
      "reacao": "Um por vez...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Importo entradas e saídas juntas e gravo direto, sem olhar as advertências, para ganhar tempo na sessão de hoje",
      "feedback": "Notas com advertência não marcada não são escrituradas.",
      "reacao": "Gravado!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 5,
    "tag": "Configuração de importação",
    "fala": "Esse fornecedor me vende mercadoria para revenda e material de uso e consumo. Crio uma exceção por fornecedor?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Arquivos > Configuração de importação · exceção por produto ou NCM",
    "evidencia": "Ficha: Cadastro e vinculação de CFOP (visto em 593)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: a exceção por fornecedor vale para tudo dele. Para separar revenda de uso e consumo, a exceção é por produto",
      "feedback": "Exceção por fornecedor aplica uma regra única. Se ele vende revenda e uso/consumo, a separação é por produto/NCM.",
      "reacao": "Por produto, então. Faz sentido.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Ajusto as notas desse fornecedor à mão, todo mês, separando o que é revenda do que é uso e consumo",
      "feedback": "Funciona, mas a configuração existe justamente para não fazer isso todo mês.",
      "reacao": "Todo mês? Hum.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim: criamos uma exceção por fornecedor com a regra de revenda e as notas dele já ficam configuradas certinhas",
      "feedback": "Errado: todas as notas dele cairiam na mesma regra, revenda e uso/consumo juntos.",
      "reacao": "Criei a exceção!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 7,
    "tag": "Guias federais",
    "fala": "Cadê a guia única de PIS e COFINS? No sistema antigo saía tudo junto.",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Relatórios > Guias > Federais",
    "evidencia": "Ficha: Emissão de DARF tributos federais (visto em 337)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "No Domínio PIS e COFINS saem em guias separadas. E a Receita bloqueia acesso automático antes das 18h",
      "feedback": "Guias separadas para PIS e COFINS é o comportamento do Domínio. A Receita bloqueia acesso robotizado antes das 18h.",
      "reacao": "Separadas, anotado.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Somo os dois valores e emitimos uma guia única direto no site da Receita",
      "feedback": "Gera retrabalho e risco de erro de código de receita.",
      "reacao": "Vou somar aqui...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Digo que está faltando alguma configuração de guia nos parâmetros e abro um chamado no suporte",
      "feedback": "Não é erro: no Domínio as guias são separadas.",
      "reacao": "Então tá quebrado?",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   }
  ]
 },
 "fiscal-lp2": {
  "checklist": {
   "crise": "telefone",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Verificação prévia de pré-requisitos técnicos (oportunidade em ≈15% dos registros)",
   "itens": [
    {
     "id": "telefone",
     "certo": true,
     "texto": "Conferir o cadastro do responsável (telefone com DDD, 10 dígitos) para os informativos",
     "explica": "Telefone inválido barra a validação dos SPED e do Reinf."
    },
    {
     "id": "oficial",
     "certo": true,
     "texto": "Ambiente oficial nos Informativos Federais (Controle > Parâmetros > Personaliza)",
     "explica": "Em ambiente de teste o arquivo sobe mas não aparece no e-CAC."
    },
    {
     "id": "demo",
     "certo": true,
     "texto": "Conferir o Demonstrativo EFD PIS e COFINS antes de gerar",
     "explica": "Mostra notas, exclusões e totalizador."
    },
    {
     "id": "perfil",
     "certo": false,
     "texto": "Importar o perfil do Presumido de novo",
     "explica": "Já foi feito no Básico."
    },
    {
     "id": "baixa",
     "certo": false,
     "texto": "Treinar a baixa de impostos",
     "explica": "É conteúdo do Presumido Avançado."
    },
    {
     "id": "defis",
     "certo": false,
     "texto": "Preparar a DEFIS",
     "explica": "DEFIS é do Simples Nacional."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "surpresa",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 5,
   "contexto": "Vamos gerar a EFD Contribuições do mês.",
   "fala": "Gerou, mas o validador recusou: \"Telefone inválido, mínimo 10 dígitos\". Que telefone?",
   "pratica": "Resolução de problemas técnicos em tempo real",
   "caminho": "Arquivos > Responsáveis > corrigir o telefone com DDD > gerar novamente",
   "evidencia": "Ficha: Geração de EFD Contribuições (visto em 258) · Ficha: Geração e envio de EFD-Reinf (visto em 178)",
   "alerta": "O validador recusou a EFD Contribuições.",
   "tela": {
    "menu": "Relatórios",
    "janelas": [
     {
      "titulo": "EFD Contribuições",
      "x": 24,
      "y": 12,
      "w": 420,
      "corpo": [
       {
        "c": "Período",
        "v": "10/2026",
        "w": 90
       },
       {
        "c": "Arquivo",
        "v": "C:\\SPED\\EFDCONTRIB.txt"
       }
      ],
      "botoes": [
       {
        "t": "Gerar",
        "pri": true
       }
      ]
     },
     {
      "tipo": "erro",
      "titulo": "Validação",
      "x": 150,
      "y": 120,
      "w": 310,
      "msg": "Telefone inválido, mínimo 10 dígitos",
      "botoes": [
       {
        "t": "OK",
        "pri": true,
        "alvo": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "Validou de primeira! Arquivo pronto para transmitir.",
    "texto": "Você conferiu o cadastro do responsável antes da reunião. A EFD Contribuições validou sem erros.",
    "tela": {
     "menu": "Relatórios",
     "janelas": [
      {
       "titulo": "EFD Contribuições",
       "x": 30,
       "y": 14,
       "w": 420,
       "corpo": [
        {
         "txt": "Arquivo gerado com sucesso."
        },
        {
         "c": "Arquivo",
         "v": "C:\\SPED\\EFDCONTRIB_10_2026.txt"
        }
       ],
       "botoes": [
        {
         "t": "OK",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Explico que é o cadastro do responsável: corrigimos o telefone com DDD em Arquivos > Responsáveis e geramos de novo",
     "feedback": "\"Telefone inválido\" vem do cadastro do responsável. Corrigir e regerar resolve. No Reinf, o telefone fixo precisa ter exatamente 10 dígitos.",
     "reacao": "Era só o telefone!",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Edito o arquivo .txt no bloco de notas, corrijo o telefone do responsável com DDD e validamos de novo no PVA, que resolve na hora",
     "feedback": "Funciona uma vez, mas o erro volta todo mês.",
     "reacao": "Corrigi no arquivo...",
     "efeitos": {
      "conf": -6,
      "ent": 0,
      "tempo": 3
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Abro um chamado sobre o validador e deixamos os informativos para outra sessão, para não perder tempo",
     "feedback": "Erro simples de cadastro: dava para resolver em um minuto e seguir com a grade.",
     "reacao": "Mais uma coisa pendente...",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 25
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 1,
    "tag": "Incentivos fiscais",
    "fala": "Marco a dedução do ICMS da base do PIS e COFINS para todas as notas?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Controle > Parâmetros > Opções · dedução do ICMS da base",
    "evidencia": "Ficha: Apuração de PIS e COFINS (visto em 650)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Só se o XML não vier com a dedução pronta. Conferimos os XMLs dos fornecedores antes de marcar",
      "feedback": "Se marcar e o XML já vier deduzido, deduz duas vezes. Confira a origem antes.",
      "reacao": "Então depende do XML. Entendi.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Marco a dedução para todas as notas e conferimos no relatório de apuração se o valor ficou certo",
      "feedback": "O relatório vai mostrar, mas a conferência dos XMLs vem antes.",
      "reacao": "Marcado...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Marco para todas as notas, porque tirar o ICMS da base sempre reduz o imposto",
      "feedback": "Se o XML já vem deduzido, a dedução duplica.",
      "reacao": "Mais desconto, ótimo!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 3,
    "tag": "Relatório de conferência",
    "fala": "Quantas notas foram importadas? Quero conferir pela quantidade.",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Relatórios > Acompanhamentos · conferir pelo valor total",
    "evidencia": "Ficha: Relatório de acompanhamento de entradas (visto em 349)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Explico que a conferência é pelo valor total: comparamos o total do relatório com o portal ou o sistema anterior",
      "feedback": "O Domínio não mostra a quantidade de notas importadas; a conferência é pelo valor total de faturamento.",
      "reacao": "Pelo total, então. Fácil.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Contamos as notas uma a uma na listagem e comparamos com a pasta de XMLs",
      "feedback": "Demorado e sem necessidade: o valor total já confere.",
      "reacao": "Uma, duas, três...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Digo que, se a importação terminou sem nenhum erro na tela, todas as notas da pasta entraram e o mês está completo",
      "feedback": "Pode faltar XML na pasta (zip dentro de zip, arquivo corrompido). Sempre confira o total.",
      "reacao": "Então não preciso conferir!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 4,
    "tag": "Demonstrativo dos impostos",
    "fala": "Abri o demonstrativo de janeiro e não aparece IRPJ nem CSLL. Sumiu?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Relatórios > Impostos · IRPJ/CSLL no último mês do trimestre",
    "evidencia": "Ficha: Relatório de apuração de impostos (visto em 443) · Ficha: Apuração trimestral de impostos (visto em 247)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não sumiu: no trimestral, IRPJ e CSLL só aparecem no último mês do trimestre (março, junho, setembro e dezembro)",
      "feedback": "Mesmo configurado para calcular mensalmente, IRPJ e CSLL trimestrais aparecem no último mês do trimestre.",
      "reacao": "Ah, é trimestral. Faz sentido.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Reapuramos janeiro para ver se o IRPJ e a CSLL aparecem no demonstrativo",
      "feedback": "Reapurar não muda a regra: aparecem no fim do trimestre.",
      "reacao": "Reapurando...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Cadastramos o IRPJ e a CSLL de novo nos parâmetros de impostos, porque devem ter se perdido na importação do perfil",
      "feedback": "Desnecessário e arriscado: o comportamento é normal.",
      "reacao": "Cadastrado de novo!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 6,
    "tag": "EFD-Reinf",
    "fala": "Todo mês o R-1000 volta como invalidado! O que está errado?",
    "pratica": "Resolução de problemas técnicos em tempo real",
    "caminho": "Relatórios > Informativos > Federais > Reinf · Editar Recibo",
    "evidencia": "Ficha: Geração e envio de EFD-Reinf (visto em 178)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Nada errado: o R-1000 já existe no e-CAC. Colamos o recibo manualmente em Editar Recibo para não repetir o erro",
      "feedback": "O R-1000 sempre tenta enviar e retorna invalidado se já existe no e-CAC. Colar o recibo resolve. E telefone fixo com exatamente 10 dígitos.",
      "reacao": "Ah, era só o recibo.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Ignoramos: o R-1000 volta invalidado, mas os outros eventos do Reinf seguem normalmente todo mês",
      "feedback": "Funciona, mas o erro recorrente confunde o cliente todo mês.",
      "reacao": "Vou ignorar então.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Excluímos o cadastro da empresa no Reinf e mandamos o R-1000 de novo, do zero, com os dados conferidos",
      "feedback": "Não resolve: o evento já existe no e-CAC.",
      "reacao": "Excluí...",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 8,
    "tag": "SPED Fiscal",
    "fala": "Gerei o SPED. Já posso transmitir pelo PVA?",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Relatórios > Informativos > Federais > SPED · renomear e validar no PVA atualizado",
    "evidencia": "Ficha: Geração de SPED Fiscal EFD ICMS IPI (visto em 278) · Ficha: Validação e transmissão de SPED (visto em 151)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Antes, renomeamos o arquivo, validamos no PVA atualizado e conferimos se o ambiente está como oficial",
      "feedback": "O sistema salva com nome genérico (renomeie para não sobrescrever). PVA desatualizado dá erro. Ambiente de teste faz o arquivo subir sem aparecer no e-CAC.",
      "reacao": "Ambiente oficial! Ainda bem.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Transmito pelo PVA e, se ele reclamar de alguma coisa no arquivo, corrigimos no Domínio e transmitimos de novo",
      "feedback": "O PVA valida, mas ambiente de teste e nome genérico passam despercebidos.",
      "reacao": "Vamos ver...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode transmitir direto: se o Domínio gerou o SPED sem nenhum erro, o arquivo já está pronto para o PVA",
      "feedback": "Sem conferir ambiente e versão do PVA, o arquivo pode subir e não aparecer no e-CAC.",
      "reacao": "Transmitido!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 9,
    "tag": "DIMOB",
    "fala": "A DIMOB eu sempre fazia por fora, digitando os totais. Continuo assim?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Relatórios > Informativos > Federais > DIMOB",
    "evidencia": "Ficha: Geração de DIMOB declaração imobiliária (visto em 46)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "O sistema gera a partir do movimento: cadastramos imóveis e contratos e tiramos os totais digitados à mão",
      "feedback": "Apuração \"por fora\" duplica com a gerada pelo sistema. A soma das áreas das unidades precisa fechar com a área total.",
      "reacao": "Planilha de imóveis, beleza.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Continuamos digitando os totais este ano, como ela já conhece, e passamos a gerar pelo sistema no ano que vem",
      "feedback": "Possível, mas perde a automação. E a coleta de dados deve ser antecipada.",
      "reacao": "Ano que vem, então.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode manter os totais digitados como sempre fez e também gerar pelo sistema, um complementa o outro",
      "feedback": "Duplica as informações na declaração.",
      "reacao": "Os dois, então!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 10,
    "tag": "DMED",
    "fala": "Se eu ativar a DMED agora em janeiro, ela pega as notas que já foram lançadas?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Relatórios > Informativos > Federais > DMED",
    "evidencia": "Ficha: Geração de DMED declaração médica (visto em 26)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Sim: ao ativar, ela apura as notas já lançadas. E conferimos o CRC do contador no formato SP123456/O-0",
      "feedback": "Ativar a DMED já apura o que foi lançado. Se mudar a vigência para data antiga, refazer a apuração. O CRC tem formato próprio.",
      "reacao": "Então é só ativar. Ótimo.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Relançamos as notas do mês depois de ativar, para garantir que entrem na DMED",
      "feedback": "Retrabalho: as notas já são consideradas.",
      "reacao": "Relançar tudo?",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Não: a DMED só considera as notas lançadas depois da ativação, as anteriores ficam de fora",
      "feedback": "Errado: ativar já apura automaticamente as notas lançadas.",
      "reacao": "Então perdi as antigas...",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   }
  ]
 },
 "fiscal-lp3": {
  "checklist": {
   "crise": "historico",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Verificação prévia de pré-requisitos técnicos (oportunidade em ≈15% dos registros)",
   "itens": [
    {
     "id": "historico",
     "certo": true,
     "texto": "Conferir se os históricos usados nos acumuladores existem (Arquivos > Históricos)",
     "explica": "Histórico inexistente impede o lançamento contábil."
    },
    {
     "id": "plano",
     "certo": true,
     "texto": "Confirmar o plano de contas usado na integração com o contador",
     "explica": "Plano diferente do padrão deixa acumulador sem conta."
    },
    {
     "id": "notasicms",
     "certo": true,
     "texto": "Separar notas com ICMS a ajustar para a demonstração",
     "explica": "A grade pede a alteração de ICMS nas notas."
    },
    {
     "id": "perfil",
     "certo": false,
     "texto": "Importar o perfil do Presumido",
     "explica": "É do Básico."
    },
    {
     "id": "dmed",
     "certo": false,
     "texto": "Gerar a DMED",
     "explica": "É do Intermediário."
    },
    {
     "id": "simples",
     "certo": false,
     "texto": "Revisar os parâmetros do Simples Nacional",
     "explica": "Outro regime."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "surpresa",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 1,
   "contexto": "Vamos ver a contabilização: Arquivos > Acumuladores > aba Contabilidade.",
   "fala": "As notas não foram para a contabilidade! Apareceu: \"Não foi feito o lançamento contábil por conta do histórico\".",
   "pratica": "Resolução de problemas técnicos em tempo real",
   "caminho": "Arquivos > Históricos (verificar o código) > Acumuladores > F2 no campo histórico > selecionar > regerar",
   "evidencia": "Ficha: Configuração de integração fiscal contábil (visto em 666)",
   "alerta": "A integração das notas com a contabilidade parou.",
   "tela": {
    "menu": "Arquivos",
    "janelas": [
     {
      "titulo": "Acumuladores",
      "x": 24,
      "y": 12,
      "w": 420,
      "abas": [
       "Impostos",
       "Contabilidade",
       "CFOP"
      ],
      "aba": "Contabilidade",
      "corpo": [
       {
        "c": "Débito",
        "v": "",
        "w": 90
       },
       {
        "c": "Crédito",
        "v": "3101",
        "w": 90
       },
       {
        "c": "Histórico",
        "v": "999",
        "w": 70,
        "erro": true,
        "alvo": true
       }
      ],
      "botoes": [
       {
        "t": "Gravar",
        "pri": true
       }
      ]
     },
     {
      "tipo": "erro",
      "titulo": "Domínio Escrita Fiscal",
      "x": 160,
      "y": 150,
      "w": 310,
      "msg": "Não foi feito o lançamento contábil por conta do histórico",
      "botoes": [
       {
        "t": "OK",
        "pri": true,
        "alvo": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "Integrou tudo! As notas já aparecem no contábil.",
    "texto": "Você conferiu os históricos dos acumuladores antes da reunião. A integração rodou sem erros.",
    "tela": {
     "menu": "Arquivos",
     "janelas": [
      {
       "titulo": "Acumuladores",
       "x": 30,
       "y": 14,
       "w": 420,
       "abas": [
        "Impostos",
        "Contabilidade",
        "CFOP"
       ],
       "aba": "Contabilidade",
       "corpo": [
        {
         "c": "Crédito",
         "v": "3101",
         "w": 90
        },
        {
         "c": "Histórico",
         "v": "12",
         "w": 70,
         "alvo": true
        }
       ],
       "botoes": [
        {
         "t": "Gravar",
         "pri": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "O código de histórico do acumulador não existe: conferimos em Arquivos > Históricos, ajustamos o acumulador e regeramos",
     "feedback": "Histórico inexistente impede o lançamento. Corrigir no acumulador e regerar resolve.",
     "reacao": "Era o histórico. Integrou!",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Lanço as notas direto na contabilidade, à mão, para o contador não ficar esperando o fechamento do mês",
     "feedback": "Resolve o mês, mas a integração continua quebrada.",
     "reacao": "À mão de novo...",
     "efeitos": {
      "conf": -6,
      "ent": 0,
      "tempo": 3
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Desmarco a integração contábil desse acumulador para o erro parar de aparecer e seguimos com a sessão, o contador lança o resto",
     "feedback": "Some o erro e somem os lançamentos: a contabilidade fica sem as notas.",
     "reacao": "Sumiu o erro!",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 25
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 2,
    "tag": "PIS e COFINS no cadastro de produtos",
    "fala": "Configurei os produtos mês passado. Os produtos novos deste mês já vêm configurados?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Utilitários > Alterar produtos para o cálculo de PIS e COFINS · filtrar \"sem dados\"",
    "evidencia": "Ficha: Cadastro de produtos no fiscal (visto em 677)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: todo mês filtramos os produtos \"sem dados de PIS/COFINS\", configuramos e rodamos o utilitário de movimento nas notas",
      "feedback": "Produtos sem CST ou natureza de receita não apuram PIS/COFINS. O utilitário mensal é obrigatório.",
      "reacao": "Rotina de todo mês. Anotado.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Configuro os produtos novos só quando a apuração der alguma diferença",
      "feedback": "Descobrir na apuração gera retrabalho.",
      "reacao": "Quando der erro eu vejo.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim: depois da primeira configuração, os produtos novos já entram configurados com os mesmos dados de PIS e COFINS do mês",
      "feedback": "Produtos novos chegam sem configuração e ficam fora da apuração.",
      "reacao": "Que maravilha!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 3,
    "tag": "PIS e COFINS nas notas",
    "fala": "Por que tenho que alterar o PIS e a COFINS nota por nota, se nos parâmetros já está tudo?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Utilitários > Alterar produtos para o cálculo de PIS e COFINS > Notas",
    "evidencia": "Grade Oficial: Lucro Presumido Avançado, item 3 · Ficha: Parametrização Lucro Presumido (visto em 201)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "O utilitário é para quando o parâmetro está no cálculo simplificado por nota, que lê do acumulador. No completo, é por NCM",
      "feedback": "Simplificado por nota lê do acumulador; o completo exige mapeamento de NCMs. A grade diferencia os dois casos.",
      "reacao": "Depende do parâmetro. Entendi.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Altero só as notas em que o PIS e a COFINS deram diferença na apuração do mês",
      "feedback": "Sem entender o motivo, o problema se repete.",
      "reacao": "Só essas, então.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Altero o PIS e a COFINS de todas as notas sempre, por garantia, mesmo com o parâmetro certo, para não ter nenhuma diferença",
      "feedback": "Trabalho desnecessário e risco de erro.",
      "reacao": "Todas!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 4,
    "tag": "Alteração de ICMS nas notas",
    "fala": "O ICMS dessa nota veio errado. Altero direto na capa, rapidinho?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Utilitários > Alterar impostos nas notas · ajustar também os itens",
    "evidencia": "Ficha: Alteração manual de nota fiscal (visto em 421)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Altero a capa e também os itens, para não divergir no SPED. Em lote, uso o utilitário de alterar impostos",
      "feedback": "Alterar o ICMS só na capa diverge capa x itens no SPED.",
      "reacao": "Capa e itens. Entendi.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Excluo a nota e digito tudo de novo à mão, item por item, com o ICMS correto destacado",
      "feedback": "Retrabalho e risco de erro.",
      "reacao": "Digitar tudo de novo...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Altero só na capa da nota, que é o valor que vai para a apuração do ICMS e para a guia do mês, e o resto fica como está",
      "feedback": "A capa diverge dos itens e o SPED acusa.",
      "reacao": "Pronto, alterado!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 5,
    "tag": "Alteração de notas",
    "fala": "Essa nota veio com a data de emissão errada. Posso alterar?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Utilitários > Alteração de notas · data de saída",
    "evidencia": "Ficha: Alteração manual de nota fiscal (visto em 421)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: a data de emissão vem do XML. O que dá para alterar é a data de saída",
      "feedback": "Data de emissão é do XML. Ajuste a data de saída quando necessário.",
      "reacao": "Só a de saída. Ok.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Excluo a nota e lanço manualmente com a data de emissão certa",
      "feedback": "Lançar à mão diverge do XML oficial.",
      "reacao": "Lanço à mão então.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode alterar a data de emissão na nota, que é só mais um campo do lançamento fiscal",
      "feedback": "A data de emissão vem do XML e não deve ser alterada.",
      "reacao": "Alterei!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 6,
    "tag": "Baixa de impostos",
    "fala": "Vou baixar os impostos aqui no fiscal e o contador também baixa pelo extrato. Pode?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Movimentos > Baixas · combinar um único lugar de baixa",
    "evidencia": "Ficha: Baixa manual de impostos (visto em 189)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: combinamos um lugar só. Baixar no fiscal e no contábil pelo extrato duplica o lançamento sem aviso",
      "feedback": "Baixa duplicada não gera alerta: aparece só no balancete. Defina quem baixa.",
      "reacao": "Vou combinar com o contador.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Baixamos nos dois lugares e conferimos o balancete no fim do mês para ver se ficou tudo certo",
      "feedback": "A conferência vai mostrar a duplicidade, mas o retrabalho já aconteceu.",
      "reacao": "Depois eu confiro.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode: baixar nos dois lugares dá mais controle sobre o que foi pago",
      "feedback": "Duplica o pagamento na contabilidade.",
      "reacao": "Ótimo!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 7,
    "tag": "Parcelamento",
    "fala": "O Domínio faz o parcelamento do imposto para mim?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Movimentos > Parcelamento · controle das parcelas negociadas",
    "evidencia": "Ficha: Parcelamento de tributos (visto em 77)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "O parcelamento é feito no e-CAC. O Domínio controla e gera as guias das parcelas já negociadas",
      "feedback": "Parcelamento antigo, de período não calculado no Domínio, não vincula. Segunda e terceira parcelas só após virar o mês (Selic).",
      "reacao": "Negocia lá, controla aqui.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Fazemos tudo pelo e-CAC, do pedido às guias das parcelas, e deixamos o Domínio de fora desse processo",
      "feedback": "Perde o controle das parcelas e das guias.",
      "reacao": "Só no e-CAC...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim: o Domínio faz o pedido de parcelamento direto com a Receita e já controla as parcelas",
      "feedback": "O parcelamento é no e-CAC.",
      "reacao": "Que prático!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 8,
    "tag": "Rotinas automáticas",
    "fala": "Vou criar uma rotina só para importar tudo: entradas, saídas, canceladas, CT-e e serviços.",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Arquivos > Rotinas automáticas · uma rotina por tipo",
    "evidencia": "Ficha: Cadastro de rotina automática (visto em 666)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Uma rotina para cada tipo de nota, com o computador ligado e o Domínio aberto e logado no horário",
      "feedback": "Misturar tipos na mesma rotina não é recomendado. Sem o Domínio aberto no horário, nada roda.",
      "reacao": "Uma por tipo. Beleza.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Importamos à mão mesmo, sem rotina, para ele ter controle de cada importação e conferir na hora",
      "feedback": "Perde a automação que o tópico ensina.",
      "reacao": "Manual de novo...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Uma rotina só, com todos os tipos de nota marcados, para ficar mais simples de acompanhar e manter",
      "feedback": "Misturar tipos gera falhas de importação.",
      "reacao": "Uma rotina, prontinho!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   }
  ]
 },
 "fiscal-lr1": {
  "checklist": {
   "crise": "cst",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Verificação prévia de pré-requisitos técnicos (oportunidade em ≈15% dos registros)",
   "itens": [
    {
     "id": "perfilLR",
     "certo": true,
     "texto": "Perfil do Lucro Real pronto para importar (3, 4, 9, 10, 16 ou 17)",
     "explica": "É o primeiro tópico da grade."
    },
    {
     "id": "cst",
     "certo": true,
     "texto": "Conferir CST de PIS e COFINS dos produtos (Lucro Real é não cumulativo)",
     "explica": "Produto sem CST trava a apuração."
    },
    {
     "id": "xmls",
     "certo": true,
     "texto": "Pedir os XMLs de entradas, saídas, serviços, CT-e e NFC-e do mês",
     "explica": "A importação é o coração deste treinamento."
    },
    {
     "id": "dimob",
     "certo": false,
     "texto": "Preparar a DIMOB",
     "explica": "É do Intermediário."
    },
    {
     "id": "rotinas",
     "certo": false,
     "texto": "Criar rotinas automáticas",
     "explica": "É do Avançado."
    },
    {
     "id": "das",
     "certo": false,
     "texto": "Emitir o DAS",
     "explica": "DAS é do Simples Nacional."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "surpresa",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 7,
   "contexto": "Hora de apurar: Movimentos > Apuração.",
   "fala": "A apuração parou: \"Produtos sem informação necessária para cálculo\". O que falta?",
   "pratica": "Resolução de problemas técnicos em tempo real",
   "caminho": "Utilitários > Alterar produtos > Cadastro (listar sem filtro) > configurar CST de entrada e saída > reapurar",
   "evidencia": "Ficha: Apuração de PIS e COFINS (visto em 650)",
   "alerta": "A apuração do Lucro Real travou nos produtos.",
   "tela": {
    "menu": "Movimentos",
    "janelas": [
     {
      "titulo": "Apuração",
      "x": 24,
      "y": 12,
      "w": 420,
      "corpo": [
       {
        "c": "Período",
        "v": "10/2026",
        "w": 90
       }
      ],
      "botoes": [
       {
        "t": "Processar",
        "pri": true
       }
      ]
     },
     {
      "tipo": "erro",
      "titulo": "Domínio Escrita Fiscal",
      "x": 150,
      "y": 120,
      "w": 310,
      "msg": "Produtos sem informação necessária para cálculo",
      "botoes": [
       {
        "t": "OK",
        "pri": true,
        "alvo": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "Apurou tudo! PIS e COFINS com os créditos certinhos.",
    "texto": "Você conferiu o CST dos produtos antes da reunião. A apuração não cumulativa rodou sem travar.",
    "tela": {
     "menu": "Movimentos",
     "janelas": [
      {
       "titulo": "Apuração",
       "x": 30,
       "y": 14,
       "w": 420,
       "corpo": [
        {
         "tab": {
          "cols": [
           "Imposto",
           "Débito",
           "Crédito"
          ],
          "rows": [
           [
            "PIS",
            "1.650,00",
            "820,10"
           ],
           [
            "COFINS",
            "7.600,00",
            "3.777,40"
           ]
          ],
          "sel": 0
         }
        }
       ],
       "botoes": [
        {
         "t": "Fechar",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "No Lucro Real os produtos precisam de CST não cumulativo: listamos sem filtro, configuramos entrada e saída e reapuramos",
     "feedback": "A importação não traz os valores corretos no Lucro Real: produto sem CST trava a apuração. Configure e reapure.",
     "reacao": "Configurado! Apurou.",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Apuramos só os outros impostos agora e deixamos PIS e COFINS para depois que revisarmos os produtos",
     "feedback": "Contorna, mas o principal do Lucro Real fica pendente.",
     "reacao": "Fica para depois...",
     "efeitos": {
      "conf": -6,
      "ent": 0,
      "tempo": 3
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Altero o regime de PIS e COFINS para cumulativo, só para conseguir apurar hoje, e voltamos para não cumulativo no mês que vem",
     "feedback": "Lucro Real é obrigatoriamente não cumulativo: imposto errado.",
     "reacao": "Apurou!",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 25
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 1,
    "tag": "Perfil",
    "fala": "Qual perfil do Lucro Real eu importo?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Controle > Empresas > Importação · perfis 3, 4, 9, 10, 16 e 17",
    "evidencia": "Grade Oficial: Lucro Real Básico, item 1",
    "pergunta": "O que você responde?",
    "humorInicial": "neutra",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Explico a diferença entre os perfis do Lucro Real (3, 4, 9, 10, 16 e 17) e escolhemos juntos o da atividade",
      "feedback": "A Grade pede orientar a diferença dos perfis antes de importar.",
      "reacao": "Agora ficou claro.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Importo o primeiro perfil do Lucro Real da lista e ajustamos os parâmetros depois",
      "feedback": "Rápido, mas gera retrabalho.",
      "reacao": "Tá...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Importo um perfil do Presumido, que é bem parecido com o Real, e trocamos o regime da empresa depois nos parâmetros",
      "feedback": "Parametrização de outro regime traz erros em cadeia.",
      "reacao": "Ok!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ],
    "tela": {
     "menu": "Controle",
     "janelas": [
      {
       "titulo": "Empresas · Importação",
       "x": 30,
       "y": 12,
       "w": 420,
       "corpo": [
        {
         "c": "Importar dados",
         "v": "Conforme cadastro de perfis",
         "foco": true,
         "lista": true,
         "alvo": true
        }
       ],
       "botoes": [
        {
         "t": "Cancelar"
        },
        {
         "t": "Importar",
         "pri": true
        }
       ]
      }
     ]
    }
   },
   {
    "tipo": "duvida",
    "n": 2,
    "tag": "Parâmetros",
    "fala": "Se eu mudar o período inicial agora, perco as notas importadas?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Controle > Parâmetros",
    "evidencia": "Ficha: Configuração de parâmetros fiscais empresa (visto em 794)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não apaga as notas, só o cálculo: refazemos a apuração. Se já houver apuração, criamos nova vigência",
      "feedback": "Notas ficam; o cálculo é refeito.",
      "reacao": "Ufa!",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Melhor não mexer mais no período inicial depois de gravado, para não correr risco",
      "feedback": "Existe o jeito certo: nova vigência.",
      "reacao": "Não mexo.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Perde tudo: vamos ter que excluir as notas importadas e refazer a empresa com o período inicial certo",
      "feedback": "Errado: só o cálculo é excluído.",
      "reacao": "Refazer?!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 5,
    "tag": "Importação",
    "fala": "Ativei a busca automática de notas. Ela pega as notas antigas também?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Utilitários > Importação > Importação padrão · importar o retroativo por XML",
    "evidencia": "Ficha: Importação de NF-e por XML (visto em 1690)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Ela captura a partir da ativação (60 a 90 dias retroativos, conforme a Sefaz). O resto, importamos por XML",
      "feedback": "SIEG/API só capturam notas a partir da ativação, com um retroativo curto definido pela Sefaz. O resto vem por XML manual.",
      "reacao": "Retroativo por XML. Ok.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Digitamos as notas antigas à mão e deixamos a busca automática para as novas",
      "feedback": "Desnecessário: os XMLs resolvem.",
      "reacao": "À mão...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pega tudo: a busca automática traz todas as notas da empresa direto da Sefaz, desde o início das atividades",
      "feedback": "Os meses anteriores ficam sem notas.",
      "reacao": "Perfeito!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 6,
    "tag": "Configuração de importação",
    "fala": "Cada importação está criando produto duplicado!",
    "pratica": "Resolução de problemas técnicos em tempo real",
    "caminho": "Arquivos > Configuração de importação > Produtos · validação por Descrição e NCM",
    "evidencia": "Ficha: Cadastro de produtos no fiscal (visto em 677)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Trocamos a validação para Descrição e NCM na configuração de importação de produtos",
      "feedback": "Validação só por descrição duplica produtos. Descrição + NCM resolve.",
      "reacao": "Acabou a duplicidade!",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Excluo os produtos duplicados todo mês, depois de cada importação",
      "feedback": "Trata o sintoma; a causa continua.",
      "reacao": "Todo mês...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Desligo o cadastro automático de produtos na importação e cadastramos cada produto à mão",
      "feedback": "Perde a automação e o PIS/COFINS fica sem base.",
      "reacao": "Desliguei!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 8,
    "tag": "Guias federais",
    "fala": "Cadê a guia única de PIS e COFINS? No sistema antigo saía tudo junto.",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Relatórios > Guias > Federais",
    "evidencia": "Ficha: Emissão de DARF tributos federais (visto em 337)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "No Domínio PIS e COFINS saem em guias separadas. E a Receita bloqueia acesso automático antes das 18h",
      "feedback": "Guias separadas para PIS e COFINS é o comportamento do Domínio. A Receita bloqueia acesso robotizado antes das 18h.",
      "reacao": "Separadas, anotado.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Somo os dois valores e emitimos uma guia única direto no site da Receita",
      "feedback": "Gera retrabalho e risco de erro de código de receita.",
      "reacao": "Vou somar aqui...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Digo que está faltando alguma configuração de guia nos parâmetros e abro um chamado no suporte",
      "feedback": "Não é erro: no Domínio as guias são separadas.",
      "reacao": "Então tá quebrado?",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 6,
    "tag": "Configuração de importação",
    "fala": "Esse fornecedor me vende mercadoria para revenda e material de uso e consumo. Crio uma exceção por fornecedor?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Arquivos > Configuração de importação · exceção por produto ou NCM",
    "evidencia": "Ficha: Cadastro e vinculação de CFOP (visto em 593)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: a exceção por fornecedor vale para tudo dele. Para separar revenda de uso e consumo, a exceção é por produto",
      "feedback": "Exceção por fornecedor aplica uma regra única. Se ele vende revenda e uso/consumo, a separação é por produto/NCM.",
      "reacao": "Por produto, então. Faz sentido.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Ajusto as notas desse fornecedor à mão, todo mês, separando o que é revenda do que é uso e consumo",
      "feedback": "Funciona, mas a configuração existe justamente para não fazer isso todo mês.",
      "reacao": "Todo mês? Hum.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim: criamos uma exceção por fornecedor com a regra de revenda e as notas dele já ficam configuradas certinhas",
      "feedback": "Errado: todas as notas dele cairiam na mesma regra, revenda e uso/consumo juntos.",
      "reacao": "Criei a exceção!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   }
  ]
 },
 "fiscal-lr2": {
  "checklist": {
   "crise": "ipi",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Verificação prévia de pré-requisitos técnicos (oportunidade em ≈15% dos registros)",
   "itens": [
    {
     "id": "ipi",
     "certo": true,
     "texto": "Conferir se o IPI nos parâmetros só está marcado quando a empresa é contribuinte",
     "explica": "Parâmetro de IPI indevido gera erro no SPED Fiscal."
    },
    {
     "id": "oficial",
     "certo": true,
     "texto": "Ambiente oficial nos Informativos Federais (Controle > Parâmetros > Personaliza)",
     "explica": "Em ambiente de teste o arquivo não aparece no e-CAC."
    },
    {
     "id": "saldo",
     "certo": true,
     "texto": "Pedir a EFD anterior (registro 1500) para o saldo credor inicial",
     "explica": "O saldo credor exige competência e tipo de crédito."
    },
    {
     "id": "perfil",
     "certo": false,
     "texto": "Importar o perfil do Lucro Real",
     "explica": "É do Básico."
    },
    {
     "id": "parcel",
     "certo": false,
     "texto": "Treinar parcelamento",
     "explica": "É do Avançado."
    },
    {
     "id": "defis",
     "certo": false,
     "texto": "Preparar a DEFIS",
     "explica": "É do Simples Nacional."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "surpresa",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 8,
   "contexto": "Vamos gerar o SPED Fiscal do mês.",
   "fala": "O PVA recusou: \"Se não for contribuinte do IPI, não deve apresentar registros filhos\". A empresa nem tem IPI!",
   "pratica": "Resolução de problemas técnicos em tempo real",
   "caminho": "Escrituração > Apuração Bloco E > Mensal > excluir os registros de IPI > ajustar o parâmetro > gerar de novo",
   "evidencia": "Ficha: Geração de SPED Fiscal EFD ICMS IPI (visto em 278)",
   "alerta": "O SPED Fiscal foi recusado na validação.",
   "tela": {
    "menu": "Relatórios",
    "janelas": [
     {
      "titulo": "SPED Fiscal",
      "x": 24,
      "y": 12,
      "w": 420,
      "corpo": [
       {
        "c": "Período",
        "v": "10/2026",
        "w": 90
       }
      ],
      "botoes": [
       {
        "t": "Gerar",
        "pri": true
       }
      ]
     },
     {
      "tipo": "erro",
      "titulo": "PVA",
      "x": 150,
      "y": 120,
      "w": 310,
      "msg": "Se não for contribuinte do IPI, não deve apresentar registros filhos",
      "botoes": [
       {
        "t": "OK",
        "pri": true,
        "alvo": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "Validou no PVA sem nenhum erro!",
    "texto": "Você conferiu o parâmetro de IPI antes da reunião. O SPED Fiscal validou de primeira.",
    "tela": {
     "menu": "Relatórios",
     "janelas": [
      {
       "titulo": "SPED Fiscal",
       "x": 30,
       "y": 14,
       "w": 420,
       "corpo": [
        {
         "txt": "Arquivo gerado com sucesso."
        }
       ],
       "botoes": [
        {
         "t": "OK",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "A empresa está com IPI no parâmetro sem ser contribuinte: excluímos os registros do Bloco E, ajustamos o parâmetro e geramos de novo",
     "feedback": "O erro aparece quando há IPI no parâmetro de empresa não contribuinte.",
     "reacao": "Gerou e validou!",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Apago os registros de IPI direto no arquivo .txt, valido de novo no PVA e transmitimos este mês",
     "feedback": "Valida este mês, mas o parâmetro continua errado.",
     "reacao": "Apaguei no arquivo...",
     "efeitos": {
      "conf": -6,
      "ent": 0,
      "tempo": 3
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Transmitimos assim mesmo e respondemos à advertência depois, já que a empresa não tem IPI a recolher e o valor do imposto não muda nada",
     "feedback": "O PVA não transmite arquivo com erro.",
     "reacao": "Não foi...",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 25
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 1,
    "tag": "Créditos de PIS e COFINS",
    "fala": "Como separo o insumo, que dá crédito, do material de uso e consumo, que não dá?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Utilitários > Alterar produtos para o cálculo de PIS e COFINS",
    "evidencia": "Ficha: Apuração de PIS e COFINS (visto em 650)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Configuro o CST por produto: insumo com CST 50 na entrada (com crédito) e uso e consumo com CST 70 ou 98",
      "feedback": "No não cumulativo o crédito depende do CST do produto. A importação sozinha não traz os valores corretos.",
      "reacao": "Pelo CST. Agora ficou claro.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Lanço os créditos de PIS e COFINS à mão no fim do mês, separando os insumos numa planilha",
      "feedback": "Trabalhoso e sujeito a erro: a configuração do produto resolve para sempre.",
      "reacao": "Todo mês à mão...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Deixo tudo com crédito, que é mais simples de configurar nos produtos, e a Receita que confira se for o caso",
      "feedback": "Crédito indevido em uso e consumo é risco fiscal.",
      "reacao": "Mais crédito, melhor!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 3,
    "tag": "Relatório de conferência",
    "fala": "Quantas notas foram importadas? Quero conferir pela quantidade.",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Relatórios > Acompanhamentos · conferir pelo valor total",
    "evidencia": "Ficha: Relatório de acompanhamento de entradas (visto em 349)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Explico que a conferência é pelo valor total: comparamos o total do relatório com o portal ou o sistema anterior",
      "feedback": "O Domínio não mostra a quantidade de notas importadas; a conferência é pelo valor total de faturamento.",
      "reacao": "Pelo total, então. Fácil.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Contamos as notas uma a uma na listagem e comparamos com a pasta de XMLs",
      "feedback": "Demorado e sem necessidade: o valor total já confere.",
      "reacao": "Uma, duas, três...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Digo que, se a importação terminou sem nenhum erro na tela, todas as notas da pasta entraram e o mês está completo",
      "feedback": "Pode faltar XML na pasta (zip dentro de zip, arquivo corrompido). Sempre confira o total.",
      "reacao": "Então não preciso conferir!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 4,
    "tag": "Demonstrativo dos impostos",
    "fala": "Abri o demonstrativo de janeiro e não aparece IRPJ nem CSLL. Sumiu?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Relatórios > Impostos · IRPJ/CSLL no último mês do trimestre",
    "evidencia": "Ficha: Relatório de apuração de impostos (visto em 443) · Ficha: Apuração trimestral de impostos (visto em 247)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não sumiu: no trimestral, IRPJ e CSLL só aparecem no último mês do trimestre (março, junho, setembro e dezembro)",
      "feedback": "Mesmo configurado para calcular mensalmente, IRPJ e CSLL trimestrais aparecem no último mês do trimestre.",
      "reacao": "Ah, é trimestral. Faz sentido.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Reapuramos janeiro para ver se o IRPJ e a CSLL aparecem no demonstrativo",
      "feedback": "Reapurar não muda a regra: aparecem no fim do trimestre.",
      "reacao": "Reapurando...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Cadastramos o IRPJ e a CSLL de novo nos parâmetros de impostos, porque devem ter se perdido na importação do perfil",
      "feedback": "Desnecessário e arriscado: o comportamento é normal.",
      "reacao": "Cadastrado de novo!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 5,
    "tag": "EFD Contribuições · saldo credor",
    "fala": "Eu tinha saldo credor de PIS no sistema antigo. Digito o valor e pronto?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Parâmetros > Saldo inicial > reticências > competência e tipo de crédito",
    "evidencia": "Ficha: Apuração de PIS e COFINS (visto em 650)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não basta digitar: incluímos a competência e o tipo de crédito, conferindo a EFD anterior (registro 1500)",
      "feedback": "Sem competência e tipo de crédito, o saldo não aparece na EFD-Contribuições.",
      "reacao": "Vou pegar a EFD anterior.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Lanço o saldo credor como crédito na apuração deste mês, que o efeito é o mesmo",
      "feedback": "Distorce a apuração e não aparece corretamente na EFD.",
      "reacao": "Na apuração, então.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Digito o valor do saldo credor no campo e pronto, que o sistema desconta nos próximos meses sozinho, sem mais nada",
      "feedback": "O saldo não sai na EFD sem competência e tipo de crédito.",
      "reacao": "Digitado!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 6,
    "tag": "EFD-Reinf",
    "fala": "Todo mês o R-1000 volta como invalidado! O que está errado?",
    "pratica": "Resolução de problemas técnicos em tempo real",
    "caminho": "Relatórios > Informativos > Federais > Reinf · Editar Recibo",
    "evidencia": "Ficha: Geração e envio de EFD-Reinf (visto em 178)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Nada errado: o R-1000 já existe no e-CAC. Colamos o recibo manualmente em Editar Recibo para não repetir o erro",
      "feedback": "O R-1000 sempre tenta enviar e retorna invalidado se já existe no e-CAC. Colar o recibo resolve. E telefone fixo com exatamente 10 dígitos.",
      "reacao": "Ah, era só o recibo.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Ignoramos: o R-1000 volta invalidado, mas os outros eventos do Reinf seguem normalmente todo mês",
      "feedback": "Funciona, mas o erro recorrente confunde o cliente todo mês.",
      "reacao": "Vou ignorar então.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Excluímos o cadastro da empresa no Reinf e mandamos o R-1000 de novo, do zero, com os dados conferidos",
      "feedback": "Não resolve: o evento já existe no e-CAC.",
      "reacao": "Excluí...",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 9,
    "tag": "DIMOB",
    "fala": "A DIMOB eu sempre fazia por fora, digitando os totais. Continuo assim?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Relatórios > Informativos > Federais > DIMOB",
    "evidencia": "Ficha: Geração de DIMOB declaração imobiliária (visto em 46)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "O sistema gera a partir do movimento: cadastramos imóveis e contratos e tiramos os totais digitados à mão",
      "feedback": "Apuração \"por fora\" duplica com a gerada pelo sistema. A soma das áreas das unidades precisa fechar com a área total.",
      "reacao": "Planilha de imóveis, beleza.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Continuamos digitando os totais este ano, como ela já conhece, e passamos a gerar pelo sistema no ano que vem",
      "feedback": "Possível, mas perde a automação. E a coleta de dados deve ser antecipada.",
      "reacao": "Ano que vem, então.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode manter os totais digitados como sempre fez e também gerar pelo sistema, um complementa o outro",
      "feedback": "Duplica as informações na declaração.",
      "reacao": "Os dois, então!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 10,
    "tag": "DMED",
    "fala": "Se eu ativar a DMED agora em janeiro, ela pega as notas que já foram lançadas?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Relatórios > Informativos > Federais > DMED",
    "evidencia": "Ficha: Geração de DMED declaração médica (visto em 26)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Sim: ao ativar, ela apura as notas já lançadas. E conferimos o CRC do contador no formato SP123456/O-0",
      "feedback": "Ativar a DMED já apura o que foi lançado. Se mudar a vigência para data antiga, refazer a apuração. O CRC tem formato próprio.",
      "reacao": "Então é só ativar. Ótimo.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Relançamos as notas do mês depois de ativar, para garantir que entrem na DMED",
      "feedback": "Retrabalho: as notas já são consideradas.",
      "reacao": "Relançar tudo?",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Não: a DMED só considera as notas lançadas depois da ativação, as anteriores ficam de fora",
      "feedback": "Errado: ativar já apura automaticamente as notas lançadas.",
      "reacao": "Então perdi as antigas...",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   }
  ]
 },
 "fiscal-lr3": {
  "checklist": {
   "crise": "contabil",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Verificação prévia de pré-requisitos técnicos (oportunidade em ≈15% dos registros)",
   "itens": [
    {
     "id": "contabil",
     "certo": true,
     "texto": "Combinar com o contábil se as baixas serão pelo Fiscal ou pelo extrato bancário",
     "explica": "Baixar nos dois duplica o lançamento sem aviso."
    },
    {
     "id": "produtos",
     "certo": true,
     "texto": "Filtrar os produtos novos sem dados de PIS e COFINS",
     "explica": "O utilitário mensal é obrigatório."
    },
    {
     "id": "periodo",
     "certo": true,
     "texto": "Conferir se os períodos parcelados estão calculados no Domínio",
     "explica": "Parcelamento de período não calculado não vincula."
    },
    {
     "id": "perfil",
     "certo": false,
     "texto": "Importar o perfil do Lucro Real",
     "explica": "É do Básico."
    },
    {
     "id": "dmed",
     "certo": false,
     "texto": "Gerar a DMED",
     "explica": "É do Intermediário."
    },
    {
     "id": "das",
     "certo": false,
     "texto": "Emitir o DAS",
     "explica": "DAS é do Simples Nacional."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "surpresa",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 4,
   "contexto": "Vamos baixar os impostos pagos: Movimentos > Baixas.",
   "fala": "O contador me ligou: o pagamento do DARF apareceu duas vezes no balancete!",
   "pratica": "Antecipação de armadilhas e erros comuns",
   "caminho": "Definir um único lugar de baixa (Fiscal ou extrato) > excluir a baixa duplicada",
   "evidencia": "Ficha: Baixa manual de impostos (visto em 189)",
   "alerta": "O imposto foi baixado no Fiscal e também no contábil pelo extrato.",
   "tela": {
    "menu": "Movimentos",
    "janelas": [
     {
      "titulo": "Baixas",
      "x": 24,
      "y": 12,
      "w": 420,
      "corpo": [
       {
        "tab": {
         "cols": [
          "Imposto",
          "Competência",
          "Origem"
         ],
         "rows": [
          [
           "DARF IRPJ",
           "09/2026",
           "Escrita Fiscal"
          ],
          [
           "DARF IRPJ",
           "09/2026",
           "Extrato bancário"
          ]
         ],
         "sel": 1,
         "aviso": true
        }
       }
      ],
      "botoes": [
       {
        "t": "Excluir",
        "alvo": true
       },
       {
        "t": "Fechar",
        "pri": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "Baixas feitas! E o contador confirmou que só ele não baixa pelo extrato.",
    "texto": "Você combinou com o contábil o lugar das baixas antes da reunião. Nenhuma duplicidade no balancete.",
    "tela": {
     "menu": "Movimentos",
     "janelas": [
      {
       "titulo": "Baixas",
       "x": 30,
       "y": 14,
       "w": 420,
       "corpo": [
        {
         "tab": {
          "cols": [
           "Imposto",
           "Competência",
           "Origem"
          ],
          "rows": [
           [
            "DARF IRPJ",
            "09/2026",
            "Escrita Fiscal"
           ]
          ],
          "sel": 0
         }
        }
       ],
       "botoes": [
        {
         "t": "Fechar",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Explico a causa (baixa no Fiscal e no extrato), excluímos a duplicada e combinamos com o contador um lugar só para as baixas",
     "feedback": "Baixar no fiscal e no contábil pelo extrato duplica o lançamento sem aviso. Definir um único lugar evita a repetição.",
     "reacao": "Combinado. Só no fiscal.",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Peço para o contador estornar a diferença no fim do mês e mantemos as baixas como estão hoje",
     "feedback": "Corrige o saldo, mas o processo duplicado continua.",
     "reacao": "Ele estorna...",
     "efeitos": {
      "conf": -6,
      "ent": 0,
      "tempo": 3
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Paramos de baixar os impostos no Fiscal e deixamos as baixas só com o contador, pelo extrato, que assim não tem como duplicar",
     "feedback": "Perde o controle dos impostos no Fiscal sem resolver a regra.",
     "reacao": "Problema dele!",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 25
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 1,
    "tag": "Impostos e notas",
    "fala": "Vou cadastrar os impostos novos que apareceram na advertência direto na nota?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Arquivos > Acumuladores > aba Impostos · incluir os impostos novos",
    "evidencia": "Ficha: Parametrização Lucro Presumido (visto em 201)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Impostos novos (como 183 e 184) entram no acumulador, na aba Impostos, e as próximas notas já saem certas",
      "feedback": "A advertência \"imposto não está no acumulador\" se resolve no acumulador, não nota a nota.",
      "reacao": "No acumulador, claro.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Ajusto os impostos nas notas deste mês e vemos o acumulador numa próxima sessão",
      "feedback": "Resolve o mês; a advertência volta.",
      "reacao": "Depois eu vejo.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Ignoro a advertência, porque a nota foi importada e o imposto já está informado no XML do fornecedor",
      "feedback": "O imposto fica fora da apuração.",
      "reacao": "Ignorado!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 2,
    "tag": "Créditos de PIS e COFINS",
    "fala": "Como separo o insumo, que dá crédito, do material de uso e consumo, que não dá?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Utilitários > Alterar produtos para o cálculo de PIS e COFINS",
    "evidencia": "Ficha: Apuração de PIS e COFINS (visto em 650)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Configuro o CST por produto: insumo com CST 50 na entrada (com crédito) e uso e consumo com CST 70 ou 98",
      "feedback": "No não cumulativo o crédito depende do CST do produto. A importação sozinha não traz os valores corretos.",
      "reacao": "Pelo CST. Agora ficou claro.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Lanço os créditos de PIS e COFINS à mão no fim do mês, separando os insumos numa planilha",
      "feedback": "Trabalhoso e sujeito a erro: a configuração do produto resolve para sempre.",
      "reacao": "Todo mês à mão...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Deixo tudo com crédito, que é mais simples de configurar nos produtos, e a Receita que confira se for o caso",
      "feedback": "Crédito indevido em uso e consumo é risco fiscal.",
      "reacao": "Mais crédito, melhor!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 3,
    "tag": "Alteração de ICMS nas notas",
    "fala": "O ICMS dessa nota veio errado. Altero direto na capa, rapidinho?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Utilitários > Alterar impostos nas notas · ajustar também os itens",
    "evidencia": "Ficha: Alteração manual de nota fiscal (visto em 421)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Altero a capa e também os itens, para não divergir no SPED. Em lote, uso o utilitário de alterar impostos",
      "feedback": "Alterar o ICMS só na capa diverge capa x itens no SPED.",
      "reacao": "Capa e itens. Entendi.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Excluo a nota e digito tudo de novo à mão, item por item, com o ICMS correto destacado",
      "feedback": "Retrabalho e risco de erro.",
      "reacao": "Digitar tudo de novo...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Altero só na capa da nota, que é o valor que vai para a apuração do ICMS e para a guia do mês, e o resto fica como está",
      "feedback": "A capa diverge dos itens e o SPED acusa.",
      "reacao": "Pronto, alterado!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 5,
    "tag": "Parcelamento",
    "fala": "O Domínio faz o parcelamento do imposto para mim?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Movimentos > Parcelamento · controle das parcelas negociadas",
    "evidencia": "Ficha: Parcelamento de tributos (visto em 77)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "O parcelamento é feito no e-CAC. O Domínio controla e gera as guias das parcelas já negociadas",
      "feedback": "Parcelamento antigo, de período não calculado no Domínio, não vincula. Segunda e terceira parcelas só após virar o mês (Selic).",
      "reacao": "Negocia lá, controla aqui.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Fazemos tudo pelo e-CAC, do pedido às guias das parcelas, e deixamos o Domínio de fora desse processo",
      "feedback": "Perde o controle das parcelas e das guias.",
      "reacao": "Só no e-CAC...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim: o Domínio faz o pedido de parcelamento direto com a Receita e já controla as parcelas",
      "feedback": "O parcelamento é no e-CAC.",
      "reacao": "Que prático!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 6,
    "tag": "Rotinas automáticas",
    "fala": "Vou criar uma rotina só para importar tudo: entradas, saídas, canceladas, CT-e e serviços.",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Arquivos > Rotinas automáticas · uma rotina por tipo",
    "evidencia": "Ficha: Cadastro de rotina automática (visto em 666)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Uma rotina para cada tipo de nota, com o computador ligado e o Domínio aberto e logado no horário",
      "feedback": "Misturar tipos na mesma rotina não é recomendado. Sem o Domínio aberto no horário, nada roda.",
      "reacao": "Uma por tipo. Beleza.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Importamos à mão mesmo, sem rotina, para ele ter controle de cada importação e conferir na hora",
      "feedback": "Perde a automação que o tópico ensina.",
      "reacao": "Manual de novo...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Uma rotina só, com todos os tipos de nota marcados, para ficar mais simples de acompanhar e manter",
      "feedback": "Misturar tipos gera falhas de importação.",
      "reacao": "Uma rotina, prontinho!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   }
  ]
 },
 "contabil-1": {
  "checklist": {
   "crise": "matriz",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Verificação prévia de pré-requisitos (≈15%) · Preparação de dados pelo cliente (≈8%)",
   "itens": [
    {
     "id": "balancete",
     "certo": true,
     "texto": "Pedir o balancete de 31/12 (ou a ECD) do sistema anterior para o saldo inicial",
     "explica": "Sem os dados do sistema anterior, o saldo inicial vira improviso."
    },
    {
     "id": "matriz",
     "certo": true,
     "texto": "Conferir em Controle > Parâmetros a matriz/filial e o compartilhamento do plano de contas",
     "explica": "É tópico da Grade e evita erro de conta na filial."
    },
    {
     "id": "plano",
     "certo": true,
     "texto": "Confirmar se o cliente vai usar o plano de contas modelo do Domínio",
     "explica": "É uma decisão a tomar antes de rodar o fiscal."
    },
    {
     "id": "dre",
     "certo": false,
     "texto": "Montar uma DRE de exemplo com 12 meses de dados fictícios",
     "explica": "Bonito, mas não é pré-requisito do Contábil Básico."
    },
    {
     "id": "zeramento",
     "certo": false,
     "texto": "Preparar o zeramento do exercício",
     "explica": "Zeramento é conteúdo do Contábil Intermediário."
    },
    {
     "id": "ofx",
     "certo": false,
     "texto": "Configurar a importação de extratos OFX",
     "explica": "Extrato bancário é conteúdo do Contábil Intermediário."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "surpresa",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 3,
   "contexto": "Agora vamos lançar na filial.",
   "fala": "Deu erro! \"Não existe conta analítica cadastrada\". Na matriz funcionou!",
   "pratica": "Resolução de problemas técnicos em tempo real",
   "caminho": "Controle > Parâmetros > Opções > compartilha plano de contas e histórico (matriz como origem)",
   "evidencia": "Ficha: Criação de conta contábil (visto em 470) · Grade Contábil Básico, item 3",
   "tela": {
    "menu": "Controle",
    "janelas": [
     {
      "titulo": "Lançamento Contábil · Filial",
      "x": 16,
      "y": 8,
      "w": 400,
      "corpo": [
       {
        "c": "Débito",
        "v": "354 · ENERGIA ELÉTRICA"
       },
       {
        "c": "Crédito",
        "v": "BANCO EXEMPLO S.A."
       }
      ],
      "botoes": [
       {
        "t": "Gravar",
        "pri": true
       }
      ]
     },
     {
      "tipo": "erro",
      "titulo": "Domínio Contabilidade",
      "x": 140,
      "y": 118,
      "w": 310,
      "msg": "Não existe conta analítica cadastrada",
      "botoes": [
       {
        "t": "OK",
        "pri": true,
        "alvo": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "Lancei na filial e foi de primeira. Que beleza!",
    "texto": "Você conferiu o compartilhamento do plano entre matriz e filial antes da reunião. A filial lançou sem erro.",
    "tela": {
     "menu": "Controle",
     "janelas": [
      {
       "titulo": "Parâmetros · Opções",
       "x": 30,
       "y": 16,
       "w": 400,
       "corpo": [
        {
         "chk": "Compartilha plano de contas",
         "on": true,
         "alvo": true
        },
        {
         "chk": "Compartilha histórico",
         "on": true
        },
        {
         "c": "Empresa origem",
         "v": "Matriz",
         "lista": true
        }
       ],
       "botoes": [
        {
         "t": "Gravar",
         "pri": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Abro Controle > Parâmetros > Opções e configuro a filial para compartilhar o plano e o histórico da matriz",
     "feedback": "Esse erro, na filial, quase sempre é falta de compartilhamento do plano de contas com a matriz. É configuração de parâmetros, tópico da própria Grade.",
     "reacao": "Pronto! Era só isso? Ufa.",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Faço o lançamento pela matriz por enquanto, para não travar a cliente, e vejo a filial depois",
     "feedback": "Contorna hoje, mas a filial continua sem plano e o problema volta amanhã.",
     "reacao": "Tá... mas amanhã eu vou estar sozinho.",
     "efeitos": {
      "conf": -6,
      "ent": 0,
      "tempo": 3
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Cadastro na filial todas as contas que faltam, copiando do plano da matriz, para o lançamento passar ainda hoje",
     "feedback": "Duplicar o plano na filial quebra a centralização e gera retrabalho. A causa é o compartilhamento nos parâmetros.",
     "reacao": "Isso vai levar o dia todo...",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 25
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 1,
    "tag": "Perfil",
    "fala": "Essa empresa é filial. Importo o mesmo perfil da matriz?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Controle > Empresas > Importação · perfil 8 (Filial)",
    "evidencia": "Ficha: Importação de perfil contábil (visto em 36)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: para filial usamos o perfil 8 (Filial). O perfil de matriz leva plano de contas e impede a centralização",
      "feedback": "Filial importa o perfil 8. Perfil de matriz traz plano próprio e trava a centralização.",
      "reacao": "Perfil 8, anotado.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Importo o perfil da matriz para ganhar tempo e ajustamos a filial depois",
      "feedback": "Ajustar depois dá trabalho: o plano próprio precisa ser excluído.",
      "reacao": "Depois a gente vê...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode importar o mesmo perfil da matriz, já que as duas empresas têm a mesma atividade e usam o mesmo plano de contas",
      "feedback": "Leva plano de contas e impede a centralização da filial.",
      "reacao": "Importado!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 2,
    "tag": "Parâmetros",
    "fala": "Preciso configurar todos os parâmetros antes do primeiro lançamento?",
    "pratica": "Sequenciamento e estruturação do conteúdo",
    "caminho": "Controle > Parâmetros · mínimo necessário",
    "evidencia": "Ficha: Configuração de parâmetros contábeis (visto em 294)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "O mínimo: tipo de contabilidade, data de início, validações e natureza das contas. E a máscara não muda depois",
      "feedback": "Com o mínimo configurado já se lança. Máscara e estrutura de natureza não devem mudar com lançamentos gravados.",
      "reacao": "O mínimo, então. Ótimo.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Configuramos todos os parâmetros agora, aba por aba, antes de qualquer lançamento, para não esquecer nada",
      "feedback": "Funciona, mas consome a sessão com parâmetros que nem serão usados agora.",
      "reacao": "Nossa, quanta aba...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 10
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode lançar já e configurar os parâmetros depois, inclusive a máscara do plano",
      "feedback": "Alterar a máscara durante o uso interfere no cadastro de contas e nos relatórios.",
      "reacao": "Bora lançar!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 4,
    "tag": "Centro de custo",
    "fala": "Posso criar os centros de custo com códigos diferentes dos da folha?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Arquivos > Centro de custos · códigos idênticos aos da Folha",
    "evidencia": "Ficha: Cadastro de centro de custos (visto em 69)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: os códigos precisam ser idênticos aos da Folha. E criamos só os necessários, porque não há inativação",
      "feedback": "Códigos iguais garantem a integração. Rateio: deixe em branco na conta para ter flexibilidade.",
      "reacao": "Iguais aos da folha. Anotado.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Pode criar com outros códigos, e depois fazemos um de-para na integração da folha todo mês",
      "feedback": "Cria uma etapa de conversão desnecessária todo mês.",
      "reacao": "De-para...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode, os centros de custo da contabilidade não têm relação nenhuma com os da folha de pagamento",
      "feedback": "A integração da folha usa os mesmos códigos.",
      "reacao": "Ótimo, faço do meu jeito!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 5,
    "tag": "Nova conta contábil",
    "fala": "Cadê o botão Novo? Preciso criar a conta do banco e já sair lançando.",
    "pratica": "Ensino de atalhos e teclas de função",
    "caminho": "F4 > um clique na conta analítica > Ctrl+A > descrição > data de cadastro antiga > Gravar",
    "evidencia": "Ficha: Criação de conta contábil (visto em 470)",
    "pergunta": "O que você responde?",
    "humorInicial": "neutra",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "F4, um clique numa conta de banco analítica e Ctrl+A: a classificação vem pronta. Conta geral se cria na 9995",
      "feedback": "O botão Novo pede a classificação manual. F4 + Ctrl+A traz classificação e referencial prontos. Contas gerais ficam na 9995 (Padrão Geral).",
      "reacao": "Ctrl+A! Isso sim é rápido.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Uso o botão Novo no plano de contas e digitamos a classificação da conta do banco, nível por nível, até a analítica",
      "feedback": "Funciona, mas é o caminho mais lento.",
      "reacao": "Hum, demorou.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Crio a conta do banco direto na empresa, com o código 10500, que está livre",
      "feedback": "Os códigos de 10000 a 10999 são reservados para clientes e fornecedores criados automaticamente pelo Fiscal.",
      "reacao": "Pronto, criada!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ],
    "tela": {
     "menu": null,
     "janelas": [
      {
       "titulo": "Plano de Contas (F4)",
       "x": 30,
       "y": 10,
       "w": 400,
       "arv": [
        {
         "n": 0,
         "t": "ATIVO",
         "s": true
        },
        {
         "n": 1,
         "t": "ATIVO CIRCULANTE",
         "s": true
        },
        {
         "n": 2,
         "t": "DISPONÍVEL",
         "s": true
        },
        {
         "n": 3,
         "t": "BANCOS CONTA MOVIMENTO",
         "s": true
        },
        {
         "n": 4,
         "t": "BANCO EXEMPLO S.A.",
         "sel": true,
         "alvo": true
        },
        {
         "n": 4,
         "t": "BANCO MODELO S.A."
        }
       ],
       "rodape": "Ctrl+A inclui nova conta a partir da selecionada"
      }
     ]
    }
   },
   {
    "tipo": "duvida",
    "n": 6,
    "tag": "Plano de contas",
    "fala": "Por que usar o plano do Domínio? Prefiro trazer o meu.",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Plano Domínio (empresa 9995) · integração com folha e notas",
    "evidencia": "Ficha: Criação de conta contábil (visto em 470)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "O plano Domínio já vem integrado com folha e notas. Com plano próprio, configuramos tudo do zero",
      "feedback": "O plano Domínio já está integrado. A grade alerta: trocar o plano exige refazer demonstrativos e as integrações fiscal e folha.",
      "reacao": "Integração pronta? Então vou de Domínio.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Trazemos o plano dele e vamos ajustando as integrações com a folha e o fiscal conforme aparecerem",
      "feedback": "Possível, mas sem explicar o impacto nas integrações.",
      "reacao": "Vamos ver...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Apagamos o plano Domínio e importamos o dele no lugar, para ficar exatamente como ele está acostumado",
      "feedback": "Apagar o plano inteiro destrói as parametrizações fiscal e folha.",
      "reacao": "Apagado!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 9,
    "tag": "Históricos",
    "fala": "Todo mês eu vou ter que digitar o mês de referência no histórico?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Arquivos > Históricos · variável #M (legenda no F1)",
    "evidencia": "Grade Oficial: Contábil Básico, item 9",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: usamos variáveis, como o #M, que traz o mês/ano automaticamente. A legenda fica no F1",
      "feedback": "Histórico com variável evita redigitar todo mês. A grade pede mostrar a legenda no F1.",
      "reacao": "#M! Adorei.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Sim, mas dá para copiar e colar o histórico do mês anterior e só trocar o mês e o ano",
      "feedback": "Funciona, mas a variável faz isso sozinha.",
      "reacao": "Copiar e colar...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Deixo o histórico em branco, que é mais rápido e o valor já diz tudo",
      "feedback": "Lançamento sem histórico atrapalha a conferência, e pode travar se o histórico for obrigatório.",
      "reacao": "Em branco!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ],
    "tela": {
     "menu": "Arquivos",
     "janelas": [
      {
       "titulo": "Históricos",
       "x": 30,
       "y": 20,
       "w": 400,
       "corpo": [
        {
         "c": "Código",
         "v": "201",
         "w": 70
        },
        {
         "c": "Descrição",
         "v": "PAGAMENTO DE ENERGIA REF. #M",
         "foco": true,
         "alvo": true
        },
        {
         "txt": "F1: legenda das variáveis"
        }
       ],
       "botoes": [
        {
         "t": "Novo"
        },
        {
         "t": "Gravar",
         "pri": true
        }
       ]
      }
     ]
    }
   },
   {
    "tipo": "duvida",
    "n": 10,
    "tag": "Lançamentos",
    "fala": "No Questor eu lançava o débito agora e o crédito depois. Aqui dá pra fazer assim?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Lançamento > Tipo > Débito (F2) > Crédito (F2) > Valor > Histórico > Gravar",
    "evidencia": "Ficha: Lançamento contábil manual (visto em 1010)",
    "pergunta": "O que você responde?",
    "humorInicial": "neutra",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "No Domínio débito e crédito vão juntos. Para vários, uso \"vários débitos para vários créditos\"",
      "feedback": "O Domínio exige a contrapartida no mesmo lançamento e confere se débito = crédito.",
      "reacao": "Fecha tudo de uma vez. Até melhor.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Sugiro importar os lançamentos por planilha, que aí ela monta débito e crédito no Excel",
      "feedback": "Não responde a dúvida e desvia do tópico.",
      "reacao": "Planilha?",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Digo que dá: ela lança o débito agora e completa o crédito depois, na mesma tela de lançamentos",
      "feedback": "O sistema não grava débito sem crédito.",
      "reacao": "Não tá deixando gravar!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ],
    "origem": "Questor"
   },
   {
    "tipo": "duvida",
    "n": 10,
    "tag": "Saldo inicial",
    "fala": "Vou lançar o saldo com a data de hoje, né? E a depreciação acumulada vai no débito, junto com o imobilizado.",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Lançamento > data 31/12 do ano anterior > Vários débitos para vários créditos > diferença = 0 > Gravar",
    "evidencia": "Ficha: Lançamento de saldo inicial (visto em 399)",
    "pergunta": "O que você responde?",
    "humorInicial": "neutra",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Data 31/12 do ano anterior e depreciação no crédito, porque é redutora do ativo. Só grava com diferença zero",
      "feedback": "Saldo inicial na data do último balanço, só Ativo e Passivo. Depreciação acumulada é redutora do ativo: vai no crédito.",
      "reacao": "Ainda bem que você viu!",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Corrijo a data para 31/12 do ano anterior e deixamos a depreciação para conferir com o contador depois do lançamento",
      "feedback": "Com a depreciação no débito, a diferença não zera e o lançamento não grava.",
      "reacao": "A diferença continua aqui...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Deixo lançar assim para ganhar tempo e ajustamos o saldo e a depreciação no fechamento do ano",
      "feedback": "Data errada desloca o saldo, e a depreciação no débito impede a diferença de zerar.",
      "reacao": "Por que não zera?",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ],
    "tela": {
     "menu": null,
     "janelas": [
      {
       "titulo": "Lançamento Contábil",
       "x": 22,
       "y": 8,
       "w": 440,
       "corpo": [
        {
         "c": "Data",
         "v": "27/11/2026",
         "w": 100,
         "erro": true
        },
        {
         "c": "Tipo",
         "v": "Vários débitos para vários créditos",
         "lista": true
        },
        {
         "tab": {
          "cols": [
           "D/C",
           "Conta",
           "Valor"
          ],
          "rows": [
           [
            "D",
            "IMOBILIZADO",
            "50.000,00"
           ],
           [
            "D",
            "DEPRECIAÇÃO ACUMULADA",
            "12.000,00"
           ],
           [
            "C",
            "CAPITAL SOCIAL",
            "50.000,00"
           ]
          ],
          "sel": 1,
          "aviso": true
         }
        }
       ],
       "rodape": "Diferença: 12.000,00",
       "botoes": [
        {
         "t": "Incluir"
        },
        {
         "t": "Gravar",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    }
   },
   {
    "tipo": "duvida",
    "n": 13,
    "tag": "Alteração de lançamentos",
    "fala": "Esse lançamento que veio do Fiscal está errado. Corrijo aqui no contábil mesmo?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Ajustar no módulo de origem > regerar a integração",
    "evidencia": "Ficha: Alteração de lançamentos em lote (visto em 677)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: ajustamos no módulo de origem e regeramos. Alterado no contábil, perde o vínculo e duplica depois",
      "feedback": "Lançamento de Fiscal ou Folha se corrige na origem.",
      "reacao": "Na origem, entendi.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Excluo o lançamento que veio do Fiscal e lanço de novo manualmente, certo",
      "feedback": "Perde o vínculo com a origem.",
      "reacao": "Lancei à mão.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode alterar aqui mesmo no contábil, é mais rápido do que voltar no Fiscal e regerar a integração",
      "feedback": "Perde o vínculo e duplica na próxima regeração.",
      "reacao": "Alterado!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 14,
    "tag": "Data de cadastro das contas",
    "fala": "Não consigo lançar em agosto: diz que a conta do fornecedor foi criada em setembro!",
    "pratica": "Resolução de problemas técnicos em tempo real",
    "caminho": "Utilitários > Alterar data de cadastro de contas",
    "evidencia": "Ficha: Alteração de data de cadastro em lote (visto em 68)",
    "pergunta": "O que você responde?",
    "humorInicial": "surpresa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Alteramos a data de cadastro das contas para uma data antiga e importamos os XMLs do menor para o maior mês",
      "feedback": "O Fiscal importou setembro antes de agosto e criou a conta com data de setembro.",
      "reacao": "Agora entendi o porquê.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Lanço em setembro mesmo, que é quando a conta passou a existir",
      "feedback": "Desloca o lançamento de competência.",
      "reacao": "Setembro, então.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Crio outra conta para o mesmo fornecedor, com data de cadastro antiga, só para conseguir lançar o mês de agosto",
      "feedback": "Duplica o fornecedor no plano.",
      "reacao": "Criei outra!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 18,
    "tag": "Plano referencial",
    "fala": "Preciso vincular todas as contas ao plano referencial, uma por uma?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Utilitários > Vincular plano referencial às contas contábeis",
    "evidencia": "Ficha: Vinculação de plano referencial (visto em 148)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: o plano Domínio já vem referenciado. Vinculamos só as contas novas ou os planos importados de outros sistemas",
      "feedback": "Habilitar SPED Contábil/ECF nos parâmetros antes, senão o sistema não pede o referencial ao criar conta.",
      "reacao": "Só as novas. Ufa.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Vinculamos todas as contas, uma por uma, por garantia, antes da ECD",
      "feedback": "Trabalho desnecessário: o plano Domínio já vem pronto.",
      "reacao": "Todas...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Não precisa vincular nenhuma conta, porque o plano referencial é usado só na ECF e o sistema faz sozinho",
      "feedback": "Contas novas e planos importados precisam do vínculo.",
      "reacao": "Que bom!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 20,
    "tag": "CMV",
    "fala": "Preciso mesmo fazer a apuração do CMV?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Utilitários > Apuração do custo das mercadorias vendidas",
    "evidencia": "Ficha: Configuração de CMV (visto em 75)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Sim: sem a apuração o estoque nunca baixa. O cliente informa o estoque final do inventário",
      "feedback": "A opção Saldo do Movimento raramente está correta. Refazer atualiza, não duplica.",
      "reacao": "Vou pedir o inventário.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Lanço o CMV à mão no fim do ano, com base no inventário que o cliente mandar",
      "feedback": "Possível, mas sem a apuração os meses ficam distorcidos.",
      "reacao": "No fim do ano...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Não precisa, o estoque se ajusta sozinho com as notas de entrada e saída que vêm do Fiscal todo mês",
      "feedback": "Sem apuração, o estoque nunca baixa.",
      "reacao": "Melhor ainda!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 21,
    "tag": "Exclusão",
    "fala": "Excluí os lançamentos errados! Dá para recuperar?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Utilitários > Exclusão > Lançamentos · Reincluir (só a última exclusão em lote)",
    "evidencia": "Ficha: Alteração de lançamentos em lote (visto em 677)",
    "pergunta": "O que você responde?",
    "humorInicial": "surpresa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "O Reincluir recupera só a última exclusão em lote; a individual é irreversível. Por isso filtramos antes",
      "feedback": "Período amplo sem filtro de origem exclui tudo. Duas exclusões seguidas perdem a primeira.",
      "reacao": "Vou sempre filtrar a origem.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Restauramos o backup de ontem, que traz todos os lançamentos de volta",
      "feedback": "Funciona, mas perde o trabalho do dia.",
      "reacao": "Backup...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Fica tranquila: o sistema guarda tudo, e o Reincluir recupera qualquer exclusão, em lote ou individual",
      "feedback": "Errado: só a última exclusão em lote.",
      "reacao": "Ufa!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   }
  ]
 },
 "contabil-2": {
  "checklist": {
   "crise": "manuais",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Verificação prévia de pré-requisitos técnicos (oportunidade em ≈15% dos registros)",
   "itens": [
    {
     "id": "manuais",
     "certo": true,
     "texto": "Perguntar se o cliente já lançou à mão os pagamentos do banco no mês",
     "explica": "Se já lançou, o extrato entra sem gerar lançamento, só para conciliar."
    },
    {
     "id": "ofx",
     "certo": true,
     "texto": "Pedir o extrato em OFX, um mês por vez (PDF não importa)",
     "explica": "O sistema lê no máximo 30 dias por importação."
    },
    {
     "id": "regras",
     "certo": true,
     "texto": "Revisar os históricos do extrato em Arquivos > Configuração para contabilizar extrato",
     "explica": "Histórico não reconhecido entra em branco."
    },
    {
     "id": "perfil",
     "certo": false,
     "texto": "Importar o perfil tributário",
     "explica": "É do Contábil Básico."
    },
    {
     "id": "ccusto",
     "certo": false,
     "texto": "Cadastrar os centros de custo",
     "explica": "É do Contábil Básico."
    },
    {
     "id": "honor",
     "certo": false,
     "texto": "Configurar a integração dos Honorários",
     "explica": "Detalhe do Contábil Avançado."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "surpresa",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 2,
   "contexto": "Vamos importar o extrato: Utilitários > Importação > Extrato bancário.",
   "fala": "Importei o extrato e o saldo do banco dobrou! Todos os pagamentos aparecem duas vezes!",
   "pratica": "Antecipação de armadilhas e erros comuns",
   "caminho": "Utilitários > Exclusão > Lançamentos (origem Extrato bancário) > reimportar sem gerar lançamento > conciliar",
   "evidencia": "Ficha: Importação de extrato bancário (visto em 596) · Ficha: Alteração de lançamentos em lote (visto em 677)",
   "alerta": "Os pagamentos já lançados à mão foram lançados de novo pelo extrato.",
   "tela": {
    "menu": "Utilitários",
    "janelas": [
     {
      "titulo": "Razão · BANCO EXEMPLO S.A.",
      "x": 20,
      "y": 10,
      "w": 440,
      "corpo": [
       {
        "tab": {
         "cols": [
          "Data",
          "Histórico",
          "Valor"
         ],
         "rows": [
          [
           "05/11",
           "PAGTO ENERGIA",
           "350,00"
          ],
          [
           "05/11",
           "PAGTO ENERGIA",
           "350,00"
          ],
          [
           "10/11",
           "PAGTO FORNECEDOR",
           "1.200,00"
          ],
          [
           "10/11",
           "PAGTO FORNECEDOR",
           "1.200,00"
          ]
         ],
         "sel": 1,
         "aviso": true
        }
       }
      ],
      "botoes": [
       {
        "t": "Fechar",
        "pri": true,
        "alvo": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "O extrato entrou só para conciliar. Saldo do banco batendo certinho!",
    "texto": "Você perguntou antes da reunião sobre os lançamentos manuais. O extrato foi importado sem gerar lançamento e nada duplicou.",
    "tela": {
     "menu": "Movimentos",
     "janelas": [
      {
       "titulo": "Conciliação Bancária",
       "x": 30,
       "y": 14,
       "w": 420,
       "corpo": [
        {
         "tab": {
          "cols": [
           "Data",
           "Extrato",
           "Contábil"
          ],
          "rows": [
           [
            "05/11",
            "350,00",
            "350,00 ✔"
           ],
           [
            "10/11",
            "1.200,00",
            "1.200,00 ✔"
           ]
          ],
          "sel": 0
         }
        }
       ],
       "botoes": [
        {
         "t": "Conciliar",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Ela já tinha lançado à mão: excluímos os lançamentos de origem Extrato bancário, reimportamos sem gerar lançamento e conciliamos",
     "feedback": "Com lançamentos manuais contra o banco, o extrato entra sem gerar lançamento, só para conciliar. Na exclusão, filtre pela origem.",
     "reacao": "Saldo certo de novo!",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Excluo à mão, um por um, os lançamentos repetidos, conferindo cada pagamento com o extrato do banco para não errar nenhum",
     "feedback": "Resolve, mas demora e arrisca excluir o lançamento errado. O filtro por origem é mais seguro.",
     "reacao": "Um por um...",
     "efeitos": {
      "conf": -6,
      "ent": 0,
      "tempo": 3
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Excluo todos os lançamentos do período e importamos o extrato de novo, para começar do zero",
     "feedback": "Período amplo sem filtro de origem exclui TUDO, inclusive o que estava certo.",
     "reacao": "Sumiu tudo!",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 25
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 1,
    "tag": "Importação de lançamentos",
    "fala": "Importei a planilha duas vezes sem querer. O sistema sobrescreve, né?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Utilitários > Exclusão > De lançamentos > tipo \"Importado\" > reimportar",
    "evidencia": "Ficha: Importação de lançamentos Excel (visto em 382)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não sobrescreve: duplica. Excluímos os lançamentos do tipo \"Importado\" e reimportamos uma vez, com o código reduzido",
      "feedback": "Importar duas vezes duplica. Código reduzido (ex.: 187), nunca a máscara completa nem o código do sistema antigo.",
      "reacao": "Duplica! Ainda bem que vi.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Excluo os lançamentos repetidos um por um, conferindo com a planilha",
      "feedback": "Demorado: a exclusão por tipo Importado resolve.",
      "reacao": "Um por um...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sobrescreve: a segunda importação substitui a primeira, então o balancete continua certo, pode ficar bem tranquila",
      "feedback": "Errado: duplica e o balancete dobra.",
      "reacao": "Que bom!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 2,
    "tag": "Extrato em PDF",
    "fala": "O banco só me manda o extrato em PDF. Importa?",
    "pratica": "Demonstração de múltiplos caminhos e alternativas",
    "caminho": "Utilitários > Importação > Extrato bancário · OFX ou Excel modelo",
    "evidencia": "Ficha: Importação de extrato bancário (visto em 596)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não importa PDF: convertemos para o Excel modelo ou para OFX e importamos um mês por vez",
      "feedback": "PDF não importa. O sistema lê no máximo 30 dias por vez.",
      "reacao": "Vou pedir o OFX.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Digitamos o extrato à mão no sistema a partir do PDF do banco",
      "feedback": "Funciona, mas perde a automação.",
      "reacao": "À mão...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Importa sim, é só selecionar o arquivo PDF do banco no lugar do OFX na tela de importação",
      "feedback": "PDF não importa.",
      "reacao": "Selecionei!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 3,
    "tag": "Conciliação",
    "fala": "Lancei uma tarifa à mão e ela não aparece na Contabilidade Digital!",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Movimentos > Conciliação > Bancária",
    "evidencia": "Ficha: Conciliação bancária (visto em 350)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Lançamento manual não vai sozinho: conciliamos em Movimentos > Conciliação > Bancária, sem \"Desconsiderar\"",
      "feedback": "Conciliar é obrigatório para lançamento manual. \"Desconsiderar\" altera saldo e gera divergência.",
      "reacao": "Conciliar, anotado.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Lanço a tarifa de novo, agora pela tela da Contabilidade Digital, para ela aparecer na conciliação",
      "feedback": "Duplica a tarifa.",
      "reacao": "Lancei de novo.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Uso \"Desconsiderar\" na pendência do extrato, para ela sumir da lista e a conciliação fechar",
      "feedback": "Altera o saldo e gera divergência.",
      "reacao": "Sumiu!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 4,
    "tag": "Conciliação automática",
    "fala": "A conciliação automática não achou nada! As datas do banco são diferentes.",
    "pratica": "Resolução de problemas técnicos em tempo real",
    "caminho": "Movimentos > Conciliação > critérios: valor e tipo",
    "evidencia": "Ficha: Conciliação bancária (visto em 350)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Desmarcamos o critério de data e conciliamos só por valor e tipo, que são os que batem com o banco",
      "feedback": "Critérios marcados precisam bater exatamente.",
      "reacao": "Valor e tipo. Funcionou!",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Conciliamos tudo manualmente, lançamento por lançamento, com o extrato",
      "feedback": "Funciona, mas é lento.",
      "reacao": "Manual...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Alteramos as datas dos lançamentos no Domínio para baterem com as do extrato do banco e conciliamos de novo",
      "feedback": "Desloca a competência.",
      "reacao": "Alterei!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 5,
    "tag": "ECD",
    "fala": "A empresa é do Simples. Preciso entregar a ECD?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Controle > Parâmetros > Informativos > SPED contábil",
    "evidencia": "Ficha: Configuração de parâmetros contábeis (visto em 294) · Ficha: Geração de ECD (visto em 133)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Simples não é obrigado: habilitamos só se a empresa enviar, e aí sem gerar o I051 (plano referencial)",
      "feedback": "Simples Nacional não é obrigado à ECD. Se for gerar, mês sem movimento precisa de lançamento mínimo.",
      "reacao": "Só se enviar. Entendi.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Habilitamos a ECD para todas as empresas do escritório, por garantia, inclusive as do Simples Nacional",
      "feedback": "Gera obrigação de manter parâmetros que ninguém vai usar.",
      "reacao": "Todas...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "É obrigado sim, do mesmo jeito que as empresas do Lucro Presumido e do Lucro Real entregam",
      "feedback": "Informação errada.",
      "reacao": "Vou entregar!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 6,
    "tag": "ECF",
    "fala": "A ECF puxa tudo sozinha?",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Controle > Parâmetros > Informativos > Dados SPED",
    "evidencia": "Ficha: Geração de ECF (visto em 21)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Puxa as apurações do Fiscal, por isso conferimos antes se a apuração e a contabilização batem",
      "feedback": "Lançamento de R$ 1.000 precisa ser base fiscal de R$ 1.000.",
      "reacao": "Conferir antes. Anotado.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Geramos a ECF e vemos o que o validador acusa, corrigindo as diferenças depois",
      "feedback": "O validador acusa, mas a conferência antes evita retrabalho.",
      "reacao": "Vamos ver...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Puxa tudo sozinha do Fiscal e do contábil, então não precisa conferir nada antes de gerar",
      "feedback": "Diferenças entre fiscal e contábil aparecem na ECF.",
      "reacao": "Ótimo!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 7,
    "tag": "Integração da folha",
    "fala": "Integrei a folha e uma parte das rubricas não foi. Ignoro?",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Folha: Arquivo > Contabilidade > Configurar integração",
    "evidencia": "Ficha: Integração contábil da folha (visto em 264)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "O sistema avisa as rubricas sem configuração: configuramos as usadas e integramos de novo",
      "feedback": "Rubrica não configurada não integra. Precisa configurar só as efetivamente usadas.",
      "reacao": "Só as usadas. Ok.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Lanço essas rubricas à mão no contábil, com os valores do resumo da folha, e fecho o mês normalmente",
      "feedback": "Resolve o mês, mas o aviso volta.",
      "reacao": "À mão...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Ignoro as rubricas que não foram, porque o contador ajusta as diferenças no fechamento",
      "feedback": "O balancete fica incompleto.",
      "reacao": "Ignorado!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 8,
    "tag": "Integração da escrita",
    "fala": "Importei as notas. Preciso regerar a contabilidade toda vez?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Utilitários > Regerar > Lançamentos contábeis · só após alterar acumulador, conta ou parâmetro",
    "evidencia": "Ficha: Regeração de lançamentos contábeis (visto em 412)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "A importação já gera a contabilidade. Regeramos só depois de alterar acumulador, conta ou parâmetro",
      "feedback": "Regerar sem gravar não salva nada. Alterou só a aba Contabilidade do acumulador? Regerar. Aba Impostos? Reapurar.",
      "reacao": "Só quando mudar algo.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Regeramos a contabilidade todo mês, depois de cada importação, por garantia",
      "feedback": "Não estraga, mas é trabalho a mais.",
      "reacao": "Todo mês...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim, sempre depois de importar: basta clicar em Regerar, que o sistema já salva a contabilidade sozinho",
      "feedback": "Regerar sem gravar não salva nada.",
      "reacao": "Regerei!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 10,
    "tag": "Zeramento",
    "fala": "Preciso fazer o zeramento todo mês?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Utilitários > Zeramento · contas em Controle > Parâmetros > Zeramento",
    "evidencia": "Ficha: Processo de zeramento contábil (visto em 335)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: é trimestral no Lucro Real e anual nos demais. E o fechamento é uma rotina separada",
      "feedback": "Para desfazer, excluir duas vezes: zeramento e transferência de lucro/prejuízo.",
      "reacao": "Separados. Entendi.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Fazemos o zeramento todo mês, para garantir que o resultado fique sempre em dia no balancete",
      "feedback": "Desnecessário e complica ajustes.",
      "reacao": "Todo mês...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sim, todo mês, e o fechamento do período acontece junto com o zeramento, na mesma rotina",
      "feedback": "Zeramento e fechamento são separados.",
      "reacao": "Junto!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 10,
    "tag": "Zeramento",
    "fala": "No Contmatic o zeramento e o fechamento eram uma coisa só. Aqui também?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Utilitários > Zeramento · Controle > Fechamento",
    "evidencia": "Ficha: Processo de zeramento contábil (visto em 335)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Aqui são separados: o fechamento bloqueia alterações e o zeramento encerra o resultado",
      "feedback": "No Contmatic são juntos; no Domínio, separados. Zeramento importado do sistema anterior deve ser excluído antes de refazer.",
      "reacao": "Separados, anotado.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Faço os dois juntos no fim do ano, do mesmo jeito que ela fazia no Contmatic",
      "feedback": "No Domínio são duas rotinas.",
      "reacao": "Junto...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Só o fechamento resolve tudo: ele bloqueia o período e já encerra o resultado do exercício",
      "feedback": "Sem zeramento, o resultado não é encerrado.",
      "reacao": "Só fechei!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ],
    "origem": "Contmatic"
   }
  ]
 },
 "contabil-3": {
  "checklist": {
   "crise": "rubricas",
   "pratica": "Verificação prévia de pré-requisitos técnicos",
   "evidencia": "Condução: Verificação prévia de pré-requisitos técnicos (oportunidade em ≈15% dos registros)",
   "itens": [
    {
     "id": "rubricas",
     "certo": true,
     "texto": "Emitir as rubricas usadas na folha e conferir a configuração de integração",
     "explica": "Rubrica usada e não configurada barra a integração."
    },
    {
     "id": "provisao",
     "certo": true,
     "texto": "Confirmar que a provisão do mês foi calculada na folha",
     "explica": "Sem cálculo, a provisão não integra."
    },
    {
     "id": "contador",
     "certo": true,
     "texto": "Validar a configuração de integração com o contador",
     "explica": "A configuração só afeta a contabilidade: o contador valida as contas."
    },
    {
     "id": "ofx",
     "certo": false,
     "texto": "Importar o extrato OFX",
     "explica": "É do Contábil Intermediário."
    },
    {
     "id": "matriz",
     "certo": false,
     "texto": "Configurar matriz e filial",
     "explica": "É do Contábil Básico."
    },
    {
     "id": "ecd",
     "certo": false,
     "texto": "Gerar a ECD",
     "explica": "É do Contábil Intermediário."
    }
   ]
  },
  "crise": {
   "tipo": "crise",
   "humorInicial": "surpresa",
   "pergunta": "CRISE AO VIVO! O que você faz?",
   "tag": "Crise ao vivo",
   "n": 5,
   "contexto": "Vamos integrar a folha: Processos > Integração contábil.",
   "fala": "Apareceu uma tela cinza: \"Itens/rubricas não configurados: 271, 294, 8130\". Travou tudo?",
   "pratica": "Resolução de problemas técnicos em tempo real",
   "caminho": "Folha: Arquivo > Contabilidade > Configurar integração > mover as rubricas de Disponíveis para Selecionadas > integrar de novo",
   "evidencia": "Ficha: Configuração de integração contábil da folha (visto em 153) · Ficha: Integração contábil da folha (visto em 264)",
   "alerta": "A integração da folha parou em rubricas sem configuração.",
   "modTela": "folha",
   "tela": {
    "menu": "Processos",
    "janelas": [
     {
      "titulo": "Integração Contábil",
      "x": 24,
      "y": 12,
      "w": 420,
      "corpo": [
       {
        "c": "Competência",
        "v": "10/2026",
        "w": 90
       }
      ],
      "botoes": [
       {
        "t": "Integrar",
        "pri": true
       }
      ]
     },
     {
      "tipo": "erro",
      "titulo": "Domínio Folha",
      "x": 150,
      "y": 120,
      "w": 310,
      "msg": "Itens/rubricas não configurados: 271, 294, 8130",
      "botoes": [
       {
        "t": "OK",
        "pri": true,
        "alvo": true
       }
      ]
     }
    ]
   },
   "evitada": {
    "fala": "Integrou tudo! Débito e crédito batendo.",
    "texto": "Você conferiu as rubricas usadas antes da reunião. A integração da folha rodou sem avisos.",
    "tela": {
     "menu": "Processos",
     "janelas": [
      {
       "titulo": "Integração Contábil",
       "x": 30,
       "y": 14,
       "w": 420,
       "corpo": [
        {
         "txt": "Processo concluído."
        }
       ],
       "botoes": [
        {
         "t": "OK",
         "pri": true,
         "alvo": true
        }
       ]
      }
     ]
    },
    "efeitos": {
     "conf": 10,
     "ent": 6,
     "tempo": 3
    }
   },
   "opcoes": [
    {
     "nivel": "bom",
     "texto": "Anotamos os códigos, vamos em Configurar integração, transferimos as rubricas para Selecionadas com débito e crédito e integramos de novo",
     "feedback": "O sistema avisa antes de integrar: basta configurar as rubricas usadas. Nunca colocar provento no lugar de desconto.",
     "reacao": "Configurado e integrado!",
     "efeitos": {
      "conf": 8,
      "ent": 6,
      "tempo": 4
     },
     "humor": "feliz"
    },
    {
     "nivel": "ok",
     "texto": "Lançamos essas três rubricas à mão no contábil, para fechar o mês hoje sem depender da integração",
     "feedback": "Resolve o mês, mas o aviso volta todo mês.",
     "reacao": "Todo mês à mão...",
     "efeitos": {
      "conf": -6,
      "ent": 0,
      "tempo": 3
     },
     "humor": "neutra"
    },
    {
     "nivel": "armadilha",
     "texto": "Configuro as três rubricas na mesma conta genérica, só para a integração passar hoje, e o contador reclassifica tudo no fechamento do mês",
     "feedback": "Débito e crédito errados no balancete. Configure com o contador.",
     "reacao": "Passou!",
     "efeitos": {
      "conf": -6,
      "ent": -6,
      "tempo": 25
     },
     "humor": "confusa"
    }
   ]
  },
  "duvidas": [
   {
    "tipo": "duvida",
    "n": 2,
    "tag": "Configuração de integração",
    "fala": "Se eu mexer nessa configuração, muda o cálculo da folha?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Folha: Arquivo > Contabilidade > Configurar integração",
    "evidencia": "Ficha: Configuração de integração contábil da folha (visto em 153)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: só afeta a contabilidade. Validamos com o contador e nunca colocamos provento no lugar de desconto",
      "feedback": "A configuração não altera o cálculo da folha. Adiantamento de férias (980) geralmente não se configura, para evitar duplicidade.",
      "reacao": "Só contabilidade. Ufa.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Melhor não mexer na configuração agora, para não arriscar o cálculo da folha",
      "feedback": "Sem configurar, a folha não integra.",
      "reacao": "Não mexo...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Muda sim: qualquer alteração nessa configuração recalcula a folha do mês, então cuidado com os valores",
      "feedback": "Informação errada que trava o tópico.",
      "reacao": "Que medo!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 2,
    "tag": "Analítica ou sintética",
    "fala": "Configuro a integração analítica ou sintética?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Configurar integração · analítica x sintética",
    "evidencia": "Ficha: Integração contábil da folha (visto em 264)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Analítica dá mais trabalho para montar e é bem mais fácil de conferir. Sintética é o contrário",
      "feedback": "A escolha impacta a conferência do contador todo mês.",
      "reacao": "Analítica, então.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Tanto faz: as duas levam exatamente os mesmos valores para a contabilidade no fim do mês",
      "feedback": "A escolha muda a conferência de todo mês.",
      "reacao": "Tanto faz...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Sintética sempre, porque é mais rápida de montar e o balancete fica mais limpo",
      "feedback": "Rápido de montar, difícil de conferir.",
      "reacao": "Sintética!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 6,
    "tag": "Provisão",
    "fala": "A provisão de férias não apareceu no balancete!",
    "pratica": "Ensino de conferências e validações",
    "caminho": "Folha: Processos > Provisão > integrar marcando \"Exportar provisão\"",
    "evidencia": "Ficha: Integração de provisão (visto em 78)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Calculamos a provisão antes e integramos marcando \"Exportar provisão\". Só integra com o período apurado",
      "feedback": "Sem cálculo e sem a marcação, a provisão não chega ao contábil.",
      "reacao": "Agora apareceu!",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Lanço a provisão de férias à mão no contábil, com o valor do relatório",
      "feedback": "Perde a integração.",
      "reacao": "À mão...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "A provisão de férias não integra com a contabilidade, ela é sempre lançada manualmente pelo contador no fim do mês",
      "feedback": "Integra, sim, marcando \"Exportar provisão\".",
      "reacao": "Sempre manual, então.",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 8,
    "tag": "Parâmetros da escrita",
    "fala": "As notas pararam de integrar com a contabilidade!",
    "pratica": "Resolução de problemas técnicos em tempo real",
    "caminho": "Controle > Parâmetros > aba Escrita Fiscal > \"Gera lançamentos\" > regerar o período",
    "evidencia": "Ficha: Configuração de integração fiscal contábil (visto em 666)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Conferimos o parâmetro \"Gera lançamentos\" e regeramos o período completo",
      "feedback": "Notas não integram quando o parâmetro está desmarcado.",
      "reacao": "Era o parâmetro!",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Lançamos as notas do mês à mão na contabilidade para não atrasar o fechamento",
      "feedback": "Trata o sintoma.",
      "reacao": "À mão...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Reimportamos todas as notas do mês, que a integração volta a funcionar",
      "feedback": "Não resolve: o parâmetro continua desmarcado.",
      "reacao": "Reimportei!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 9,
    "tag": "Clientes e fornecedores",
    "fala": "No acumulador, a conta débito ficou em branco. É erro?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Fiscal: Controle > Parâmetros > aba Contabilidade · conta em branco cria conta por cliente/fornecedor",
    "evidencia": "Ficha: Configuração de integração fiscal contábil (visto em 666)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: em branco, cria uma conta por cliente ou fornecedor. Preenchida, usa uma conta genérica",
      "feedback": "A escolha define se cada cliente/fornecedor tem conta própria.",
      "reacao": "Em branco é analítico. Entendi.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Preencho com uma conta qualquer de fornecedores, só para o campo não ficar vazio no acumulador",
      "feedback": "Muda o comportamento sem querer.",
      "reacao": "Preenchi.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "É erro: preencha com a conta 10000, que é a conta padrão de fornecedores para todas as notas",
      "feedback": "Os códigos 10000 a 10999 são criados automaticamente pelo Fiscal.",
      "reacao": "Preenchido!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 10,
    "tag": "Históricos da escrita",
    "fala": "Configurei os históricos na matriz. Na filial vem igual?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Fiscal: Arquivos > Configuração de históricos · botão Replicar",
    "evidencia": "Ficha: Configuração de integração fiscal contábil (visto em 666)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não replica sozinho: usamos o Replicar dos históricos e copiamos as vigências dos acumuladores",
      "feedback": "A configuração não replica automaticamente.",
      "reacao": "Replicar, anotado.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Refazemos todos os históricos e vigências na filial, um por um, copiando da matriz",
      "feedback": "Funciona, mas o Replicar faz isso.",
      "reacao": "Tudo de novo...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Vem igual automaticamente, porque a filial usa a mesma configuração cadastrada na matriz",
      "feedback": "Não vem: a filial fica sem configuração.",
      "reacao": "Ótimo!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 11,
    "tag": "Acumuladores",
    "fala": "Qual conta vale: a do acumulador ou a da importação, na aba Produtos?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Fiscal: Arquivos > Acumuladores > guia Contabilidade",
    "evidencia": "Ficha: Configuração de integração fiscal contábil (visto em 666)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "A integração usa a conta do acumulador. A conta da aba Produtos serve só para o SPED Fiscal",
      "feedback": "Confundir as duas é causa comum de lançamento na conta errada.",
      "reacao": "Do acumulador. Claro.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "As duas valem: o sistema escolhe sozinho a mais específica na hora da integração",
      "feedback": "Só a do acumulador vai para a contabilidade.",
      "reacao": "As duas...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Vale a conta da importação, na aba Produtos, porque é a configuração mais específica de cada item",
      "feedback": "Errado: a da importação é para o SPED Fiscal.",
      "reacao": "Da importação!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 15,
    "tag": "Baixas",
    "fala": "Vou baixar as parcelas no fiscal e o contador também baixa pelo extrato. Pode?",
    "pratica": "Antecipação de armadilhas e erros comuns",
    "caminho": "Fiscal: Movimentos > Baixas · um único lugar de baixa",
    "evidencia": "Ficha: Baixa manual de impostos (visto em 189)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não: combinamos um lugar só. Baixar no fiscal e no contábil pelo extrato duplica sem aviso",
      "feedback": "Baixa duplicada não gera alerta: só aparece no balancete.",
      "reacao": "Vou combinar.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Baixamos nos dois lugares e conferimos o balancete no fim do mês para ver se ficou tudo certo",
      "feedback": "A conferência mostra, mas o retrabalho já aconteceu.",
      "reacao": "Depois...",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Pode: baixar nos dois lugares dá mais controle sobre o que foi pago",
      "feedback": "Duplica na contabilidade.",
      "reacao": "Ótimo!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   },
   {
    "tipo": "duvida",
    "n": 17,
    "tag": "Regerar lançamentos",
    "fala": "Se eu regerar os lançamentos, duplica?",
    "pratica": "Explicação do porquê das configurações",
    "caminho": "Fiscal: Utilitários > Regerar > Lançamentos contábeis > Regerar + Gravar",
    "evidencia": "Ficha: Regeração de lançamentos contábeis (visto em 412)",
    "pergunta": "O que você responde?",
    "humorInicial": "confusa",
    "opcoes": [
     {
      "nivel": "bom",
      "texto": "Não duplica, sobrescreve. Se houver ajuste manual, marcamos \"não regerar alterados manualmente\"",
      "feedback": "Período fechado não regera: abrir, regerar, gravar e fechar de novo.",
      "reacao": "Sobrescreve. Ufa.",
      "efeitos": {
       "conf": 6,
       "ent": 10,
       "tempo": 1
      },
      "humor": "feliz"
     },
     {
      "nivel": "ok",
      "texto": "Excluo todos os lançamentos do período antes de regerar, para garantir que não fique nada duplicado",
      "feedback": "Desnecessário: a regeração sobrescreve.",
      "reacao": "Excluí antes.",
      "efeitos": {
       "conf": -2,
       "ent": 3,
       "tempo": 4
      },
      "humor": "neutra"
     },
     {
      "nivel": "armadilha",
      "texto": "Duplica, por isso o melhor é nunca regerar depois que os lançamentos já foram integrados",
      "feedback": "Informação errada que impede corrigir a integração.",
      "reacao": "Nunca mais!",
      "efeitos": {
       "conf": -6,
       "ent": -10,
       "tempo": 2
      },
      "humor": "confusa"
     }
    ]
   }
  ]
 }
};
