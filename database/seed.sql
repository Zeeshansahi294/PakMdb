-- ====================================================================
-- PakMDB Database Seed Data
-- 10 Popular Pakistani Dramas + 3 Blockbuster Movies
-- Full relational data: Genres, Cast & Crew, Awards, Reviews, Episodes
-- ====================================================================

-- 1. LANGUAGES
INSERT INTO Language (language_id, language_name) VALUES
(1, 'Urdu'),
(2, 'Punjabi'),
(3, 'Sindhi'),
(4, 'Pashto'),
(5, 'English')
ON CONFLICT (language_id) DO NOTHING;

-- 2. PRODUCTION HOUSES
INSERT INTO ProductionHouse (house_id, house_name, established_year) VALUES
(1, 'MD Productions (Momina Duraid)', 2010),
(2, 'Six Sigma Plus', 2010),
(3, '7th Sky Entertainment', 2004),
(4, 'Big Bang Entertainment', 2013),
(5, 'Lashari Films & Encyclomedia', 2018),
(6, 'Filmwala Pictures', 2014),
(7, 'Khoosat Films', 2015)
ON CONFLICT (house_id) DO NOTHING;

-- 3. GENRES
INSERT INTO Genre (genre_id, genre_name) VALUES
(1, 'Romance'),
(2, 'Drama'),
(3, 'Social Issue'),
(4, 'Thriller'),
(5, 'Romantic Comedy'),
(6, 'Mystery'),
(7, 'Tragedy'),
(8, 'Spiritual'),
(9, 'Action'),
(10, 'Coming-of-Age')
ON CONFLICT (genre_id) DO NOTHING;

-- 4. MEDIA (10 Dramas + 3 Movies)
-- Notice: We provide clean placeholder image URLs that can easily be updated or pasted in the UI
INSERT INTO Media (media_id, house_id, language_id, title, release_date, synopsis, media_type, poster_url, backdrop_url, trailer_url) VALUES
(1, 1, 1, 'Humsafar', '2011-09-24', 
 'The emotional journey of Ashar and Khirad, whose arranged marriage transforms into profound love, only to be tested by jealousy, class prejudice, and deceit.', 
 'Drama', 'https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=600&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'),

(2, 1, 1, 'Zindagi Gulzar Hai', '2012-11-30', 
 'Kashaf, an ambitious girl from a modest background, and Zaroon, an affluent and privileged young man, clash during university before discovering mutual respect and love.', 
 'Drama', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'),

(3, 2, 1, 'Mere Paas Tum Ho', '2019-08-17', 
 'Danish, a devoted husband and honest government servant, faces the ultimate betrayal when his ambitious wife Mehwish leaves him for an ultra-wealthy businessman.', 
 'Drama', 'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=600&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'),

(4, 1, 1, 'Parizaad', '2021-07-20', 
 'Parizaad, a dark-skinned college student with a poetic soul, navigates poverty, societal prejudices, and unexpected twists of fate on his journey of self-worth and destiny.', 
 'Drama', 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=600&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'),

(5, 3, 1, 'Tere Bin', '2022-12-28', 
 'Sparks fly between the fiery Meerab and feudal scion Murtasim Khan, whose contrasting values lead to an intense clash of wills and passionate romance in Hyderabad.', 
 'Drama', 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1524712245354-2c4e5e7121c0?w=1200&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'),

(6, 1, 1, 'Ehd-e-Wafa', '2019-09-22', 
 'Four college friends (the SSG squad) take vastly distinct paths in military service, civil bureaucracy, journalism, and politics, while maintaining their sacred childhood bond.', 
 'Drama', 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=600&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'),

(7, 1, 1, 'Suno Chanda', '2018-05-17', 
 'Cousins Arsal and Jiya are forced into a paper marriage to fulfill their late grandfather’s dying wish. While constantly bickering and plotting divorce, they unexpectedly fall in love.', 
 'Drama', 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'),

(8, 3, 1, 'Khuda Aur Muhabbat (Season 3)', '2021-02-12', 
 'Farhad, a charismatic young man from a middle-class family, falls deeply in love with Mahi, a high-born heiress. His unrequited love leads him towards a spiritual awakening.', 
 'Drama', 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1200&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'),

(9, 3, 1, 'Khaani', '2017-11-06', 
 'After influential politician’s arrogant son Mir Hadi shoots her twin brother, Khaani stands resilient against immense political pressure, inspiring a tumultuous obsession in Hadi.', 
 'Drama', 'https://images.unsplash.com/photo-1514306191717-452ec28c7814?w=600&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'),

(10, 2, 1, 'Pyarey Afzal', '2013-11-26', 
 'Afzal, a cricket lover and son of an upright Maulvi in Hyderabad, fabricates letters from a mysterious admirer, only to become entangled in real-life romance and crime.', 
 'Drama', 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=600&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=1200&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'),

-- Movies to demonstrate polymorphic subtype
(11, 5, 2, 'The Legend of Maula Jatt', '2022-10-13', 
 'An epic clash of vengeance and honor between folk hero Maula Jatt and the ruthless leader of a rival clan, Noori Natt, set in ancient Punjab.', 
 'Movie', 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1200&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'),

(12, 2, 1, 'Jawani Phir Nahi Ani 2', '2018-08-22', 
 'A hilarious rollercoaster ride across Turkey and Pakistan as friends reunite to help Rahat cope with unrequited love and comical family entanglements.', 
 'Movie', 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=600&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ'),

(13, 7, 1, 'Kamli', '2022-06-03', 
 'A hypnotic tale of longing, secrets, and love in a remote village, where a young woman waiting eight years for her missing husband encounters a mysterious stranger.', 
 'Movie', 'https://images.unsplash.com/photo-1509281373149-e957c6296406?w=600&auto=format&fit=crop&q=80', 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200&auto=format&fit=crop&q=80', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ')
ON CONFLICT (media_id) DO NOTHING;

-- 5. DRAMA SUBTYPE TABLE
INSERT INTO Drama (media_id, total_episodes, channel) VALUES
(1, 23, 'Hum TV'),
(2, 26, 'Hum TV'),
(3, 23, 'ARY Digital'),
(4, 29, 'Hum TV'),
(5, 58, 'Geo Entertainment'),
(6, 25, 'Hum TV'),
(7, 30, 'Hum TV'),
(8, 39, 'Geo Entertainment'),
(9, 31, 'Geo Entertainment'),
(10, 37, 'ARY Digital')
ON CONFLICT (media_id) DO NOTHING;

-- 6. MOVIE SUBTYPE TABLE
INSERT INTO Movie (media_id, duration, box_office) VALUES
(11, 153, 4000000000), -- 400 Crore PKR (highest grossing Pakistani movie ever)
(12, 160, 700000000),  -- 70 Crore PKR
(13, 137, 50000000)    -- 5 Crore PKR (Art house critical darling)
ON CONFLICT (media_id) DO NOTHING;

-- 7. MEDIA_GENRE JUNCTION TABLE
INSERT INTO Media_Genre (media_id, genre_id) VALUES
-- Humsafar: Romance, Drama
(1, 1), (1, 2),
-- Zindagi Gulzar Hai: Drama, Social Issue, Romance
(2, 2), (2, 3), (2, 1),
-- Mere Paas Tum Ho: Drama, Romance, Thriller
(3, 2), (3, 1), (3, 4),
-- Parizaad: Drama, Tragedy, Social Issue
(4, 2), (4, 7), (4, 3),
-- Tere Bin: Romance, Drama
(5, 1), (5, 2),
-- Ehd-e-Wafa: Drama, Coming-of-Age
(6, 2), (6, 10),
-- Suno Chanda: Romantic Comedy, Drama
(7, 5), (7, 2),
-- Khuda Aur Muhabbat 3: Spiritual, Romance, Tragedy
(8, 8), (8, 1), (8, 7),
-- Khaani: Thriller, Drama
(9, 4), (9, 2),
-- Pyarey Afzal: Romance, Tragedy, Drama
(10, 1), (10, 7), (10, 2),
-- The Legend of Maula Jatt: Action, Drama
(11, 9), (11, 2),
-- Jawani Phir Nahi Ani 2: Romantic Comedy
(12, 5),
-- Kamli: Drama, Mystery
(13, 2), (13, 6)
ON CONFLICT (media_id, genre_id) DO NOTHING;

-- 8. PROFESSIONALS (Actors, Directors, Writers)
INSERT INTO Professional (prof_id, first_name, last_name, dob, image_url) VALUES
(1, 'Fawad', 'Khan', '1981-11-29', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80'),
(2, 'Mahira', 'Khan', '1984-12-21', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'),
(3, 'Sanam', 'Saeed', '1985-02-02', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80'),
(4, 'Humayun', 'Saeed', '1971-07-27', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80'),
(5, 'Ayeza', 'Khan', '1991-01-15', 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80'),
(6, 'Ahmed', 'Ali Akbar', '1986-09-28', 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&auto=format&fit=crop&q=80'),
(7, 'Yumna', 'Zaidi', '1989-07-30', 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300&auto=format&fit=crop&q=80'),
(8, 'Wahaj', 'Ali', '1988-12-01', 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300&auto=format&fit=crop&q=80'),
(9, 'Feroze', 'Khan', '1990-07-11', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80'),
(10, 'Iqra', 'Aziz', '1997-11-24', 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=300&auto=format&fit=crop&q=80'),
(11, 'Hamza', 'Ali Abbasi', '1984-07-16', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80'),
(12, 'Ahad', 'Raza Mir', '1993-09-29', 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80'),
(13, 'Saba', 'Qamar', '1984-04-05', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80'),
(14, 'Sarmad', 'Khoosat', '1979-05-07', 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&auto=format&fit=crop&q=80'),
(15, 'Nadeem', 'Baig', '1975-03-24', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80'),
(16, 'Sultana', 'Siddiqui', '1949-01-01', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80'),
(17, 'Shahzad', 'Kashmiri', '1978-10-12', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80'),
(18, 'Siraj-ul', 'Haque', '1977-06-15', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80'),
(19, 'Khalil-ur', 'Rehman Qamar', '1962-01-16', 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80'),
(20, 'Hashim', 'Nadeem', '1976-02-19', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80'),
(21, 'Umera', 'Ahmad', '1976-12-10', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80')
ON CONFLICT (prof_id) DO NOTHING;

-- 9. ROLES (Actors, Directors, Writers)
INSERT INTO Role (media_id, prof_id, role_type, character_name) VALUES
-- Humsafar
(1, 1, 'Actor', 'Ashar Hussain'),
(1, 2, 'Actor', 'Khirad Ehsan'),
(1, 14, 'Director', NULL),
-- Zindagi Gulzar Hai
(2, 3, 'Actor', 'Kashaf Murtaza'),
(2, 1, 'Actor', 'Zaroon Junaid'),
(2, 16, 'Director', NULL),
(2, 21, 'Writer', NULL),
-- Mere Paas Tum Ho
(3, 4, 'Actor', 'Danish Akhtar'),
(3, 5, 'Actor', 'Mehwish'),
(3, 15, 'Director', NULL),
(3, 19, 'Writer', NULL),
-- Parizaad
(4, 6, 'Actor', 'Parizaad'),
(4, 7, 'Actor', 'Annie / Quratulain'),
(4, 17, 'Director', NULL),
(4, 20, 'Writer', NULL),
-- Tere Bin
(5, 8, 'Actor', 'Murtasim Khan'),
(5, 7, 'Actor', 'Meerab'),
(5, 18, 'Director', NULL),
-- Ehd-e-Wafa
(6, 12, 'Actor', 'Saad Faraz'),
(6, 6, 'Actor', 'Shehryar'),
(6, 8, 'Actor', 'Shariq'),
-- Suno Chanda
(7, 10, 'Actor', 'Ajiya (Jiya)'),
-- Khuda Aur Muhabbat 3
(8, 9, 'Actor', 'Farhad (Feedi)'),
(8, 10, 'Actor', 'Mahi'),
(8, 20, 'Writer', NULL),
-- Khaani
(9, 9, 'Actor', 'Mir Hadi'),
-- Pyarey Afzal
(10, 11, 'Actor', 'Afzal Subhanallah'),
(10, 5, 'Actor', 'Farah Ibrahim'),
(10, 15, 'Director', NULL),
(10, 19, 'Writer', NULL),
-- The Legend of Maula Jatt
(11, 1, 'Actor', 'Maula Jatt'),
(11, 11, 'Actor', 'Noori Natt'),
(11, 2, 'Actor', 'Mukhoo Jattni'),
-- Kamli
(13, 13, 'Actor', 'Hina'),
(13, 14, 'Director', NULL)
ON CONFLICT (media_id, prof_id, role_type) DO NOTHING;

-- 10. AWARDS
INSERT INTO Award (award_id, media_id, award_name, category, year) VALUES
(1, 1, 'Lux Style Awards', 'Best TV Play (Satellite)', 2012),
(2, 1, 'Lux Style Awards', 'Best TV Actor - Fawad Khan', 2012),
(3, 1, 'Lux Style Awards', 'Best TV Actress - Mahira Khan', 2012),
(4, 2, 'Lux Style Awards', 'Best TV Play', 2014),
(5, 2, 'Hum Awards', 'Best Drama Serial', 2014),
(6, 3, 'Pakistan International Screen Awards', 'Best TV Play', 2020),
(7, 3, 'Pakistan International Screen Awards', 'Best TV Actor - Humayun Saeed', 2020),
(8, 4, 'Lux Style Awards', 'Best TV Play', 2022),
(9, 4, 'Lux Style Awards', 'Best TV Actor (Critics) - Ahmed Ali Akbar', 2022),
(10, 4, 'Lux Style Awards', 'Best TV Writer - Hashim Nadeem', 2022),
(11, 5, 'Lux Style Awards', 'Most Popular TV Actor - Wahaj Ali', 2023),
(12, 5, 'Lux Style Awards', 'Most Popular TV Actress - Yumna Zaidi', 2023),
(13, 10, 'Lux Style Awards', 'Best TV Play', 2015),
(14, 10, 'Lux Style Awards', 'Best TV Actor - Hamza Ali Abbasi', 2015)
ON CONFLICT (award_id) DO NOTHING;

-- 11. EPISODES (Sample episodes for dramas)
INSERT INTO Episode (episode_id, media_id, episode_number, episode_title, on_air_date) VALUES
(1, 1, 1, 'Episode 1: The Gathering', '2011-09-24'),
(2, 1, 10, 'Episode 10: Doubts & Conspiracies', '2011-11-26'),
(3, 1, 23, 'Episode 23: Grand Finale & Redemption', '2012-03-03'),
(4, 2, 1, 'Episode 1: Ambitions & Dairies', '2012-11-30'),
(5, 2, 26, 'Episode 26: A Life Fragrant with Roses', '2013-05-24'),
(6, 3, 1, 'Episode 1: A Devoted Danish', '2019-08-17'),
(7, 3, 23, 'Episode 23: The 2-Rupee Betrayal Final', '2020-01-25'),
(8, 4, 1, 'Episode 1: Born in the Shadows', '2021-07-20'),
(9, 4, 29, 'Episode 29: Parizaad in the Mountains', '2022-02-01'),
(10, 5, 1, 'Episode 1: The Shawl of Murtasim', '2022-12-28'),
(11, 5, 58, 'Episode 58: Forever Bound', '2023-07-06')
ON CONFLICT (episode_id) DO NOTHING;

-- 12. USERS (Pakistani university students / project reviewers)
INSERT INTO "User" (user_id, username, email, join_date) VALUES
(1, 'zeeshan_cs', 'zeeshan@cs.edu.pk', '2024-01-15'),
(2, 'ayesha_fast', 'ayesha@isb.nu.edu.pk', '2024-02-01'),
(3, 'bilal_nust', 'bilal.se@seecs.nust.edu.pk', '2024-02-10'),
(4, 'fatima_lums', 'fatima.khan@lums.edu.pk', '2024-02-20'),
(5, 'hamza_iba', 'hamza.dev@khi.iba.edu.pk', '2024-03-05'),
(6, 'zainab_uet', 'zainab@uet.edu.pk', '2024-03-12'),
(7, 'usman_fast', 'usman.cs@lhr.nu.edu.pk', '2024-03-18'),
(8, 'maryam_nust', 'maryam@ceme.nust.edu.pk', '2024-03-25')
ON CONFLICT (user_id) DO NOTHING;

-- 13. REVIEWS (Authentic user ratings and comments)
INSERT INTO Review (review_id, user_id, media_id, rating_score, review_text, review_date) VALUES
(1, 1, 1, 10, 'Humsafar set the golden benchmark for modern Pakistani television. Fawad Khan and Mahira Khan’s chemistry is unforgettable, and the OST still gives goosebumps!', '2024-03-01 14:20:00'),
(2, 2, 1, 9, 'An absolute classic. The emotional depth and portrayal of Khirad’s dignity through immense suffering was phenomenal.', '2024-03-02 18:30:00'),
(3, 3, 2, 10, 'Zindagi Gulzar Hai is more than a drama; it is a masterclass in female empowerment, education, and realistic relationships. Kashaf’s character is so relatable!', '2024-03-05 11:15:00'),
(4, 4, 2, 9, 'Loved Zaroon’s character evolution from an arrogant elitist to a humble, loving partner. Umera Ahmad’s writing is pure gold.', '2024-03-06 16:45:00'),
(5, 5, 3, 9, 'Mere Paas Tum Ho took the entire country by storm. Humayun Saeed delivered the performance of his career. Iconic dialogues!', '2024-03-10 20:00:00'),
(6, 6, 3, 8, 'A gripping watch from start to finish. The tension in every single episode kept us glued to our screens every Saturday night.', '2024-03-11 21:10:00'),
(7, 1, 4, 10, 'Parizaad is the pinnacle of Pakistani drama storytelling. Ahmed Ali Akbar’s facial expressions and emotional restraint deserve international acclaim.', '2024-03-15 09:30:00'),
(8, 2, 4, 10, 'A deeply philosophical journey about soul versus surface. The final monologue in episode 29 brought tears to my eyes.', '2024-03-16 12:40:00'),
(9, 7, 5, 9, 'Tere Bin took South Asia and the diaspora by storm! Murtasim’s white shawl, the viral background score, and Wahaj-Yumna dynamic made it unbeatable.', '2024-03-20 15:50:00'),
(10, 8, 5, 8, 'Loved the regal aesthetics, intense confrontations, and romance. A true blockbuster guilty pleasure!', '2024-03-21 19:25:00'),
(11, 3, 6, 10, 'Ehd-e-Wafa made me miss college life and hostel memories with friends. The SSG brotherhood is heartwarming.', '2024-03-22 17:00:00'),
(12, 4, 7, 9, 'Suno Chanda brought genuine laughter during Ramadan. Arsal and Jiya’s constant nok-jhok is hilarious!', '2024-03-23 22:15:00'),
(13, 5, 10, 10, 'Pyarey Afzal’s tragic climax is forever etched in Pakistani TV history. Hamza Ali Abbasi was legendary.', '2024-03-24 13:00:00'),
(14, 6, 11, 10, 'The Legend of Maula Jatt has world-class cinematography and sound design! Bilal Lashari revived Pakistani cinema on a global scale.', '2024-03-25 18:00:00'),
(15, 7, 13, 9, 'Kamli is cinematic poetry. Saba Qamar and Sania Saeed gave masterclasses in subtle drama. A hauntingly beautiful film.', '2024-03-26 21:30:00')
ON CONFLICT (review_id) DO NOTHING;

-- 14. WATCHLIST
INSERT INTO Watchlist (user_id, media_id, added_date, watch_status) VALUES
(1, 4, '2024-02-01', 'Completed'),
(1, 5, '2024-02-15', 'Watching'),
(1, 11, '2024-03-01', 'Completed'),
(2, 2, '2024-02-10', 'Completed'),
(2, 4, '2024-03-05', 'Plan to Watch'),
(3, 1, '2024-01-20', 'Completed'),
(3, 3, '2024-02-22', 'Completed'),
(4, 7, '2024-03-10', 'Completed')
ON CONFLICT (user_id, media_id) DO NOTHING;
