# QA & Supply Chain Pro

An independent, offline-first bilingual (English/Arabic) QA and Supply Chain record-keeping PWA starter.

## Included in this first runnable build
- First-run password setup and lock screen (single local user).
- English / Arabic interface and bilingual Excel column headers.
- Local IndexedDB storage for QA, QC, Risk Assessment, NC, CAPA, Pest Control, Warehouse, Receiving, Shipping and Supplier Evaluation records.
- Create, search, edit and delete records.
- Risk score and risk band calculation (likelihood × severity).
- XLSX export per module using SheetJS.
- JSON backup and restore.
- PWA manifest and service worker for app-shell caching.

## Run locally
For best results serve this folder over localhost or HTTPS (service workers require a secure context):

```bash
python -m http.server 8080
```
Then open `http://localhost:8080`.

You can also deploy the folder contents to any static HTTPS host (for example GitHub Pages). On first load, allow the SheetJS CDN script to load once; after caching, the app shell is available offline. XLSX export requires the SheetJS library to be available. For fully offline Excel export on a fresh install, bundle `xlsx.full.min.js` locally instead of using the CDN script in `index.html`.

## Important security and data notes
- The password hash is derived with PBKDF2 and a random salt. This locks the app UI but does **not** encrypt IndexedDB records at rest. Do not store highly sensitive or regulated data in this starter build.
- Data is local to the browser profile/device. Clearing browser site data can erase records. Use Backup regularly and test Restore.
- This is a first functional foundation, not a validated ISO/HACCP compliance product. Review form fields, scoring thresholds, document control, access control, audit trail and retention rules before operational deployment.
- A production release should add encrypted storage, robust migration/versioning, audit logs, configurable scoring matrix, print/PDF templates, and tested offline dependency bundling.

## V1.1 offline-export improvement
The service worker now attempts to cache the SheetJS Excel library during installation and serves it from cache when offline. Connect to the internet on the first install and open the app once to allow the library to be cached. The **Export all records** action now creates one workbook with a separate worksheet for each populated module instead of triggering multiple downloads.
