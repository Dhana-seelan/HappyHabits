import sqlite3

conn = sqlite3.connect('happyhabits_greenquest.db')
conn.row_factory = sqlite3.Row
cursor = conn.cursor()

# Seed library content
library_content = [
    ('Mindfulness Mastery Guide', 'Comprehensive guide to mindfulness meditation', 'article', 'articles', 50, 'https://example.com/mindfulness_guide.pdf', 'mindfulness_thumb.jpg'),
    ('Stress Management Techniques', 'Advanced techniques for managing stress', 'article', 'articles', 75, 'https://example.com/stress_management.pdf', 'stress_thumb.jpg'),
    ('Eco-Friendly Living Guide', 'Complete guide to sustainable living', 'guide', 'articles', 100, 'https://example.com/eco_guide.pdf', 'eco_thumb.jpg'),
    ('Deep Sleep Meditation', 'Professional guided meditation for better sleep', 'audio', 'podcasts', 150, 'https://example.com/sleep_meditation.mp3', 'sleep_thumb.jpg'),
    ('Nature Connection Workshop', 'Video workshop on connecting with nature', 'video', 'videos', 200, 'https://example.com/nature_workshop.mp4', 'nature_thumb.jpg'),
    ('Anxiety Relief Techniques', 'Expert-curated anxiety management strategies', 'article', 'articles', 125, 'https://example.com/anxiety_relief.pdf', 'anxiety_thumb.jpg'),
    ('Breathing Exercises Video', 'Learn proper breathing techniques', 'video', 'videos', 80, 'https://example.com/breathing.mp4', 'breathing_thumb.jpg'),
    ('Mental Health Podcast Series', 'Weekly discussions on mental wellness', 'podcast', 'podcasts', 60, 'https://example.com/mh_podcast.mp3', 'podcast_thumb.jpg'),
    ('Progressive Muscle Relaxation', 'Step-by-step guided relaxation', 'exercise', 'exercises', 40, 'https://example.com/pmr_guide.pdf', 'pmr_thumb.jpg'),
]

for content in library_content:
    try:
        cursor.execute('''INSERT INTO library_content 
                       (title, description, content_type, category, coin_cost, content_url, thumbnail_url)
                       VALUES (?, ?, ?, ?, ?, ?, ?)''', content)
        print(f"Added: {content[0]}")
    except sqlite3.IntegrityError:
        print(f"Skipped (already exists): {content[0]}")

conn.commit()
print(f"\nTotal library content items: {cursor.execute('SELECT COUNT(*) FROM library_content').fetchone()[0]}")
conn.close()
print("Database seeding completed!")
