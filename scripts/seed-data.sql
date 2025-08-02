-- Insert sample users
INSERT INTO users (email, password_hash, first_name, last_name, username, bio, location, website) VALUES
('john@example.com', '$2b$10$example_hash_1', 'John', 'Doe', 'johndoe', 'Passionate game creator who loves building fun experiences for players of all ages.', 'San Francisco, CA', 'https://johndoe.dev'),
('alice@example.com', '$2b$10$example_hash_2', 'Alice', 'Smith', 'alicesmith', 'Creative developer with a passion for puzzle games and interactive storytelling.', 'New York, NY', 'https://alicesmith.com'),
('bob@example.com', '$2b$10$example_hash_3', 'Bob', 'Johnson', 'bobjohnson', 'Indie game developer specializing in action and adventure games.', 'Austin, TX', 'https://bobjohnson.dev'),
('emma@example.com', '$2b$10$example_hash_4', 'Emma', 'Wilson', 'emmawilson', 'Game designer focused on educational and family-friendly games.', 'Seattle, WA', 'https://emmawilson.games');

-- Insert sample games
INSERT INTO games (title, description, prompt, category, difficulty, game_data, status, is_featured, creator_id, plays_count, likes_count, rating) VALUES
('Space Adventure', 'A thrilling space exploration game with aliens and treasures', 'Create a space adventure game where the player controls a spaceship, collects power-ups, avoids asteroids, and fights alien enemies. The game should have multiple levels with increasing difficulty.', 'Action', 'Medium', '{"type": "space_shooter", "levels": 5, "enemies": ["alien", "asteroid"], "powerups": ["shield", "laser", "speed"]}', 'published', true, 1, 1234, 89, 4.8),
('Puzzle Master', 'Mind-bending puzzles that challenge your logic', 'Design a puzzle game with increasingly difficult logic puzzles. Include different types of puzzles like sliding blocks, pattern matching, and sequence solving.', 'Puzzle', 'Hard', '{"type": "puzzle_collection", "puzzle_types": ["sliding", "pattern", "sequence"], "levels": 50}', 'published', false, 1, 856, 67, 4.6),
('Racing Thunder', 'High-speed racing through challenging tracks', 'Create a racing game with multiple tracks, different car types, and power-ups. Include time trials and multiplayer modes.', 'Racing', 'Easy', '{"type": "racing", "tracks": 8, "cars": 6, "modes": ["time_trial", "multiplayer"]}', 'published', true, 1, 2341, 156, 4.9),
('Cosmic Runner', 'An endless runner through space with amazing power-ups', 'Build an endless runner game set in space where the player dodges obstacles, collects coins, and uses power-ups to achieve high scores.', 'Action', 'Easy', '{"type": "endless_runner", "theme": "space", "obstacles": ["meteors", "lasers"], "powerups": ["magnet", "shield", "double_coins"]}', 'published', true, 2, 15420, 892, 4.9),
('Puzzle Kingdom', 'Solve challenging puzzles to save the magical kingdom', 'Create a puzzle adventure game where players solve various puzzles to progress through a magical kingdom and save it from evil forces.', 'Puzzle', 'Medium', '{"type": "puzzle_adventure", "theme": "fantasy", "puzzle_count": 30, "story_chapters": 6}', 'published', true, 2, 8934, 445, 4.7),
('Racing Legends', 'High-speed racing with customizable cars and tracks', 'Design a racing game with car customization, track editor, and championship mode. Include realistic physics and weather effects.', 'Racing', 'Hard', '{"type": "racing_sim", "customization": true, "track_editor": true, "weather": true, "physics": "realistic"}', 'published', true, 3, 12567, 678, 4.8);

-- Insert sample game plays
INSERT INTO game_plays (game_id, user_id, score, duration, completed) VALUES
(1, 2, 15420, 180, true),
(1, 3, 12300, 150, true),
(1, 4, 8900, 120, false),
(2, 1, 2400, 300, true),
(2, 3, 1800, 240, false),
(3, 2, 98000, 90, true),
(3, 4, 87500, 85, true),
(4, 1, 45600, 200, true),
(4, 3, 38900, 180, true),
(5, 2, 12000, 420, true),
(6, 4, 156000, 180, true);

-- Insert sample game likes
INSERT INTO game_likes (game_id, user_id) VALUES
(1, 2), (1, 3), (1, 4),
(2, 1), (2, 3),
(3, 2), (3, 4),
(4, 1), (4, 3), (4, 4),
(5, 1), (5, 3),
(6, 1), (6, 2), (6, 3);

-- Insert sample follows
INSERT INTO user_follows (follower_id, following_id) VALUES
(2, 1), (3, 1), (4, 1),
(1, 2), (3, 2), (4, 2),
(1, 3), (2, 3),
(1, 4), (2, 4), (3, 4);

-- Insert sample achievements
INSERT INTO user_achievements (user_id, achievement_type, achievement_data) VALUES
(1, 'first_game', '{"game_id": 1, "earned_date": "2024-01-15"}'),
(1, 'popular_creator', '{"total_plays": 4431, "earned_date": "2024-01-20"}'),
(1, 'community_favorite', '{"total_likes": 312, "earned_date": "2024-01-25"}'),
(2, 'first_game', '{"game_id": 4, "earned_date": "2024-01-18"}'),
(2, 'popular_creator', '{"total_plays": 24354, "earned_date": "2024-01-22"}'),
(3, 'first_game', '{"game_id": 6, "earned_date": "2024-01-20"}'),
(3, 'popular_creator', '{"total_plays": 12567, "earned_date": "2024-01-28"}');
