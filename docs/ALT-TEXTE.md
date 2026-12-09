# Alt-Texte für die 18 Bilder ohne Beschreibung

> **Erledigt am 2026-12-08.** Alle 18 Texte sind eingetragen; in der Datenbank
> hat keine Zeile mehr einen leeren Alt-Text. Dieses Dokument bleibt als
> Nachweis, welche Formulierung zu welchem Bild gehört.
>
> **Wichtig:** Nur **vier** davon wirken sofort (`home.wwm.image1–4` auf der
> Startseite). Sieben Bilder sind bewusst dekorativ und werden mit `alt=""`
> ausgeliefert; sieben weitere gehören zum abgeschalteten Abschnitt „Unser
> Ansatz". Siehe die Korrektur in `docs/security/FINDINGS.md`.

Befund: `docs/security/FINDINGS.md`, Eintrag vom 2026-12-07.

**Wichtig vorweg:** Ich habe die Bilder angesehen und beschrieben, was darauf zu
erkennen ist. Ich kenne die Situationen nicht — **geh die Liste durch und
korrigiere, was nicht stimmt.** Namen habe ich bewusst keine genannt, auch wo
Trikotnummern lesbar waren; bei Bildern von Jugendlichen ist die allgemeine
Beschreibung die richtige.

Regel für Alt-Texte: beschreibe, was zu sehen ist, kurz und ohne „Bild von …".
Die Sprache ist Deutsch; `en` und `fr` bleiben leer und fallen wie der übrige
Inhalt auf Deutsch zurück.

## Inhaltsbilder (`content_blocks`)

| Key | Vorgeschlagener Alt-Text |
|---|---|
| `home.hero.image1` | Trainerteam in dunkelgrünen Shirts erklärt einer Gruppe Jugendlicher die nächste Übung. |
| `home.hero.image2` | Weite Hallenansicht mit Sponsorenbanden, Jugendliche verteilt beim Training am Boden. |
| `home.hero.image3` | Zwei Personen von hinten am Spielfeldrand, eine im Trikot mit der Nummer 37. |
| `home.wwm.image1` | Jugendliche liegen über den Hallenboden verteilt und dehnen sich. |
| `home.wwm.image2` | Torhüter in voller Schutzausrüstung kniet vor dem Tor. |
| `home.wwm.image3` | Jugendliche mit Unihockeystöcken hören einer Erklärung zu, Bälle liegen bereit. |
| `home.wwm.image4` | Jugendliche sitzen in Trainingsleibchen am Spielfeldrand und machen Pause. |
| `ueber.header.image` | Das Trainerteam steht in dunkelgrünen Shirts vor den Jugendlichen in der Halle. |
| `ueber.banner` | Jugendliche und Trainerteam verteilt in der Halle, einige sitzend, einige stehend. |
| `ueber.ansatz.feature1Image` | Zwei Jugendliche üben mit Stock und Ball in der weiten Halle. |
| `ueber.ansatz.feature2Image` | Torhüter in Schutzausrüstung und Feldspieler im Zweikampf vor den Banden. |
| `ueber.ansatz.feature3Image` | Eine Trainerin beugt sich zu einer jungen Spielerin im Leibchen hinunter und spricht mit ihr. |
| `kontakt.headerImage` | Torhüter im Tor, daneben eine Person aus dem Trainerteam, dahinter Sponsorenbanden. |
| `impressionen.headerImage` | Gruppenbild aller Teilnehmenden und des Trainerteams in der Sporthalle. |

## Karussell (`carousel_images`)

Diese vier sind **Wettkampfaufnahmen**, nicht aus dem Training — Konfetti,
Medaillen, Nationaltrikots. Falls du weisst, wer darauf zu sehen ist und das
auch zeigen möchtest, sind Namen hier anders als bei den Jugendlichen
unproblematisch. Ich habe sie weggelassen, weil ich es nicht weiss.

| Reihenfolge | Vorgeschlagener Alt-Text |
|---|---|
| 1 | Zwei Nationalspielerinnen feiern mit Goldmedaille und Pokal im Konfettiregen. |
| 2 | Spielende Person im hellblauen Trikot führt den Ball am Stock. |
| 3 | Spielerin im roten Trikot mit der Nummer 20 läuft mit dem Ball über das Spielfeld. |
| 4 | Zwei Spielerinnen im Zweikampf um den Ball, Stöcke gekreuzt. |

## Übernehmen

**Weg 1 — im Admin.** Unter *Inhalte* bei jedem Bildfeld das Alt-Text-Feld
füllen, unter *Karussell* ebenso. 18 Felder, dafür siehst du jedes Bild dabei.

**Weg 2 — als SQL.** Im Supabase-Dashboard unter *SQL Editor* einfügen und
ausführen. Das Skript schreibt **nur dort, wo heute nichts steht** — es kann
also nichts überschreiben, was du inzwischen selbst eingetragen hast.

```sql
-- Alt-Texte nachtragen. Nur wo bisher leer; nichts wird überschrieben.
update public.content_blocks set image_alt_de = v.alt
from (values
  ('home.hero.image1',            'Trainerteam in dunkelgrünen Shirts erklärt einer Gruppe Jugendlicher die nächste Übung.'),
  ('home.hero.image2',            'Weite Hallenansicht mit Sponsorenbanden, Jugendliche verteilt beim Training am Boden.'),
  ('home.hero.image3',            'Zwei Personen von hinten am Spielfeldrand, eine im Trikot mit der Nummer 37.'),
  ('home.wwm.image1',             'Jugendliche liegen über den Hallenboden verteilt und dehnen sich.'),
  ('home.wwm.image2',             'Torhüter in voller Schutzausrüstung kniet vor dem Tor.'),
  ('home.wwm.image3',             'Jugendliche mit Unihockeystöcken hören einer Erklärung zu, Bälle liegen bereit.'),
  ('home.wwm.image4',             'Jugendliche sitzen in Trainingsleibchen am Spielfeldrand und machen Pause.'),
  ('ueber.header.image',          'Das Trainerteam steht in dunkelgrünen Shirts vor den Jugendlichen in der Halle.'),
  ('ueber.banner',                'Jugendliche und Trainerteam verteilt in der Halle, einige sitzend, einige stehend.'),
  ('ueber.ansatz.feature1Image',  'Zwei Jugendliche üben mit Stock und Ball in der weiten Halle.'),
  ('ueber.ansatz.feature2Image',  'Torhüter in Schutzausrüstung und Feldspieler im Zweikampf vor den Banden.'),
  ('ueber.ansatz.feature3Image',  'Eine Trainerin beugt sich zu einer jungen Spielerin im Leibchen hinunter und spricht mit ihr.'),
  ('kontakt.headerImage',         'Torhüter im Tor, daneben eine Person aus dem Trainerteam, dahinter Sponsorenbanden.'),
  ('impressionen.headerImage',    'Gruppenbild aller Teilnehmenden und des Trainerteams in der Sporthalle.')
) as v(key, alt)
where content_blocks.key = v.key
  and coalesce(content_blocks.image_alt_de, '') = '';

update public.carousel_images set alt_de = v.alt
from (values
  ('/Bilder/54984091234_0a498c59d6_o.jpg',                'Zwei Nationalspielerinnen feiern mit Goldmedaille und Pokal im Konfettiregen.'),
  ('/Bilder/54560170314_01b6b9c809_o.jpeg',               'Spielende Person im hellblauen Trikot führt den Ball am Stock.'),
  ('/Bilder/54983832553_b1dfd1ce04_o.jpg',                'Spielerin im roten Trikot mit der Nummer 20 läuft mit dem Ball über das Spielfeld.'),
  ('/Bilder/1ECD3D4C-B83D-4BF2-B8C0-EE69FF124190.jpg',    'Zwei Spielerinnen im Zweikampf um den Ball, Stöcke gekreuzt.')
) as v(path, alt)
where carousel_images.image_path = v.path
  and coalesce(carousel_images.alt_de, '') = '';
```

## Danach

Wenn die Texte stehen, wäre zu überlegen, das Alt-Text-Feld im Admin
(`src/app/admin/(app)/karussell/`) als Pflichtfeld zu führen, damit neue Bilder
nicht wieder ohne Beschreibung hereinkommen. Und den Eintrag in
`docs/security/FINDINGS.md` auf *Behoben* setzen, mit Datum.

---

*Entwürfe erstellt 2026-12-07 nach Ansicht der Bilder, eingetragen am
2026-12-08 nach Freigabe durch Claudio.*
