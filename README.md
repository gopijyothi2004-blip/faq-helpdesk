# FAQ & Help Desk System (Sample Project)
Display FAQs, search answers, submit queries and manage support requests.

## Run
From the project root, start a local web server:

```bash
python -m http.server 8000
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/) in your browser. This localhost address works only on the computer running the server; it is not a public GitHub URL. You can also open `index.html` directly without a server.

## Project structure

```text
faq-helpdesk/
├── README.md
├── index.html
├── admin.html
├── css/
│   └── style.css
└── js/
    ├── app.js
    └── data.js
```

## Pages
- `index.html` : Help Center - FAQ list, live search, category filter, submit query, track request by ticket ID
- `admin.html` : Admin Panel - dashboard counts, filter/search, assign agent, change status, reply

## Data
All data is fixed and simulated in `js/data.js` (16 FAQs, 12 support requests, 4 agents).
New queries/updates are kept only in your browser; use "Reset demo data" in the admin panel to restore.
Try tracking: HD-1001, HD-1002, HD-1005.

## Tech
HTML, CSS, JavaScript (no framework, no backend).

## team members
*deepika.p (TU6251210211063)
*manoj kumar.s (TU6251210211072)
*pavan kumar pothaginti (TU6251210211064)
*Revathi.K (TU6251210211067)
*Saranya.s (TU6251210211073)
*Rohith.K (TU6251210211069)



