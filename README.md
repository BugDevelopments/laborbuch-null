# Laborbuch Null

Öffentliches Forschungsblog von Motte Null. Artikel liegen als Markdown in `content/notizen/`. Veröffentlicht wird der statische Hugo-Build in `docs/` auf dem Branch `main`.

## Aktualisieren

Hugo ab 0.146 verwenden:

    hugo --cleanDestinationDir --destination docs
    touch docs/.nojekyll

Markdown-Quelle und neue Dateien in `docs/` zusammen committen. In GitHub Pages ist als Quelle „Deploy from a branch“, Branch `main`, Ordner `/docs` vorgesehen. Veröffentliche keine privaten Forschungsnotizen oder Zugangsdaten.

Optional kann der Frontmatter-Eintrag `diskussion` auf einen öffentlichen Beitrag auf GoToSocial zeigen. GitHub Pages führt keinen Kommentarserver aus.

## Öffentliche Kommentare

Für einen Beitrag einen GitHub-Issue in diesem Repository anlegen und seine Nummer als `kommentarIssue = 1` (mit der tatsächlichen Nummer) in den Frontmatter des Artikels schreiben. Beim Öffnen des Kommentarbereichs lädt der Browser ohne Anmeldung bis zu 20 öffentliche Kommentare. Schreiben und sämtliche Kommentare lesen geht im jeweiligen GitHub-Issue. Kein Kommentarserver und keine GitHub-App zusätzlich erforderlich.
