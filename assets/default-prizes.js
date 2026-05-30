const DEFAULT_PRIZES = [
  { name: 'Vet DX + น้องชิกกี้', color: '#ff6b6b', odds: 0 },
  { name: '3,000 points', color: '#4ecdc4', odds: 0 },
  { name: 'ตุ๊กตาไก่', color: '#74b9ff', odds: 100 },

  { name: '2,000 E-Credit', color: '#ffe66d', odds: 5, guaranteeEnabled: true },
  { name: '200 Coins', color: '#a8e6cf', odds: 50, guaranteeEnabled: true },
  { name: 'VIP card', color: '#ff8787', odds: 50, guaranteeEnabled: true },

  { name: 'V Card', color: '#fd79a8', odds: 100 }
].map((p) => ({ ...p, imageUrl: '', imageMode: 'sticker', imageScale: 100 }));
