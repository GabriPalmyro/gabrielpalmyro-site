// MedRunner legal pages: privacy policy and terms of use, PT-BR only.
// Source text: the vault note 01-Projects/app-estudo-medicina/research/politica-privacidade-medrunner.md
// (approved by Gabriel). Section bodies are trusted HTML. No em or en dashes
// (the build fails on them). When anything below changes, update EFFECTIVE.
// Fixed URLs: the Play listing and the app link to them.

export const EFFECTIVE = { iso: '2026-12-18', pt: '18 de dezembro de 2026' };
export const PRIVACY_PATH = '/medrunner/privacidade';
export const TERMS_PATH = '/medrunner/termos';

export const medrunnerLegal = {
  privacy: {
    path: PRIVACY_PATH,
    title: 'Política de privacidade',
    desc: 'Como o MedRunner, app de estudo de medicina para Android e iPhone, trata dados: o que coleta, para quê, quem recebe, por quanto tempo e como pedir exclusão.',
    related: `Veja também os <a href="${TERMS_PATH}">Termos de uso</a>.`,
    doc: {
 "h1": "Política de privacidade",
 "lead": "Quais dados o MedRunner usa, para quê, quem os recebe e quais escolhas você tem.",
 "sections": [
  {
   "id": "quem-somos",
   "h": "Quem somos",
   "html": "\n<p>O MedRunner é um jogo de corrida com questões de medicina para Android e iPhone (no Android, o identificador do app é <span class=\"mono\" translate=\"no\">com.myroapps.medrunner</span>). Ele é publicado pela <span translate=\"no\">GABRIEL PALMYRO MARTINS DESENVOLVIMENTO DE SOFTWARE LTDA</span>, empresa brasileira inscrita no CNPJ sob o nº <span class=\"num\">50.257.343/0001-04</span>, com sede em São Paulo. Nesta política, \"nós\" e \"nosso\" se referem a essa empresa, que é a controladora dos dados pessoais descritos aqui.</p>\n<p>Para qualquer assunto de privacidade, escreva para <a href=\"mailto:apps@gabrielpalmyro.com\" translate=\"no\">apps@gabrielpalmyro.com</a>.</p>"
  },
  {
   "id": "o-medrunner-e-apoio-de-estudo",
   "h": "O MedRunner é apoio de estudo",
   "html": "\n<p>O MedRunner ajuda estudantes de medicina a estudar. Não é dispositivo médico, não dá orientação médica e não serve para diagnosticar, tratar ou prevenir nenhuma condição de saúde. Errar uma questão de cardiologia mede o seu estudo, não a sua saúde: o app não pede nem guarda dados de saúde sobre você. Em caso de dúvida sobre saúde, procure um profissional.</p>"
  },
  {
   "id": "em-resumo",
   "h": "Em resumo",
   "html": "\n<ul>\n<li>Não há cadastro com nome, e-mail ou telefone, nem chat, nem texto livre para você enviar a outras pessoas.</li>\n<li>O app cria uma conta anônima, com um ID aleatório. Ele identifica a instalação, não você.</li>\n<li>Seu progresso, suas respostas do início e o material que você colar ficam só no aparelho.</li>\n<li>Se você entrar na liga, o app envia ao nosso servidor um apelido, sua divisão e seus acertos. Outros jogadores da mesma sala veem seu apelido, seus acertos, sua posição e sua divisão.</li>\n<li>Medimos o uso do app com o Google Firebase Analytics e as falhas com o Firebase Crashlytics, ligados a esse ID aleatório.</li>\n<li>Quem não assina vê anúncios do Google AdMob, que usam o ID de publicidade do aparelho. Os anúncios podem ser personalizados, e você desliga isso em Ajustes, em Anúncios. No iPhone, só são personalizados se você permitir o rastreamento no aviso da Apple. Quem assina não vê anúncios.</li>\n<li>A assinatura é paga pela loja do seu aparelho, o Google Play ou a App Store. Nunca vemos os dados do seu cartão.</li>\n<li>O app é para maiores de 16 anos.</li>\n</ul>"
  },
  {
   "id": "quais-dados-usamos-e-para-que",
   "h": "Quais dados usamos e para quê",
   "html": "\n<ul>\n<li><strong>ID anônimo da conta (Firebase Authentication).</strong> Criado na primeira abertura, sem nome nem e-mail. Serve para ligar sua assinatura e sua participação na liga a você e para identificar a instalação na análise de uso. Finalidade: funcionamento do app.</li>\n<li><strong>Progresso, apelido e preferências.</strong> Matérias, acertos e erros, sequências, moedas e itens, meta e horário do lembrete, e o material que você colar em \"Seu material\". Ficam no aparelho e não são enviados, salvo o que a liga usa (veja o próximo item). Desinstalar o app apaga o que está no aparelho.</li>\n<li><strong>Liga semanal (Firebase Firestore, servidor em São Paulo).</strong> Se você entrar na liga, enviamos e guardamos: um apelido, sua divisão, a sala da semana, seus acertos por pergunta e por dia, o placar, o identificador e a hora de cada corrida (sem o texto das perguntas) e a hora da última corrida. Finalidade: montar o ranking e a divisão. Outros jogadores da sala veem apelido, acertos, posição e divisão. Não há chat nem campo de texto livre.</li>\n<li><strong>Respostas do início do app.</strong> Período do curso, matérias que você marcou, matéria e faixa de dias até a prova (por exemplo, \"8 a 30 dias\"), objetivo, dificuldade, jeito de estudar, meta e se aceitou lembrete. Elas seguem como eventos de análise, ligadas ao ID aleatório. Nunca enviamos a data exata da prova, o apelido nem o texto do seu material (só contagens, como quantas perguntas foram criadas). Finalidade: montar seu plano de estudo e entender como melhorar o app.</li>\n<li><strong>Uso do app (Firebase Analytics).</strong> Telas vistas, eventos como \"terminou uma corrida\", \"salvou no Caderno\" ou \"viu a oferta\", um ID da instalação, modelo do aparelho, versão do sistema (Android ou iOS), idioma e uma localização aproximada (cidade ou região) que o Google deduz do endereço IP. Finalidade: análise e melhoria do app. Vem ligado, e você desliga em Ajustes, em Dados, \"Enviar dados de uso\". Não usamos esses dados para personalizar anúncios.</li>\n<li><strong>Falhas (Firebase Crashlytics).</strong> Relatórios quando o app fecha sozinho: modelo do aparelho, versão do sistema (Android ou iOS), estado do app no momento do erro e o ID da instalação. Finalidade: corrigir problemas.</li>\n<li><strong>Anúncios (Google AdMob).</strong> Para quem não assina, o app mostra anúncios entre as corridas e, se você escolher, um vídeo com recompensa. Na Europa e no Reino Unido, o Google pede seu consentimento antes. No iPhone, o app explica e o iOS pergunta se ele pode acompanhar sua atividade em outros apps (o aviso de rastreamento da Apple): se você recusar, o iOS não entrega o ID de publicidade e os anúncios continuam, sem personalização. Para os anúncios, o Google recebe o ID de publicidade do aparelho (no iPhone, só se você permitir o rastreamento), o endereço IP (que dá um país aproximado), identificadores do aparelho e do app, sua interação com o anúncio e dados de diagnóstico e desempenho. O app nunca envia ao Google o conteúdo das perguntas, seus erros nem seus dados de estudo. Finalidade: publicidade e sua medição, prevenção de fraude e análise.</li>\n<li><strong>Assinatura.</strong> O pagamento é feito e guardado pela loja do seu aparelho, o Google Play ou a App Store (Apple). O RevenueCat, que confere a compra e diz ao app se você é assinante, recebe um identificador de assinante (o ID anônimo da conta ou, se ele não existir, um ID aleatório gerado pelo próprio RevenueCat), o código da compra na loja, o histórico e o estado da assinatura, a hora da última abertura do app, o idioma e a moeda, além do endereço IP da conexão. Não recebe seu nome nem seu e-mail. A tela da assinatura é do próprio app. Finalidade: oferecer, cobrar, restaurar e dar suporte à assinatura.</li>\n<li><strong>Lembretes.</strong> São notificações geradas no próprio aparelho, no horário que você escolher, e agendadas de novo quando o aparelho reinicia. Você pode desligar nas configurações do aparelho. Nada disso sai do aparelho.</li>\n<li><strong>Compartilhar.</strong> Se você tocar em Compartilhar no fim da Dose do dia, o app entrega a imagem e o texto ao app que você escolher. Não recebemos nada disso.</li>\n</ul>\n<p><strong>O que não coletamos:</strong> nome, e-mail, telefone, contatos, fotos, localização precisa e dados de saúde.</p>"
  },
  {
   "id": "quem-recebe-dados",
   "h": "Quem recebe dados",
   "html": "\n<p>Os prestadores abaixo, os mesmos no Android e no iPhone, tratam dados em nome da nossa empresa, só para o que descrevemos aqui. Não vendemos dados. Para exibir anúncios, o Google AdMob recebe os dados descritos em \"Quais dados usamos e para quê\"; fora isso, não compartilhamos dados para publicidade.</p>\n<ul>\n<li><strong>Google (Firebase Authentication, Firestore, Analytics e Crashlytics).</strong> <a href=\"https://firebase.google.com/support/privacy\" rel=\"noopener\">Política do Firebase</a> e <a href=\"https://policies.google.com/privacy?hl=pt-BR\" rel=\"noopener\">Política de Privacidade do Google</a>.</li>\n<li><strong>Google AdMob.</strong> Exibe os anúncios e mede o resultado deles. <a href=\"https://policies.google.com/technologies/ads?hl=pt-BR\" rel=\"noopener\">Como o Google usa dados em anúncios</a>.</li>\n<li><strong>Google Play e App Store (Apple).</strong> Processam a compra e a cobrança da assinatura, cada um no seu sistema. <a href=\"https://play.google.com/intl/pt-BR/about/play-terms/\" rel=\"noopener\">Termos do Google Play</a> e <a href=\"https://www.apple.com/legal/privacy/br/\" rel=\"noopener\">Política de Privacidade da Apple</a>.</li>\n<li><strong>RevenueCat.</strong> Confere a compra e informa ao app se você é assinante. <a href=\"https://www.revenuecat.com/privacy\" rel=\"noopener\">Política do RevenueCat</a>.</li>\n<li><strong>Outros jogadores da liga.</strong> Veem o seu apelido, seus acertos, sua posição e sua divisão na sala da semana.</li>\n</ul>\n<p>Também podemos informar dados a autoridades, quando a lei exigir.</p>"
  },
  {
   "id": "por-que-usamos-os-dados-e-com-que-base-legal",
   "h": "Por que usamos os dados, e com que base legal",
   "html": "\n<p>Pela LGPD (Lei nº 13.709/2018), cada uso de dados pessoais precisa de uma base legal. As nossas são:</p>\n<ul>\n<li><strong>Funcionamento do app, liga e assinatura:</strong> execução do contrato com você (artigo 7º, V) e, para registros fiscais e contábeis das compras, cumprimento de obrigação legal. A liga só recebe seus dados quando você escolhe entrar nela.</li>\n<li><strong>Análise de uso e relatórios de falhas:</strong> nosso legítimo interesse em manter e melhorar o app (artigo 7º, IX), com dados ligados a um ID aleatório, sem nome. Limitamos os dados ao necessário, você pode desligar a análise de uso em Ajustes e pode se opor por e-mail.</li>\n<li><strong>Anúncios:</strong> nosso legítimo interesse em manter o app gratuito (artigo 7º, IX), com a opção de desligar a personalização em Ajustes e de redefinir ou apagar o ID de publicidade nas configurações do aparelho. No iPhone, a personalização só acontece com a sua permissão no aviso de rastreamento da Apple, que você muda quando quiser. Onde a lei local exige consentimento, como na Europa e no Reino Unido, usamos o consentimento pedido pelo Google, que você pode retirar quando quiser.</li>\n<li><strong>Lembretes:</strong> seu consentimento, que você dá ao permitir notificações e pode retirar quando quiser nas configurações do aparelho.</li>\n</ul>"
  },
  {
   "id": "suas-escolhas",
   "h": "Suas escolhas",
   "html": "\n<ul>\n<li><strong>Anúncios.</strong> Os anúncios podem ser personalizados. Para desligar, toque em Ajustes, Anúncios, \"Anúncios personalizados\": os anúncios continuam, mas sem personalização. No Android, você também pode redefinir ou apagar o ID de publicidade nas configurações do aparelho (Google, Anúncios). No iPhone, o app só personaliza os anúncios se você permitir o rastreamento no aviso da Apple. Para mudar depois, abra Ajustes do iPhone, Privacidade e Segurança, Rastreamento, e ligue ou desligue o MedRunner. A personalização precisa das duas coisas, a permissão da Apple e a chave \"Anúncios personalizados\" em Ajustes do app: desligar uma delas já tira a personalização. Na Europa e no Reino Unido, o Google pede seu consentimento e você pode mudá-lo depois. Quem assina não vê anúncios.</li>\n<li><strong>Liga.</strong> Você escolhe entrar e pode sair quando quiser. Ao sair, tiramos você da sala e zeramos os acertos da semana; sua divisão fica guardada para o caso de você voltar.</li>\n<li><strong>Análise de uso.</strong> Em Ajustes, em Dados, a chave \"Enviar dados de uso\" vem ligada. Desligada, o app para de enviar a análise do Firebase Analytics, inclusive as respostas do início. Ela não desliga os relatórios de falhas (Crashlytics) nem os anúncios.</li>\n<li><strong>Relatórios de falhas.</strong> Não há chave. Para se opor, escreva para nós (veja \"Seus direitos\"): paramos de tratar e apagamos o que conseguirmos ligar à sua instalação. Desinstalar o app interrompe o envio de novos dados.</li>\n<li><strong>Notificações.</strong> Desligue nas configurações do aparelho, quando quiser.</li>\n<li><strong>Compartilhar.</strong> Só acontece se você tocar no botão.</li>\n<li><strong>ID do aparelho.</strong> Em Ajustes, em Dados, o app mostra um código de 12 caracteres, criado no aparelho. Ele não é enviado a nós nem a ninguém; você pode copiá-lo e citá-lo no seu pedido, se quiser.</li>\n<li><strong>Apagar seus dados.</strong> Em Ajustes, em Dados, \"Apagar dados deste celular\" apaga do aparelho o progresso, o Caderno, o apelido e os lembretes. Se você entrou na liga, o app também pede ao servidor que tire você da liga, apague o que ele guarda e apague a conta anônima; sem internet, o app avisa e não apaga nada. A assinatura continua na loja. Isso não apaga a análise de uso nem os relatórios de falhas já enviados: para eles, peça por e-mail. Desinstalar o app apaga só o que está no aparelho.</li>\n</ul>\n<p>Você não precisa nos dar nenhum dado pessoal para estudar no app.</p>"
  },
  {
   "id": "seus-direitos",
   "h": "Seus direitos",
   "html": "\n<p>Pelo artigo 18 da LGPD, você pode nos pedir:</p>\n<ul>\n<li>confirmação de que tratamos dados sobre você e acesso a eles;</li>\n<li>correção de dados incompletos, inexatos ou desatualizados;</li>\n<li>anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desacordo com a lei;</li>\n<li>portabilidade dos dados;</li>\n<li>eliminação dos dados tratados com o seu consentimento;</li>\n<li>informação sobre com quem compartilhamos dados;</li>\n<li>informação sobre a possibilidade de não dar consentimento e suas consequências;</li>\n<li>revogação do consentimento.</li>\n</ul>\n<p>Você também pode se opor a um tratamento baseado em legítimo interesse e peticionar à <a href=\"https://www.gov.br/anpd/pt-br\" rel=\"noopener\">Autoridade Nacional de Proteção de Dados (ANPD)</a>.</p>\n<p><strong>Como fazer um pedido, inclusive de exclusão.</strong> Escreva para <a href=\"mailto:apps@gabrielpalmyro.com\" translate=\"no\">apps@gabrielpalmyro.com</a>, do e-mail que preferir, dizendo o que quer. Como não há conta com e-mail e o código \"ID do aparelho\" de Ajustes não é enviado a nós, ligamos seu pedido a seus dados por outras pistas: o apelido que aparece na liga, o modelo do aparelho, mais ou menos quando você usou o app e, se assinou, o número do pedido do recibo do Google Play ou da App Store. Quando acharmos os dados, apagamos ou exportamos o que está ligado a eles (liga, análise, falhas, assinatura, inclusive o registro no RevenueCat), exceto o que a lei nos obriga a guardar, como registros fiscais das compras. Os dados de anúncios ficam com o Google: para eles, use o controle de anúncios do seu aparelho. Se não conseguirmos ligar seu pedido a nenhum dado, avisamos você. Respondemos dentro dos prazos da lei.</p>"
  },
  {
   "id": "transferencia-internacional",
   "h": "Transferência internacional",
   "html": "\n<p>Estamos no Brasil, e os prestadores podem tratar dados nos Estados Unidos e em outros países. O Firebase Analytics, o Crashlytics, o AdMob e o RevenueCat (que guarda dados em servidores nos Estados Unidos) tratam dados fora do Brasil. Pela LGPD (artigo 33, inciso II, alínea b), essa transferência se apoia nas cláusulas contratuais padrão dos termos de tratamento de dados do Google para o Firebase e para os serviços de anúncios, e nas garantias contratuais do RevenueCat. Os dados da liga ficam em servidor do Google em São Paulo. Seu progresso, seu material e seus dados de estudo não saem do aparelho.</p>"
  },
  {
   "id": "por-quanto-tempo-guardamos-os-dados",
   "h": "Por quanto tempo guardamos os dados",
   "html": "\n<ul>\n<li><strong>No aparelho:</strong> até você desinstalar o app ou limpar os dados dele.</li>\n<li><strong>Liga, corridas e acertos por pergunta:</strong> 9 semanas.</li>\n<li><strong>Liga, resultado semanal e divisão:</strong> até você pedir a exclusão ou apagar os dados em Ajustes.</li>\n<li><strong>Análise de uso (Firebase Analytics):</strong> 14 meses. Depois, o Google apaga.</li>\n<li><strong>Relatórios de falhas (Firebase Crashlytics):</strong> 90 dias.</li>\n<li><strong>Anúncios (Google AdMob):</strong> pelos prazos do Google, que trata esses dados conforme a política dele.</li>\n<li><strong>Conta anônima (ID aleatório):</strong> até você pedir a exclusão ou apagar os dados em Ajustes.</li>\n<li><strong>Assinatura (Google Play, App Store e RevenueCat):</strong> pelo tempo necessário para entregar, restaurar e dar suporte à assinatura, e pelo prazo que as leis fiscais e contábeis exigirem. Pela política do RevenueCat, ele guarda os dados da nossa conta nele por até seis anos depois de ela acabar; apagamos o seu registro lá quando você pedir, salvo obrigação legal.</li>\n<li><strong>Seus e-mails para nós:</strong> pelo tempo necessário para atender o pedido e manter registro de que o atendemos.</li>\n</ul>"
  },
  {
   "id": "seguranca",
   "h": "Segurança",
   "html": "\n<p>O app envia dados aos prestadores por conexões criptografadas (HTTPS). O app não lê o banco de dados da liga diretamente: o acesso passa por funções do nosso servidor, e o acesso aos painéis dos prestadores é restrito a quem trabalha no MedRunner. Nenhum sistema é totalmente seguro: se um incidente puder afetar você, tomaremos as medidas que a lei exige, incluindo avisar a ANPD e você, quando for o caso.</p>"
  },
  {
   "id": "adolescentes",
   "h": "Adolescentes",
   "html": "\n<p>O MedRunner é para pessoas com 16 anos ou mais e não é direcionado a crianças nem a menores de 16 anos. O app não pergunta nem coleta a sua idade. Para adolescentes de 16 e 17 anos, tratamos os dados no melhor interesse deles (LGPD, artigo 14): coletamos só o necessário, não há chat nem texto livre, a liga mostra a outros jogadores só o apelido e o placar, e a assinatura passa pelo Google Play ou pela App Store, que têm controles para os pais. Menores de 18 anos devem assinar só com a permissão de um dos pais ou responsável. Se você acredita que uma criança menor de 16 anos usou o app, escreva para nós e apagaremos os dados que conseguirmos ligar a ela.</p>"
  },
  {
   "id": "encarregado-pelo-tratamento-de-dados",
   "h": "Encarregado pelo tratamento de dados",
   "html": "\n<p>O canal para falar sobre dados pessoais, previsto na LGPD (artigo 41), é <a href=\"mailto:apps@gabrielpalmyro.com\" translate=\"no\">apps@gabrielpalmyro.com</a>, atendido por Gabriel Palmyro, sócio da empresa.</p>"
  },
  {
   "id": "mudancas-nesta-politica",
   "h": "Mudanças nesta política",
   "html": "\n<p>Quando mudarmos esta política, publicaremos a nova versão nesta página com uma nova data de vigência. Se a mudança for relevante, como um novo prestador recebendo dados, também avisaremos no app antes de ela valer, e pediremos seu consentimento de novo quando a lei exigir.</p>\n<p>Estamos preparando uma função de turmas, que ainda não existe no app e hoje não coleta nenhum dado. Se ela chegar, atualizaremos esta política antes.</p>"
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
    desc: 'Termos de uso do MedRunner, app de estudo de medicina para Android e iPhone: licença, assinatura, reembolso pela loja, uso correto e lei aplicável.',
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
   "html": "\n<p>O MedRunner é uma ferramenta de estudo. Não é dispositivo médico e não dá orientação médica. Nada no app serve para diagnosticar, tratar ou prevenir condição de saúde, nem substitui aula, livro, protocolo ou profissional. As questões e explicações têm texto nosso. Parte foi adaptada de provas públicas brasileiras, como o Revalida, o Enamed e o Enade, e parte foi escrita a partir de livros de acesso aberto, diretrizes e artigos publicados. O conteúdo não passou por revisão médica e pode ter erros ou ficar desatualizado: confira nas fontes oficiais e nas diretrizes vigentes antes de aplicar qualquer coisa na prática. O MedRunner não tem vínculo com o Inep nem com as bancas das provas citadas, e não garante resultado em prova.</p>"
  },
  {
   "id": "sua-licenca",
   "h": "Sua licença",
   "html": "\n<p>Nós concedemos a você uma licença pessoal, limitada, não exclusiva, intransferível e revogável para baixar e usar o MedRunner em aparelhos que sejam seus ou que você controle, para o seu estudo e sem fins comerciais. A loja de onde você baixou o app tem regras próprias, que também valem: os <a href=\"https://play.google.com/intl/pt-BR/about/play-terms/\" rel=\"noopener\">Termos de Serviço do Google Play</a> ou, no iPhone, os <a href=\"https://www.apple.com/legal/internet-services/itunes/br/terms.html\" rel=\"noopener\">Termos e Condições dos Serviços de Mídia da Apple</a>.</p>"
  },
  {
   "id": "assinatura",
   "h": "Assinatura",
   "html": "\n<ul>\n<li>O MedRunner é gratuito para baixar. Todas as matérias, as corridas das trilhas e as explicações são grátis, com anúncios entre as corridas. O MedRunner Premium é uma assinatura paga que tira os anúncios, libera a corrida de erros sem limite e mostra em que tópicos você mais erra.</li>\n<li>O preço, o período (mensal ou anual), a renovação automática e, quando houver, o teste grátis aparecem na tela da assinatura e na página do app no Google Play ou na App Store antes de você confirmar. Valem os valores que a loja mostra, com os impostos que ela aplicar.</li>\n<li>A assinatura renova sozinha no fim de cada período, até você cancelar. Se houver teste grátis, a cobrança começa quando ele acaba, a menos que você cancele antes.</li>\n<li><strong>Como cancelar:</strong> no Google Play, em Pagamentos e assinaturas, Assinaturas, MedRunner, Cancelar assinatura. No iPhone, em Ajustes, toque no seu nome, depois em Assinaturas, MedRunner, Cancelar assinatura. Desinstalar o app não cancela a assinatura. Cancelar vale a partir do fim do período já pago.</li>\n<li><strong>Reembolso:</strong> o pagamento é processado pelo Google Play ou pela App Store, então o pedido de reembolso é feito à loja e segue a <a href=\"https://support.google.com/googleplay/answer/2479637?hl=pt-BR\" rel=\"noopener\">política de reembolso do Google Play</a> ou, no iPhone, a <a href=\"https://reportaproblem.apple.com\" rel=\"noopener\">página de reembolso da Apple</a>. Se a loja não resolver, escreva para nós e vamos ver o que podemos fazer.</li>\n<li>Para recuperar uma assinatura em outro aparelho, use \"Restaurar compra\" no app, com a mesma conta do Google Play ou, no iPhone, o mesmo Apple ID.</li>\n<li>Nada nestes termos limita os direitos que você tem pelo Código de Defesa do Consumidor, como o direito de arrependimento nos casos em que a lei o garante.</li>\n</ul>"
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
   "html": "\n<p>O software, as questões, as explicações, os gráficos, os sons, o nome e o logo do MedRunner que criamos são nossos e protegidos pelas leis de propriedade intelectual. As obras de terceiros usadas no app, como livros abertos sob a licença CC BY 4.0, continuam sob a licença de cada uma, com os créditos no app, em Ajustes, Fontes das questões. Estes termos não dão a você nenhum direito sobre eles além da licença acima. Se você nos mandar ideias ou sugestões, podemos usá-las livremente, sem nenhuma obrigação com você.</p>"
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
