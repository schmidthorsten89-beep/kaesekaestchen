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

- Die Spieler wählen abwechselnd zwei Punkte – das Spiel verbindet die beiden.
- **Dreiecke:** Beliebige Punkte dürfen verbunden werden, solange die Linie keine andere kreuzt und durch keinen Punkt geht. Ein Dreieck zählt, wenn kein Punkt mehr darin liegt.
- **Rechtecke:** Nur waagrecht oder senkrecht benachbarte Punkte.
- Wer ein Feld schließt, bekommt einen Punkt und ist nochmal dran.
- Ist keine Verbindung mehr möglich, gewinnt der Spieler mit den meisten Feldern.

## Einstellungen

- **Form:** Dreiecke (zufällig verteilte Punkte) oder Rechtecke (unregelmäßiges Gitter)
- **Größe:** Klein, Mittel, Groß
- **Gegner:** 2 Spieler an einem Gerät oder Computer (leicht, mittel, schwer) – der Computer spielt als Spieler 2
- **Spieler:** Name und Farbe frei wählbar
