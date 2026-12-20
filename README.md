# Cesta

Gemeinsame Einkaufsliste mit Vorrat für einen Haushalt, umschaltbar Deutsch/Spanisch. Reine Web-App (HTML/CSS/JS, kein Build), ausgeliefert über GitHub Pages; die Daten liegen im Supabase-Projekt der Schichterfassung (`pltjkedvinvllmlivbsn`) in eigenen Tabellen `cesta_*`.

## Funktionen

- **Liste:** oben suchen (Deutsch oder Spanisch) und antippen; unbekannte Produkte direkt neu anlegen. Abhaken, Menge ändern, „Einkauf abschließen“ räumt Erledigtes ab und bucht es in den Vorrat.
- **Einkaufsmodus:** „Einkauf starten“ zeigt nur die Liste über den ganzen Bildschirm, mit großen Zeilen, Fortschritt und „Im Wagen“; der Bildschirm bleibt an. Das ✕ führt zurück zur Hauptseite, z. B. um noch etwas hinzuzufügen. Echtes Vollbild ohne Safari-Leisten gibt es auf dem iPhone über Teilen → „Zum Home-Bildschirm“.
- **Vorrat:** Bestand per +/− pflegen. Fällt er auf oder unter die Mindestmenge, kommt das Produkt automatisch auf die Liste.
- **Sortiment** (unter Einstellungen → „Sortiment verwalten“): Produkte (Name de/es, Symbol, Kategorie, Einheit, Mindestmenge) und Kategorien bearbeiten. Beim Symbol schlägt die App passende vor; „Alle Symbole“ zeigt die ganze Auswahl nach Bereichen. „Aussortieren“ löscht mehrere Produkte auf einmal, auch eine ganze Kategorie mit „alle“.
- **Rezepte:** Rezeptbuch mit Zutaten (Menge, Einheit, Name; nach einem Komma ein Hinweis) und Schritten, je eine Zeile, auf Deutsch und Spanisch. Zutaten verknüpfen sich über den Namen mit dem Sortiment und zeigen, ob sie im Vorrat oder auf der Liste sind. „Fehlendes auf die Liste“ setzt die ausgewählten Zutaten auf die Einkaufsliste; Unbekanntes kommt dabei neu ins Sortiment. Portionen lassen sich umrechnen.
- **Gänge:** Jedes Rezept gehört zu Vorspeise, Tapas, Hauptspeise, Grill, Dessert, Kuchen & Gebäck, Snack oder Sauce. Die Rezeptliste ist danach gegliedert, oben filtern Chips nach Gang. Beim Import wird der Gang aus Kategorie, Stichworten oder Namen erraten.
- **Sprachsteuerung (Beta):** Im Kochmodus oben rechts 🎤 antippen. Befehle: „weiter“, „zurück“, „Timer“, „vorlesen“, „Zutaten“, „stopp“ (Wecker aus); auf Spanisch „siguiente“, „atrás“, „temporizador“, „lee“, „ingredientes“, „para“. Braucht Safari/Chrome mit Spracherkennung und Mikrofonzugriff.
- **Fotos:** Im Rezept-Editor „📷 Foto“ (Kamera oder Mediathek). Fotos werden verkleinert (max. 1400 px, JPEG) und im privaten Speicher `cesta-photos` abgelegt, den nur Mitglieder des Haushalts lesen können. Beim Import von Websites wird das Rezeptbild verlinkt.
- **Läden:** Unter Einstellungen → 🏪 Läden & Reihenfolge pro Laden die Kategorien so sortieren, wie man durch den Laden geht. Auf der Liste und im Einkaufsmodus oben den Laden wählen (merkt sich jedes Gerät).
- **Wochenplan:** Unter Rezepte → 📅 Wochenplan Rezepte (oder Notizen wie „Reste“) auf Tage legen, Portionen je Tag anpassen, Woche vor- und zurückblättern. „Fehlendes für die Woche auf die Liste“ rechnet die Mengen aller Rezepte ab heute zusammen; die Menge steht auf der Einkaufsliste unter dem Produkt. Aus einem Rezept heraus geht's mit „📅 Einplanen“.
- **Was kann ich kochen?:** Gleicht die Rezepte mit dem Vorrat ab (alles da / fehlt wenig / fehlt mehr).
- **Favoriten, Notizen, Verlauf:** ♥ pro Rezept, eigene Notizen (auch im Kochmodus) und „x× gekocht · zuletzt …“.
- **Rezept-Import:** „Importieren“ übernimmt ein Rezept von einer Website (Link einfügen; liest das schema.org-Rezept, das Chefkoch, Directo al Paladar & Co. mitliefern), aus einer Datei (Foto per Texterkennung mit Tesseract, PDF, Text, HTML, JSON) oder aus eingefügtem Text. Zutaten wie „1 TL, gestr. Salz“ oder „2 dientes de ajo“ werden in Menge, Einheit und Name zerlegt und mit dem Sortiment verknüpft. Danach öffnet sich der Bearbeiten-Dialog zum Prüfen. Websites lädt die Edge Function `cesta-recipe-import` (nur für angemeldete Nutzer); im Demo-Modus geht nur der Import aus Dateien und Text.
- **Kochmodus:** „Kochen starten“ führt über den ganzen Bildschirm durch das Rezept: erst Zutaten bereitlegen und abhaken, dann ein Schritt pro Seite in großer Schrift, mit den Zutaten des Schritts. Weiter per Knopf, Wischen oder Pfeiltasten. Zeiten wie „20 Min.“ werden zu Timern, die über die Schritte weiterlaufen und am Ende piepen. Der Bildschirm bleibt an. Auf dem iPad quer stehen die Zutaten links daneben.
- **Haushalt:** Einladungscode erstellen (7 Tage, einmalig); die andere Person tritt damit bei und sieht alles live.
- **Sicherung:** Export/Import im bisherigen Format `cesta-backup` Version 1, jetzt mit Rezepten (ältere Sicherungen ohne Rezepte lassen die Rezepte unangetastet).

## Einrichtung

1. `supabase/schema.sql` im SQL Editor des Schichterfassung-Projekts ausführen (mehrfach ausführbar).
2. In Authentication → URL Configuration `https://analogguy-sudo.github.io/Cesta/**` als Redirect URL ergänzen, damit „Passwort vergessen“ zurück zu Cesta führt.
3. Registrierungen sind im Projekt abgeschaltet: neue Personen unter Authentication → Users → „Invite user“ einladen. Danach in Cesta mit dem Code dem Haushalt beitreten.

Beim ersten Anmelden ohne Haushalt legt die App einen an und füllt ihn mit dem Startsortiment aus `defaults.js` (16 Kategorien, 110 Produkte).

4. Edge Function für den Website-Import: `supabase/functions/cesta-recipe-import` im Projekt bereitstellen (mit JWT-Prüfung).

## Lokal ausprobieren

```
python3 -m http.server 8765
```

`http://localhost:8765/?demo` läuft ohne Konto; die Daten liegen dann nur im Browser.
