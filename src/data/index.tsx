import { ImageSourcePropType } from "react-native";

export type Fight = {
  id: string;
  titulo: string;
  anime: string;
  descricao: string;
  nota: number;
  confronto: string;
  videoId: string; // ID ou URL do vídeo do YouTube
  img: ImageSourcePropType;
};

export const fights: Fight[] = [
  {
    id: "naruto-vs-sasuke",
    titulo: "Naruto VS Sasuke",
    anime: "Naruto Shippuden",
    descricao: "Uma das batalhas mais marcantes de Naruto Shippuden.",
    nota: 9.8,
    confronto: "Naruto Uzumaki VS Sasuke Uchiha",
    videoId: "hgxQ5k1OmrY",
    img: require("@/assets/naruto.webp"),
  },
  {
    id: "gaara-vs-lee",
    titulo: "Gaara VS Rock Lee",
    anime: "Naruto",
    descricao: "Um dos duelos mais intensos dos Exames Chunin, força bruta contra taijutsu.",
    nota: 9.5,
    confronto: "Rock Lee VS Gaara",
    videoId: "Z2C8gjRrnbk",
    img: require("@/assets/lee.jpg"),
  },
  {
    id: "gon-vs-pitou",
    titulo: "Gon VS Neferpitou",
    anime: "Hunter x Hunter",
    descricao: "O confronto que marca a transformação mais chocante da série.",
    nota: 9.9,
    confronto: "Gon Freecss VS Neferpitou",
    videoId: "IGJp-WMo0_A",
    img: require("@/assets/gon.jpg"),
  },
];