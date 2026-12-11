-- ====================================================================
-- PakMDB Instructor Defense & Viva SQL Queries
-- Essential SQL Queries covering JOINs, Aggregations, Subqueries,
-- GROUP BY, HAVING, and Filtering for Professor Demonstration
-- ====================================================================

-- --------------------------------------------------------------------
-- QUERY 1: Top Rated Pakistani Dramas (IMDb Style Leaderboard)
-- Demonstrates: INNER JOIN, GROUP BY, AVG(), COUNT(), ROUND(), ORDER BY
-- Explanation: Computes the average star rating and review count for each drama.
-- --------------------------------------------------------------------
SELECT 
    m.media_id,
    m.title,
    d.channel,
    ROUND(AVG(r.rating_score), 1) AS average_rating,
    COUNT(r.review_id) AS total_reviews
FROM Media m
JOIN Drama d ON m.media_id = d.media_id
LEFT JOIN Review r ON m.media_id = r.media_id
GROUP BY m.media_id, m.title, d.channel
HAVING COUNT(r.review_id) > 0
ORDER BY average_rating DESC, total_reviews DESC;

-- --------------------------------------------------------------------
-- QUERY 2: Full Cast & Crew details for a Specific Drama ('Humsafar')
-- Demonstrates: 3-Table INNER JOIN (Media -> Role -> Professional)
-- Explanation: Retrieves actor names, their character names, and role types.
-- --------------------------------------------------------------------
SELECT 
    m.title AS drama_title,
    p.first_name || ' ' || p.last_name AS professional_name,
    ro.role_type,
    COALESCE(ro.character_name, 'N/A') AS character_played
FROM Media m
JOIN Role ro ON m.media_id = ro.media_id
JOIN Professional p ON ro.prof_id = p.prof_id
WHERE m.title = 'Humsafar'
ORDER BY ro.role_type ASC, professional_name ASC;

-- --------------------------------------------------------------------
-- QUERY 3: Channel Performance Comparison (Hum TV vs ARY vs Geo)
-- Demonstrates: Multi-table aggregation, GROUP BY channel
-- Explanation: Compares which TV channel produces the highest-rated content.
-- --------------------------------------------------------------------
SELECT 
    d.channel,
    COUNT(DISTINCT d.media_id) AS total_dramas,
    SUM(d.total_episodes) AS total_episodes_broadcast,
    ROUND(AVG(r.rating_score), 2) AS average_channel_rating
FROM Drama d
JOIN Media m ON d.media_id = m.media_id
LEFT JOIN Review r ON m.media_id = r.media_id
GROUP BY d.channel
ORDER BY average_channel_rating DESC;

-- --------------------------------------------------------------------
-- QUERY 4: Find Dramas by Specific Genre ('Romance')
-- Demonstrates: Many-to-Many resolution via junction table (Media_Genre)
-- --------------------------------------------------------------------
SELECT 
    m.title,
    m.release_date,
    d.channel,
    g.genre_name
FROM Media m
JOIN Media_Genre mg ON m.media_id = mg.media_id
JOIN Genre g ON mg.genre_id = g.genre_id
JOIN Drama d ON m.media_id = d.media_id
WHERE g.genre_name = 'Romance'
ORDER BY m.release_date DESC;

-- --------------------------------------------------------------------
-- QUERY 5: Award-Winning Media Serial (With Award Count > 1)
-- Demonstrates: GROUP BY with HAVING clause on foreign table
-- --------------------------------------------------------------------
SELECT 
    m.title,
    m.media_type,
    COUNT(a.award_id) AS total_awards_won
FROM Media m
JOIN Award a ON m.media_id = a.media_id
GROUP BY m.media_id, m.title, m.media_type
HAVING COUNT(a.award_id) > 1
ORDER BY total_awards_won DESC;

-- --------------------------------------------------------------------
-- QUERY 6: Most Active Reviewers (Student Engagement Analysis)
-- Demonstrates: Foreign Key JOIN between User and Review with aggregation
-- --------------------------------------------------------------------
SELECT 
    u.username,
    u.email,
    COUNT(r.review_id) AS total_reviews_written,
    ROUND(AVG(r.rating_score), 1) AS average_score_given
FROM "User" u
JOIN Review r ON u.user_id = r.user_id
GROUP BY u.user_id, u.username, u.email
ORDER BY total_reviews_written DESC;

-- --------------------------------------------------------------------
-- QUERY 7: Media Subtype Polymorphism (Dramas vs Feature Movies)
-- Demonstrates: FULL OUTER JOIN / UNION to show database normalization
-- --------------------------------------------------------------------
SELECT 
    m.media_id,
    m.title,
    m.media_type,
    d.channel AS tv_channel,
    d.total_episodes,
    mov.duration AS movie_duration_mins,
    mov.box_office AS movie_box_office_pkr
FROM Media m
LEFT JOIN Drama d ON m.media_id = d.media_id
LEFT JOIN Movie mov ON m.media_id = mov.media_id
ORDER BY m.media_type, m.title;

-- --------------------------------------------------------------------
-- QUERY 8: Subquery Demonstration - Media with Above-Average Rating
-- Demonstrates: Correlated / Nested Scalar Subquery
-- --------------------------------------------------------------------
SELECT 
    m.title,
    ROUND(AVG(r.rating_score), 2) AS rating
FROM Media m
JOIN Review r ON m.media_id = r.media_id
GROUP BY m.media_id, m.title
HAVING AVG(r.rating_score) > (
    SELECT AVG(rating_score) FROM Review
)
ORDER BY rating DESC;

-- --------------------------------------------------------------------
-- QUERY 9: Production House Catalog Summary
-- Demonstrates: LEFT JOIN to include houses even if they have 0 current entries
-- --------------------------------------------------------------------
SELECT 
    ph.house_name,
    ph.established_year,
    COUNT(m.media_id) AS total_titles_produced
FROM ProductionHouse ph
LEFT JOIN Media m ON ph.house_id = m.house_id
GROUP BY ph.house_id, ph.house_name, ph.established_year
ORDER BY total_titles_produced DESC;

-- --------------------------------------------------------------------
-- QUERY 10: Find All Watchlisted Dramas with 'Completed' Status
-- Demonstrates: 3-table JOIN for user profile activity
-- --------------------------------------------------------------------
SELECT 
    u.username,
    m.title,
    w.watch_status,
    w.added_date
FROM Watchlist w
JOIN "User" u ON w.user_id = u.user_id
JOIN Media m ON w.media_id = m.media_id
WHERE w.watch_status = 'Completed'
ORDER BY w.added_date DESC;
