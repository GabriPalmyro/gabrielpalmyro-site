// MedRunner legal pages: privacy policy and terms of use, PT-BR only.
// Source text: the vault note 01-Projects/app-estudo-medicina/research/politica-privacidade-medrunner.md
// (approved by Gabriel). Section bodies are trusted HTML. No em or en dashes
// (the build fails on them). When anything below changes, update EFFECTIVE.
// Fixed URLs: the Play listing and the app link to them.

export const EFFECTIVE = { iso: '2026-12-01', pt: '1 de dezembro de 2026' };
export const PRIVACY_PATH = '/medrunner/privacidade';
export const TERMS_PATH = '/medrunner/termos';

export const medrunnerLegal = {
  privacy: {
    path: PRIVACY_PATH,
    title: 'Política de privacidade',
    desc: 'Como o MedRunner, app de estudo de medicina para Android, trata dados: o que coleta, para quê, quem recebe, por quanto tempo e como pedir exclusão.',
    related: `Veja também os <a href="${TERMS_PATH}">Termos de uso</a>.`,
    doc: {
 "h1": "Política de privacidade",
 "lead": "Quais dados o MedRunner usa, para quê, quem os recebe e quais escolhas você tem.",
 "sections": [
  {
   "id": "quem-somos",
   "h": "Quem somos",
   "html": "\n<p>O MedRunner é um jogo de corrida com questões de medicina para Android (identificador do app <span class=\"mono\" translate=\"no\">com.myroapps.medrunner</span>). Ele é publicado pela <span translate=\"no\">GABRIEL PALMYRO MARTINS DESENVOLVIMENTO DE SOFTWARE LTDA</span>, empresa brasileira inscrita no CNPJ sob o nº <span class=\"num\">50.257.343/0001-04</span>, com sede em São Paulo. Nesta política, \"nós\" e \"nosso\" se referem a essa empresa, que é a controladora dos dados pessoais descritos aqui.</p>\n<p>Para qualquer assunto de privacidade, escreva para <a href=\"mailto:apps@gabrielpalmyro.com\" translate=\"no\">apps@gabrielpalmyro.com</a>.</p>"
  },
  {
   "id": "o-medrunner-e-apoio-de-estudo",
   "h": "O MedRunner é apoio de estudo",
   "html": "\n<p>O MedRunner ajuda estudantes de medicina a estudar. Não é dispositivo médico, não dá orientação médica e não serve para diagnosticar, tratar ou prevenir nenhuma condição de saúde. Errar uma questão de cardiologia mede o seu estudo, não a sua saúde: o app não pede nem guarda dados de saúde sobre você. Em caso de dúvida sobre saúde, procure um profissional.</p>"
  },
  {
   "id": "em-resumo",
   "h": "Em resumo",
   "html": "\n<ul>\n<li>Não há cadastro com nome, e-mail ou telefone, nem chat, nem nada para você escrever ou enviar a outras pessoas.</li>\n<li>O app cria uma conta anônima, com um ID aleatório. Ele identifica a instalação, não você.</li>\n<li>Seu progresso e suas respostas do início ficam no aparelho e, para você não perder o avanço, numa cópia na nuvem ligada a esse ID.</li>\n<li>Medimos o uso do app com o Google Firebase Analytics. Você pode desligar isso em Ajustes, na chave \"Enviar dados de uso\".</li>\n<li>Não há anúncios, não usamos o ID de publicidade e não vendemos nem compartilhamos seus dados para publicidade.</li>\n<li>A assinatura é paga pelo Google Play. Nunca vemos os dados do seu cartão.</li>\n<li>O app é para maiores de 16 anos.</li>\n</ul>"
  },
  {
   "id": "quais-dados-usamos-e-para-que",
   "h": "Quais dados usamos e para quê",
   "html": "\n<ul>\n<li><strong>ID anônimo da conta (Firebase Authentication).</strong> Criado na primeira abertura, sem nome nem e-mail. Serve para guardar seu progresso e ligar sua assinatura a você. Finalidade: funcionamento do app.</li>\n<li><strong>Play Games, se você tocar em \"Salvar progresso\".</strong> Liga o seu perfil de jogos do Google a esse ID, para recuperar o progresso em outro aparelho ou depois de reinstalar. Recebemos o ID do jogador, não o seu nome nem o seu e-mail. É opcional.</li>\n<li><strong>Progresso e preferências.</strong> Matérias, acertos e erros por matéria, sequências, moedas e itens, configurações, meta e horário de lembrete. Ficam no aparelho e numa cópia na nuvem (Firebase Firestore, em servidor em São Paulo). Finalidade: funcionamento do app e continuidade do seu estudo.</li>\n<li><strong>Respostas do início do app.</strong> Período do curso, matérias que você marcou, objetivo, dificuldade, jeito de estudar, meta, se tem prova e a faixa de dias até ela (por exemplo, \"8 a 30 dias\"), e se quer lembrete. Nunca enviamos a data exata da prova, nem apelido, nem texto livre. Finalidade: montar seu plano de estudo e entender como melhorar o app.</li>\n<li><strong>Uso do app (Firebase Analytics).</strong> Telas vistas, eventos como \"terminou uma corrida\" ou \"viu a oferta\", um ID da instalação, modelo do aparelho, versão do Android, idioma e uma localização aproximada (cidade ou região) que o Google deduz do endereço IP. Finalidade: análise e melhoria do app. Você pode desligar em Ajustes, \"Enviar dados de uso\".</li>\n<li><strong>Falhas (Firebase Crashlytics).</strong> Relatórios quando o app fecha sozinho: modelo do aparelho, versão do Android, estado do app no momento do erro e o ID da instalação. Finalidade: corrigir problemas.</li>\n<li><strong>Assinatura.</strong> O pagamento é feito e guardado pelo Google Play. A Superwall, que monta e mostra a tela da assinatura, recebe o ID anônimo da conta, o estado da assinatura e eventos da tela (por exemplo, \"viu\", \"fechou\", \"assinou\"). Finalidade: oferecer, cobrar, restaurar e dar suporte à assinatura.</li>\n<li><strong>Lembretes.</strong> São notificações geradas no próprio aparelho, no horário que você escolher. Você pode desligar nas configurações do Android. Nada disso sai do aparelho.</li>\n</ul>\n<p><strong>O que não coletamos:</strong> nome, e-mail, telefone, contatos, fotos, localização precisa, ID de publicidade e dados de saúde.</p>"
  },
  {
   "id": "quem-recebe-dados",
   "h": "Quem recebe dados",
   "html": "\n<p>Os prestadores abaixo tratam dados em nome da nossa empresa, só para o que descrevemos aqui. Não vendemos dados e não os compartilhamos para publicidade.</p>\n<ul>\n<li><strong>Google (Firebase Authentication, Firestore, Analytics e Crashlytics).</strong> <a href=\"https://firebase.google.com/support/privacy\" rel=\"noopener\">Política do Firebase</a> e <a href=\"https://policies.google.com/privacy?hl=pt-BR\" rel=\"noopener\">Política de Privacidade do Google</a>.</li>\n<li><strong>Google Play.</strong> Processa a compra e a cobrança da assinatura e o seu perfil de jogos. <a href=\"https://play.google.com/intl/pt-BR/about/play-terms/\" rel=\"noopener\">Termos do Google Play</a>.</li>\n<li><strong>Superwall.</strong> Monta e mostra a tela da assinatura. <a href=\"https://superwall.com/privacy\" rel=\"noopener\">Política da Superwall</a>.</li>\n</ul>\n<p>Também podemos informar dados a autoridades, quando a lei exigir.</p>"
  },
  {
   "id": "por-que-usamos-os-dados-e-com-que-base-legal",
   "h": "Por que usamos os dados, e com que base legal",
   "html": "\n<p>Pela LGPD (Lei nº 13.709/2018), cada uso de dados pessoais precisa de uma base legal. As nossas são:</p>\n<ul>\n<li><strong>Funcionamento do app, progresso e assinatura:</strong> execução do contrato com você (artigo 7º, V) e, para registros fiscais e contábeis das compras, cumprimento de obrigação legal.</li>\n<li><strong>Análise de uso e relatórios de falhas:</strong> nosso legítimo interesse em manter e melhorar o app (artigo 7º, IX), com dados ligados a um ID aleatório, sem nome. Limitamos os dados ao necessário e você pode desligar a análise em Ajustes ou se opor por e-mail.</li>\n<li><strong>Play Games e lembretes:</strong> seu consentimento, que você dá ao tocar em \"Salvar progresso\" ou ao permitir notificações, e pode retirar quando quiser.</li>\n</ul>"
  },
  {
   "id": "suas-escolhas",
   "h": "Suas escolhas",
   "html": "\n<ul>\n<li><strong>Enviar dados de uso.</strong> Em Ajustes, a chave desliga o envio da análise de uso.</li>\n<li><strong>Relatórios de falhas.</strong> Para se opor, escreva para nós: apagamos o que estiver ligado à sua instalação.</li>\n<li><strong>Notificações.</strong> Desligue nas configurações do Android, quando quiser.</li>\n<li><strong>Play Games.</strong> Você usa só se tocar em \"Salvar progresso\". Pode desfazer o vínculo nas configurações do Google Play Games.</li>\n<li><strong>Apagar seus dados.</strong> Peça por e-mail (veja \"Seus direitos\"). Desinstalar o app apaga o que ele guardou no aparelho, mas não a cópia na nuvem: para essa, peça a exclusão.</li>\n</ul>\n<p>Você não precisa nos dar nenhum dado pessoal para estudar no app.</p>"
  },
  {
   "id": "seus-direitos",
   "h": "Seus direitos",
   "html": "\n<p>Pelo artigo 18 da LGPD, você pode nos pedir:</p>\n<ul>\n<li>confirmação de que tratamos dados sobre você e acesso a eles;</li>\n<li>correção de dados incompletos, inexatos ou desatualizados;</li>\n<li>anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desacordo com a lei;</li>\n<li>portabilidade dos dados;</li>\n<li>eliminação dos dados tratados com o seu consentimento;</li>\n<li>informação sobre com quem compartilhamos dados;</li>\n<li>informação sobre a possibilidade de não dar consentimento e suas consequências;</li>\n<li>revogação do consentimento.</li>\n</ul>\n<p>Você também pode se opor a um tratamento baseado em legítimo interesse e peticionar à <a href=\"https://www.gov.br/anpd/pt-br\" rel=\"noopener\">Autoridade Nacional de Proteção de Dados (ANPD)</a>.</p>\n<p><strong>Como fazer um pedido, inclusive de exclusão.</strong> Escreva para <a href=\"mailto:apps@gabrielpalmyro.com\" translate=\"no\">apps@gabrielpalmyro.com</a>, do e-mail que preferir, dizendo o que quer. Como não há conta com e-mail, nós só achamos seus dados por um ID do app: informe o <strong>ID do usuário</strong>, que aparece em Ajustes, no fim da tela. Se você já desinstalou o app, conte o modelo do aparelho e mais ou menos quando o usou, e, se assinou, o número do pedido do recibo do Google Play. Quando acharmos os dados, apagamos ou exportamos o que está ligado a esse ID (progresso, análise, falhas, assinatura), exceto o que a lei nos obriga a guardar, como registros fiscais das compras. Se não conseguirmos ligar seu pedido a nenhum dado, avisamos você. Respondemos dentro dos prazos da lei.</p>"
  },
  {
   "id": "transferencia-internacional",
   "h": "Transferência internacional",
   "html": "\n<p>Estamos no Brasil, e os prestadores podem tratar dados nos Estados Unidos e em outros países. O Firebase Analytics, o Crashlytics e a Superwall tratam dados fora do Brasil. Pela LGPD (artigo 33, inciso II, alínea b), essa transferência se apoia nas cláusulas contratuais padrão dos termos de tratamento de dados do Google para o Firebase, e nas garantias contratuais da Superwall. Seu progresso na nuvem fica em servidor do Google em São Paulo.</p>"
  },
  {
   "id": "por-quanto-tempo-guardamos-os-dados",
   "h": "Por quanto tempo guardamos os dados",
   "html": "\n<ul>\n<li><strong>No aparelho:</strong> até você desinstalar o app ou limpar os dados dele.</li>\n<li><strong>Análise de uso (Firebase Analytics):</strong> 14 meses. Depois, o Google apaga.</li>\n<li><strong>Relatórios de falhas (Firebase Crashlytics):</strong> 90 dias.</li>\n<li><strong>Progresso na nuvem e conta anônima:</strong> até você pedir a exclusão.</li>\n<li><strong>Assinatura (Google Play e Superwall):</strong> pelo tempo necessário para entregar, restaurar e dar suporte à assinatura, e pelo prazo que as leis fiscais e contábeis exigirem.</li>\n<li><strong>Seus e-mails para nós:</strong> pelo tempo necessário para atender o pedido e manter registro de que o atendemos.</li>\n</ul>"
  },
  {
   "id": "seguranca",
   "h": "Segurança",
   "html": "\n<p>O app envia dados aos prestadores por conexões criptografadas (HTTPS). O acesso aos painéis deles é restrito a quem trabalha no MedRunner. Nenhum sistema é totalmente seguro: se um incidente puder afetar você, tomaremos as medidas que a lei exige, incluindo avisar a ANPD e você, quando for o caso.</p>"
  },
  {
   "id": "adolescentes",
   "h": "Adolescentes",
   "html": "\n<p>O MedRunner é para pessoas com 16 anos ou mais e não é direcionado a crianças nem a menores de 16 anos. Para adolescentes de 16 e 17 anos, tratamos os dados no melhor interesse deles (LGPD, artigo 14): coletamos só o necessário, não há anúncio, não fazemos perfil para publicidade, não há chat nem contato com outras pessoas, e a assinatura passa pelo Google Play, que tem controles para os pais. Menores de 18 anos devem assinar só com a permissão de um dos pais ou responsável. Se você acredita que uma criança menor de 16 anos usou o app, escreva para nós e apagaremos os dados que conseguirmos ligar a ela.</p>"
  },
  {
   "id": "encarregado-pelo-tratamento-de-dados",
   "h": "Encarregado pelo tratamento de dados",
   "html": "\n<p>O canal para falar sobre dados pessoais, previsto na LGPD (artigo 41), é <a href=\"mailto:apps@gabrielpalmyro.com\" translate=\"no\">apps@gabrielpalmyro.com</a>, atendido por Gabriel Palmyro, sócio da empresa.</p>"
  },
  {
   "id": "mudancas-nesta-politica",
   "h": "Mudanças nesta política",
   "html": "\n<p>Quando mudarmos esta política, publicaremos a nova versão nesta página com uma nova data de vigência. Se a mudança for relevante, como um novo prestador recebendo dados, também avisaremos no app antes de ela valer, e pediremos seu consentimento de novo quando a lei exigir.</p>"
  },
  {
   "id": "contato",
   "h": "Contato",
   "html": "\n<p>Dúvidas, pedidos ou reclamações: <a href=\"mailto:apps@gabrielpalmyro.com\" translate=\"no\">apps@gabrielpalmyro.com</a>. Este é também o nosso canal de atendimento aos titulares de dados. Ficamos em São Paulo, Brasil. Veja também os <a href=\"/medrunner/termos\">Termos de uso</a>.</p>"
  }
 ]
},
  },
  terms: {
    path: TERMS_PATH,
    title: 'Termos de uso',
    desc: 'Termos de uso do MedRunner, app de estudo de medicina para Android: licença, assinatura, reembolso pela loja, uso correto e lei aplicável.',
    related: `Veja também a <a href="${PRIVACY_PATH}">Política de privacidade</a>.`,
    doc: {
 "h1": "Termos de uso",
 "lead": "O acordo entre você e nós para o uso do MedRunner. Leia junto com a Política de privacidade.",
 "sections": [
  {
   "id": "quem-somos-e-aceitacao",
   "h": "Quem somos e aceitação",
   "html": "\n<p>O MedRunner é publicado pela <span translate=\"no\">GABRIEL PALMYRO MARTINS DESENVOLVIMENTO DE SOFTWARE LTDA</span>, empresa brasileira inscrita no CNPJ sob o nº <span class=\"num\">50.257.343/0001-04</span>, com sede em São Paulo (\"nós\"). Ao baixar, instalar ou usar o MedRunner, você concorda com estes termos. Se não concordar, não use o app.</p>\n<p>O app é para pessoas com 16 anos ou mais. Se você tem menos de 18 anos, use o app e assine só com a permissão de um dos pais ou responsável.</p>"
  },
  {
   "id": "apoio-de-estudo-nao-orientacao-medica",
   "h": "Apoio de estudo, não orientação médica",
   "html": "\n<p>O MedRunner é uma ferramenta de estudo. Não é dispositivo médico e não dá orientação médica. Nada no app serve para diagnosticar, tratar ou prevenir condição de saúde, nem substitui aula, livro, protocolo ou profissional. As questões e explicações são feitas por nós para estudo e podem ter erros ou ficar desatualizadas: confira nas fontes oficiais e nas diretrizes vigentes antes de aplicar qualquer coisa na prática. O MedRunner não tem vínculo com o Inep nem com as bancas das provas citadas, e não garante resultado em prova.</p>"
  },
  {
   "id": "sua-licenca",
   "h": "Sua licença",
   "html": "\n<p>Nós concedemos a você uma licença pessoal, limitada, não exclusiva, intransferível e revogável para baixar e usar o MedRunner em aparelhos que sejam seus ou que você controle, para o seu estudo e sem fins comerciais. A loja de onde você baixou o app tem regras próprias, que também valem: os <a href=\"https://play.google.com/intl/pt-BR/about/play-terms/\" rel=\"noopener\">Termos de Serviço do Google Play</a>.</p>"
  },
  {
   "id": "assinatura",
   "h": "Assinatura",
   "html": "\n<ul>\n<li>O MedRunner é gratuito para baixar. Recursos extras, como corrida de erros sem limite, modo prova e raio-x por tópico, ficam numa assinatura paga, o MedRunner Premium.</li>\n<li>O preço, o período (mensal ou anual), a renovação automática e, quando houver, o teste grátis aparecem na tela da assinatura e na página do app no Google Play antes de você confirmar. Valem os valores que a loja mostra, com os impostos que ela aplicar.</li>\n<li>A assinatura renova sozinha no fim de cada período, até você cancelar. Se houver teste grátis, a cobrança começa quando ele acaba, a menos que você cancele antes.</li>\n<li><strong>Como cancelar:</strong> no Google Play, em Pagamentos e assinaturas, Assinaturas, MedRunner, Cancelar assinatura. Há também um link nas Configurações do app. Desinstalar o app não cancela a assinatura. Cancelar vale a partir do fim do período já pago.</li>\n<li><strong>Reembolso:</strong> o pagamento é processado pelo Google Play, então o pedido de reembolso é feito à loja e segue a <a href=\"https://support.google.com/googleplay/answer/2479637?hl=pt-BR\" rel=\"noopener\">política de reembolso do Google Play</a>. Se a loja não resolver, escreva para nós e vamos ver o que podemos fazer.</li>\n<li>Para recuperar uma assinatura em outro aparelho, use \"Restaurar compra\" no app, com a mesma conta do Google Play.</li>\n<li>Nada nestes termos limita os direitos que você tem pelo Código de Defesa do Consumidor, como o direito de arrependimento nos casos em que a lei o garante.</li>\n</ul>"
  },
  {
   "id": "moedas-e-itens-do-jogo",
   "h": "Moedas e itens do jogo",
   "html": "\n<p>Moedas e outros itens do jogo são virtuais. Você recebe uma licença para usá-los no MedRunner; eles não são sua propriedade, não têm valor em dinheiro e não podem ser trocados por dinheiro nem transferidos para outra pessoa. Podemos ajustar a economia do jogo para mantê-lo justo, sem retirar o que você já conquistou, exceto para corrigir um erro ou desfazer o que foi obtido com trapaça.</p>"
  },
  {
   "id": "uso-correto",
   "h": "Uso correto",
   "html": "\n<p>Você concorda em não:</p>\n<ul>\n<li>trapacear, usar bots ou explorar falhas, nem editar os dados do app para ganhar o que não conquistou;</li>\n<li>descompilar, fazer engenharia reversa ou modificar o app, exceto quando a lei permitir mesmo com esta restrição;</li>\n<li>copiar, vender ou publicar o conteúdo do app (questões, explicações, textos e imagens) fora do uso pessoal;</li>\n<li>usar o app para algo ilegal ou de um jeito que prejudique o app, outras pessoas ou nossos parceiros.</li>\n</ul>\n<p>Se você descumprir essas regras, sua licença termina e podemos remover o que foi obtido dessa forma.</p>"
  },
  {
   "id": "nosso-conteudo",
   "h": "Nosso conteúdo",
   "html": "\n<p>O software, as questões, as explicações, os gráficos, os sons, o nome e o logo do MedRunner que criamos são nossos e protegidos pelas leis de propriedade intelectual. Estes termos não dão a você nenhum direito sobre eles além da licença acima. Se você nos mandar ideias ou sugestões, podemos usá-las livremente, sem nenhuma obrigação com você.</p>"
  },
  {
   "id": "privacidade",
   "h": "Privacidade",
   "html": "\n<p>A <a href=\"/medrunner/privacidade\">Política de privacidade</a> explica quais dados o app usa e quais escolhas você tem.</p>"
  },
  {
   "id": "mudancas-no-app-e-disponibilidade",
   "h": "Mudanças no app e disponibilidade",
   "html": "\n<p>Podemos atualizar o MedRunner, mudar ou remover funções, matérias ou itens, ou deixar de oferecer o app. Algumas atualizações podem ser necessárias para continuar usando. Quando for razoável, avisaremos antes de deixar de oferecer o app. Se você tiver uma assinatura paga, o que a lei do consumidor garante continua valendo.</p>"
  },
  {
   "id": "sem-garantias",
   "h": "Sem garantias",
   "html": "\n<p>Trabalhamos para que o MedRunner seja útil e confiável, mas ele é oferecido \"no estado em que se encontra\" e \"conforme disponível\". Na medida permitida pela lei, não garantimos que ele funcione sem interrupções ou erros, que o conteúdo esteja sempre correto e atualizado, nem que seu progresso nunca se perca. Isso não afeta as garantias que a lei do consumidor dá a você e que não podem ser afastadas.</p>"
  },
  {
   "id": "limitacao-de-responsabilidade",
   "h": "Limitação de responsabilidade",
   "html": "\n<p>Na medida permitida pela lei, não respondemos por perdas indiretas ou consequentes, nem por decisões tomadas com base no conteúdo do app. Nossa responsabilidade total com você por qualquer reclamação ligada ao app fica limitada ao valor que você pagou em assinaturas nos 12 meses anteriores à reclamação. Nada nestes termos limita a responsabilidade que a lei não permite limitar, como em caso de dolo ou culpa grave, nem os direitos que o consumidor tem por lei.</p>"
  },
  {
   "id": "encerramento",
   "h": "Encerramento",
   "html": "\n<p>Você pode parar quando quiser, desinstalando o app e cancelando a assinatura, se houver. Sua licença termina automaticamente se você descumprir estes termos. As cláusulas que, pela natureza, devem continuar valendo, como as de conteúdo, garantias, responsabilidade e lei aplicável, continuam depois disso.</p>"
  },
  {
   "id": "mudancas-nestes-termos",
   "h": "Mudanças nestes termos",
   "html": "\n<p>Podemos atualizar estes termos, por exemplo quando o app ou a lei mudar. Publicaremos a nova versão nesta página com uma nova data de vigência e, antes que mudanças relevantes passem a valer, avisaremos no app. Se você continuar usando o app depois da mudança, os novos termos se aplicam; se não concordar, pare de usar o app.</p>"
  },
  {
   "id": "lei-aplicavel-e-foro",
   "h": "Lei aplicável e foro",
   "html": "\n<p>Estes termos são regidos pelas leis do Brasil. Fica eleito o foro da Comarca de São Paulo, Estado de São Paulo, para resolver disputas. Se você é consumidor, isso não tira a proteção das leis obrigatórias nem o seu direito de entrar com uma ação no foro do seu domicílio quando a lei garantir esse direito.</p>"
  },
  {
   "id": "disposicoes-gerais",
   "h": "Disposições gerais",
   "html": "\n<p>Se alguma parte destes termos for considerada inválida, o restante continua valendo. Se não exigirmos um direito imediatamente, não estamos abrindo mão dele. Estes termos, junto com as regras da loja mencionadas acima, formam todo o acordo entre você e nós sobre o app.</p>"
  },
  {
   "id": "contato",
   "h": "Contato",
   "html": "\n<p>Dúvidas sobre estes termos: <a href=\"mailto:apps@gabrielpalmyro.com\" translate=\"no\">apps@gabrielpalmyro.com</a>. Ficamos em São Paulo, Brasil.</p>"
  }
 ]
},
  },
};
