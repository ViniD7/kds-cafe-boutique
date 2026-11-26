import { Location } from "../types/location";

export const locations: Location[] = [
  {
    id: "origin",
    name: "Pequiá, Município de Iúna — ES",
    type: "Origem do Café",
    category: "Região produtora",
    city: "Iúna",
    state: "ES",
    description: "Vertente Leste do Caparaó",
    coordinatesLabel: "20°21' S / 41°32' W",
    altitude: "1.400m MASL",
    latitude: -20.35,
    longitude: -41.5333,
    zoom: 12,
    tags: ["Terroir do Caparaó", "Sítio Boa Vista", "Tradição Familiar 1969"],
    features: [
      "Solo granítico mineral com maturação lenta em altitude",
      "Colheita manual seletiva fruto a fruto em encostas íngremes",
      "Secagem em terreiros suspensos ventilados pelo Parque Nacional",
    ],
    googleMapsUrl: "https://maps.google.com/?q=-20.3500,-41.5333",
  },
  {
    id: "cafe",
    name: "KDS Café — Praia de Itaparica",
    type: "Cafeteria",
    category: "Cafeteria",
    city: "Vila Velha",
    state: "ES",
    address: "Rodovia do Sol, 808, Loja 2 — Ilha de Veneza",
    neighborhood: "Praia de Itaparica",
    description: "Vila Velha — ES",
    coordinatesLabel: "20°21'44\" S / 40°17'54\" W",
    latitude: -20.3624,
    longitude: -40.2985,
    zoom: 15.5,
    tags: ["Atelier de Cafés Especiais", "Extrações de Precisão", "Cookie Cups"],
    features: [
      "Cardápio completo de cafés especiais pontuados 86+ SCA",
      "Métodos de extração orientados por baristas (V60, Prensa, Drip)",
      "Ambiente sensorial minimalista e atendimento consultivo",
    ],
    googleMapsUrl:
      "https://maps.google.com/?q=Rodovia+do+Sol,+808,+Praia+de+Itaparica,+Vila+Velha+-+ES",
  },
];
