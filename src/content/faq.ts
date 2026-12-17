export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "O que é o Max Player e o que ele faz de diferente?",
    a: "O Max Player é uma assinatura de IPTV pensada para quem se importa com o player: abertura rápida da grade, troca de canal ágil e reprodução estável em 4K, Full HD e HD. São mais de 30.000 canais ao vivo, filmes e séries direto pela internet, com acesso enviado pelo WhatsApp e instalação guiada no seu aparelho.",
  },
  {
    q: "O Max Player trava ou fica carregando no meio do jogo?",
    a: "A proposta do Max Player é desempenho: servidores H265 com CDN no Brasil e lista otimizada para o player responder rápido, mesmo nos horários de pico, como clássicos de futebol e estreias de séries. Se a sua conexão estiver estável, a imagem se mantém fluida, sem aquelas pausas de buffering.",
  },
  {
    q: "Em quais aparelhos e players o Max Player funciona?",
    a: "Funciona em Smart TV (Samsung, LG, Roku e Android TV), TV Box, Fire Stick, celulares Android e iPhone, computadores e receptores MAG. O acesso é compatível com os players mais usados do mercado e com listas M3U e protocolos HLS, MPEGTS e RTMP — a equipe indica o player ideal para o seu aparelho na ativação.",
  },
  {
    q: "Posso testar o desempenho antes de assinar?",
    a: "Pode. O teste grátis de 4 horas libera o catálogo completo para você medir na prática a velocidade de abertura, a qualidade 4K e a estabilidade nos seus canais preferidos, sem cartão e sem compromisso. É só pedir pelo WhatsApp.",
  },
  {
    q: "Quanto custa e como faço para pagar e ativar?",
    a: "Todos os planos já incluem 2 telas simultâneas: Mensal R$35, Trimestral R$100, Semestral R$170 e Anual R$300. Você escolhe o plano no WhatsApp, paga por Pix, cartão ou boleto pelo link oficial e recebe o acesso ativado em poucos minutos, com o passo a passo de instalação do player.",
  },
  {
    q: "O Max Player oferece suporte após a compra?",
    a: "Sim. Atendimento humano todos os dias pelo WhatsApp, com ajuda na instalação do player, configuração da lista, ajustes de qualidade e de desempenho, além de dúvidas sobre a renovação do seu acesso.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Quantas telas posso usar ao mesmo tempo?",
    a: "Cada plano Max Player já vem com 2 telas simultâneas inclusas, sem custo extra — por exemplo, a TV da sala e o celular ao mesmo tempo. Se precisar de mais pontos, é possível adicionar telas extras pelo mesmo WhatsApp do atendimento.",
  },
  {
    q: "Qual velocidade de internet o Max Player precisa para rodar bem?",
    a: "O mínimo recomendado é 15 Mbps para conteúdo em HD e 30 Mbps para 4K. Para extrair o máximo desempenho do player, prefira cabo Ethernet ou Wi-Fi 5 GHz perto do aparelho; isso reduz o tempo de abertura dos canais e evita engasgos.",
  },
  {
    q: "O Max Player é um serviço de quê, exatamente?",
    a: "O Max Player é um serviço de distribuição de listas de acesso para players de IPTV. Cabe ao cliente utilizar o conteúdo de acordo com a legislação vigente no país.",
  },
  {
    q: "Como renovar meu plano Max Player?",
    a: "Chame no WhatsApp alguns dias antes do vencimento. A renovação é imediata e mantém o mesmo acesso, com suas configurações, favoritos e organização de canais do player preservados.",
  },
];
