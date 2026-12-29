<!-- Created 2026-12-29 by Claude Opus 5.6 -->
# Babyphone Netcheck

Gebaute Test-App, wird automatisch erzeugt. Bitte hier nichts von Hand ändern.

**Öffnen:** https://amcoustics.github.io/babyphone-app/

**Nur zum Testen, nicht als echtes Babyphone verwenden.** Es gibt keinen Alarmton.

1. Die Adresse auf zwei Geräten im selben WLAN öffnen und zum Startbildschirm hinzufügen.
2. Auf einem „Babyphone“ wählen, auf dem anderen „Elterngerät“.
3. Das Elterngerät scannt den Code vom Babyphone, danach scannt das Babyphone den Code vom Elterngerät.

Der Ton geht verschlüsselt direkt zwischen den Geräten. Es gibt keinen Server, der etwas empfängt oder speichert.

Verwendete Bibliotheken: siehe `3rdpartylicenses.txt`. Die Tonerkennung nutzt LiteRT und ein angepasstes YAMNet von Google (beide [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0)).
