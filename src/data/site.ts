export type Service = {
  id: string;
  name: string;
  description: string;
  price: number;
};

export const site = {
  name: "Larissa Chagas",
  tagline: "Sobrancelhas desenhadas para o seu rosto, no seu tempo e no seu lugar.",
  whatsappNumber: "5571999365011",
  bookingUrl: "https://app.agenda.beauty/agenda_9a38371239",
  address: "R. Maria Amorim Silva, 54 - Jardim Ipitanga, Lauro de Freitas - BA",
  instagram: "https://www.instagram.com/larissachagas.brows/",
  instagramHandle: "@larissachagas.brows",
  homeService: true,
  company: {
  legalName: "Larissa Chagas",
  document: "",
  email: "chagas.designersobrancelhas@gmail.com",
  updatedAt: "28 de novembro de 2026",
},
cancellationNoticeHours: 24,
  schedule: "Atendimento somente com agendamento",
  services: [
    {
      id: "henna",
      name: "Design personalizado com henna",
      description:
  "Desenho feito sob medida para o formato do seu rosto, com henna para preencher falhas e dar definição ao desenho.",
      price: 30,
    },
    {
      id: "design",
      name: "Design personalizado",
      description:
        "Modelagem feita sob medida para o formato do seu rosto, valorizando o seu olhar de forma natural.",
      price: 25,
    },
  ] satisfies Service[],
};