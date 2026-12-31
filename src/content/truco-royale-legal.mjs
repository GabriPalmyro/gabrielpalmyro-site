// Truco Royale: privacy policy and support page, EN + PT-BR.
// URLs are fixed: both stores and the Google sign-in screen link to them.
// Every statement here was read in the code of the app and of the server
// (app main 6f6532f, server 7f359fe, 30 December 2026; the notices in app main
// 30e1369, server e72bd38 and the Firebase kits they lock; ads and purchase in app
// main 7422aa2; usage statistics, ideas and the shop in parts in app main e769100,
// server eced7b4). What AdMob collects comes from Google's own lists, the same ones
// behind the store forms: developers.google.com/admob/ios/privacy/data-disclosure
// and developers.google.com/admob/android/privacy/play-data-disclosure. When the
// game starts to keep or send something new, change the text and EFFECTIVE in the
// same step.
// Section bodies are trusted HTML. Copy rules: no em or en dashes (the build
// fails on them), short sentences, PT-BR written for players, not translated.

// Set to the day the pages go live.
export const EFFECTIVE = { iso: '2026-12-31', en: '31 December 2026', pt: '31 de dezembro de 2026' };

// What the game has switched on today. Turning one of these on adds its blocks to
// the four pages and drops the lines that say the game does not have it.
// ads: AdMob. shop: the one-time purchases, some of which remove the ads.
// measure: usage statistics at PostHog, on from the start, with a switch in Settings.
// opinions: "Sugestão ou problema", sent from inside the game.
// notices: phone notifications, from version 12 of the app on. Its words are true
// with the notices on or off in the server (PUSH), so it only follows the version.
export const LIVE = { ads: true, shop: true, notices: true, measure: true, opinions: true };

const PRIVACY = { en: '/truco-royale/privacy', pt: '/pt/truco-royale/privacidade' };
const SUPPORT = { en: '/truco-royale/support', pt: '/pt/truco-royale/suporte' };

const ext = (href, text) => `<a href="${href}" rel="noopener">${text}</a>`;

const LINKS = {
  hostinger: { en: 'https://www.hostinger.com/legal/privacy-policy', pt: 'https://www.hostinger.com/br/legal/politica-de-privacidade' },
  apple: { en: 'https://www.apple.com/legal/privacy/', pt: 'https://www.apple.com/legal/privacy/br/' },
  google: { en: 'https://policies.google.com/privacy', pt: 'https://policies.google.com/privacy?hl=pt-BR' },
  googleAds: { en: 'https://policies.google.com/technologies/partner-sites?hl=en', pt: 'https://policies.google.com/technologies/partner-sites?hl=pt-BR' },
  googleApi: 'https://developers.google.com/terms/api-services-user-data-policy',
  googleLinked: 'https://myaccount.google.com/linkedapps',
  firebase: 'https://firebase.google.com/support/privacy',
  appleAccount: 'https://account.apple.com',
  posthog: 'https://posthog.com/privacy',
  anpd: 'https://www.gov.br/anpd/pt-br',
  playRefund: { en: 'https://support.google.com/googleplay/answer/2479637', pt: 'https://support.google.com/googleplay/answer/2479637?hl=pt-BR' },
  appleRefund: 'https://reportaproblem.apple.com',
};

export function trucoRoyaleLegal(cfg, live = LIVE) {
  const co = cfg.company;
  const mail = (subject) => `<a href="mailto:${cfg.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}">${cfg.email}</a>`;
  const when = (on, html) => (on ? html : '');
  // "a, b and c", without the ones that are off.
  const list = (items, and) => items.filter(Boolean).join(', ').replace(/, ([^,]*)$/, ` ${and} $1`);

  // Google asks for this sentence, in these terms, of every app that uses its sign-in.
  const limited = {
    pt: `O uso que o Truco Royale faz das informações recebidas das APIs do Google segue a ${ext(LINKS.googleApi, 'Política de Dados do Usuário dos Serviços de API do Google')}, inclusive os requisitos de Uso Limitado.`,
    en: `Truco Royale's use of information received from Google APIs adheres to the ${ext(LINKS.googleApi, 'Google API Services User Data Policy')}, including the Limited Use requirements.`,
  };

  const privacy = {
    key: 'privacy',
    paths: PRIVACY,
    pt: {
      title: 'Política de privacidade do Truco Royale',
      desc: 'O que o jogo Truco Royale guarda, para quê, quem vê, por quanto tempo fica e como apagar a conta.',
      h1: 'Política de privacidade',
      lead: 'O que o Truco Royale guarda sobre você, para quê, quem vê e como apagar.',
      related: `Quer apagar a conta? <a href="${SUPPORT.pt}#apagar-conta">Veja como</a>. Precisa de ajuda? Veja a <a href="${SUPPORT.pt}">página de suporte</a>.`,
      sections: [
        { id: 'quem-somos', h: 'Quem somos', html: `
<p>O Truco Royale é um jogo de truco com cartas de poder para iPhone, iPad e Android. Quem faz o jogo e responde pelos seus dados é a ${co.legalName}, CNPJ ${co.cnpj}, de ${co.city}, Brasil.</p>
<p>Para qualquer assunto de privacidade, escreva para ${mail('Privacidade no Truco Royale')}.</p>` },

        { id: 'resumo', h: 'Em resumo', html: `
<ul>
<li>Dá para jogar sem dar e-mail, telefone ou senha.</li>
<li>Entrar com a Apple ou com o Google é opcional. Serve para sua conta voltar em outro celular.</li>
<li>Sua foto do Google só aparece se você escolher. Quem joga com você vê, até quem você não conhece.</li>
<li>Não vendemos seus dados${live.ads || live.measure ? '' : ' e não usamos ferramenta de outra empresa para acompanhar o que você faz no jogo'}.</li>
${when(live.ads, '<li>Os anúncios são do Google. Ele recebe dados do seu celular e vê o que você faz com o anúncio. Não mandamos junto seu nome nem suas partidas.</li>\n')}${when(live.measure, '<li>Contamos como o jogo é usado, sem nome e sem ligar à sua conta do jogo. Você pode desligar em Ajustes.</li>\n')}${when(live.opinions, '<li>Se você mandar uma sugestão ou um problema, guardamos o que você escreveu por até 180 dias.</li>\n')}${when(live.notices, '<li>O jogo só manda aviso para o seu celular se você aceitar.</li>\n')}${when(!live.ads && !live.shop, '<li>Hoje o jogo não tem anúncios nem compras.</li>\n')}<li>Você apaga a conta dentro do jogo, em Ajustes.</li>
</ul>` },

        { id: 'no-celular', h: 'O que fica só no seu celular', html: `
<p>${list(['Som', !live.notices && !live.measure && 'idioma', 'velocidade', 'a partida que você joga sem internet', live.opinions && 'a sugestão que você começou a escrever e ainda não enviou', 'os apelidos que você dá aos amigos'], 'e')} ficam no celular. Não mandamos nada disso para o servidor do jogo.${when(live.measure, ' Das partidas sem internet, contamos só o que está em <a href="#estatisticas">Estatísticas de uso</a>.')}</p>
<p>O jogo usa o sensor de movimento para inclinar as cartas na tela, e isso não sai do celular. Ele só lê o texto que você copiou quando você toca em "Colar", na tela de código. Só o código da sala vai para o servidor.</p>
<p>Se o backup do seu celular estiver ligado, a Apple ou o Google podem guardar uma cópia ${list(['do seu progresso', 'do seu nome no jogo', 'dos apelidos', live.notices && 'dos dados dos avisos', live.shop && 'do registro das compras'], 'e')}, junto com o resto do aparelho. A chave da sua conta do jogo não vai nessa cópia.</p>` },

        { id: 'conta', h: 'A conta do jogo', html: `
<p>Na primeira vez que você procura uma partida com internet, abre a tela de código, cria uma sala ou entra com a Apple ou o Google, o jogo cria uma conta para você. Ela não tem e-mail, telefone nem senha. No servidor ficam:</p>
<ul>
<li>um número de conta e um código que identificam você no jogo;</li>
<li>o nome que você escreve, ou um sorteado se você não escrever, e o retrato que você escolhe;</li>
<li>a data em que a conta foi criada e a última vez que o jogo se conectou;</li>
<li>seu progresso: pontos, nível, partidas, vitórias, sequência, cartas, prêmios, baralho, visual e dicas já vistas;</li>
<li>para cada celular ligado à conta, um código sorteado, a data do último uso e uma versão embaralhada da chave guardada nele. Ela serve para reconhecer seu celular. Quem vê essa versão não descobre a chave.</li>
</ul>
<p>Outras pessoas veem o nome que você escreve. Por isso, não use nome completo, telefone nem endereço.</p>
<p>Usamos esses dados para fazer o jogo funcionar pela internet e guardar seu progresso.</p>` },

        { id: 'login', h: 'Entrar com a Apple ou com o Google', html: `
<p>É opcional. Serve para trazer sua conta de volta quando você troca de celular. Com o Google, também dá para mostrar sua foto. No iPhone e no iPad dá para usar a Apple ou o Google. No Android, o Google.</p>
<p>No servidor guardamos só qual dos dois você usou, o número que identifica você lá e a data. Da Apple pedimos também seu nome. O Google pode mandar junto seu nome e seu e-mail. O servidor não lê nem guarda nenhum dos dois. O nome aparece só no seu celular, na hora de escolher o retrato. O Google também pode mandar o endereço da sua foto, e só usamos se você escolher mostrar.</p>
<p>Nunca vemos sua senha da Apple ou do Google, e não pedimos acesso a e-mails, contatos ou arquivos.</p>
<p>${limited.pt}</p>` },

        { id: 'foto', h: 'Sua foto do Google', html: `
<p>Quem entra com o Google pode usar a foto de lá no lugar do retrato. Ela só aparece se você escolher. Nesse caso o servidor busca a foto uma vez e guarda uma cópia pequena enquanto ela estiver em uso.</p>
<p><strong>Todo mundo que joga com você vê essa foto, inclusive pessoas que você não conhece.</strong> Os outros celulares recebem a foto do nosso servidor, não do Google.</p>
<p>Para tirar, toque no seu retrato na tela inicial, depois em "Trocar retrato", e escolha outro. A foto sai do servidor na hora. Apagar a conta também tira a foto.</p>
<p>Se você tem menos de 18 anos, prefira um retrato do jogo.</p>` },

        { id: 'partidas', h: 'Partidas e amigos', html: `
<p>Nas partidas pela internet, o servidor guarda quem jogou, os baralhos, cada jogada com a hora e o resultado. Isso faz a partida continuar se a conexão cair e ajuda a achar trapaça e defeito.</p>
<p>Também guardamos sua lista de amigos, os convites e o placar entre você e cada pessoa.</p>
<p>O jogo não tem conversa por texto nem por voz. Durante a partida só dá para mandar frases prontas, e elas não ficam guardadas.</p>` },

        { id: 'seguranca-no-jogo', h: 'Bloqueios e denúncias', html: `
<p>Você pode bloquear quem jogou com você e denunciar foto, nome, trapaça ou mau comportamento. Guardamos quem denunciou, quem foi denunciado, o motivo e a data. Quem é denunciado não fica sabendo quem denunciou.</p>
<p>Se várias pessoas denunciarem uma foto, ela sai e aquela conta do Google fica 180 dias sem poder mostrar foto. Para isso valer, desde a primeira denúncia até 180 dias depois da última, guardamos um código feito a partir do número da conta do Google. Ele fica mesmo que a conta do jogo seja apagada antes.</p>
<p>Se várias pessoas denunciarem um nome, ele é trocado por um sorteado e a conta fica 180 dias sem poder escrever outro.</p>` },

        ...(live.opinions ? [{ id: 'sugestoes', h: 'Sugestões e problemas', html: `
<p>Você pode mandar uma sugestão ou contar um problema pelo jogo. É opcional. Guardamos o que você escreveu e, junto, a versão do jogo, o modelo e o sistema do celular, o idioma, a tela em que você estava e o número da partida, se houver. Tudo isso aparece na tela antes de você enviar. Fica ligado ao número da sua conta do jogo.</p>
<p>Usamos só para consertar e melhorar o jogo. Só quem faz o jogo lê, e não respondemos por ali. Não mandamos o nome que você deu ao celular, seu e-mail nem suas cartas. Evite escrever dados pessoais.</p>
<p>Sem internet, a mensagem espera no seu celular e vai depois.</p>` }] : []),

        { id: 'quem-ve', h: 'O que os outros jogadores veem', html: `
<ul>
<li><strong>Quem joga com você:</strong> nome, retrato ou foto, nível e visual. Por 30 dias você também aparece na lista de quem jogou com essa pessoa, com a data e o placar da última partida.</li>
<li><strong>Seus amigos:</strong> tudo isso e mais se você está no jogo ou em partida, o placar da partida em andamento, há quanto tempo você apareceu, ${when(live.notices, 'se dá para chamar você com o jogo fechado, ')}suas vitórias, seu recorde de vitórias seguidas e o placar entre vocês.</li>
</ul>` },

        { id: 'quem-recebe', h: 'Quem mais recebe dados', html: `
<p>Não vendemos nem alugamos seus dados. Eles passam por estas empresas${live.ads ? ' ' : ', só '}${list(['para o jogo funcionar', live.notices && 'para entregar os avisos', live.shop && 'para cuidar das compras', live.ads && 'para mostrar anúncios', live.measure && 'para contar como o jogo é usado'], 'e')}:</p>
<ul>
<li><strong>Hostinger:</strong> aluga para nós o servidor do jogo, que fica no Brasil. ${ext(LINKS.hostinger.pt, 'Política da Hostinger')}.</li>
<li><strong>Apple e Google:</strong> confirmam que é você, se você escolher entrar com elas. ${ext(LINKS.apple.pt, 'Política da Apple')} e ${ext(LINKS.google.pt, 'política do Google')}.${when(live.notices, ' O Google entrega os avisos no celular, e no iPhone e no iPad a Apple entrega junto.')}${when(live.ads, ' O Google também mostra os anúncios e recebe dados do seu celular para isso: veja em <a href="#anuncios">Anúncios</a>.')}${when(live.shop, ' A loja do seu celular também cuida das compras.')}</li>
${when(live.measure, `<li><strong>PostHog:</strong> guarda as estatísticas de uso, em servidores na União Europeia. ${ext(LINKS.posthog, 'Política da PostHog (em inglês)')}.</li>\n`)}</ul>
<p>Também podemos entregar dados se a lei ou um juiz mandar.</p>
<p>${live.measure ? 'No nosso servidor, contamos' : `${live.ads ? 'Fora o que o Google mede com os anúncios, o' : 'O'} jogo não tem ferramenta de análise de uso${live.notices ? ' nem de relatório de erros' : ', de relatório de erros nem aviso no celular'}. Contamos`} só números gerais, como o total de partidas do dia, sem ligar a ninguém.</p>
<p>Seu endereço de internet (IP) chega ao servidor, como em qualquer site. Usamos na hora, para barrar abuso, e não gravamos no banco de dados. Ele pode aparecer em registros técnicos de erro, que têm tamanho limitado e são trocados pelos mais novos.</p>` },

        ...(live.notices ? [{ id: 'avisos', h: 'Avisos no celular', html: `
<p>Mesmo fechado, o jogo pode avisar você. Isso só acontece se você aceitar no jogo e permitir no celular.</p>
<p>Você escolhe o que quer receber: chamadas de amigos e quem entrou na sua sala, pedidos de amizade, amigo online e lembretes. O lembrete é um convite nosso para você voltar, se ficar dias sem jogar. Ele começa desligado e usa a data da última vez que o jogo se conectou.</p>
<p>Se você aceitar, o servidor guarda junto da sua conta, para até 5 celulares:</p>
<ul>
<li>o endereço de entrega, um código que o Google cria para o jogo em cada celular, só depois do seu sim;</li>
<li>o idioma do jogo e o fuso horário do celular;</li>
<li>os avisos que você escolheu.</li>
</ul>
<p>Também anotamos por 2 dias quais avisos mandamos e de quem falavam, para não mandar demais.</p>
<p>Quem entrega é o Firebase Cloud Messaging, do Google. No iPhone e no iPad, o aviso passa também pela Apple. O Google recebe o endereço de entrega, o aviso e dados da conexão, como o IP.</p>
<p>O aviso pode mostrar o nome do amigo no jogo, até com a tela bloqueada. Seu nome aparece do mesmo jeito no celular dos seus amigos. O pedido de amizade chega sem nome.</p>
<p><strong>"Avisar que entrei" começa ligado, mesmo para quem não recebe avisos.</strong> Com ele, amigos que jogaram com você nos últimos 30 dias podem receber um aviso quando você volta ao jogo.</p>
<p>Para mudar tudo isso, abra Ajustes e toque em "Avisos". O botão só aparece quando os avisos estão funcionando. Para silenciar um amigo só, toque nele em Amigos e depois em "Opções".</p>
<p>Se você desligar todos os avisos, ou tirar a permissão no celular, o endereço de entrega sai do nosso servidor quando o jogo se conectar de novo. O Google pode guardar esse código por mais tempo, pelas ${ext(LINKS.firebase, 'regras do Firebase')}.</p>` }] : []),

        ...(live.measure ? [{ id: 'estatisticas', h: 'Estatísticas de uso', html: `
<p>Para saber o que melhorar, contamos o que acontece no jogo:</p>
<ul>
<li>quando ele é aberto, por quanto tempo, em que dias você voltou e o dia da instalação;</li>
<li>as telas que você abre, as partidas e como acabaram, seu nível, seu visual e quantos amigos você tem;</li>
<li>o que você faz com amigos, bloqueios, denúncias, avisos, prêmios e sugestões, e se entrou com a Apple ou o Google, sem dizer com quem nem o que você escreveu;</li>${when(live.ads, `
<li>os anúncios que apareceram e quanto cada um pagou;</li>`)}${when(live.shop, `
<li>o que você abriu na loja, o que comprou e por quanto;</li>`)}
<li>os erros do jogo, só o tipo e o lugar no código;</li>
<li>a versão do jogo, o sistema e o idioma do celular;</li>
<li>no Android, de qual anúncio, campanha ou página veio a instalação, quando o Google Play informa.</li>
</ul>
<p>Isso vai com um número sorteado no seu celular, feito só para isto. Não mandamos seu nome, sua foto, seu e-mail, o número da sua conta do jogo nem quem são seus amigos. Não usamos identificador de anúncio e não gravamos a tela. O servidor do jogo também conta como acabam as partidas da fila e se eram contra gente ou robô, sem dizer de quem.</p>
<p>Quem guarda é a PostHog, em servidores na União Europeia, por até 1 ano. O endereço de internet do celular chega a ela junto com o envio, como em qualquer site, e é descartado.</p>
<p><strong>As estatísticas começam ligadas.</strong> Para desligar, abra Ajustes e toque em "Envio de estatísticas". O botão só aparece quando elas estão funcionando. O que ainda não foi enviado é apagado na hora.</p>` }] : []),

        ...(live.ads ? [{ id: 'anuncios', h: 'Anúncios', html: `
<p>O jogo mostra anúncios do Google AdMob: um de tela cheia no fim das partidas, menos da primeira, e um vídeo opcional que dá uma tampinha.${when(live.shop, ' Quem comprou para tirar os anúncios não vê nenhum.')} Guardamos quantos vídeos você viu no dia. Pedimos só anúncios que não usam seus interesses, para todo mundo.</p>
<p>Para mostrar os anúncios, medir como eles funcionam e evitar fraude, o Google recebe do seu celular:</p>
<ul>
<li>o endereço IP, que mostra mais ou menos onde você está;</li>
<li>o modelo e códigos que identificam o aparelho;</li>
<li>os anúncios que você viu, o que você fez com eles e dados de uso, como a abertura do jogo;</li>
<li>falhas e desempenho do jogo, como o tempo que ele leva para abrir.</li>
</ul>
<p>O Google pode dividir parte disso com outras empresas de anúncio. Veja ${ext(LINKS.googleAds.pt, 'como o Google usa esses dados')}.</p>
<p>O jogo não usa o identificador de publicidade do seu celular, não pede sua localização e não pede para rastrear você em outros apps. Seu nome no jogo e suas partidas não vão no pedido de anúncio.</p>` }] : []),

        ...(live.shop ? [{ id: 'compras', h: 'Compras', html: `
<p>Quem cobra é a App Store ou o Google Play. Não vemos seu nome, seu cartão nem seu endereço. Guardamos o produto, a data e o número da compra na loja, para confirmar que ela é sua e mostrar aos outros jogadores o visual que você comprou. Em outro celular, quem traz a compra de volta é a loja, pela sua conta da Apple ou do Google.</p>` }] : []),

        { id: 'prazos', h: 'Por quanto tempo guardamos', html: `
<ul>
<li><strong>Conta, nome, progresso, amigos, login e placar das partidas por código:</strong> até você apagar a conta. Tirar o jogo do celular não apaga a conta, e hoje não apagamos contas paradas.</li>
<li><strong>Foto do Google:</strong> enquanto estiver em uso.</li>
<li><strong>Partidas e jogadas:</strong> cerca de 30 dias depois que a mesa fecha.</li>
<li><strong>Convite de amizade sem resposta e registro de quem você só encontrou na fila:</strong> 30 dias.</li>
<li><strong>Bloqueios:</strong> até você desfazer ou uma das contas ser apagada. O bloqueio ou a denúncia que você faz numa partida da fila não dá para desfazer: vocês não caem mais juntos até uma das contas ser apagada.</li>
<li><strong>Denúncias:</strong> até 180 dias.</li>
${when(live.opinions, `<li><strong>Sugestões e problemas:</strong> até 180 dias, ou até você apagar a conta.</li>
`)}${when(live.measure, `<li><strong>Estatísticas de uso:</strong> até 1 ano.</li>
`)}${when(live.notices, `<li><strong>Endereço de entrega dos avisos, com idioma, fuso e escolhas:</strong> até o jogo se conectar com todos os avisos desligados, você apagar a conta ou passar 90 dias sem abrir o jogo. Se o Google disser que o endereço não vale mais, ele sai antes.</li>
<li><strong>Registro dos avisos mandados:</strong> 2 dias.</li>
<li><strong>Amigo silenciado:</strong> até você desfazer ou uma das contas ser apagada.</li>
`)}${when(live.shop, `<li><strong>Registro das compras:</strong> até você apagar a conta. Se a loja devolver seu dinheiro, o registro sai quando o jogo ficar sabendo.</li>
`)}${when(live.ads, `<li><strong>O que o Google recebe com os anúncios:</strong> pelo tempo que diz a política do Google.</li>
`)}<li><strong>Cópias de segurança:</strong> 7 dias.</li>
</ul>
<p>Se, ao entrar com a Apple ou o Google, o jogo perguntou com qual conta você queria ficar, a outra continua no servidor. Escreva para nós se quiser apagar essa também.</p>` },

        { id: 'apagar', h: 'Como apagar sua conta', html: `
<p>No jogo, abra Ajustes, toque em "Apagar a conta" e confirme em "Apagar". Precisa de internet. Se você não tem mais o jogo, escreva para ${mail('Apagar minha conta do Truco Royale')}. O passo a passo está na <a href="${SUPPORT.pt}#apagar-conta">página de suporte</a>.</p>
<p>Somem na hora nome, foto, amigos, placares, progresso${live.notices ? ', login e endereço de entrega dos avisos' : ' e login'}${when(live.shop || live.opinions, `, além ${list([live.shop && 'do registro das compras', live.opinions && 'das sugestões e problemas que você mandou'], 'e')}`)}. Ficam por um tempo:</p>
<ul>
<li>o número da conta apagada, sem nome, por 90 dias;</li>
<li>as partidas com outras pessoas, sem seu nome, por cerca de 30 dias;</li>
<li>as cópias de segurança, por 7 dias;</li>
${when(live.measure, '<li>as estatísticas de uso deste celular, por até 30 dias. Se você apagar a conta sem usar o jogo, elas saem em até 1 ano: como não têm ligação com a conta, não temos como achar quais são as suas;</li>\n')}<li>o código da conta do Google que teve foto denunciada, até 180 dias depois da última denúncia;</li>
${when(live.notices, `<li>no Google, o código de entrega dos avisos, pelo tempo que dizem as ${ext(LINKS.firebase, 'regras do Firebase')};</li>\n`)}${when(live.ads, '<li>no Google, o que ele recebeu com os anúncios, pelo tempo que diz a política dele;</li>\n')}<li>as denúncias que você fez, sem ligação com você, por até 180 dias.</li>
</ul>
<p>As cartas e os pontos que estão no celular continuam nele até você tirar o jogo. Se você jogar pela internet de novo, o jogo cria outra conta com eles.</p>` },

        { id: 'direitos', h: 'Seus direitos', html: `
<p>Pela Lei Geral de Proteção de Dados (Lei nº 13.709/2018, artigo 18), você pode saber se temos dados seus, pedir uma cópia, corrigir, apagar, levar para outro serviço, saber com quem dividimos e voltar atrás em um consentimento. Escreva para ${mail('Meus dados no Truco Royale')}. Respondemos em até 15 dias.</p>
<p>Como a conta não tem e-mail, vamos pedir algo que mostre que ela é sua, como o nome usado no jogo e o último dia em que você jogou.</p>
<p>Você também pode reclamar na ${ext(LINKS.anpd, 'Agência Nacional de Proteção de Dados (ANPD)')}. Se você mora fora do Brasil, pode ter outros direitos pela lei do seu país. Atendemos pelo mesmo e-mail.</p>` },

        { id: 'bases', h: 'Por que a lei permite', html: `
<ul>
<li><strong>Para entregar o jogo que você pediu:</strong> ${list(['conta', 'progresso', 'partidas', `amigos${when(live.notices, ' (com o "Avisar que entrei")')}`, 'login', live.shop && 'compras'], 'e')}.</li>
<li><strong>Porque você escolheu:</strong> ${list(['a foto do Google', live.notices && 'os avisos no seu celular', live.opinions && 'o que você manda em "Sugestão ou problema"'], 'e')}. Você volta atrás quando trocar o retrato${when(live.notices, ' ou desligar os avisos')}.${when(live.opinions, ' Para apagar uma sugestão, escreva para nós.')}</li>
<li><strong>Por interesse legítimo, para manter o jogo seguro e justo:</strong> denúncias, bloqueios, limite contra abuso, registros de erro e cópias de segurança.</li>${when(live.ads, '\n<li><strong>Por interesse legítimo, para bancar o jogo:</strong> anúncios que não usam seus interesses.</li>')}${when(live.measure, '\n<li><strong>Por interesse legítimo, para melhorar o jogo:</strong> estatísticas de uso, que você pode desligar.</li>')}
</ul>` },

        { id: 'seguranca', h: 'Segurança', html: `
<p>A conversa entre o jogo e o servidor é criptografada. O banco de dados não fica aberto na internet, e só nós temos acesso ao servidor. A chave da sua conta fica na área protegida do celular. Nenhum sistema é perfeito: se um vazamento puser você em risco, avisamos nesta página e avisamos a ANPD.</p>` },

        { id: 'criancas', h: 'Crianças e adolescentes', html: `
<p>O Truco Royale é feito para o público em geral e não é direcionado a menores de 13 anos. O jogo não pergunta a idade. Não coletamos, sabendo, dados de menores de 13 anos.</p>
<p>Se você é responsável por uma criança ou um adolescente que joga, veja com ele o nome e o retrato escolhidos: outras pessoas veem os dois.${when(live.measure, ' Também dá para desligar as estatísticas de uso em Ajustes.')} Para tirar uma foto, trocar um nome ou apagar a conta, escreva para ${mail('Conta de menor de idade no Truco Royale')}.</p>` },

        { id: 'fora-do-brasil', h: 'Dados fora do Brasil', html: `
<p>O servidor do jogo fica no Brasil. A Apple e o Google podem tratar dados em outros países ${list(['quando você entra com elas', live.notices && 'quando entregam avisos', live.shop && 'quando cobram compras', live.ads && 'quando o Google mostra anúncios'], 'ou')}, seguindo as políticas delas.${when(live.measure, ' As estatísticas de uso ficam na União Europeia, com a PostHog.')} Se você joga de outro país, seus dados vêm para o Brasil.</p>` },

        { id: 'mudancas', h: 'Mudanças nesta página', html: `
<p>Se algo mudar no jogo, mudamos esta página e a data no topo. Se a mudança for grande, avisamos no topo desta página antes de ela valer.</p>` },
      ],
    },
    en: {
      title: 'Truco Royale privacy policy',
      desc: 'What the game Truco Royale keeps, why, who sees it, for how long, and how to delete your account.',
      h1: 'Privacy policy',
      lead: 'What Truco Royale keeps about you, why, who sees it and how to delete it.',
      related: `Want to delete your account? <a href="${SUPPORT.en}#delete-account">See how</a>. Need help? See the <a href="${SUPPORT.en}">support page</a>.`,
      sections: [
        { id: 'who-we-are', h: 'Who we are', html: `
<p>Truco Royale is a truco card game with power cards for iPhone, iPad and Android. The game is made by ${co.legalName}, a company registered in Brazil (CNPJ ${co.cnpj}), based in ${co.city}. The company is the controller of your data.</p>
<p>For anything about privacy, write to ${mail('Privacy in Truco Royale')}.</p>` },

        { id: 'summary', h: 'In short', html: `
<ul>
<li>You can play without giving an email, a phone number or a password.</li>
<li>Signing in with Apple or Google is optional. It brings your account back on another phone.</li>
<li>Your Google photo shows only if you choose it. Everyone who plays with you sees it, strangers included.</li>
<li>We do not sell your data${live.ads || live.measure ? '' : ", and we do not use other companies' tools to track what you do in the game"}.</li>
${when(live.ads, '<li>The ads come from Google. It receives data from your phone and sees what you do with the ad. We do not send your name or your matches along with it.</li>\n')}${when(live.measure, '<li>We count how the game is used, with no name and no link to your game account. You can turn it off in Settings.</li>\n')}${when(live.opinions, '<li>If you send an idea or a problem, we keep what you wrote for up to 180 days.</li>\n')}${when(live.notices, '<li>The game sends notifications to your phone only if you say yes.</li>\n')}${when(!live.ads && !live.shop, '<li>Today the game has no ads and no purchases.</li>\n')}<li>You can delete your account inside the game, in Settings.</li>
</ul>` },

        { id: 'on-your-phone', h: 'What stays only on your phone', html: `
<p>${list(['Sound', !live.notices && !live.measure && 'language', 'speed', 'a match you play offline', live.opinions && 'an idea you started to write and have not sent', 'the nicknames you give your friends'], 'and')} stay on your phone. We do not send any of this to the game server.${when(live.measure, ' From offline matches we count only what is in <a href="#statistics">Usage statistics</a>.')}</p>
<p>The game uses the motion sensor to tilt the cards on the screen, and that data does not leave your phone. It reads the text you copied only when you tap "Paste" on the code screen. Only the room code goes to the server.</p>
<p>If your phone's backup is on, Apple or Google may keep a copy of ${list(['your progress', 'your name in the game', 'the nicknames', live.notices && 'your notification data', live.shop && 'the record of your purchases'], 'and')}, with the rest of the device. The key to your game account is not part of that copy.</p>` },

        { id: 'account', h: 'Your game account', html: `
<p>The first time you look for a match online, open the code screen, create a room or sign in with Apple or Google, the game creates an account for you. It has no email, phone number or password. The server keeps:</p>
<ul>
<li>an account number and a code that identify you in the game;</li>
<li>the name you type, or a random one if you do not type any, and the portrait you choose;</li>
<li>the date the account was created and the last time the game connected;</li>
<li>your progress: points, level, matches, wins, streak, cards, prizes, deck, look and tips already seen;</li>
<li>for each phone linked to the account, a random code, the date it was last used and a scrambled version of the key stored on it. It lets us recognize your phone. Nobody can work out the key from it.</li>
</ul>
<p>Other people see the name you type. Do not use your full name, phone number or address.</p>
<p>We use this data to run the online game and to keep your progress.</p>` },

        { id: 'sign-in', h: 'Signing in with Apple or Google', html: `
<p>This is optional. It brings your account back when you change phones. With Google, you can also show your photo. On iPhone and iPad you can use Apple or Google. On Android, Google.</p>
<p>The server keeps only which of the two you used, the number that identifies you there and the date. We also ask Apple for your name. Google may send your name and email along. The server does not read or keep either one. The name shows only on your phone, when you choose a portrait. Google may also send the address of your photo, and we use it only if you choose to show the photo.</p>
<p>We never see your Apple or Google password, and we do not ask for access to your emails, contacts or files.</p>
<p>${limited.en}</p>` },

        { id: 'photo', h: 'Your Google photo', html: `
<p>If you sign in with Google, you can use your photo from there instead of a portrait. It shows only if you choose it. The server then fetches the photo once and keeps a small copy while it is in use.</p>
<p><strong>Everyone who plays with you sees this photo, including people you do not know.</strong> Other phones get the photo from our server, not from Google.</p>
<p>To remove it, tap your portrait on the home screen, then "Change portrait", and pick another one. The photo leaves the server right away. Deleting your account removes it too.</p>
<p>If you are under 18, please use a portrait from the game.</p>` },

        { id: 'matches', h: 'Matches and friends', html: `
<p>For online matches, the server keeps who played, the decks, each move with its time, and the result. This lets a match go on after a lost connection and helps us find cheating and bugs.</p>
<p>We also keep your friends list, your invites and the score between you and each person.</p>
<p>The game has no text or voice chat. During a match you can only send ready-made phrases, and we do not store them.</p>` },

        { id: 'reports', h: 'Blocks and reports', html: `
<p>You can block people you played with and report a photo, a name, cheating or bad behavior. We keep who reported, who was reported, the reason and the date. The person reported is not told who did it.</p>
<p>If several people report a photo, it is taken down and that Google account cannot show a photo for 180 days. To make this work, from the first report until 180 days after the last one we keep a code made from the Google account number. It stays even if the game account is deleted sooner.</p>
<p>If several people report a name, it is replaced with a random one and the account cannot write another for 180 days.</p>` },

        ...(live.opinions ? [{ id: 'ideas', h: 'Ideas and problems', html: `
<p>You can send us an idea or tell us about a problem from inside the game. It is optional. We keep what you wrote and, with it, the version of the game, the model and system of your phone, the language, the screen you were on and the match number, if there is one. All of this is shown before you send. It is linked to the number of your game account.</p>
<p>We use it only to fix and improve the game. Only the people who make the game read it, and we do not answer there. We do not send the name you gave your phone, your email or your cards. Please do not write personal data.</p>
<p>With no internet, the message waits on your phone and goes later.</p>` }] : []),

        { id: 'who-sees', h: 'What other players see', html: `
<ul>
<li><strong>People who play with you:</strong> your name, portrait or photo, level and look. For 30 days you also appear in that person's list of recent players, with the date and score of the last match.</li>
<li><strong>Your friends:</strong> all of that, plus whether you are online or in a match, the score of a match in progress, how long ago you were seen, ${when(live.notices, 'whether they can call you with the game closed, ')}your wins, your longest winning streak and the score between you.</li>
</ul>` },

        { id: 'who-receives', h: 'Who else receives data', html: `
<p>We do not sell or rent your data. It goes through these companies${live.ads ? ' ' : ', only '}${list(['to make the game work', live.notices && 'to deliver notifications', live.shop && 'to handle purchases', live.ads && 'to show ads', live.measure && 'to count how the game is used'], 'and')}:</p>
<ul>
<li><strong>Hostinger:</strong> rents us the game server, which is in Brazil. ${ext(LINKS.hostinger.en, 'Hostinger policy')}.</li>
<li><strong>Apple and Google:</strong> confirm it is you, if you choose to sign in with them. ${ext(LINKS.apple.en, 'Apple policy')} and ${ext(LINKS.google.en, 'Google policy')}.${when(live.notices, ' Google delivers the notifications to your phone, together with Apple on iPhone and iPad.')}${when(live.ads, ' Google also shows the ads and receives data from your phone for that: see <a href="#ads">Ads</a>.')}${when(live.shop, " Your phone's store also handles purchases.")}</li>
${when(live.measure, `<li><strong>PostHog:</strong> keeps the usage statistics, on servers in the European Union. ${ext(LINKS.posthog, 'PostHog policy')}.</li>\n`)}</ul>
<p>We may also hand over data if the law or a court requires it.</p>
<p>${live.measure ? 'On our server, we' : `${live.ads ? 'Apart from what Google measures with the ads, the' : 'The'} game has no usage analytics${live.notices ? ' and no crash reporting tool' : ', no crash reporting tool and no push notifications'}. We`} only count general numbers, such as the total of matches in a day, linked to no one.</p>
<p>Your internet address (IP) reaches the server, as with any website. We use it in the moment to stop abuse and do not write it to the database. It may appear in technical error logs, which have a size limit and are replaced by newer ones.</p>` },

        ...(live.notices ? [{ id: 'notifications', h: 'Phone notifications', html: `
<p>The game can notify you even when it is closed. This happens only if you say yes in the game and allow it on your phone.</p>
<p>You choose what you get: calls from friends and who joined your room, friend requests, friend online, and reminders. A reminder is our invitation to come back if you go days without playing. Reminders are off until you turn them on, and they use the date the game last connected.</p>
<p>If you say yes, the server keeps this with your account, for up to 5 phones:</p>
<ul>
<li>the delivery address, a code that Google creates for the game on each phone, only after your yes;</li>
<li>the language of the game and the time zone of the phone;</li>
<li>the notifications you chose.</li>
</ul>
<p>For 2 days we also note which notifications we sent and who they were about, so that we do not send too many.</p>
<p>They are delivered by Firebase Cloud Messaging, from Google. On iPhone and iPad, they also go through Apple. Google receives the delivery address, the notification and connection data, such as the IP address.</p>
<p>A notification may show your friend's name in the game, even on a locked screen. Your name shows the same way on your friends' phones. Friend requests arrive without a name.</p>
<p><strong>"Say that I am here" is on from the start, even if you do not get notifications yourself.</strong> With it, friends who played with you in the last 30 days may be notified when you come back to the game.</p>
<p>To change any of this, open Settings and tap "Notifications". The button shows only when notifications are working. To mute one friend, tap them in Friends and then "Options".</p>
<p>If you turn all notifications off, or take the permission away on your phone, the delivery address leaves our server when the game connects again. Google may keep that code for longer, under the ${ext(LINKS.firebase, 'Firebase rules')}.</p>` }] : []),

        ...(live.measure ? [{ id: 'statistics', h: 'Usage statistics', html: `
<p>To know what to improve, we count what happens in the game:</p>
<ul>
<li>when it is opened, for how long, the days you came back and the day of the install;</li>
<li>the screens you open, the matches and how they ended, your level, your look and how many friends you have;</li>
<li>what you do with friends, blocks, reports, notifications, prizes and ideas, and whether you signed in with Apple or Google, without saying with whom or what you wrote;</li>${when(live.ads, `
<li>the ads that were shown and what each one paid;</li>`)}${when(live.shop, `
<li>what you opened in the shop, what you bought and for how much;</li>`)}
<li>errors in the game, only the kind and the place in the code;</li>
<li>the version of the game, and the system and language of the phone;</li>
<li>on Android, which ad, campaign or page the install came from, when Google Play tells us.</li>
</ul>
<p>This goes with a random number drawn on your phone, made only for this. We do not send your name, photo, email, game account number or who your friends are. We use no advertising identifier and do not record the screen. The game server also counts how matches from the queue end and whether they were against a person or a bot, without saying whose they were.</p>
<p>It is kept by PostHog, on servers in the European Union, for up to 1 year. The internet address of the phone reaches them with the request, as with any website, and is thrown away.</p>
<p><strong>The statistics are on from the start.</strong> To turn them off, open Settings and tap "Usage statistics". The button shows only when they are working. What was not sent yet is erased right away.</p>` }] : []),

        ...(live.ads ? [{ id: 'ads', h: 'Ads', html: `
<p>The game shows ads from Google AdMob: a full screen ad at the end of matches, except the first, and an optional video that gives you a cap.${when(live.shop, ' If you paid to remove the ads, you see none.')} We keep how many videos you watched that day. We ask only for ads that do not use your interests, for everyone.</p>
<p>To show the ads, measure how they do and prevent fraud, Google receives from your phone:</p>
<ul>
<li>the IP address, which shows roughly where you are;</li>
<li>the model and codes that identify the device;</li>
<li>the ads you saw, what you did with them and usage data, such as opening the game;</li>
<li>crashes and performance of the game, such as how long it takes to open.</li>
</ul>
<p>Google may share part of this with other ad companies. See ${ext(LINKS.googleAds.en, 'how Google uses this data')}.</p>
<p>The game does not use your phone's advertising identifier, does not ask for your location and does not ask to track you across other apps. Your name in the game and your matches are not part of the ad request.</p>` }] : []),

        ...(live.shop ? [{ id: 'purchases', h: 'Purchases', html: `
<p>The App Store or Google Play charges you. We do not see your name, card or address. We keep the product, the date and the store's purchase number, to confirm the purchase is yours and show other players the look you bought. On another phone, the store brings the purchase back, through your Apple or Google account.</p>` }] : []),

        { id: 'how-long', h: 'How long we keep it', html: `
<ul>
<li><strong>Account, name, progress, friends, sign-in and scores of matches by code:</strong> until you delete the account. Removing the game from your phone does not delete the account, and today we do not delete inactive accounts.</li>
<li><strong>Google photo:</strong> while it is in use.</li>
<li><strong>Matches and moves:</strong> about 30 days after the table closes.</li>
<li><strong>Unanswered friend invites, and the record of people you only met in the queue:</strong> 30 days.</li>
<li><strong>Blocks:</strong> until you undo them or one of the accounts is deleted. A block or report you make in a match from the queue cannot be undone: you two will not be matched again until one of the accounts is deleted.</li>
<li><strong>Reports:</strong> up to 180 days.</li>
${when(live.opinions, `<li><strong>Ideas and problems:</strong> up to 180 days, or until you delete the account.</li>
`)}${when(live.measure, `<li><strong>Usage statistics:</strong> up to 1 year.</li>
`)}${when(live.notices, `<li><strong>Delivery address for notifications, with language, time zone and choices:</strong> until the game connects with all notifications off, you delete the account or 90 days go by without opening the game. If Google says the address is no longer valid, it goes sooner.</li>
<li><strong>Record of notifications sent:</strong> 2 days.</li>
<li><strong>Muted friends:</strong> until you undo it or one of the accounts is deleted.</li>
`)}${when(live.shop, `<li><strong>Record of your purchases:</strong> until you delete the account. If the store gives your money back, the record goes when the game finds out.</li>
`)}${when(live.ads, `<li><strong>What Google receives with the ads:</strong> for as long as Google's policy says.</li>
`)}<li><strong>Backups:</strong> 7 days.</li>
</ul>
<p>If, when you signed in with Apple or Google, the game asked which account you wanted to keep, the other one stays on the server. Write to us if you want that one deleted too.</p>` },

        { id: 'delete', h: 'How to delete your account', html: `
<p>In the game, open Settings, tap "Delete account" and confirm with "Delete". You need to be online. If you no longer have the game, write to ${mail('Delete my Truco Royale account')}. The steps are on the <a href="${SUPPORT.en}#delete-account">support page</a>.</p>
<p>Your name, photo, friends, scores, progress${live.notices ? ', sign-in and delivery address for notifications' : ' and sign-in'} are removed right away${when(live.shop || live.opinions, `, along with ${list([live.shop && 'the record of your purchases', live.opinions && 'the ideas and problems you sent'], 'and')}`)}. These stay for a while:</p>
<ul>
<li>the number of the deleted account, with no name, for 90 days;</li>
<li>matches with other people, without your name, for about 30 days;</li>
<li>backups, for 7 days;</li>
${when(live.measure, '<li>the usage statistics of this phone, for up to 30 days. If you delete the account without using the game, they go within 1 year: they are not linked to the account, so we cannot tell which ones are yours;</li>\n')}<li>the code of a Google account whose photo was reported, until 180 days after the last report;</li>
${when(live.notices, `<li>at Google, the delivery code for notifications, for as long as the ${ext(LINKS.firebase, 'Firebase rules')} say;</li>\n`)}${when(live.ads, '<li>at Google, what it received with the ads, for as long as its policy says;</li>\n')}<li>reports you made, no longer linked to you, for up to 180 days.</li>
</ul>
<p>The cards and points on your phone stay there until you remove the game. If you play online again, the game creates a new account with them.</p>` },

        { id: 'rights', h: 'Your rights', html: `
<p>Under Brazil's data protection law (LGPD, Law 13,709/2018, article 18), you can ask whether we have data about you, get a copy, correct it, delete it, take it to another service, know who we share it with and withdraw consent. Write to ${mail('My data in Truco Royale')}. We answer within 15 days.</p>
<p>Since the account has no email, we will ask for something that shows it is yours, such as the name used in the game and the last day you played.</p>
<p>You can also complain to the Brazilian authority, the ${ext(LINKS.anpd, 'ANPD')}. If you live outside Brazil, the law of your country may give you other rights. We handle those at the same email.</p>` },

        { id: 'legal-bases', h: 'Why the law allows it', html: `
<ul>
<li><strong>To deliver the game you asked for:</strong> ${list(['account', 'progress', 'matches', `friends${when(live.notices, ' (with "Say that I am here")')}`, 'sign-in', live.shop && 'purchases'], 'and')}.</li>
<li><strong>Because you chose it:</strong> ${list(['the Google photo', live.notices && 'the notifications on your phone', live.opinions && 'what you send in "Idea or problem"'], 'and')}. You withdraw that choice when you change the portrait${when(live.notices, ' or turn the notifications off')}.${when(live.opinions, ' To have an idea erased, write to us.')}</li>
<li><strong>Legitimate interest, to keep the game safe and fair:</strong> reports, blocks, limits against abuse, error logs and backups.</li>${when(live.ads, '\n<li><strong>Legitimate interest, to pay for the game:</strong> ads that do not use your interests.</li>')}${when(live.measure, '\n<li><strong>Legitimate interest, to improve the game:</strong> usage statistics, which you can turn off.</li>')}
</ul>` },

        { id: 'security', h: 'Security', html: `
<p>Traffic between the game and the server is encrypted. The database is not open to the internet, and only we have access to the server. The key to your account is kept in the protected storage of your phone. No system is perfect: if a leak puts you at risk, we will say so on this page and tell the ANPD.</p>` },

        { id: 'children', h: 'Children and teenagers', html: `
<p>Truco Royale is made for a general audience and is not directed at children under 13. The game does not ask for your age. We do not knowingly collect data from children under 13.</p>
<p>If you are responsible for a child or teenager who plays, check the name and portrait they chose with them: other people see both.${when(live.measure, ' You can also turn off the usage statistics in Settings.')} To take down a photo, change a name or delete the account, write to ${mail('Account of a minor in Truco Royale')}.</p>` },

        { id: 'outside-brazil', h: 'Data outside Brazil', html: `
<p>The game server is in Brazil. Apple and Google may process data in other countries ${list(['when you sign in with them', live.notices && 'when they deliver notifications', live.shop && 'when they charge for purchases', live.ads && 'when Google shows ads'], 'or')}, under their own policies.${when(live.measure, ' The usage statistics are kept in the European Union, by PostHog.')} If you play from another country, your data comes to Brazil.</p>` },

        { id: 'changes', h: 'Changes to this page', html: `
<p>If something changes in the game, we change this page and the date at the top. If the change is a big one, we say so at the top of this page before it takes effect.</p>` },
      ],
    },
  };

  const support = {
    key: 'support',
    paths: SUPPORT,
    pt: {
      title: 'Suporte do Truco Royale',
      desc: 'Ajuda do jogo Truco Royale: contato, trocar de celular, nome e foto, denúncias e como apagar a conta.',
      h1: 'Suporte do Truco Royale',
      lead: 'Truco paulista com cartas de poder. Aqui você fala com a gente, tira dúvidas e apaga sua conta.',
      related: `Quer apagar a conta? <a href="#apagar-conta">Veja como</a>. Veja também a <a href="${PRIVACY.pt}">política de privacidade</a>.`,
      sections: [
        { id: 'o-jogo', h: 'O jogo', html: `
<p>O Truco Royale é um jogo de cartas para iPhone, iPad e Android. Você monta um baralho com 6 poderes, joga truco contra o robô, contra outras pessoas pela internet ou com um amigo por código, e sobe de boteco em boteco.</p>
<p>Entrar com a Apple ou com o Google é opcional. O jogo usa essa entrada para reconhecer você e trazer sua conta de volta em outro celular. Quem entra com o Google também pode mostrar a foto de lá. Não guardamos seu e-mail.</p>` },

        { id: 'contato', h: 'Fale com a gente', html: `
<p>Escreva para <strong>${mail('Ajuda no Truco Royale')}</strong>, em português ou inglês. Conte:</p>
<ul>
<li>o que aconteceu e em que dia;</li>
<li>o modelo do celular;</li>
<li>o nome que você usa no jogo.</li>
</ul>
<p>Se der, mande um print. Nunca mande senha.</p>` },

        { id: 'perguntas', h: 'Perguntas comuns', html: `
<h3>Vou trocar de celular. Como levo minha conta?</h3>
<p>No celular antigo, abra Ajustes, ache "Guarde sua tampinha" e continue com a Apple ou com o Google. No novo, faça igual com a mesma conta. Se o jogo perguntar com qual quer ficar, escolha a que veio da Apple ou do Google. Se um dos dois celulares for Android, use o Google.</p>
<h3>Perdi o celular e não tinha entrado com a Apple nem com o Google.</h3>
<p>Nesse caso não dá para trazer a conta de volta. Só a Apple ou o Google levam a conta para outro celular. Para apagar essa conta, veja abaixo.</p>
<h3>Como troco meu nome ou minha foto?</h3>
<p>Toque no seu retrato na tela inicial. Ali ficam "Trocar nome" e "Trocar retrato". Para tirar a foto do Google, escolha um retrato.</p>
<h3>Vi um nome ou uma foto ofensiva.</h3>
<p>Em partida da fila, toque na pausa e em "Bloquear ou denunciar", ou na bandeira que aparece no fim. Se é um amigo, abra Amigos, toque nele e em "Opções". Se só jogou com você, toque nele em "Jogaram com você", na mesma tela. Se for grave, escreva também para o e-mail acima.</p>
<h3>Minha foto ou meu nome saiu.</h3>
<p>Isso acontece quando várias pessoas denunciam. Se você acha que foi engano, escreva para nós.</p>
<h3>Eu sempre jogo contra pessoas?</h3>
<p>Não. Quando não tem ninguém na fila, quem senta com você é um robô. No 2 contra 2, a dupla rival é de robôs. E se alguém cai, um robô joga no lugar.</p>
<h3>Funciona sem internet?</h3>
<p>Sim, contra o robô. Fila, amigos e login precisam de internet.</p>
<h3>Apareceu "Atualize o jogo".</h3>
<p>Atualize na loja do seu celular. Para jogar juntos, os dois precisam da mesma versão.</p>
<h3>"Zerar" apaga minha conta?</h3>
<p>Não. "Zerar" recomeça o jogo do zero, e a conta continua. Para apagar a conta, veja abaixo.</p>${when(live.shop, `
<h3>Comprei e não apareceu, ou quero meu dinheiro de volta.</h3>
<p>Na loja do jogo, toque em "Recuperar compra". Quem devolve o dinheiro é a loja do celular: ${ext(LINKS.appleRefund, 'App Store')} ou ${ext(LINKS.playRefund.pt, 'Google Play')}.</p>`)}` },

        { id: 'apagar-conta', h: 'Apagar sua conta', html: `
<h3>Pelo jogo</h3>
<ol>
<li>Abra Ajustes na tela inicial.</li>
<li>Toque em "Apagar a conta".</li>
<li>Confirme em "Apagar".</li>
</ol>
<p>Precisa de internet. O botão aparece só para quem já tem conta.</p>
<h3>Sem o jogo no celular</h3>
<p>Escreva para ${mail('Apagar minha conta do Truco Royale')} com o assunto "Apagar minha conta do Truco Royale". Diga o nome que você usava no jogo e o último dia em que jogou. Podemos pedir mais algum detalhe, para não apagar a conta de outra pessoa. Respondemos em até 15 dias.</p>
<h3>O que some e o que fica</h3>
<p>Somem na hora seu nome, sua foto, seus amigos, seus placares, seu progresso${live.notices ? ', seu login e o endereço de entrega dos avisos' : ' e seu login'}${when(live.shop || live.opinions, `, além ${list([live.shop && 'do registro das compras', live.opinions && 'das sugestões e problemas que você mandou'], 'e')}`)}. Não dá para voltar atrás.</p>
<p>Ficam por um tempo, sem seu nome: o número da conta apagada (90 dias) e as partidas com outras pessoas (cerca de 30 dias). As cópias de segurança duram 7 dias. ${when(live.measure, 'As estatísticas de uso do celular saem em até 30 dias se você apagar pelo jogo, ou em até 1 ano se apagar por e-mail. ')}Se sua foto do Google foi denunciada, um código daquela conta fica até 180 dias depois da última denúncia. As denúncias que você fez ficam até 180 dias, sem ligação com você. ${when(live.notices, 'O Google pode guardar o código de entrega dos avisos por mais tempo. ')}${when(live.ads, 'O que o Google recebeu com os anúncios fica com ele pelo tempo que diz a política dele. ')}As cartas que estão no celular continuam nele até você tirar o jogo. Se você jogar pela internet de novo, o jogo cria outra conta com elas.</p>
<h3>Desligar a Apple ou o Google</h3>
<p>Depois de apagar a conta, tire também o Truco Royale da lista deles:</p>
<ul>
<li><strong>Apple:</strong> nos Ajustes do iPhone, toque no seu nome, depois em "Iniciar sessão com a Apple", escolha Truco Royale e toque em "Apagar". Pelo computador, entre em ${ext(LINKS.appleAccount, 'account.apple.com')}.</li>
<li><strong>Google:</strong> abra ${ext(LINKS.googleLinked, 'myaccount.google.com/linkedapps')}, escolha Truco Royale e pare de usar o Fazer login com o Google.</li>
</ul>` },
      ],
    },
    en: {
      title: 'Truco Royale support',
      desc: 'Help for the game Truco Royale: contact, changing phones, name and photo, reports and how to delete your account.',
      h1: 'Truco Royale support',
      lead: 'Brazilian truco with power cards. Get in touch, find answers and delete your account here.',
      related: `Want to delete your account? <a href="#delete-account">See how</a>. See also the <a href="${PRIVACY.en}">privacy policy</a>.`,
      sections: [
        { id: 'the-game', h: 'The game', html: `
<p>Truco Royale is a card game for iPhone, iPad and Android. You build a deck of 6 powers, play truco against the bot, against other people online or with a friend by code, and climb from bar to bar.</p>
<p>Signing in with Apple or Google is optional. The game uses it to recognize you and bring your account back on another phone. If you sign in with Google, you can also show your photo from there. We do not keep your email.</p>` },

        { id: 'contact', h: 'Contact us', html: `
<p>Write to <strong>${mail('Help with Truco Royale')}</strong>, in English or Portuguese. Tell us:</p>
<ul>
<li>what happened and on which day;</li>
<li>your phone model;</li>
<li>the name you use in the game.</li>
</ul>
<p>A screenshot helps. Never send a password.</p>` },

        { id: 'questions', h: 'Common questions', html: `
<h3>I am changing phones. How do I take my account?</h3>
<p>On the old phone, open Settings, find "Save your cap" and continue with Apple or Google. On the new one, do the same with the same account. If the game asks which one to keep, choose the one from Apple or Google. If one of the two is an Android phone, use Google.</p>
<h3>I lost my phone and had not signed in with Apple or Google.</h3>
<p>In that case the account cannot be brought back. Only Apple or Google can take it to another phone. To delete that account, see below.</p>
<h3>How do I change my name or photo?</h3>
<p>Tap your portrait on the home screen. "Change name" and "Change portrait" are there. To remove the Google photo, pick a portrait.</p>
<h3>I saw an offensive name or photo.</h3>
<p>In a match from the queue, tap pause and then "Block or report", or the flag that shows at the end. If it is a friend, open Friends, tap them and then "Options". If they only played with you, tap them under "Played with you" on the same screen. If it is serious, write to the email above too.</p>
<h3>My photo or name was removed.</h3>
<p>That happens when several people report it. If you think it was a mistake, write to us.</p>
<h3>Do I always play against people?</h3>
<p>No. When nobody is in line, a bot sits down with you. In 2 vs 2, the rival pair is made of bots. And if someone drops, a bot plays in that seat.</p>
<h3>Does it work offline?</h3>
<p>Yes, against the bot. The queue, friends and sign-in need the internet.</p>
<h3>I got "Update the game".</h3>
<p>Update it in your phone's store. To play together, you both need the same version.</p>
<h3>Does "Reset" delete my account?</h3>
<p>No. "Reset" starts the game over, and the account stays. To delete the account, see below.</p>${when(live.shop, `
<h3>I bought something and it did not show up, or I want a refund.</h3>
<p>In the game's shop, tap "Restore purchase". Refunds come from your phone's store: ${ext(LINKS.appleRefund, 'App Store')} or ${ext(LINKS.playRefund.en, 'Google Play')}.</p>`)}` },

        { id: 'delete-account', h: 'Delete your account', html: `
<h3>In the game</h3>
<ol>
<li>Open Settings on the home screen.</li>
<li>Tap "Delete account".</li>
<li>Confirm with "Delete".</li>
</ol>
<p>You need to be online. The button shows only if you already have an account.</p>
<h3>Without the game on your phone</h3>
<p>Write to ${mail('Delete my Truco Royale account')} with the subject "Delete my Truco Royale account". Tell us the name you used in the game and the last day you played. We may ask for another detail, so we do not delete someone else's account. We answer within 15 days.</p>
<h3>What goes and what stays</h3>
<p>Your name, photo, friends, scores, progress${live.notices ? ', sign-in and delivery address for notifications' : ' and sign-in'} are removed right away${when(live.shop || live.opinions, `, along with ${list([live.shop && 'the record of your purchases', live.opinions && 'the ideas and problems you sent'], 'and')}`)}. This cannot be undone.</p>
<p>These stay for a while, without your name: the number of the deleted account (90 days) and matches with other people (about 30 days). Backups last 7 days. ${when(live.measure, 'The usage statistics of the phone go within 30 days if you delete in the game, or within 1 year if you delete by email. ')}If your Google photo was reported, a code of that account stays until 180 days after the last report. Reports you made stay for up to 180 days, no longer linked to you. ${when(live.notices, 'Google may keep the delivery code for notifications for longer. ')}${when(live.ads, 'What Google received with the ads stays with it for as long as its policy says. ')}The cards on your phone stay there until you remove the game. If you play online again, the game creates a new account with them.</p>
<h3>Disconnect Apple or Google</h3>
<p>After you delete the account, take Truco Royale off their list too:</p>
<ul>
<li><strong>Apple:</strong> in the iPhone Settings, tap your name, then "Sign in with Apple", choose Truco Royale and tap "Delete". On a computer, go to ${ext(LINKS.appleAccount, 'account.apple.com')}.</li>
<li><strong>Google:</strong> open ${ext(LINKS.googleLinked, 'myaccount.google.com/linkedapps')}, choose Truco Royale and stop using Sign in with Google.</li>
</ul>` },
      ],
    },
  };

  return { privacy, support };
}
