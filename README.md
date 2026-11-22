# OVC Label Printer

Print Ohio Valley Collects card labels to a Phomemo D30 or an N12 (Zhuhai Jiuyin / Nada Print, the CardForge printer) over Bluetooth, straight from a phone browser.

- Open https://craigemcclintock.github.io/labels/ in **Bluefy** (iPhone) or **Chrome** (Android / desktop).
- Tap **Connect printer**, pick the D30, choose a card, tap **Print label**.
- `?id=F013` in the URL preselects a card; `?printer=n12` preselects the N12.
- Labels include a QR (toggle "Include QR") that opens `/C/<ID>`; `404.html` + `c/link.js` redirect it to the card in the OVC Cards AppSheet app. Edit the AppSheet table/view in `c/link.js`.
- N12 support is experimental: if the first print fails, try N12 mode 2, then 3.

`labels/cards.json` holds only public label fields (ID, player, year, set, parallel, serial, list price) for unsold cards.

Protocol references: odensc/phomemo-d30-web-bluetooth, polskafan/phomemo_d30, dmsc/web-label-printer, catdogmaus/D30printerPWA. N12: FCC 2BM2R-N12 model-difference letter (same circuit as D30/P12), Nicbn1/tcg-card-label-printer (FF00/FF02/FF03, 20-byte packets), Clevis22/d20printer-linux (Nada Print setup commands).

QR generator: qrcode-generator by Kazuhiko Arase (MIT), bundled as `labels/qrcode.js`.
