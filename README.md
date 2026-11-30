# NEXTRA — Smarter Routes. A Better Kota.

> **Predict. Avoid the Crowd. Move Smarter.**  
> AI-powered smart public-bus prototype for Kota, Rajasthan.  
> **Team:** Akshita Sharma, Prem Shankar, Prince Mehra — Department of CSI, University of Kota.

> **Prototype Notice:** All bus GPS movement, crowd forecasts, fares, and payments in this prototype are **Demo data / Simulated** locally in `/src/lib/data` and `/src/lib/api/predict.ts`. No backend is required; a clean prediction adapter is ready to plug into a FastAPI + scikit-learn server later.

---

## Install & Run Commands

```bash
cd D:\NEXTRA\nextra
npm install
npm run dev
```

Open `http://localhost:3000`.

### Production Build Check

```bash
npm run build
npm start
```

---

## Deploy to Vercel / Netlify

- **Vercel:** Connect the GitHub repository (`akshusharma1098-bit/NEXTRA`), set Root Directory to the Next.js project folder, and click **Deploy** (`npm run build`).
- **Netlify:** Already configured with `netlify.toml`.

---

## 2-Minute Judge Demo Script

1. **0:00 – 0:20 | Home & Pitch Overview (`/`)**  
   - Point out the Kota skyline hero, bilingual English / हिंदी toggle, and the **interactive 10-screen mobile prototype mockup** on the right.  
   - Click **Start Demo** (or **Try Judge Demo**) to launch the guided tour.
2. **0:20 – 0:50 | AI Route Finder (`/dashboard`)**  
   - Show **Talwandi → Kota Junction**. Highlight the **Best Route** badge (22 min, 6.4 km, ₹20, Low Crowd 22%) and the **Explainable AI breakdown** (Time 40%, Crowd 30%, Traffic 20%, Transfers 10%) plus the Leaflet route preview.
3. **0:50 – 1:15 | Crowd Prediction (`/predict`)**  
   - Show Talwandi Morning forecast: **Now 22% → +15 min 31% → +30 min 47%**, with the recommendation *"Leave 15 minutes earlier to avoid crowd."* Mention `/src/lib/api/predict.ts` ready for FastAPI + scikit-learn.
4. **1:15 – 1:35 | Live Kota Map (`/live`)**  
   - Point out the 4 moving simulated buses (`EV-01`, `EV-07`, `EV-12`, `DL-04`), traffic-colored corridors, and click **Report Crowd / Traffic** to post a live report onto the map.
5. **1:35 – 2:00 | Seat Picker, QR Ticket & Offline PWA (`/booking`, `/timetable`, `/admin`)**  
   - Select seat `A12` on `EV-01`, complete the simulated UPI checkout, download the **QR Gate Pass PNG**, show **Available Offline** on `/timetable`, and briefly open `/admin` (demo passcode `nextra2026`).
