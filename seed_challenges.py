import sqlite3

def seed_challenges():
    conn = sqlite3.connect('happyhabits_greenquest.db')
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    
    # Check if challenges already exist
    existing = cursor.execute('SELECT COUNT(*) as count FROM challenges').fetchone()
    if existing['count'] > 0:
        print(f"Challenges already exist ({existing['count']} challenges). Skipping seed.")
        conn.close()
        return
    
    # Seed challenges
    challenges = [
        ('7-Day Mindfulness', 'Practice mindfulness meditation for 7 consecutive days', 'mindfulness', 7, 100, 50, 'fa-brain', 'info'),
        ('Eco Month Challenge', 'Complete eco-friendly tasks for 30 days', 'eco', 30, 200, 100, 'fa-leaf', 'success'),
        ('Social Connection Week', 'Connect with friends and family daily for a week', 'social', 7, 75, 40, 'fa-users', 'primary'),
        ('Daily Gratitude', 'Write in gratitude journal every day for 14 days', 'wellness', 14, 120, 60, 'fa-heart', 'danger'),
        ('Fitness Challenge', 'Exercise or walk outdoors for 21 days', 'wellness', 21, 150, 75, 'fa-running', 'warning'),
        ('Zero Waste Week', 'Minimize waste and recycle for 7 days', 'eco', 7, 80, 45, 'fa-recycle', 'success')
    ]
    
    for challenge in challenges:
        cursor.execute('''INSERT INTO challenges 
                       (title, description, category, duration_days, coin_reward, experience_reward, icon, color)
                       VALUES (?, ?, ?, ?, ?, ?, ?, ?)''', challenge)
    
    conn.commit()
    
    # Verify
    challenges = cursor.execute('SELECT * FROM challenges').fetchall()
    print(f"Successfully seeded {len(challenges)} challenges:")
    for c in challenges:
        print(f"  - {c['title']} ({c['duration_days']} days, {c['coin_reward']} coins)")
    
    conn.close()

if __name__ == '__main__':
    seed_challenges()
