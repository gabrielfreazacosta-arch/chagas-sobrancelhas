export type MediaItem = {
  id: string;
  type: "photo" | "video";
  title: string;
  alt: string;
  ratio: string;
  src?: string;
  poster?: string;
  focus?: string;
};

export const media: MediaItem[] = [
  {
    id: "m13",
    type: "photo",
    title: "Design Personalizado",
    alt: "Pessoa de cabelo ruivo, deitada em cadeira branca, olhando para a câmera com as sobrancelhas desenhadas",
    ratio: "aspect-[3/4]",
    src: "/media/trabalho-13.webp",
  },
  {
    id: "m10",
    type: "photo",
    title: "Design Personalizado com Henna",
    alt: "Pessoa de cabelo cacheado sorrindo para a câmera, com as sobrancelhas desenhadas",
    ratio: "aspect-[3/4]",
    src: "/media/trabalho-10.webp",
  },
  {
    id: "m1",
    type: "photo",
    title: "Design Personalizado",
    alt: "Close do rosto de uma pessoa com as sobrancelhas recém-desenhadas, olhando para a câmera",
    ratio: "aspect-[3/4]",
    src: "/media/trabalho-01.webp",
  },
  {
    id: "m2",
    type: "photo",
    title: "Design Personalizado",
    alt: "Pessoa deitada em maca rosa com as sobrancelhas desenhadas e bem definidas",
    ratio: "aspect-[3/4]",
    src: "/media/trabalho-02.webp",
  },
  {
    id: "m3",
    type: "photo",
    title: "Design Personalizado com Henna",
    alt: "Pessoa de cabelo cacheado com as sobrancelhas desenhadas com henna, deitada em uma maca",
    ratio: "aspect-[3/4]",
    src: "/media/trabalho-03.webp",
  },
  {
    id: "m4",
    type: "photo",
    title: "Design Personalizado",
    alt: "Pessoa de olhos fechados, deitada em maca rosa, com as sobrancelhas bem desenhadas",
    ratio: "aspect-[3/4]",
    src: "/media/trabalho-04.webp",
  },
  {
    id: "m5",
    type: "photo",
    title: "Design Personalizado com Henna",
    alt: "Close do rosto de uma pessoa com as sobrancelhas desenhadas com henna",
    ratio: "aspect-[3/4]",
    src: "/media/trabalho-05.webp",
  },
  {
    id: "m6",
    type: "photo",
    title: "Design Personalizado com Henna",
    alt: "Pessoa de touca descartável durante o procedimento, com uma sobrancelha pronta e a outra com a henna aplicada",
    ratio: "aspect-[3/4]",
    src: "/media/trabalho-06.webp",
  },
  {
    id: "m7",
    type: "photo",
    title: "Design Personalizado com Henna",
    alt: "Close das sobrancelhas de uma pessoa com design personalizado e henna",
    ratio: "aspect-[3/4]",
    src: "/media/trabalho-07.webp",
  },
  {
    id: "m8",
    type: "photo",
    title: "Design com Henna em Sobrancelhas Micropigmentadas",
    alt: "Pessoa de olhos fechados com as sobrancelhas micropigmentadas e finalizadas com design em henna",
    ratio: "aspect-[3/4]",
    src: "/media/trabalho-08.webp",
  },
  {
    id: "m9",
    type: "photo",
    title: "Design Personalizado com Henna",
    alt: "Pessoa sorrindo, sentada em cadeira branca, com as sobrancelhas desenhadas com henna",
    ratio: "aspect-[3/4]",
    src: "/media/trabalho-09.webp",
  },
 
  {
    id: "m14",
    type: "photo",
    title: "Design Personalizado com Henna",
    alt: "Pessoa de barba, deitada em cadeira branca, olhando para a câmera com as sobrancelhas desenhadas",
    ratio: "aspect-[3/4]",
    src: "/media/trabalho-14.webp",
  },
];