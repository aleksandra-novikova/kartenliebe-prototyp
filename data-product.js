// Produktdaten "Our Journey" (Wandkalender).
// Quelle: kartenliebe.de Produktseite, Stand 02.12.2026.
// Mit "ANNAHME" markierte Werte stehen nicht auf der Seite und stammen aus dem Figma-Design oder sind geschätzt.

window.PRODUCT = {
  name: 'Our Journey',

  types: [
    { id: 'wandkalender', label: 'Wandkalender', img: 'assets/icons/typ-wandkalender.png',
      formats: ['a4-hoch', 'a4-quer', 'a3-hoch', 'a3-quer', '200-200', '300-300'],
      mountings: ['spirale', 'holzblock', 'lochung'] },
    { id: 'tischkalender', label: 'Tischkalender', img: 'assets/icons/typ-tischkalender.png',
      formats: ['a6-hoch', 'a6-quer', 'a5-quer', '265-120'],
      mountings: ['spirale', 'holzfuss', 'ohne'] },
    { id: 'terminkalender', label: 'Terminkalender', img: 'assets/icons/typ-terminkalender.png',
      formats: ['a3-hoch', 'a3-quer'],
      mountings: ['spirale', 'holzblock', 'lochung'] },
    { id: 'familienplaner', label: 'Familienplaner', img: 'assets/icons/typ-familienplaner.png',
      formats: ['150-400'],
      mountings: ['spirale', 'holzblock', 'lochung'] },
    { id: 'kuechenkalender', label: 'Küchenkalender', img: 'assets/icons/typ-kuechenkalender.png',
      formats: ['130-300', '150-400'],
      mountings: ['spirale', 'holzblock', 'lochung'] },
  ],

  // Grundpreis pro Stück je Kalendertyp und Format (priceCurrent von der Seite)
  prices: {
    wandkalender:   { 'a4-hoch': 19.95, 'a4-quer': 19.95, 'a3-hoch': 25.95, 'a3-quer': 25.95, '200-200': 16.95, '300-300': 28.95 },
    tischkalender:  { 'a6-hoch': 13.95, 'a6-quer': 13.95, 'a5-quer': 15.95, '265-120': 19.95 },
    terminkalender: { 'a3-hoch': 25.95, 'a3-quer': 25.95 },
    familienplaner: { '150-400': 19.95 },
    kuechenkalender: { '130-300': 18.95, '150-400': 19.95 },
  },

  // w/h in mm; img = Icon vom Team, imgW = Breite der Icon-Datei in px (bestimmt die Anzeigegröße)
  formats: {
    'a4-hoch': { label: 'A4 hoch', short: 'A4', w: 210, h: 297, img: 'assets/icons/format-a4-hoch.png', imgW: 148 },
    'a4-quer': { label: 'A4 quer', short: 'A4', w: 297, h: 210, img: 'assets/icons/format-a4-quer.png', imgW: 196 },
    'a3-hoch': { label: 'A3 hoch', short: 'A3', w: 288, h: 407, img: 'assets/icons/format-a3-hoch.png', imgW: 196 },
    'a3-quer': { label: 'A3 quer', short: 'A3', w: 407, h: 288, img: 'assets/icons/format-a3-quer.png', imgW: 243 },
    '200-200': { label: '20 × 20 cm', short: '20×20', w: 200, h: 200, img: 'assets/icons/format-20x20.png', imgW: 220 },
    '300-300': { label: '30 × 30 cm', short: '30×30', w: 288, h: 288, img: 'assets/icons/format-30x30.png', imgW: 256 },
    // Tischkalender-Icons von kartenliebe.de (SVG 24×24, Format darin maßstäblich) → imgW 280 = 70 px Box
    'a6-hoch': { label: 'A6 hoch', short: 'A6', w: 105, h: 148, img: 'assets/icons/format-a6-hoch.svg', imgW: 280 },
    'a6-quer': { label: 'A6 quer', short: 'A6', w: 148, h: 105, img: 'assets/icons/format-a6-quer.svg', imgW: 280 },
    'a5-quer': { label: 'A5 quer', short: 'A5', w: 210, h: 148, img: 'assets/icons/format-a5-quer.svg', imgW: 280 },
    '265-120': { label: '26,5 × 12 cm', short: '26,5×12', w: 265, h: 120, img: 'assets/icons/format-265-120.svg', imgW: 280 },
    '150-400': { label: '15 × 40 cm', short: '15×40', w: 150, h: 400 },
    '130-300': { label: '13 × 30 cm', short: '13×30', w: 130, h: 300 },
  },

  // Aufpreise Papier laut Kartenliebe-Auswahlliste (Screenshot vom Team)
  // Bild Öko-Papier vom Team geliefert
  papers: [
    { id: 'standard-fotopapier', label: 'Foto-Papier seidenmatt', lines: ['Foto-Papier', 'seidenmatt'], img: 'assets/figma/papier-foto.png', refinable: true, surcharge: 0 },
    { id: 'feinstpapier-weiss', label: 'Feinst-Papier matt weiß', lines: ['Feinst-Papier', 'matt weiß'], img: 'assets/figma/papier-feinst.png', refinable: true, surcharge: 0 },
    { id: 'gmund-papier', label: 'Gmund Papier', lines: ['Gmund Papier', ''], img: 'assets/figma/papier-gmund.png', refinable: true, surcharge: 5 },
    { id: 'hahnemuehle-papier', label: 'Hahnemühle Papier', lines: ['Hahnemühle', 'Papier'], img: 'assets/figma/papier-hahnemuehle.png', refinable: false, surcharge: 4 },
    { id: 'oeko-papier', label: 'Öko Papier', lines: ['Öko Papier', ''], img: 'assets/photos/papier-oeko.png', refinable: true, surcharge: 3.5 },
  ],
  // Tischkalender mit Holzfuß gibt es laut Seite nicht auf Gmund Papier
  papersExcluded: { holzfuss: ['gmund-papier'] },

  // Aufpreis Veredelung: +6,00 € bei A4 hoch (vom Team bestätigt), +7,00 € bei A3 quer (laut Seite).
  // ANNAHME für die übrigen Formate: 7 € für A3 und 30×30, sonst 6 €.
  refinements: [
    { id: '', label: 'Ohne Veredelung' },
    { id: 'gold', label: 'Gold', css: 'linear-gradient(-45deg, #f9e19f 5%, #9b7e40 49%, #f9e19f 94%)', border: 'transparent' },
    { id: 'silber', label: 'Silber', css: 'linear-gradient(-45deg, #f0f0f0 5%, #929292 49%, #dadada 94%)', border: '#686868' },
    { id: 'rosegold', label: 'Roségold', css: 'linear-gradient(-45deg, #f99f9f 5%, #ba5e5e 49%, #f99f9f 94%)', border: '#6d2c2c' },
    { id: 'relief', label: 'Relief', css: 'linear-gradient(-45deg, #ffffff 5%, #f3e5d8 49%, #ffffff 94%)', border: '#767676' },
  ],
  refinementSurcharge(formatId) {
    return ['a3-hoch', 'a3-quer', '300-300'].includes(formatId) ? 7 : 6;
  },

  // Aufpreis Holzblock +6,00 € laut Figma; Holzfuß: ANNAHME gleicher Preis
  mountings: {
    spirale:   { label: 'Spirale', img: 'assets/figma/aufh-spirale.png', surcharge: 0 },
    holzblock: { label: 'Holzblock', img: 'assets/figma/aufh-holzblock.png', surcharge: 6 },
    lochung:   { label: 'Lochung', img: 'assets/figma/aufh-lochung.png', surcharge: 0 },
    holzfuss:  { label: 'Holzfuß', surcharge: 6 },
    ohne:      { label: 'Ohne', surcharge: 0 },
  },

  // Startmonate laut Seite (Januar 2027 vorausgewählt)
  startMonths: ['2027-01', '2027-02', '2027-03', '2027-04', '2027-05', '2027-06', '2027-07',
    '2027-08', '2027-09', '2027-10', '2027-11', '2027-12', '2028-01'],

  // Mengenrabatt laut Figma: "Ab 4 Stück: 25,15 € pro Stück" bei 25,95 € → ANNAHME: 0,80 € weniger pro Stück
  bulk: { from: 4, discount: 0.80 },

  photos: [
    // 01 und 02 sind auf das Seitenverhältnis der Bildfläche gebracht, Kalender gleich groß und mittig
    { src: 'assets/photos/01-ansicht.webp', alt: 'Wandkalender Our Journey: Titelblatt 2027 und Januarblatt' },
    { src: 'assets/photos/02-april-juli.webp', alt: 'Wandkalender Our Journey: Blätter April und Juli' },
    { src: 'assets/photos/03-detail.webp', alt: 'Detailansicht mit Goldveredelung' },
    { src: 'assets/photos/04-wand.webp', alt: 'Wandkalender an der Wand' },
  ],
};
