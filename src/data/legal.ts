import { site } from "@/data/site";

export type LegalSlug = "privacidade" | "termos" | "cookies" | "reembolso";
export type LegalSection = { heading: string; paragraphs: string[] };
export type LegalDocument = {
  slug: LegalSlug;
  title: string;
  description: string;
  sections: LegalSection[];
};

const { company } = site;
const controller = [company.legalName, company.document].filter(Boolean).join(", ");
const contactChannels = [company.email, `WhatsApp +${site.whatsappNumber}`].filter(Boolean).join(" ou ");
const bookingHost = new URL(site.bookingUrl).hostname;

export const legalDocuments: LegalDocument[] = [
  {
    slug: "privacidade",
    title: "Política de privacidade",
    description: `Como ${site.name} trata dados pessoais, conforme a Lei Geral de Proteção de Dados (LGPD).`,
    sections: [
      {
        heading: "Quem é o responsável",
        paragraphs: [
          `Os dados tratados a partir deste site são de responsabilidade de ${controller}. Para falar sobre seus dados, use ${contactChannels}.`,
        ],
      },
      {
        heading: "Quais dados tratamos e por quê",
        paragraphs: [
          "Este site não tem formulários, cadastro, login nem comentários, e não coleta dados pessoais por conta própria.",
          `Ao tocar em um botão de agendamento, você é levado ao sistema de agenda online (${bookingHost}), um serviço de terceiros. Lá você informa os dados necessários para marcar o horário, como nome, telefone, serviço, dia e horário, e o sistema envia lembretes do agendamento por notificação. Se você falar conosco pelo WhatsApp, os dados que enviar, como nome, telefone e, no atendimento a domicílio, o endereço, são usados somente para combinar e realizar o atendimento.`,
          "Tratamos apenas os dados necessários para essa finalidade.",
        ],
      },
      {
        heading: "Base legal",
        paragraphs: [
          "O tratamento ocorre para executar o atendimento que você solicitou e os procedimentos preliminares a ele (LGPD, art. 7º, inciso V), para cumprir obrigações legais (inciso II) e, quando você autorizar, para usos opcionais, como a divulgação de fotos do seu atendimento (inciso I).",
        ],
      },
      {
        heading: "Dados técnicos de acesso",
        paragraphs: [
          "O serviço de hospedagem do site pode registrar dados técnicos de acesso, como endereço IP, tipo de navegador e data e hora da visita, para segurança e funcionamento. Não usamos esses dados para identificar você nem para publicidade.",
        ],
      },
      {
        heading: "Compartilhamento",
        paragraphs: [
        `Não vendemos seus dados. Os dados do agendamento ficam no sistema de agenda online (${bookingHost}), que os trata em nome de ${company.legalName} para organizar horários e enviar lembretes. WhatsApp, Instagram e Google Maps também são serviços de terceiros: ao abrir os links deles, você passa a seguir as políticas de privacidade de cada um.`,
        ],
      },
      {
        heading: "Imagens de atendimentos",
        paragraphs: [
          "Fotos e vídeos de clientes só são publicados com autorização por escrito. Você pode retirar a autorização a qualquer momento, e a imagem será removida do site e das redes sob nosso controle em prazo razoável.",
        ],
      },
      {
        heading: "Por quanto tempo guardamos",
        paragraphs: [
          "Guardamos os dados do agendamento pelo tempo necessário para o atendimento e para cumprir obrigações legais. Depois disso, eles são apagados ou anonimizados.",
        ],
      },
      {
        heading: "Seus direitos",
        paragraphs: [
          "Você pode pedir confirmação do tratamento, acesso, correção, anonimização, eliminação, portabilidade, informação sobre compartilhamento e revogação do consentimento (LGPD, art. 18), pelo contato indicado acima.",
          "Se achar que seus dados não foram tratados corretamente, você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).",
        ],
      },
      {
        heading: "Crianças e adolescentes",
        paragraphs: [
          "O atendimento de menores de 18 anos exige a presença ou a autorização de um responsável, e os dados deles são tratados no melhor interesse do menor.",
        ],
      },
      {
        heading: "Segurança e alterações",
        paragraphs: [
          "Adotamos medidas razoáveis para proteger os dados. Esta política pode mudar, e a data da última atualização aparece no topo da página.",
        ],
      },
    ],
  },
  {
    slug: "termos",
    title: "Termos de uso",
    description: `Regras de uso do site de ${site.name}.`,
    sections: [
      {
        heading: "Sobre o site",
        paragraphs: [
         `Este site apresenta os serviços de ${site.name} e leva você à agenda online para marcar horário. O site em si não realiza vendas nem recebe pagamentos.`,
        ],
      },
      {
        heading: "Serviços e preços",
        paragraphs: [
         "Os serviços e valores exibidos são informativos e valem para a data da consulta. O valor final e a disponibilidade de dia e horário são confirmados na agenda online ou pelo WhatsApp antes do atendimento.",
        ],
      },
      ...(site.homeService
        ? [
            {
              heading: "Atendimento a domicílio",
              paragraphs: [
                "O atendimento a domicílio depende de disponibilidade de agenda e de local, combinados antes pelo WhatsApp.",
              ],
            },
          ]
        : []),
      {
        heading: "Saúde e cuidados",
        paragraphs: [
          "Avise antes do atendimento se você tem alergia, pele sensível, condição de saúde ou usa medicamentos que possam afetar o procedimento. Os resultados variam de pessoa para pessoa.",
        ],
      },
      {
        heading: "Propriedade intelectual",
        paragraphs: [
          "Logotipo, textos, fotos e vídeos deste site pertencem à responsável ou são usados com autorização, e não podem ser copiados ou reutilizados sem permissão (Lei nº 9.610/1998).",
        ],
      },
      {
        heading: "Uso do site e links de terceiros",
        paragraphs: [
          "Você se compromete a usar o site de forma lícita. Os links para WhatsApp, Instagram e Google Maps levam a serviços de terceiros, que têm regras próprias.",
        ],
      },
      {
        heading: "Disponibilidade",
        paragraphs: [
          "Buscamos manter o site disponível e correto, mas ele pode ficar fora do ar ou conter erros. Isso não afeta seus direitos como consumidor.",
        ],
      },
      {
        heading: "Lei aplicável e foro",
        paragraphs: [
          "Estes termos seguem a lei brasileira, incluindo o Código de Defesa do Consumidor. Fica eleito o foro do domicílio do consumidor.",
        ],
      },
    ],
  },
  {
    slug: "cookies",
    title: "Política de cookies",
    description: `Como o site de ${site.name} usa cookies e armazenamento no navegador.`,
    sections: [
      {
        heading: "O que são cookies",
        paragraphs: [
          "Cookies são pequenos arquivos que um site grava no seu aparelho para lembrar informações sobre a sua visita.",
        ],
      },
      {
        heading: "O que este site usa",
        paragraphs: [
          "Este site não usa cookies nem ferramentas de rastreamento, de análise de audiência ou de publicidade.",
        ],
      },
      {
        heading: "Armazenamento de sessão",
        paragraphs: [
          "Usamos o armazenamento de sessão do navegador apenas para lembrar, durante a sua visita, que a animação de abertura já foi exibida. Esse dado fica no seu aparelho, não identifica você e é apagado quando você fecha a aba.",
        ],
      },
      {
        heading: "Serviços de terceiros",
        paragraphs: [
          `Ao abrir os links da agenda online (${bookingHost}), do WhatsApp, do Instagram ou do Google Maps, esses serviços podem usar cookies próprios, regidos pelas políticas deles. Este site não controla esses cookies.`,
        ],
      },
      {
        heading: "Se isso mudar",
        paragraphs: [
          "Se um dia passarmos a usar cookies não essenciais, como os de análise de audiência, pediremos seu consentimento antes e atualizaremos esta página.",
        ],
      },
      {
        heading: "Como controlar",
        paragraphs: [
          "Você pode apagar ou bloquear dados de sites nas configurações do seu navegador.",
        ],
      },
    ],
  },
  {
    slug: "reembolso",
    title: "Cancelamento e reembolso",
    description: `Regras de cancelamento, remarcação e devolução de valores de ${site.name}.`,
    sections: [
      {
        heading: "Como funciona o agendamento",
        paragraphs: [
"O agendamento é feito na agenda online. Este site não cobra nem recebe pagamentos.",        ],
      },
      {
        heading: "Cancelar ou remarcar",
        paragraphs: [
          `Pedimos que cancelamentos e remarcações sejam avisados pelo WhatsApp com pelo menos ${site.cancellationNoticeHours} horas de antecedência, para liberar o horário para outras pessoas.`,
        ],
      },
      {
        heading: "Pagamento antecipado",
        paragraphs: [
          "Se tiver sido combinado algum pagamento antecipado e o serviço ainda não tiver sido realizado, o cancelamento dentro do prazo acima garante a devolução integral do valor pago. Fora desse prazo, as condições são combinadas diretamente, respeitando o Código de Defesa do Consumidor.",
        ],
      },
      {
        heading: "Direito de arrependimento",
        paragraphs: [
          "Nas contratações feitas a distância, vale o direito de arrependimento de 7 dias previsto no art. 49 do Código de Defesa do Consumidor, quando aplicável ao serviço contratado.",
        ],
      },
      {
        heading: "Problemas no serviço",
        paragraphs: [
          "Se o resultado não estiver como combinado, avise pelo WhatsApp o quanto antes para que o serviço seja refeito ou ajustado. Quando isso não for possível, o valor pago é devolvido ou abatido, conforme o art. 20 do Código de Defesa do Consumidor.",
        ],
      },
      {
        heading: "Cancelamento pela profissional",
        paragraphs: [
          "Se for necessário cancelar um atendimento, avisaremos o quanto antes e ofereceremos nova data ou a devolução integral de qualquer valor pago.",
        ],
      },
    ],
  },
];

export const legalSlugs: LegalSlug[] = legalDocuments.map((document) => document.slug);

export const legalLinks = legalDocuments.map((document) => ({
  slug: document.slug,
  label: document.title,
}));