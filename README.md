# Jai Reddy Portal — v5 ULTRA (Full UI + Vault + Review)

This is the **full-featured** build you asked for:
- Rich dashboard (context switcher, AI note, Top Objectives, Next Actions, Core Topics grid, Priority Alerts, Pillar Spotlight, Trend chart)
- Drilldown to Topic → Pillar
- Secure Vault (/vault) + Review Inbox (/vault/review)
- Backend calls use **http://localhost:4000** (no Vite proxy)

## Run
Terminal A:
```bash
cd server
npm install
npm run dev
# -> Vault server running on http://localhost:4000
```

Terminal B:
```bash
cd client
npm install
npm run dev
# open the Vite URL (e.g., http://localhost:5173)
```
