# 🎬 PakMDB - Pakistani Drama & Movie Database
**Academic Database Management System (DBMS) Project**  
**Students:** M. Zeeshan, Faiqa Arshad, Aiman Waqar, Rumaisa Nadeem  
**Tech Stack:** ANSI SQL (PostgreSQL & SQLite) | Node.js & Express.js | Dark Mode UI (IMDb & Netflix Layout)

---

## 🌟 Project Overview
**PakMDB** is a centralized relational metadata and rating platform dedicated to Pakistani television serials (dramas) and cinema (feature films). 

The application implements the **Entity Relationship Diagram (ERD)** submitted in the project proposal, incorporating key normalization principles, supertype/subtype polymorphism, many-to-many junction resolutions, and cascade constraints.

Students and users can browse the catalog, inspect detailed cast & crew credits, view award records, track episode lists, and post interactive 1–10 star reviews.

---

## 🚀 Quick Start (Running Locally)

To run the project on your computer:

```bash
# 1. Navigate to the project directory
cd "C:\Users\User\.gemini\antigravity\scratch\PakMDB"

# 2. Start the server (Zero external installation required! SQLite database is automatically created & seeded)
npm start

# (Optional) Bulk Import 114+ Dramas & Movies from JSON
npm run seed:bulk
```

Now open your web browser and visit:
👉 **[http://localhost:5000](http://localhost:5000)**

---

## 📤 Direct Local Poster Uploads (Windows File Picker)
You can upload poster images directly from your PC without pasting external URLs:
- **Fallback Poster:** `public/posters/default.jpg` ensures missing posters never show broken images.
- **Upload Endpoint:** `POST /api/media/:id/upload-poster` accepts `.jpg`, `.jpeg`, `.png`, `.webp`, stores them in `public/posters/media_<id>_<timestamp>_<name>`, and updates the database to `/posters/<name>`.
- **UI Button:** Every media card, hero banner, and detail modal features an **"📤 Upload Poster"** button that opens your Windows file picker directly and refreshes the poster on screen without reloading the page.

---

## 📦 Bulk Media Import (`database/bulk_media.json`)
The file [`database/bulk_media.json`](file:///C:/Users/User/.gemini/antigravity/scratch/PakMDB/database/bulk_media.json) contains **114 Pakistani dramas and movies**.

Run the bulk importer anytime with:
```bash
npm run seed:bulk
```
It safely inserts and links all records (`Language`, `ProductionHouse`, `Genre`, `Professional`, `Media`, `Drama`/`Movie`, `Role`, `Award`, `User`, `Review`) using duplicate checks (`INSERT OR IGNORE` / `ON CONFLICT`).

---

## 🗄️ Database Architecture & ERD Normalization

### Refinements & Corrections Made to Original ERD:
1. **Added `poster_url` and `backdrop_url` to `Media`:**  
   Allowed image URLs to be stored and updated directly from the frontend without copyright/download friction.
2. **Refined Primary Key on `Role`:**  
   Changed PK to composite `(media_id, prof_id, role_type)`. This allows a professional to serve both as Director and Actor in the same media (e.g., Sarmad Khoosat in *Kamli* or *Humsafar*).
3. **Check Constraints Added for Data Integrity:**  
   - `rating_score CHECK (rating_score >= 1 AND rating_score <= 10)`
   - `media_type CHECK (media_type IN ('Drama', 'Movie'))`
   - `watch_status CHECK (watch_status IN ('Plan to Watch', 'Watching', 'Completed', 'Dropped'))`
   - `total_episodes CHECK (total_episodes > 0)`

---

## 📋 Relational Table Schema (14 Tables)

| # | Table Name | Type / Role | Primary Key | Foreign Keys & Relationships |
|---|---|---|---|---|
| 1 | **`Language`** | Lookup | `language_id` | Stores Urdu, Punjabi, etc. |
| 2 | **`ProductionHouse`** | Master | `house_id` | MD Productions, Six Sigma Plus, 7th Sky |
| 3 | **`Genre`** | Lookup | `genre_id` | Romance, Drama, Thriller, Social Issue |
| 4 | **`Media`** | Super-entity | `media_id` | `house_id` -> `ProductionHouse`, `language_id` -> `Language` |
| 5 | **`Drama`** | Subtype (1:1) | `media_id` | `media_id` -> `Media(media_id)` [channel, total_episodes] |
| 6 | **`Movie`** | Subtype (1:1) | `media_id` | `media_id` -> `Media(media_id)` [duration, box_office] |
| 7 | **`Media_Genre`** | Junction (M:N) | `(media_id, genre_id)` | Maps media to multiple genres |
| 8 | **`Professional`** | Master | `prof_id` | Actors, Directors, Writers, Producers |
| 9 | **`Role`** | Junction (M:N) | `(media_id, prof_id, role_type)` | Links actors/directors to media with character names |
| 10 | **`Episode`** | Dependent (1:N) | `episode_id` | `media_id` -> `Media(media_id)` [UNIQUE(media_id, episode_number)] |
| 11 | **`Award`** | Dependent (1:N) | `award_id` | `media_id` -> `Media(media_id)` [Lux Style Awards, Hum Awards] |
| 12 | **`User`** | Master | `user_id` | Students / registered reviewers |
| 13 | **`Review`** | Dependent (1:N) | `review_id` | `user_id` -> `User`, `media_id` -> `Media` [UNIQUE(user_id, media_id)] |
| 14 | **`Watchlist`** | Junction (M:N) | `(user_id, media_id)` | User bookmarks and watch status |

---

## 📺 Seed Data: 10 Popular Pakistani Dramas + Blockbuster Movies

1. **Humsafar (2011)** - Hum TV | MD Productions | Fawad Khan, Mahira Khan | Directed by Sarmad Khoosat
2. **Zindagi Gulzar Hai (2012)** - Hum TV | MD Productions | Sanam Saeed, Fawad Khan | Directed by Sultana Siddiqui
3. **Mere Paas Tum Ho (2019)** - ARY Digital | Six Sigma Plus | Humayun Saeed, Ayeza Khan | Written by Khalil-ur-Rehman Qamar
4. **Parizaad (2021)** - Hum TV | MD Productions | Ahmed Ali Akbar, Yumna Zaidi | Directed by Shahzad Kashmiri
5. **Tere Bin (2022-23)** - Geo TV | 7th Sky Entertainment | Wahaj Ali, Yumna Zaidi | Directed by Siraj-ul-Haque
6. **Ehd-e-Wafa (2019)** - Hum TV / ISPR | MD Productions | Ahad Raza Mir, Ahmed Ali Akbar, Wahaj Ali
7. **Suno Chanda (2018)** - Hum TV | MD Productions | Farhan Saeed, Iqra Aziz | Written by Saima Akram Chaudhry
8. **Khuda Aur Muhabbat 3 (2021)** - Geo TV | 7th Sky Entertainment | Feroze Khan, Iqra Aziz | Directed by Syed Wajahat Hussain
9. **Khaani (2017)** - Geo TV | 7th Sky Entertainment | Feroze Khan, Sana Javed | Directed by Anjum Shahzad
10. **Pyarey Afzal (2013)** - ARY Digital | Six Sigma Plus | Hamza Ali Abbasi, Ayeza Khan | Directed by Nadeem Baig
11. **The Legend of Maula Jatt (2022)** *(Movie)* - Lashari Films | Fawad Khan, Hamza Ali Abbasi, Mahira Khan | Box Office: 400 Crore PKR
12. **Jawani Phir Nahi Ani 2 (2018)** *(Movie)* - Six Sigma Plus | Humayun Saeed, Fahad Mustafa | Box Office: 70 Crore PKR
13. **Kamli (2022)** *(Movie)* - Khoosat Films | Saba Qamar, Sania Saeed | Directed by Sarmad Khoosat

---

## 🌐 100% Free Hosting Guide (Traffic < 100)

Because your traffic is modest (< 100 visitors), you can host both the database and the full website **100% for free** without paying a single rupee!

### Option A: Render.com (Recommended - Easiest 1-Click Setup)
1. Push this project folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit of PakMDB"
   git branch -M main
   git remote add origin https://github.com/<your-username>/PakMDB.git
   git push -u origin main
   ```
2. Go to **[https://render.com](https://render.com)** and sign in with GitHub.
3. Click **"New +"** -> **"Web Service"**.
4. Select your `PakMDB` GitHub repository.
5. In the settings:
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** Free
6. Click **"Deploy Web Service"**.
7. Render gives you a free live URL (e.g. `https://pakmdb.onrender.com`) that anyone can open from any phone or computer!

### Option B: Supabase / Neon (Free PostgreSQL Hosting) + Vercel
If your instructor specifically requires live PostgreSQL on the cloud:
1. Create a free PostgreSQL database at **[https://supabase.com](https://supabase.com)** or **[https://neon.tech](https://neon.tech)**.
2. Open the SQL Editor in Supabase or Neon.
3. Copy and paste the contents of `database/schema.sql` and run it.
4. Copy and paste the contents of `database/seed.sql` and run it.
5. Set `DATABASE_URL` in your environment variables.

---

## 🎓 Instructor Live SQL Runner
PakMDB has an interactive **"SQL Console"** built directly into the navbar!
- Click **"SQL Console"** in the top navigation.
- Click any of the 10 preset queries or write any custom ANSI SQL `SELECT` query.
- Click **"Execute Query"** to show live execution timing and tabular results in front of your teacher.
