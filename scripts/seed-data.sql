-- Insert sample courses
INSERT INTO courses (title, description, duration, lessons, difficulty, category, price) VALUES
('Mindfulness for Beginners', 'Learn the basics of mindfulness meditation and daily practice', '2 hours', 8, 'Beginner', 'Mental Health', 0),
('Cognitive Behavioral Therapy Basics', 'Understanding and applying CBT techniques for better mental health', '3 hours', 12, 'Intermediate', 'Mental Health', 50),
('Stress Management Techniques', 'Practical strategies for managing stress in daily life', '1.5 hours', 6, 'Beginner', 'Wellness', 0),
('Introduction to Web Development', 'Learn HTML, CSS, and JavaScript basics', '8 hours', 24, 'Beginner', 'Technology', 75),
('Digital Art Fundamentals', 'Master the basics of digital illustration and design', '4 hours', 16, 'Beginner', 'Creative', 40),
('Healthy Cooking Essentials', 'Learn to prepare nutritious and delicious meals', '3 hours', 10, 'Beginner', 'Lifestyle', 30);

-- Insert sample community posts (these would normally be created by users)
INSERT INTO community_posts (user_id, content, anonymous, likes) VALUES
(gen_random_uuid(), 'Just completed my 7-day streak! Feeling so much better about myself. The daily walks have really helped my mood. 🌟', true, 12),
(gen_random_uuid(), 'Started learning guitar this week as part of my skill-building tasks. It''s challenging but so rewarding! Anyone else picking up new hobbies?', false, 8),
(gen_random_uuid(), 'Having a tough day today. The breathing exercises from the app really helped me get through a panic attack. Grateful for this community. 💙', true, 24);
