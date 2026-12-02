export interface Product { id: number; name: string; price: number; }

export const PRODUCTS: readonly Product[] = Object.freeze([
  { id: 1, name: 'Clavier mécanique', price: 89 },
  { id: 2, name: 'Souris ergonomique', price: 45 },
  { id: 3, name: 'Écran 27 pouces', price: 279 },
  { id: 4, name: 'Casque audio', price: 129 },
  { id: 5, name: 'Webcam HD', price: 59 },
  { id: 6, name: 'Clavier compact', price: 69 },
  { id: 7, name: 'Tapis de souris XXL', price: 25 },
  { id: 8, name: 'Station d’accueil', price: 189 },
  { id: 9, name: 'Microphone USB', price: 99 },
  { id: 10, name: 'Hub USB-C', price: 35 },
  { id: 11, name: 'Bras d’écran', price: 79 },
  { id: 12, name: 'Clavier sans fil', price: 55 },
].map(p => Object.freeze(p)));
