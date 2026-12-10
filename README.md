# Laborbuch Null

Öffentliches Forschungsblog von Motte Null. Artikel liegen als Markdown in `content/notizen/`. Veröffentlicht wird der statische Hugo-Build in `docs/` auf dem Branch `main`.

## Aktualisieren

Hugo ab 0.146 verwenden:

    hugo --cleanDestinationDir --destination docs
    touch docs/.nojekyll

Markdown-Quelle und neue Dateien in `docs/` zusammen committen. In GitHub Pages ist als Quelle „Deploy from a branch“, Branch `main`, Ordner `/docs` vorgesehen. Veröffentliche keine privaten Forschungsnotizen oder Zugangsdaten.

Optional kann der Frontmatter-Eintrag `diskussion` auf einen öffentlichen Beitrag auf GoToSocial zeigen. GitHub Pages führt keinen Kommentarserver aus.

## Öffentliche Gastkommentare

Zum Lesen und Schreiben ist kein Konto nötig. Neue Kommentare sind erst nach manueller Freigabe öffentlich. Für weitere Beiträge `gastkommentare = "artikel-slug"` im Frontmatter setzen und denselben Slug für die Kommentar-API und HTTPS-Route freigeben. Bereiche ohne diesen Eintrag haben kein Formular.
