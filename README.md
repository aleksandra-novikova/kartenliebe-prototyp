# Kartenliebe – interaktiver Prototyp

Klickbarer Prototyp der Produktseite **„Our Journey“ (Wandkalender)** aus der Figma-Datei *Kartenliebe – Case Study* (Frame-Gruppe `finals`).
Reines HTML/CSS/JavaScript, ohne Framework und ohne Build-Schritt.

## Starten

Die Seite muss über einen Webserver laufen, weil die Icons als CSS-Masken geladen werden und Browser das bei `file://` blockieren.

```bash
python3 -m http.server 8000
```

Danach http://localhost:8000 öffnen. Alternativ geht GitHub Pages.

## Was funktioniert

- **Konfigurator:** Optionen auf- und zuklappen; Kalendertyp, Format, Papier, Veredelung, Aufhängung und Startmonat wählen. Die Optionen hängen voneinander ab, zum Beispiel ist bei Hahnemühle-Papier keine Veredelung möglich.
- **Preis:** Menge über +/− oder per Eingabe, Gesamtpreis und Mengenrabatt werden live berechnet.
- **Galerie:** Auf dem Desktop wechselt ein Klick auf ein Vorschaubild das Hauptbild, auf dem Handy wischt man mit Pfeilen und Punkten. Ein Klick auf das Bild öffnet die Lightbox (Pfeile, Tastatur, Esc).
- **Merken und Teilen:** Herz an/aus, Teilen kopiert den Link.
- **Versandinfo** klappt auf.
- **Empfehlungen:** Filter-Panel mit Kalendertyp, Format und Sortierung; entfernbare Filter-Chips; „Mehr Designs anzeigen“.
- **Responsiv:** Desktop (1440), Tablet und Mobil (390).

## Datenquellen

| Was | Woher |
|---|---|
| Layout, Farben, Schriften, Icons, Options-Bilder, Header | Figma (`assets/figma/`) |
| Produktfotos | vom Team geliefert (`assets/photos/`) |
| Formate, Aufhängungen, Papiere, Grundpreise, Startmonate, Liste der 114 Designs | kartenliebe.de, Stand 02.12.2026 (`data-product.js`, `data-designs.js`) |

### Annahmen (in `data-product.js` mit „ANNAHME“ markiert)

- **Veredelung:** +6,00 € (laut Figma, A4) bzw. +7,00 € (laut Seite, A3 quer). Umgesetzt als 7 € für A3 und 30×30, sonst 6 €.
- **Papier-Aufpreise:** Für Gmund und Hahnemühle unbekannt, daher 0 €.
- **Mengenrabatt:** Figma zeigt „Ab 4 Stück: 25,15 €“ bei 25,95 €. Umgesetzt als 0,80 € weniger pro Stück ab 4 Stück.
- **Holzfuß (Tischkalender):** gleicher Aufpreis wie Holzblock, 6,00 €.
- **Design-Bilder:** Nur Colorful Life, Golden Brush und Momente haben Bilder aus Figma; alle anderen Designs zeigen einen Platzhalter mit Namen.

## Nicht Teil des Prototyps

Header und Navigation sind Bilder aus Figma und nicht klickbar. „Jetzt gestalten“ zeigt nur einen Hinweis.
