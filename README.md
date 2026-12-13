# Käsekästchen

Ein Browser-Spiel für zwei Spieler am selben Gerät – als eine einzige HTML-Datei, ohne Abhängigkeiten.

## Spielen

Online: https://schmidthorsten89-beep.github.io/kaesekaestchen/

Oder lokal `index.html` im Browser öffnen.

### Als App installieren

- **Android / Chrome:** Seite öffnen → Knopf „Als App installieren“ oder Menü ⋮ → „App installieren“.
- **iPad / iPhone (Safari):** Teilen-Symbol → „Zum Home-Bildschirm“.

Die App hat die eindeutige ID `/kaesekaestchen/?app=kaesekaestchen` und funktioniert nach der Installation auch offline.
Bei Änderungen an den Dateien `VERSION` in `sw.js` erhöhen.

## Regeln

- Die Spieler wählen abwechselnd einen Punkt und dann einen benachbarten Punkt – das Spiel verbindet die beiden.
- Wer ein Feld schließt, bekommt einen Punkt und ist nochmal dran.
- Sind alle Verbindungen gezogen, gewinnt der Spieler mit den meisten Feldern.

## Einstellungen

- **Form:** Dreiecke (zufällig verteilte Punkte) oder Rechtecke (unregelmäßiges Gitter)
- **Größe:** Klein, Mittel, Groß
- **Spieler:** Name und Farbe frei wählbar
