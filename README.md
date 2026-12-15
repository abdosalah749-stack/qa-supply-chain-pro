# RAWAN WATER – QA Management System v2

A standalone, bilingual (Arabic/English) Progressive Web App tailored to a bottled-water factory.

## Deploy on GitHub Pages safely
1. Keep your existing repository unchanged.
2. Create a new branch named `rawan-water-v2`.
3. Upload these files to the root of that branch (index.html, manifest.webmanifest, sw.js, icon.svg, README.md).
4. Preview/test the branch before changing the production Pages source.

## Features
- First-run password setup and recovery code. Recovery changes the password without deleting records.
- IndexedDB local records; no cloud sync.
- Dashboard and modules for QA inspections, water quality, production QA, breakdowns, GMP, risk register, NC/CAPA, pest control, batch release.
- Automatic downtime duration and risk score calculation.
- JSON backup/restore and CSV exports compatible with Excel.
- Arabic/English interface and installable PWA shell.

## Important
- Records are stored only in the browser/device. Clearing site data can erase them. Back up regularly and test restore.
- The password is a local access lock, not server-side authentication or encryption of the database.
- This is a recordkeeping tool, not an ISO 22000/HACCP-certified system. Use approved factory procedures, specifications, limits, and release authority.
- For production use, add secure server-side authentication, encrypted backups, audit logs, access roles, tested offline synchronization, and approved controlled forms.
