-- ====================================================================
-- PakMDB Database Schema (PostgreSQL & ANSI SQL Compatible)
-- Project: PakMDB (Rating App for Pakistani Dramas & Movies)
-- Authors: M. Zeeshan, Faiqa Arshad, Aiman Waqar, Rumaisa Nadeem
-- Normalized: 3NF (Third Normal Form) with Foreign Keys & Constraints
-- ====================================================================

-- 1. LANGUAGE TABLE
-- Stores supported languages (Urdu, Punjabi, Sindhi, Pashto, English)
CREATE TABLE IF NOT EXISTS Language (
    language_id SERIAL PRIMARY KEY,
    language_name VARCHAR(50) NOT NULL UNIQUE
);

-- 2. PRODUCTION HOUSE TABLE
-- Stores production companies producing dramas and movies
CREATE TABLE IF NOT EXISTS ProductionHouse (
    house_id SERIAL PRIMARY KEY,
    house_name VARCHAR(100) NOT NULL UNIQUE,
    established_year INT CHECK (established_year >= 1947 AND established_year <= 2100)
);

-- 3. GENRE TABLE
-- Categorization of media (Romance, Thriller, Social, Comedy, Mystery, etc.)
CREATE TABLE IF NOT EXISTS Genre (
    genre_id SERIAL PRIMARY KEY,
    genre_name VARCHAR(50) NOT NULL UNIQUE
);

-- 4. MEDIA TABLE (Super-entity for Dramas and Movies)
-- Central catalog table with common attributes
CREATE TABLE IF NOT EXISTS Media (
    media_id SERIAL PRIMARY KEY,
    house_id INT NOT NULL,
    language_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    release_date DATE NOT NULL,
    synopsis TEXT,
    media_type VARCHAR(10) NOT NULL CHECK (media_type IN ('Drama', 'Movie')),
    poster_url TEXT,
    backdrop_url TEXT,
    trailer_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_media_house FOREIGN KEY (house_id) 
        REFERENCES ProductionHouse(house_id) ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT fk_media_language FOREIGN KEY (language_id) 
        REFERENCES Language(language_id) ON DELETE RESTRICT ON UPDATE CASCADE
);

-- 5. MEDIA_GENRE TABLE (Many-to-Many junction between Media and Genre)
CREATE TABLE IF NOT EXISTS Media_Genre (
    media_id INT NOT NULL,
    genre_id INT NOT NULL,
    PRIMARY KEY (media_id, genre_id),
    CONSTRAINT fk_mg_media FOREIGN KEY (media_id) 
        REFERENCES Media(media_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_mg_genre FOREIGN KEY (genre_id) 
        REFERENCES Genre(genre_id) ON DELETE CASCADE ON UPDATE CASCADE
);

-- 6. DRAMA TABLE (Subtype of Media - Specialized for TV/Web Serials)
CREATE TABLE IF NOT EXISTS Drama (
    media_id INT PRIMARY KEY,
    total_episodes INT NOT NULL CHECK (total_episodes > 0),
    channel VARCHAR(50) NOT NULL, -- e.g., 'Hum TV', 'ARY Digital', 'Geo TV', 'Green TV'
    CONSTRAINT fk_drama_media FOREIGN KEY (media_id) 
        REFERENCES Media(media_id) ON DELETE CASCADE ON UPDATE CASCADE
);

-- 7. MOVIE TABLE (Subtype of Media - Specialized for Theatrical/Feature Films)
CREATE TABLE IF NOT EXISTS Movie (
    media_id INT PRIMARY KEY,
    duration INT NOT NULL CHECK (duration > 0), -- runtime in minutes
    box_office BIGINT DEFAULT 0,                -- gross revenue in PKR
    CONSTRAINT fk_movie_media FOREIGN KEY (media_id) 
        REFERENCES Media(media_id) ON DELETE CASCADE ON UPDATE CASCADE
);

-- 8. EPISODE TABLE (Detailed episodes breakdown for Dramas)
CREATE TABLE IF NOT EXISTS Episode (
    episode_id SERIAL PRIMARY KEY,
    media_id INT NOT NULL,
    episode_number INT NOT NULL,
    episode_title VARCHAR(150),
    on_air_date DATE,
    CONSTRAINT fk_episode_media FOREIGN KEY (media_id) 
        REFERENCES Media(media_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT uq_media_episode UNIQUE (media_id, episode_number)
);

-- 9. PROFESSIONAL TABLE (Actors, Directors, Writers, Producers)
CREATE TABLE IF NOT EXISTS Professional (
    prof_id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    dob DATE,
    image_url TEXT
);

-- 10. ROLE TABLE (Junction between Media and Professional with Role Type)
-- Composite PK (media_id, prof_id, role_type) allows a person to both act and direct
CREATE TABLE IF NOT EXISTS Role (
    media_id INT NOT NULL,
    prof_id INT NOT NULL,
    role_type VARCHAR(50) NOT NULL, -- 'Actor', 'Director', 'Writer', 'Producer'
    character_name VARCHAR(100),    -- Character played (for actors) or null for crew
    PRIMARY KEY (media_id, prof_id, role_type),
    CONSTRAINT fk_role_media FOREIGN KEY (media_id) 
        REFERENCES Media(media_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_role_prof FOREIGN KEY (prof_id) 
        REFERENCES Professional(prof_id) ON DELETE CASCADE ON UPDATE CASCADE
);

-- 11. AWARD TABLE (Awards won or nominated)
CREATE TABLE IF NOT EXISTS Award (
    award_id SERIAL PRIMARY KEY,
    media_id INT NOT NULL,
    award_name VARCHAR(100) NOT NULL, -- e.g. 'Lux Style Awards', 'Hum Awards'
    category VARCHAR(100) NOT NULL,   -- e.g. 'Best Drama Serial', 'Best Actor'
    year INT NOT NULL CHECK (year >= 1950 AND year <= 2100),
    CONSTRAINT fk_award_media FOREIGN KEY (media_id) 
        REFERENCES Media(media_id) ON DELETE CASCADE ON UPDATE CASCADE
);

-- 12. USER TABLE (Students / registered visitors of PakMDB)
CREATE TABLE IF NOT EXISTS "User" (
    user_id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    join_date DATE DEFAULT CURRENT_DATE
);

-- 13. REVIEW TABLE (User ratings and reviews for media)
CREATE TABLE IF NOT EXISTS Review (
    review_id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    media_id INT NOT NULL,
    rating_score INT NOT NULL CHECK (rating_score >= 1 AND rating_score <= 10),
    review_text TEXT NOT NULL,
    review_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_review_user FOREIGN KEY (user_id) 
        REFERENCES "User"(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_review_media FOREIGN KEY (media_id) 
        REFERENCES Media(media_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT uq_user_media_review UNIQUE (user_id, media_id)
);

-- 14. WATCHLIST TABLE (User bookmarking and viewing status)
CREATE TABLE IF NOT EXISTS Watchlist (
    user_id INT NOT NULL,
    media_id INT NOT NULL,
    added_date DATE DEFAULT CURRENT_DATE,
    watch_status VARCHAR(20) NOT NULL CHECK (watch_status IN ('Plan to Watch', 'Watching', 'Completed', 'Dropped')),
    PRIMARY KEY (user_id, media_id),
    CONSTRAINT fk_watchlist_user FOREIGN KEY (user_id) 
        REFERENCES "User"(user_id) ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT fk_watchlist_media FOREIGN KEY (media_id) 
        REFERENCES Media(media_id) ON DELETE CASCADE ON UPDATE CASCADE
);

-- ====================================================================
-- Helpful Indexes for Search and Query Optimization
-- ====================================================================
CREATE INDEX IF NOT EXISTS idx_media_title ON Media(title);
CREATE INDEX IF NOT EXISTS idx_media_type ON Media(media_type);
CREATE INDEX IF NOT EXISTS idx_drama_channel ON Drama(channel);
CREATE INDEX IF NOT EXISTS idx_review_media ON Review(media_id);
CREATE INDEX IF NOT EXISTS idx_review_score ON Review(rating_score);
