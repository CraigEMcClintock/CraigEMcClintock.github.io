# OVC Label Printer

Print Ohio Valley Collects card labels to a Phomemo D30 (12 mm labels) over Bluetooth, straight from a phone browser.

- Open https://craigemcclintock.github.io/labels/ in **Bluefy** (iPhone) or **Chrome** (Android / desktop).
- Tap **Connect printer**, pick the D30, choose a card, tap **Print label**.
- `?id=F013` in the URL preselects a card.

`labels/cards.json` holds only public label fields (ID, player, year, set, parallel, serial, list price) for unsold cards.

Protocol references: odensc/phomemo-d30-web-bluetooth, polskafan/phomemo_d30, dmsc/web-label-printer, catdogmaus/D30printerPWA.
