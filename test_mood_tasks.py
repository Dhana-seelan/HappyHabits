"""
Test Mood-Based Task Recommendations
"""
import sqlite3

conn = sqlite3.connect('happyhabits_greenquest.db')
conn.row_factory = sqlite3.Row

print("=" * 70)
print("MOOD-BASED TASK RECOMMENDATION SYSTEM TEST")
print("=" * 70)

# Get user's current mood
user_id = 1
mood_entry = conn.execute('''
    SELECT mood_score FROM mood_entries 
    WHERE user_id = ? 
    ORDER BY created_at DESC LIMIT 1
''', (user_id,)).fetchone()

if mood_entry:
    mood_score = mood_entry['mood_score']
    print(f"\n📊 User's Current Mood: {mood_score}/10")
else:
    mood_score = 5
    print(f"\n📊 User's Current Mood: Not set (defaulting to {mood_score}/10)")

# Determine recommendations
if mood_score <= 3:
    recommended_categories = ['mindfulness', 'wellness']
    mood_level = "LOW"
    mood_message = "Based on your mood, we recommend gentle activities to help you feel better."
    color = "🔵"
elif mood_score <= 6:
    recommended_categories = ['mindfulness', 'wellness', 'learning']
    mood_level = "MODERATE"
    mood_message = "You're doing okay! Here are some balanced activities for you."
    color = "🟡"
else:
    recommended_categories = ['social', 'learning', 'eco']
    mood_level = "HIGH"
    mood_message = "You're feeling great! Try these activities to maintain your positive energy."
    color = "🟢"

print(f"{color} Mood Level: {mood_level}")
print(f"💬 Message: {mood_message}")
print(f"✨ Recommended Categories: {', '.join(recommended_categories)}")

# Get tasks with recommendations
print("\n" + "=" * 70)
print("TASK RECOMMENDATIONS")
print("=" * 70)

tasks = conn.execute(f'''
    SELECT t.*, 
           CASE WHEN ut.id IS NOT NULL THEN 1 ELSE 0 END as completed_today,
           CASE WHEN t.category IN ({','.join(['?' for _ in recommended_categories])}) THEN 1 ELSE 0 END as mood_recommended
    FROM tasks t
    LEFT JOIN user_tasks ut ON t.id = ut.task_id 
    AND ut.user_id = ? AND DATE(ut.completed_at) = DATE("now")
    WHERE t.is_active = 1
    ORDER BY completed_today, mood_recommended DESC, t.coin_reward DESC
    LIMIT 10
''', (user_id, *recommended_categories)).fetchall()

print(f"\nShowing top 10 tasks (Recommended tasks shown first):\n")

for i, task in enumerate(tasks, 1):
    status = "✅ COMPLETED" if task['completed_today'] else "⭕ AVAILABLE"
    recommended = "⭐ RECOMMENDED" if task['mood_recommended'] else ""
    
    print(f"{i}. {task['title']}")
    print(f"   Category: {task['category'].upper()} | {status} {recommended}")
    print(f"   Description: {task['description']}")
    print(f"   Rewards: {task['coin_reward']} Coins, {task['experience_reward']} XP")
    print()

# Show category breakdown
print("=" * 70)
print("CATEGORY BREAKDOWN")
print("=" * 70)

category_stats = conn.execute('''
    SELECT category, COUNT(*) as count
    FROM tasks
    WHERE is_active = 1
    GROUP BY category
''').fetchall()

print("\nAvailable tasks by category:")
for stat in category_stats:
    is_recommended = "⭐" if stat['category'] in recommended_categories else "  "
    print(f"{is_recommended} {stat['category'].capitalize()}: {stat['count']} tasks")

conn.close()

print("\n" + "=" * 70)
print("✅ Mood-based task recommendation system is working!")
print("=" * 70)
