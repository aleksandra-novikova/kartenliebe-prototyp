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
| Produktfotos, Bild Öko-Papier | vom Team geliefert (`assets/photos/`) |
| Icons Kalendertyp und Format, handgezeichnete Auswahlrahmen | vom Team geliefert (`assets/icons/`) |
| Format-Icons Tischkalender (`format-*.svg`) | kartenliebe.de (Icon-API der Seite) |
| Formate, Aufhängungen, Papiere, Grundpreise, Startmonate, Liste der 114 Designs | kartenliebe.de, Stand 02.12.2026 (`data-product.js`, `data-designs.js`) |
| Papier-Aufpreise (Gmund +5,00 €, Hahnemühle +4,00 €, Öko +3,50 €) | Screenshot der Kartenliebe-Auswahlliste vom Team |

### Annahmen (in `data-product.js` mit „ANNAHME“ markiert)

- **Veredelung:** Bestätigt sind +6,00 € für A4 hoch und +7,00 € für A3 quer (laut Seite). Für die übrigen Formate gilt 7 € bei A3 und 30×30, sonst 6 €.
- **Mengenrabatt:** Figma zeigt „Ab 4 Stück: 25,15 €“ bei 25,95 €. Umgesetzt als 0,80 € weniger pro Stück ab 4 Stück.
- **Holzfuß (Tischkalender):** gleicher Aufpreis wie Holzblock, 6,00 €.
- **Design-Bilder:** Nur Colorful Life, Golden Brush und Momente haben Bilder aus Figma; alle anderen Designs zeigen einen Platzhalter mit Namen.

## Nicht Teil des Prototyps

Header und Navigation sind Bilder aus Figma und nicht klickbar. „Jetzt gestalten“ zeigt nur einen Hinweis.
