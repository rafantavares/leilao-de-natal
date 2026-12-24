// 1) Configuração do Firebase (projeto leilao-de-natal)
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBJzbagr2IMr9unxlTjk3BEJ3yA1LibPpY",
  authDomain: "leilao-de-natal.firebaseapp.com",
  databaseURL: "https://leilao-de-natal-default-rtdb.firebaseio.com",
  projectId: "leilao-de-natal",
  storageBucket: "leilao-de-natal.firebasestorage.app",
  messagingSenderId: "893491195970",
  appId: "1:893491195970:web:0c991cb3e3acc2076bfddb"
};

// 2) Regras do leilão
const SENHA_CONTROLE = "natal";
const DINHEIRO_INICIAL = 1000;
const MAX_PARTICIPANTES = 3;
const MAX_PRESENTES = 4;

// 3) Prêmios: nome grande na TV + descrição embaixo
const PREMIOS = [
  { nome: "Tecladinho", desc: "Piano de brinquedo, pilhas inclusas" },
  { nome: "Kit banho", desc: "Porta-escova, bucha e saboneteira" },
  { nome: "Kit relógios", desc: "Todos quebrados, mas certos duas vezes por dia" },
  { nome: "Ursinho Eu Amo Você", desc: "Uma declaração de amor de pelúcia" },
  { nome: "Kit limpeza", desc: "Bucha, esponja e espanador" },
  { nome: "Kit vidro brilhando", desc: "Cristalizador de vidros e flanela. Carro não incluso" },
  { nome: "Kit pintura", desc: "Tinta guache, pincel e giz de cera" },
  { nome: "Saca-rolha", desc: "O vinho fica por sua conta" },
  { nome: "Estilete", desc: "Multiuso, novo na embalagem" },
  { nome: "Trena", desc: "Cinco metros de pura emoção" },
  { nome: "Pix de R$ 5", desc: "Esse é dinheiro de verdade" },
  { nome: "Camiseta de congresso", desc: "Moda universitária, quase sem uso" }
];
