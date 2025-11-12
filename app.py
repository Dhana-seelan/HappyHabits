from flask import Flask, render_template, request, redirect, url_for, session, jsonify, flash, Response
from flask_cors import CORS
import sqlite3
import hashlib
import datetime
import json
import os
from werkzeug.utils import secure_filename
import io
import time

app = Flask(__name__)
CORS(app)
app.secret_key = 'your-secret-key-change-this-in-production'
app.config['UPLOAD_FOLDER'] = 'static/uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Ensure upload directory exists
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

def init_db():
    conn = sqlite3.connect('happyhabits_greenquest.db')
    c = conn.cursor()
    
    # Library Content table
    c.execute('''CREATE TABLE IF NOT EXISTS library_content
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  title TEXT NOT NULL,
                  description TEXT,
                  content_type TEXT NOT NULL,
                  category TEXT NOT NULL,
                  coin_cost INTEGER NOT NULL,
                  content_url TEXT,
                  thumbnail_url TEXT,
                  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)''')
    
    # User Unlocked Content table
    c.execute('''CREATE TABLE IF NOT EXISTS user_unlocked_content
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  user_id INTEGER,
                  content_id INTEGER,
                  unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                  FOREIGN KEY (user_id) REFERENCES users (id),
                  FOREIGN KEY (content_id) REFERENCES library_content (id))''')
    
    # Users table
    c.execute('''CREATE TABLE IF NOT EXISTS users
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  username TEXT UNIQUE NOT NULL,
                  email TEXT UNIQUE NOT NULL,
                  password TEXT NOT NULL,
                  full_name TEXT,
                  avatar TEXT DEFAULT 'default.png',
                  theme TEXT DEFAULT 'nature',
                  happy_coins INTEGER DEFAULT 0,
                  eco_points INTEGER DEFAULT 0,
                  level INTEGER DEFAULT 1,
                  experience INTEGER DEFAULT 0,
                  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                  is_admin BOOLEAN DEFAULT FALSE)''')
    
    # Tasks table
    c.execute('''CREATE TABLE IF NOT EXISTS tasks
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  title TEXT NOT NULL,
                  description TEXT,
                  category TEXT NOT NULL,
                  coin_reward INTEGER DEFAULT 10,
                  experience_reward INTEGER DEFAULT 5,
                  icon TEXT DEFAULT 'fa-check',
                  is_active BOOLEAN DEFAULT TRUE,
                  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)''')
    
    # User tasks table (for tracking completion)
    c.execute('''CREATE TABLE IF NOT EXISTS user_tasks
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  user_id INTEGER,
                  task_id INTEGER,
                  completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                  photo_proof TEXT,
                  FOREIGN KEY (user_id) REFERENCES users (id),
                  FOREIGN KEY (task_id) REFERENCES tasks (id))''')
    
    # Mood entries table
    c.execute('''CREATE TABLE IF NOT EXISTS mood_entries
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  user_id INTEGER,
                  mood_score INTEGER,
                  notes TEXT,
                  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                  FOREIGN KEY (user_id) REFERENCES users (id))''')
    
    # Meditations table
    c.execute('''CREATE TABLE IF NOT EXISTS meditations
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  title TEXT NOT NULL,
                  description TEXT,
                  duration INTEGER,
                  audio_file TEXT,
                  category TEXT DEFAULT 'general',
                  is_active BOOLEAN DEFAULT TRUE,
                  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)''')
    
    # Community posts table
    c.execute('''CREATE TABLE IF NOT EXISTS community_posts
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  user_id INTEGER,
                  content TEXT NOT NULL,
                  post_type TEXT DEFAULT 'inspiration',
                  likes INTEGER DEFAULT 0,
                  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                  FOREIGN KEY (user_id) REFERENCES users (id))''')
    
    # Challenges table
    c.execute('''CREATE TABLE IF NOT EXISTS challenges
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  title TEXT NOT NULL,
                  description TEXT NOT NULL,
                  category TEXT NOT NULL,
                  duration_days INTEGER DEFAULT 7,
                  coin_reward INTEGER DEFAULT 50,
                  experience_reward INTEGER DEFAULT 25,
                  icon TEXT DEFAULT 'fa-trophy',
                  color TEXT DEFAULT 'success',
                  participant_count INTEGER DEFAULT 0,
                  is_active BOOLEAN DEFAULT TRUE,
                  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)''')
    
    # User challenges table (tracks user participation)
    c.execute('''CREATE TABLE IF NOT EXISTS user_challenges
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  user_id INTEGER,
                  challenge_id INTEGER,
                  joined_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                  completed_at TIMESTAMP,
                  is_active BOOLEAN DEFAULT TRUE,
                  progress INTEGER DEFAULT 0,
                  FOREIGN KEY (user_id) REFERENCES users (id),
                  FOREIGN KEY (challenge_id) REFERENCES challenges (id))''')
    
    # Eco missions table
    c.execute('''CREATE TABLE IF NOT EXISTS eco_missions
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  title TEXT NOT NULL,
                  description TEXT,
                  location TEXT,
                  date TEXT,
                  participants INTEGER DEFAULT 0,
                  max_participants INTEGER DEFAULT 50,
                  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)''')
    
    # Badges table
    c.execute('''CREATE TABLE IF NOT EXISTS badges
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  name TEXT NOT NULL,
                  description TEXT,
                  icon TEXT,
                  requirement_type TEXT,
                  requirement_value INTEGER,
                  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)''')
    
    # User badges table
    c.execute('''CREATE TABLE IF NOT EXISTS user_badges
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  user_id INTEGER,
                  badge_id INTEGER,
                  earned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                  FOREIGN KEY (user_id) REFERENCES users (id),
                  FOREIGN KEY (badge_id) REFERENCES badges (id))''')
    
    conn.commit()
    conn.close()

def get_db_connection():
    conn = sqlite3.connect('happyhabits_greenquest.db')
    conn.row_factory = sqlite3.Row
    return conn

def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()

def seed_initial_data():
    conn = get_db_connection()
    
    # Check if data already exists
    existing_tasks = conn.execute('SELECT COUNT(*) as count FROM tasks').fetchone()
    if existing_tasks['count'] > 0:
        conn.close()
        return
        
    # Seed library content
    library_content = [
        ('Mindfulness Mastery Guide', 'Comprehensive guide to mindfulness meditation', 'article', 'mindfulness', 50, 'mindfulness_guide.pdf', 'mindfulness_thumb.jpg'),
        ('Stress Management Techniques', 'Advanced techniques for managing stress', 'article', 'wellness', 75, 'stress_management.pdf', 'stress_thumb.jpg'),
        ('Eco-Friendly Living Guide', 'Complete guide to sustainable living', 'guide', 'eco', 100, 'eco_guide.pdf', 'eco_thumb.jpg'),
        ('Deep Sleep Meditation', 'Professional guided meditation for better sleep', 'audio', 'mindfulness', 150, 'sleep_meditation.mp3', 'sleep_thumb.jpg'),
        ('Nature Connection Workshop', 'Video workshop on connecting with nature', 'video', 'eco', 200, 'nature_workshop.mp4', 'nature_thumb.jpg'),
        ('Anxiety Relief Techniques', 'Expert-curated anxiety management strategies', 'article', 'wellness', 125, 'anxiety_relief.pdf', 'anxiety_thumb.jpg')
    ]
    
    for content in library_content:
        conn.execute('''INSERT INTO library_content 
                       (title, description, content_type, category, coin_cost, content_url, thumbnail_url)
                       VALUES (?, ?, ?, ?, ?, ?, ?)''', content)
    
    # Seed tasks
    tasks = [
        ('Morning Meditation', '10-minute mindfulness session', 'mindfulness', 15, 10, 'fa-brain'),
        ('Gratitude Journal', 'Write 3 things you\'re grateful for', 'mindfulness', 10, 5, 'fa-heart'),
        ('Nature Walk', 'Take a 20-minute walk outdoors', 'learning', 20, 15, 'fa-walking'),
        ('Call a Friend', 'Connect with someone you care about', 'social', 15, 10, 'fa-phone'),
        ('Pick Up Trash', 'Clean up litter in your neighborhood', 'eco', 25, 20, 'fa-trash'),
        ('Recycle Items', 'Sort and recycle household items', 'eco', 20, 15, 'fa-recycle'),
        ('Bike to Work', 'Use eco-friendly transportation', 'eco', 30, 25, 'fa-bicycle'),
        ('Plant Something', 'Plant a seed or tend to plants', 'eco', 35, 30, 'fa-seedling'),
        ('Read for 30 mins', 'Learn something new', 'learning', 15, 10, 'fa-book'),
        ('Help a Neighbor', 'Offer assistance to someone nearby', 'social', 25, 20, 'fa-hands-helping')
    ]
    
    for task in tasks:
        conn.execute('''INSERT INTO tasks (title, description, category, coin_reward, experience_reward, icon)
                        VALUES (?, ?, ?, ?, ?, ?)''', task)
    
    # Seed meditations
    meditations = [
        ('Morning Calm', 'Start your day with peaceful meditation', 10, 'morning_calm.mp3', 'morning'),
        ('Stress Relief', 'Release tension and find peace', 15, 'stress_relief.mp3', 'stress'),
        ('Sleep Stories', 'Gentle stories to help you sleep', 20, 'sleep_stories.mp3', 'sleep'),
        ('Focus Boost', 'Improve concentration and clarity', 12, 'focus_boost.mp3', 'focus'),
        ('Loving Kindness', 'Cultivate compassion and love', 18, 'loving_kindness.mp3', 'compassion')
    ]
    
    for meditation in meditations:
        conn.execute('''INSERT INTO meditations (title, description, duration, audio_file, category)
                        VALUES (?, ?, ?, ?, ?)''', meditation)
    
    # Seed badges
    badges = [
        ('First Steps', 'Complete your first task', 'fa-baby', 'tasks_completed', 1),
        ('Habit Builder', 'Complete 10 tasks', 'fa-trophy', 'tasks_completed', 10),
        ('Eco Warrior', 'Complete 5 eco missions', 'fa-leaf', 'eco_tasks_completed', 5),
        ('Social Butterfly', 'Complete 5 social tasks', 'fa-users', 'social_tasks_completed', 5),
        ('Mindful Master', 'Complete 10 mindfulness tasks', 'fa-brain', 'mindfulness_tasks_completed', 10),
        ('Coin Collector', 'Earn 100 Happy Coins', 'fa-coins', 'happy_coins', 100),
        ('Level Up', 'Reach level 5', 'fa-star', 'level', 5)
    ]
    
    for badge in badges:
        conn.execute('''INSERT INTO badges (name, description, icon, requirement_type, requirement_value)
                        VALUES (?, ?, ?, ?, ?)''', badge)
    
    # Seed eco missions
    eco_missions = [
        ('Beach Cleanup', 'Join us for a community beach cleanup', 'Sunset Beach', '2024-02-15'),
        ('Tree Planting', 'Help plant trees in Central Park', 'Central Park', '2024-02-20'),
        ('River Restoration', 'Restore local river ecosystem', 'Green River', '2024-02-25'),
        ('Community Garden', 'Build a sustainable community garden', 'Community Center', '2024-03-01')
    ]
    
    for mission in eco_missions:
        conn.execute('''INSERT INTO eco_missions (title, description, location, date)
                        VALUES (?, ?, ?, ?)''', mission)
    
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
        conn.execute('''INSERT INTO challenges 
                       (title, description, category, duration_days, coin_reward, experience_reward, icon, color)
                       VALUES (?, ?, ?, ?, ?, ?, ?, ?)''', challenge)
    
    # Create admin user
    admin_password = hash_password('admin123')
    conn.execute('''INSERT INTO users (username, email, password, full_name, happy_coins, eco_points, level, is_admin)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)''',
                ('admin', 'admin@happyhabits.com', admin_password, 'Administrator', 1000, 500, 10, True))
    
    conn.commit()
    conn.close()

def calculate_level(experience):
    return min(100, (experience // 100) + 1)

def get_user_stats(user_id):
    conn = get_db_connection()
    
    user = conn.execute('SELECT * FROM users WHERE id = ?', (user_id,)).fetchone()
    
    # Get task completion stats
    tasks_completed = conn.execute(
        'SELECT COUNT(*) as count FROM user_tasks WHERE user_id = ?',
        (user_id,)
    ).fetchone()['count']
    
    # Get tasks completed this week
    tasks_this_week = conn.execute(
        '''SELECT COUNT(*) as count FROM user_tasks 
           WHERE user_id = ? AND DATE(completed_at) >= DATE('now', '-7 days')''',
        (user_id,)
    ).fetchone()['count']
    
    # Get tasks completed this month
    tasks_this_month = conn.execute(
        '''SELECT COUNT(*) as count FROM user_tasks 
           WHERE user_id = ? AND DATE(completed_at) >= DATE('now', '-30 days')''',
        (user_id,)
    ).fetchone()['count']
    
    # Get today's mood
    today_mood = conn.execute(
        'SELECT mood_score FROM mood_entries WHERE user_id = ? AND DATE(created_at) = DATE("now") ORDER BY created_at DESC LIMIT 1',
        (user_id,)
    ).fetchone()
    
    # Get average mood (last 30 days)
    avg_mood = conn.execute(
        '''SELECT AVG(mood_score) as avg FROM mood_entries 
           WHERE user_id = ? AND DATE(created_at) >= DATE('now', '-30 days')''',
        (user_id,)
    ).fetchone()
    
    # Get mood history (last 7 days)
    mood_history = conn.execute(
        '''SELECT DATE(created_at) as date, AVG(mood_score) as score 
           FROM mood_entries 
           WHERE user_id = ? AND DATE(created_at) >= DATE('now', '-7 days')
           GROUP BY DATE(created_at)
           ORDER BY date DESC''',
        (user_id,)
    ).fetchall()
    
    # Get recent badges
    recent_badges = conn.execute(
        '''SELECT b.name, b.icon, b.description, ub.earned_at FROM user_badges ub 
           JOIN badges b ON ub.badge_id = b.id 
           WHERE ub.user_id = ? ORDER BY ub.earned_at DESC LIMIT 5''',
        (user_id,)
    ).fetchall()
    
    # Get all badges (for display)
    all_badges = conn.execute('SELECT * FROM badges ORDER BY id').fetchall()
    earned_badge_ids = [b['badge_id'] for b in conn.execute(
        'SELECT badge_id FROM user_badges WHERE user_id = ?', (user_id,)
    ).fetchall()]
    
    # Get activity timeline (recent tasks and moods)
    recent_activities = conn.execute(
        '''SELECT t.title as activity, t.icon, ut.completed_at as timestamp, 'task' as type, t.coin_reward as reward
           FROM user_tasks ut
           JOIN tasks t ON ut.task_id = t.id
           WHERE ut.user_id = ?
           UNION ALL
           SELECT 'Logged Mood' as activity, 'fa-smile' as icon, created_at as timestamp, 'mood' as type, NULL as reward
           FROM mood_entries
           WHERE user_id = ?
           ORDER BY timestamp DESC
           LIMIT 10''',
        (user_id, user_id)
    ).fetchall()
    
    # Calculate level progress
    current_experience = user['experience']
    current_level = user['level']
    next_level_xp = current_level * 100
    level_progress = (current_experience % 100)
    
    # Get task category breakdown
    category_stats = conn.execute(
        '''SELECT t.category, COUNT(*) as count
           FROM user_tasks ut
           JOIN tasks t ON ut.task_id = t.id
           WHERE ut.user_id = ?
           GROUP BY t.category''',
        (user_id,)
    ).fetchall()
    
    conn.close()
    
    return {
        'user': user,
        'tasks_completed': tasks_completed,
        'tasks_this_week': tasks_this_week,
        'tasks_this_month': tasks_this_month,
        'today_mood': today_mood['mood_score'] if today_mood else None,
        'avg_mood': round(avg_mood['avg'], 1) if avg_mood and avg_mood['avg'] else None,
        'mood_history': mood_history,
        'recent_badges': recent_badges,
        'all_badges': all_badges,
        'earned_badge_ids': earned_badge_ids,
        'recent_activities': recent_activities,
        'level_progress': level_progress,
        'next_level_xp': next_level_xp,
        'category_stats': category_stats
    }

@app.route('/')
def home():
    return render_template('home.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        username = request.form['username']
        password = request.form['password']
        
        conn = get_db_connection()
        user = conn.execute(
            'SELECT * FROM users WHERE username = ? AND password = ?',
            (username, hash_password(password))
        ).fetchone()
        conn.close()
        
        if user:
            session['user_id'] = user['id']
            session['username'] = user['username']
            session['is_admin'] = user['is_admin']
            return redirect(url_for('dashboard'))
        else:
            flash('Invalid username or password', 'error')
    
    return render_template('login.html')

@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        username = request.form['username']
        email = request.form['email']
        password = request.form['password']
        full_name = request.form['full_name']
        
        conn = get_db_connection()
        try:
            conn.execute(
                'INSERT INTO users (username, email, password, full_name, happy_coins) VALUES (?, ?, ?, ?, ?)',
                (username, email, hash_password(password), full_name, 50)
            )
            conn.commit()
            
            user = conn.execute(
                'SELECT * FROM users WHERE username = ?',
                (username,)
            ).fetchone()
            
            session['user_id'] = user['id']
            session['username'] = user['username']
            session['is_admin'] = user['is_admin']
            
            conn.close()
            return redirect(url_for('dashboard'))
        except sqlite3.IntegrityError:
            flash('Username or email already exists', 'error')
            conn.close()
    
    return render_template('register.html')

@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('home'))

@app.route('/dashboard')
def dashboard():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    
    stats = get_user_stats(session['user_id'])
    
    conn = get_db_connection()
    
    # Get today's available tasks
    today_tasks = conn.execute(
        '''SELECT t.*, 
           CASE WHEN ut.id IS NOT NULL THEN 1 ELSE 0 END as completed_today
           FROM tasks t
           LEFT JOIN user_tasks ut ON t.id = ut.task_id 
           AND ut.user_id = ? AND DATE(ut.completed_at) = DATE("now")
           WHERE t.is_active = 1
           ORDER BY completed_today, t.coin_reward DESC
           LIMIT 6''',
        (session['user_id'],)
    ).fetchall()
    
    conn.close()
    
    return render_template('dashboard.html', stats=stats, today_tasks=today_tasks)

@app.route('/tasks')
def tasks():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    
    category = request.args.get('category', 'all')
    
    conn = get_db_connection()
    
    # Get user's latest mood score
    today_mood = conn.execute(
        '''SELECT mood_score FROM mood_entries 
           WHERE user_id = ? 
           ORDER BY created_at DESC LIMIT 1''',
        (session['user_id'],)
    ).fetchone()
    
    mood_score = today_mood['mood_score'] if today_mood else 5
    
    # Get task statistics for today
    today_stats = conn.execute(
        '''SELECT 
            COUNT(*) as completed_count,
            COALESCE(SUM(t.coin_reward), 0) as coins_earned_today,
            COALESCE(SUM(t.experience_reward), 0) as xp_earned_today
           FROM user_tasks ut
           JOIN tasks t ON ut.task_id = t.id
           WHERE ut.user_id = ? AND DATE(ut.completed_at) = DATE("now")''',
        (session['user_id'],)
    ).fetchone()
    
    # Get total task count
    total_tasks = conn.execute('SELECT COUNT(*) as count FROM tasks WHERE is_active = 1').fetchone()['count']
    
    # Calculate today's completion rate
    completion_rate = (today_stats['completed_count'] / total_tasks * 100) if total_tasks > 0 else 0
    
    # Get streak data (consecutive days with at least one task completed)
    streak_data = conn.execute('''
        WITH daily_completions AS (
            SELECT DISTINCT DATE(completed_at) as completion_date
            FROM user_tasks
            WHERE user_id = ?
            ORDER BY completion_date DESC
        )
        SELECT COUNT(*) as streak
        FROM daily_completions
        WHERE completion_date >= DATE('now', '-' || (
            SELECT COUNT(*)
            FROM daily_completions d2
            WHERE d2.completion_date >= DATE('now', '-' || (
                SELECT COUNT(*) FROM daily_completions
            ) || ' days')
        ) || ' days')
    ''', (session['user_id'],)).fetchone()
    
    current_streak = streak_data['streak'] if streak_data else 0
    
    # Get recent completed tasks (last 5)
    recent_tasks = conn.execute('''
        SELECT t.title, t.icon, t.coin_reward, ut.completed_at,
               strftime('%H:%M', ut.completed_at) as time_completed
        FROM user_tasks ut
        JOIN tasks t ON ut.task_id = t.id
        WHERE ut.user_id = ? AND DATE(ut.completed_at) = DATE("now")
        ORDER BY ut.completed_at DESC
        LIMIT 5
    ''', (session['user_id'],)).fetchall()
    
    # Determine recommended task categories based on mood
    if mood_score <= 3:
        recommended_categories = ['mindfulness', 'wellness']
        mood_message = "Based on your mood, we recommend gentle activities to help you feel better."
    elif mood_score <= 6:
        recommended_categories = ['mindfulness', 'wellness', 'learning']
        mood_message = "You're doing okay! Here are some balanced activities for you."
    else:
        recommended_categories = ['social', 'learning', 'eco']
        mood_message = "You're feeling great! Try these activities to maintain your positive energy."
    
    if category == 'all':
        tasks = conn.execute(
            '''SELECT t.*, 
               CASE WHEN ut.id IS NOT NULL THEN 1 ELSE 0 END as completed_today,
               CASE WHEN t.category IN ({}) THEN 1 ELSE 0 END as mood_recommended
               FROM tasks t
               LEFT JOIN user_tasks ut ON t.id = ut.task_id 
               AND ut.user_id = ? AND DATE(ut.completed_at) = DATE("now")
               WHERE t.is_active = 1
               ORDER BY completed_today, mood_recommended DESC, t.coin_reward DESC'''.format(
                   ','.join(['?' for _ in recommended_categories])
               ),
            (session['user_id'], *recommended_categories)
        ).fetchall()
    else:
        tasks = conn.execute(
            '''SELECT t.*, 
               CASE WHEN ut.id IS NOT NULL THEN 1 ELSE 0 END as completed_today,
               CASE WHEN t.category IN ({}) THEN 1 ELSE 0 END as mood_recommended
               FROM tasks t
               LEFT JOIN user_tasks ut ON t.id = ut.task_id 
               AND ut.user_id = ? AND DATE(ut.completed_at) = DATE("now")
               WHERE t.is_active = 1 AND t.category = ?
               ORDER BY completed_today, mood_recommended DESC, t.coin_reward DESC'''.format(
                   ','.join(['?' for _ in recommended_categories])
               ),
            (session['user_id'], *recommended_categories, category)
        ).fetchall()
    
    conn.close()
    
    return render_template('tasks.html', 
                         tasks=tasks, 
                         current_category=category,
                         mood_score=mood_score,
                         mood_message=mood_message,
                         recommended_categories=recommended_categories,
                         stats={
                             'completed_today': today_stats['completed_count'],
                             'coins_earned_today': today_stats['coins_earned_today'],
                             'xp_earned_today': today_stats['xp_earned_today'],
                             'completion_rate': round(completion_rate, 1),
                             'total_tasks': total_tasks,
                             'current_streak': current_streak
                         },
                         recent_tasks=recent_tasks)

@app.route('/add_task', methods=['POST'])
def add_task():
    if 'user_id' not in session:
        return jsonify({'success': False, 'error': 'Not authenticated'})
    
    try:
        data = request.json
        required_fields = ['title', 'description', 'category', 'coin_reward', 'experience_reward']
        
        if not all(field in data for field in required_fields):
            return jsonify({'success': False, 'error': 'Missing required fields'})
        
        valid_categories = {'mindfulness', 'social', 'learning', 'eco', 'wellness'}
        if data['category'] not in valid_categories:
            return jsonify({'success': False, 'error': 'Invalid category'})
        
        if not (5 <= data['coin_reward'] <= 50):
            return jsonify({'success': False, 'error': 'Coin reward must be between 5 and 50'})
        
        if not (5 <= data['experience_reward'] <= 30):
            return jsonify({'success': False, 'error': 'Experience reward must be between 5 and 30'})
        
        # Set default icon based on category
        category_icons = {
            'mindfulness': 'fa-brain',
            'social': 'fa-users',
            'learning': 'fa-book',
            'eco': 'fa-leaf',
            'wellness': 'fa-heart'
        }
        
        conn = get_db_connection()
        conn.execute('''
            INSERT INTO tasks (title, description, category, coin_reward, experience_reward, icon, is_active)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        ''', (
            data['title'],
            data['description'],
            data['category'],
            data['coin_reward'],
            data['experience_reward'],
            category_icons.get(data['category'], 'fa-check'),
            True
        ))
        conn.commit()
        conn.close()
        
        return jsonify({'success': True})
        
    except Exception as e:
        print(f"Error adding task: {str(e)}")
        return jsonify({'success': False, 'error': str(e)})

@app.route('/complete_task/<int:task_id>', methods=['POST'])
def complete_task(task_id):
    if 'user_id' not in session:
        return jsonify({'success': False, 'error': 'Not authenticated'})
    
    user_id = session['user_id']
    
    conn = get_db_connection()
    
    # Check if task was already completed today
    existing = conn.execute(
        'SELECT id FROM user_tasks WHERE user_id = ? AND task_id = ? AND DATE(completed_at) = DATE("now")',
        (user_id, task_id)
    ).fetchone()
    
    if existing:
        conn.close()
        return jsonify({'success': False, 'error': 'Task already completed today'})
    
    # Get task details
    task = conn.execute('SELECT * FROM tasks WHERE id = ?', (task_id,)).fetchone()
    if not task:
        conn.close()
        return jsonify({'success': False, 'error': 'Task not found'})
    
    # Record task completion
    conn.execute(
        'INSERT INTO user_tasks (user_id, task_id) VALUES (?, ?)',
        (user_id, task_id)
    )
    
    # Update user coins and experience
    conn.execute(
        'UPDATE users SET happy_coins = happy_coins + ?, experience = experience + ? WHERE id = ?',
        (task['coin_reward'], task['experience_reward'], user_id)
    )
    
    # Update eco points if it's an eco task
    if task['category'] == 'eco':
        conn.execute(
            'UPDATE users SET eco_points = eco_points + ? WHERE id = ?',
            (task['coin_reward'], user_id)
        )
    
    # Check for new level
    user = conn.execute('SELECT experience FROM users WHERE id = ?', (user_id,)).fetchone()
    new_level = calculate_level(user['experience'])
    conn.execute('UPDATE users SET level = ? WHERE id = ?', (new_level, user_id))
    
    conn.commit()
    conn.close()
    
    return jsonify({
        'success': True,
        'coins_earned': task['coin_reward'],
        'experience_earned': task['experience_reward'],
        'new_level': new_level
    })

@app.route('/greenquest')
def greenquest():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    
    conn = get_db_connection()
    
    # Get eco tasks
    eco_tasks = conn.execute(
        '''SELECT t.*, 
           CASE WHEN ut.id IS NOT NULL THEN 1 ELSE 0 END as completed_today
           FROM tasks t
           LEFT JOIN user_tasks ut ON t.id = ut.task_id 
           AND ut.user_id = ? AND DATE(ut.completed_at) = DATE("now")
           WHERE t.is_active = 1 AND t.category = "eco"
           ORDER BY completed_today, t.coin_reward DESC''',
        (session['user_id'],)
    ).fetchall()
    
    # Get eco missions
    eco_missions = conn.execute(
        'SELECT * FROM eco_missions ORDER BY date ASC'
    ).fetchall()
    
    # Get eco leaderboard
    leaderboard = conn.execute(
        '''SELECT username, eco_points, level FROM users 
           WHERE eco_points > 0 
           ORDER BY eco_points DESC 
           LIMIT 10'''
    ).fetchall()
    
    # Get user badges
    user_badges = conn.execute(
        '''SELECT b.name, b.icon FROM user_badges ub 
           JOIN badges b ON ub.badge_id = b.id 
           WHERE ub.user_id = ?''',
        (session['user_id'],)
    ).fetchall()
    
    conn.close()
    
    return render_template('greenquest.html', 
                         eco_tasks=eco_tasks, 
                         eco_missions=eco_missions,
                         leaderboard=leaderboard,
                         user_badges=user_badges)

@app.route('/mood_tracker')
def mood_tracker():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    
    conn = get_db_connection()
    
    # Get recent mood entries
    mood_entries = conn.execute(
        'SELECT * FROM mood_entries WHERE user_id = ? ORDER BY created_at DESC LIMIT 30',
        (session['user_id'],)
    ).fetchall()
    
    # Format the entries to include parsed dates
    formatted_entries = []
    for entry in mood_entries:
        entry_dict = dict(entry)
        # Split the datetime into date and time
        if entry_dict['created_at']:
            date_time = entry_dict['created_at'].split(' ')
            entry_dict['date'] = date_time[0] if len(date_time) > 0 else ''
            entry_dict['time'] = date_time[1][:5] if len(date_time) > 1 else ''
        formatted_entries.append(entry_dict)
    
    conn.close()
    
    return render_template('mood_tracker.html', mood_entries=formatted_entries)

@app.route('/log_mood', methods=['POST'])
def log_mood():
    if 'user_id' not in session:
        return jsonify({'success': False, 'error': 'Not authenticated'})
    
    mood_score = request.form['mood_score']
    notes = request.form.get('notes', '')
    
    conn = get_db_connection()
    conn.execute(
        'INSERT INTO mood_entries (user_id, mood_score, notes) VALUES (?, ?, ?)',
        (session['user_id'], mood_score, notes)
    )
    conn.commit()
    conn.close()
    
    return jsonify({'success': True})

@app.route('/meditations')
def meditations():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    
    conn = get_db_connection()
    meditations = conn.execute(
        'SELECT * FROM meditations WHERE is_active = 1 ORDER BY category, duration'
    ).fetchall()
    conn.close()
    
    return render_template('meditations.html', meditations=meditations)

@app.route('/relief')
def relief():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    return render_template('relief.html')

@app.route('/library')
def library():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    
    category = request.args.get('category', 'all')
    
    conn = get_db_connection()
    
    # Get user's happy coins
    user = conn.execute('SELECT happy_coins FROM users WHERE id = ?', 
                       (session['user_id'],)).fetchone()
    
    # Get all library content with unlock status
    if category == 'all':
        content = conn.execute('''
            SELECT lc.*, 
                   CASE WHEN uc.id IS NOT NULL THEN 1 ELSE 0 END as is_unlocked
            FROM library_content lc
            LEFT JOIN user_unlocked_content uc 
                ON lc.id = uc.content_id AND uc.user_id = ?
            ORDER BY lc.created_at DESC
        ''', (session['user_id'],)).fetchall()
    else:
        content = conn.execute('''
            SELECT lc.*, 
                   CASE WHEN uc.id IS NOT NULL THEN 1 ELSE 0 END as is_unlocked
            FROM library_content lc
            LEFT JOIN user_unlocked_content uc 
                ON lc.id = uc.content_id AND uc.user_id = ?
            WHERE lc.category = ?
            ORDER BY lc.created_at DESC
        ''', (session['user_id'], category)).fetchall()
    
    conn.close()
    
    return render_template('library.html', 
                         content=content, 
                         happy_coins=user['happy_coins'],
                         current_category=category)

@app.route('/unlock_content/<int:content_id>', methods=['POST'])
def unlock_content(content_id):
    if 'user_id' not in session:
        return jsonify({'success': False, 'error': 'Not authenticated'})
    
    conn = get_db_connection()
    
    try:
        # Check if already unlocked
        existing = conn.execute('''
            SELECT 1 FROM user_unlocked_content 
            WHERE user_id = ? AND content_id = ?
        ''', (session['user_id'], content_id)).fetchone()
        
        if existing:
            return jsonify({
                'success': False, 
                'error': 'Content already unlocked'
            })
        
        # Get content cost and user's coins
        content = conn.execute('''
            SELECT coin_cost, content_url FROM library_content WHERE id = ?
        ''', (content_id,)).fetchone()
        
        user = conn.execute('''
            SELECT happy_coins FROM users WHERE id = ?
        ''', (session['user_id'],)).fetchone()
        
        if not content:
            return jsonify({
                'success': False, 
                'error': 'Content not found'
            })
        
        if user['happy_coins'] < content['coin_cost']:
            return jsonify({
                'success': False, 
                'error': 'Not enough Happy Coins'
            })
        
        # Deduct coins and record unlock
        conn.execute('''
            UPDATE users 
            SET happy_coins = happy_coins - ? 
            WHERE id = ?
        ''', (content['coin_cost'], session['user_id']))
        
        conn.execute('''
            INSERT INTO user_unlocked_content (user_id, content_id)
            VALUES (?, ?)
        ''', (session['user_id'], content_id))
        
        conn.commit()
        
        return jsonify({
            'success': True,
            'content_url': content['content_url'],
            'new_balance': user['happy_coins'] - content['coin_cost']
        })
        
    except Exception as e:
        conn.rollback()
        return jsonify({
            'success': False,
            'error': str(e)
        })
    finally:
        conn.close()

@app.route('/community')
def community():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    
    conn = get_db_connection()
    
    # Get community posts
    posts = conn.execute(
        '''SELECT cp.*, u.username, u.full_name FROM community_posts cp
           JOIN users u ON cp.user_id = u.id
           ORDER BY cp.created_at DESC LIMIT 20'''
    ).fetchall()
    
    # Get community leaderboard
    leaderboard = conn.execute(
        '''SELECT username, happy_coins + eco_points as total_points, level FROM users 
           WHERE happy_coins + eco_points > 0 
           ORDER BY total_points DESC 
           LIMIT 10'''
    ).fetchall()
    
    # Get active challenges with user participation
    challenges = conn.execute('''
        SELECT c.*, 
               CASE WHEN uc.id IS NOT NULL THEN 1 ELSE 0 END as user_joined
        FROM challenges c
        LEFT JOIN user_challenges uc ON c.id = uc.challenge_id 
            AND uc.user_id = ? AND uc.is_active = 1
        WHERE c.is_active = 1
        ORDER BY c.created_at DESC
        LIMIT 6
    ''', (session['user_id'],)).fetchall()
    
    conn.close()
    
    return render_template('community.html', 
                         posts=posts, 
                         leaderboard=leaderboard,
                         challenges=challenges)

@app.route('/create_post', methods=['POST'])
def create_post():
    if 'user_id' not in session:
        return jsonify({'success': False, 'error': 'Not authenticated'})
    
    try:
        data = request.json
        content = data.get('content', '').strip()
        post_type = data.get('post_type', 'inspiration')
        
        if not content:
            return jsonify({'success': False, 'error': 'Post content cannot be empty'})
        
        if len(content) > 500:
            return jsonify({'success': False, 'error': 'Post content is too long (max 500 characters)'})
        
        conn = get_db_connection()
        conn.execute('''
            INSERT INTO community_posts (user_id, content, post_type)
            VALUES (?, ?, ?)
        ''', (session['user_id'], content, post_type))
        conn.commit()
        conn.close()
        
        return jsonify({'success': True})
        
    except Exception as e:
        print(f"Error creating post: {str(e)}")
        return jsonify({'success': False, 'error': str(e)})

@app.route('/like_post/<int:post_id>', methods=['POST'])
def like_post(post_id):
    if 'user_id' not in session:
        return jsonify({'success': False, 'error': 'Not authenticated'})
    
    try:
        conn = get_db_connection()
        conn.execute('''
            UPDATE community_posts 
            SET likes = likes + 1 
            WHERE id = ?
        ''', (post_id,))
        conn.commit()
        
        likes = conn.execute(
            'SELECT likes FROM community_posts WHERE id = ?',
            (post_id,)
        ).fetchone()
        
        conn.close()
        
        return jsonify({'success': True, 'likes': likes['likes'] if likes else 0})
        
    except Exception as e:
        print(f"Error liking post: {str(e)}")
        return jsonify({'success': False, 'error': str(e)})

@app.route('/get_challenges')
def get_challenges():
    if 'user_id' not in session:
        return jsonify({'success': False, 'error': 'Not authenticated'})
    
    try:
        conn = get_db_connection()
        
        # Get all active challenges with user participation status
        challenges = conn.execute('''
            SELECT c.*, 
                   CASE WHEN uc.id IS NOT NULL THEN 1 ELSE 0 END as user_joined,
                   uc.joined_at,
                   uc.progress
            FROM challenges c
            LEFT JOIN user_challenges uc ON c.id = uc.challenge_id 
                AND uc.user_id = ? AND uc.is_active = 1
            WHERE c.is_active = 1
            ORDER BY user_joined DESC, c.created_at DESC
        ''', (session['user_id'],)).fetchall()
        
        conn.close()
        
        # Convert to list of dicts
        challenges_list = []
        for c in challenges:
            challenges_list.append({
                'id': c['id'],
                'title': c['title'],
                'description': c['description'],
                'category': c['category'],
                'duration_days': c['duration_days'],
                'coin_reward': c['coin_reward'],
                'experience_reward': c['experience_reward'],
                'icon': c['icon'],
                'color': c['color'],
                'participant_count': c['participant_count'],
                'user_joined': c['user_joined'],
                'joined_at': c['joined_at'],
                'progress': c['progress'] or 0
            })
        
        return jsonify({'success': True, 'challenges': challenges_list})
        
    except Exception as e:
        print(f"Error getting challenges: {str(e)}")
        return jsonify({'success': False, 'error': str(e)})

@app.route('/join_challenge/<int:challenge_id>', methods=['POST'])
def join_challenge(challenge_id):
    if 'user_id' not in session:
        return jsonify({'success': False, 'error': 'Not authenticated'})
    
    try:
        conn = get_db_connection()
        
        # Check if already joined
        existing = conn.execute('''
            SELECT id FROM user_challenges 
            WHERE user_id = ? AND challenge_id = ? AND is_active = 1
        ''', (session['user_id'], challenge_id)).fetchone()
        
        if existing:
            conn.close()
            return jsonify({'success': False, 'error': 'Already joined this challenge'})
        
        # Join the challenge
        conn.execute('''
            INSERT INTO user_challenges (user_id, challenge_id)
            VALUES (?, ?)
        ''', (session['user_id'], challenge_id))
        
        # Increment participant count
        conn.execute('''
            UPDATE challenges 
            SET participant_count = participant_count + 1
            WHERE id = ?
        ''', (challenge_id,))
        
        conn.commit()
        
        # Get updated participant count
        challenge = conn.execute(
            'SELECT participant_count FROM challenges WHERE id = ?',
            (challenge_id,)
        ).fetchone()
        
        conn.close()
        
        return jsonify({
            'success': True,
            'participant_count': challenge['participant_count']
        })
        
    except Exception as e:
        print(f"Error joining challenge: {str(e)}")
        return jsonify({'success': False, 'error': str(e)})

@app.route('/leave_challenge/<int:challenge_id>', methods=['POST'])
def leave_challenge(challenge_id):
    if 'user_id' not in session:
        return jsonify({'success': False, 'error': 'Not authenticated'})
    
    try:
        conn = get_db_connection()
        
        # Check if user is in the challenge
        user_challenge = conn.execute('''
            SELECT id FROM user_challenges 
            WHERE user_id = ? AND challenge_id = ? AND is_active = 1
        ''', (session['user_id'], challenge_id)).fetchone()
        
        if not user_challenge:
            conn.close()
            return jsonify({'success': False, 'error': 'Not participating in this challenge'})
        
        # Deactivate the challenge participation
        conn.execute('''
            UPDATE user_challenges 
            SET is_active = 0
            WHERE user_id = ? AND challenge_id = ?
        ''', (session['user_id'], challenge_id))
        
        # Decrement participant count
        conn.execute('''
            UPDATE challenges 
            SET participant_count = participant_count - 1
            WHERE id = ?
        ''', (challenge_id,))
        
        conn.commit()
        
        # Get updated participant count
        challenge = conn.execute(
            'SELECT participant_count FROM challenges WHERE id = ?',
            (challenge_id,)
        ).fetchone()
        
        conn.close()
        
        return jsonify({
            'success': True,
            'participant_count': challenge['participant_count']
        })
        
    except Exception as e:
        print(f"Error leaving challenge: {str(e)}")
        return jsonify({'success': False, 'error': str(e)})

@app.route('/profile')
def profile():
    if 'user_id' not in session:
        return redirect(url_for('login'))
    
    stats = get_user_stats(session['user_id'])
    
    return render_template('profile.html', stats=stats)

@app.route('/update_theme', methods=['POST'])
def update_theme():
    if 'user_id' not in session:
        return jsonify({'success': False, 'error': 'Not authenticated'})
    
    theme = request.form['theme']
    
    conn = get_db_connection()
    conn.execute(
        'UPDATE users SET theme = ? WHERE id = ?',
        (theme, session['user_id'])
    )
    conn.commit()
    conn.close()
    
    return jsonify({'success': True})

@app.route('/update_profile', methods=['POST'])
def update_profile():
    if 'user_id' not in session:
        return jsonify({'success': False, 'error': 'Not authenticated'})
    
    try:
        data = request.json
        full_name = data.get('full_name', '')
        
        conn = get_db_connection()
        conn.execute(
            'UPDATE users SET full_name = ? WHERE id = ?',
            (full_name, session['user_id'])
        )
        conn.commit()
        conn.close()
        
        return jsonify({'success': True, 'message': 'Profile updated successfully'})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)})

@app.route('/admin')
def admin():
    if 'user_id' not in session or not session.get('is_admin'):
        return redirect(url_for('dashboard'))
    
    conn = get_db_connection()
    
    # Get statistics
    total_users = conn.execute('SELECT COUNT(*) as count FROM users').fetchone()['count']
    total_tasks = conn.execute('SELECT COUNT(*) as count FROM tasks').fetchone()['count']
    total_completions = conn.execute('SELECT COUNT(*) as count FROM user_tasks').fetchone()['count']
    
    # Get recent users
    recent_users = conn.execute(
        'SELECT username, full_name, created_at FROM users ORDER BY created_at DESC LIMIT 10'
    ).fetchall()
    
    # Get task completion stats
    task_stats = conn.execute(
        '''SELECT t.title, COUNT(ut.id) as completions 
           FROM tasks t 
           LEFT JOIN user_tasks ut ON t.id = ut.task_id 
           GROUP BY t.id 
           ORDER BY completions DESC 
           LIMIT 10'''
    ).fetchall()
    
    conn.close()
    
    return render_template('admin.html', 
                         total_users=total_users,
                         total_tasks=total_tasks,
                         total_completions=total_completions,
                         recent_users=recent_users,
                         task_stats=task_stats)

# NOTE: The application startup (init + run) is executed at the end of this file
# after all routes (including AI & Google endpoints) are defined. See bottom of file.

# AI Task Generation
import os
import json
import requests
from dotenv import load_dotenv

# Load environment variables
load_dotenv()
HF_TOKEN = os.getenv('HF_TOKEN')
# Load Google API key (kept confidential; do not log or print)
GOOGLE_API_KEY = os.getenv('GOOGLE_API_KEY')
# Make available in Flask config for server-side use
app.config['GOOGLE_API_KEY'] = GOOGLE_API_KEY


def call_google_api(url, params=None, timeout=10):
    """Simple server-side helper to call Google APIs using the configured key.
    Returns JSON on success or a dict containing 'error' on failure.
    """
    key = app.config.get('GOOGLE_API_KEY')
    if not key:
        return {'error': 'Google API key not configured'}

    params = params.copy() if params else {}
    params['key'] = key

    try:
        resp = requests.get(url, params=params, timeout=timeout)
        resp.raise_for_status()
        # Return parsed JSON if available
        try:
            return resp.json()
        except ValueError:
            return {'error': 'Invalid JSON response from Google API'}
    except requests.RequestException as e:
        print(f"Google API request error: {e}")
        return {'error': str(e)}


@app.route('/google/geocode')
def google_geocode():
    """Proxy endpoint for Google Geocoding API. Query param: address (required)."""
    address = request.args.get('address')
    if not address:
        return jsonify({'success': False, 'error': 'address parameter required'}), 400

    result = call_google_api('https://maps.googleapis.com/maps/api/geocode/json', {'address': address})
    if 'error' in result:
        return jsonify({'success': False, 'error': result['error']}), 502

    return jsonify({'success': True, 'result': result})


@app.route('/google/place_autocomplete')
def google_place_autocomplete():
    """Proxy endpoint for Google Places Autocomplete API. Query param: input (required)."""
    input_text = request.args.get('input')
    if not input_text:
        return jsonify({'success': False, 'error': 'input parameter required'}), 400

    params = {'input': input_text}
    # Optionally accept sessiontoken, types, components from client
    if 'sessiontoken' in request.args:
        params['sessiontoken'] = request.args.get('sessiontoken')
    if 'types' in request.args:
        params['types'] = request.args.get('types')

    result = call_google_api('https://maps.googleapis.com/maps/api/place/autocomplete/json', params)
    if 'error' in result:
        return jsonify({'success': False, 'error': result['error']}), 502

    return jsonify({'success': True, 'result': result})


@app.route('/google/static_map')
def google_static_map():
    """Proxy Maps Static API image so the API key is not exposed client-side.
    Query params (optional): center, zoom, size, markers
    Returns image binary with appropriate content-type on success.
    """
    center = request.args.get('center', '')
    zoom = request.args.get('zoom', '13')
    size = request.args.get('size', '600x300')
    markers = request.args.get('markers', '')

    key = app.config.get('GOOGLE_API_KEY')
    if not key:
        return jsonify({'success': False, 'error': 'Google API key not configured'}), 500

    url = 'https://maps.googleapis.com/maps/api/staticmap'
    params = {
        'center': center,
        'zoom': zoom,
        'size': size,
        'markers': markers,
        'key': key
    }

    try:
        resp = requests.get(url, params=params, timeout=15)
        resp.raise_for_status()
        content_type = resp.headers.get('Content-Type', 'image/png')
        return Response(resp.content, content_type=content_type)
    except requests.RequestException as e:
        print(f"Google Static Map error: {e}")
        return jsonify({'success': False, 'error': str(e)}), 502


@app.route('/google/key_status')
def google_key_status():
    """Return whether a Google API key is configured (boolean). Does NOT return the key."""
    present = bool(app.config.get('GOOGLE_API_KEY'))
    return jsonify({'success': True, 'key_present': present})


# NOTE: app startup moved to end of file so all routes are registered before running.

def validate_task(task):
    """Validate a generated task has all required fields with correct types."""
    required_fields = {
        'title': str,
        'description': str,
        'category': str,
        'icon': str,
        'coin_reward': int,
        'experience_reward': int
    }
    
    valid_categories = {'mindfulness', 'social', 'learning', 'eco', 'wellness'}
    
    for field, field_type in required_fields.items():
        if field not in task:
            return False, f"Missing field: {field}"
        if not isinstance(task[field], field_type):
            return False, f"Invalid type for {field}"
    
    if task['category'].lower() not in valid_categories:
        return False, f"Invalid category: {task['category']}"
    
    if not task['icon'].startswith('fa-'):
        return False, "Icon must be a Font Awesome class (start with fa-)"
    
    if task['coin_reward'] < 5 or task['coin_reward'] > 50:
        return False, "Coin reward must be between 5 and 50"
    
    if task['experience_reward'] < 5 or task['experience_reward'] > 30:
        return False, "Experience reward must be between 5 and 30"
    
    return True, None

def get_fallback_tasks(mood_score):
    """Return pre-defined mood-based tasks if AI fails."""
    if mood_score <= 3:
        # Low mood tasks
        return [
            {
                "title": "5-Minute Breathing Exercise",
                "description": "Take slow, deep breaths to calm your mind and reduce anxiety",
                "category": "mindfulness",
                "icon": "fa-wind",
                "coin_reward": 15,
                "experience_reward": 10
            },
            {
                "title": "Listen to Calming Music",
                "description": "Play your favorite soothing playlist for 15 minutes",
                "category": "wellness",
                "icon": "fa-music",
                "coin_reward": 10,
                "experience_reward": 10
            },
            {
                "title": "Gentle Self-Care Activity",
                "description": "Do something nurturing - warm tea, cozy blanket, or gentle stretching",
                "category": "wellness",
                "icon": "fa-heart",
                "coin_reward": 12,
                "experience_reward": 10
            }
        ]
    elif mood_score <= 6:
        # Moderate mood tasks
        return [
            {
                "title": "10-Minute Meditation",
                "description": "Practice mindfulness meditation to center yourself",
                "category": "mindfulness",
                "icon": "fa-spa",
                "coin_reward": 20,
                "experience_reward": 15
            },
            {
                "title": "Read for 30 Minutes",
                "description": "Engage with an interesting book or article",
                "category": "learning",
                "icon": "fa-book",
                "coin_reward": 18,
                "experience_reward": 12
            },
            {
                "title": "Take a Nature Walk",
                "description": "Spend 20 minutes outdoors enjoying fresh air",
                "category": "wellness",
                "icon": "fa-walking",
                "coin_reward": 15,
                "experience_reward": 12
            }
        ]
    else:
        # High mood tasks
        return [
            {
                "title": "Connect with a Friend",
                "description": "Call or meet someone you care about to share your positive energy",
                "category": "social",
                "icon": "fa-users",
                "coin_reward": 20,
                "experience_reward": 15
            },
            {
                "title": "Start a Learning Project",
                "description": "Begin learning something new that excites you",
                "category": "learning",
                "icon": "fa-lightbulb",
                "coin_reward": 25,
                "experience_reward": 20
            },
            {
                "title": "Plan an Eco Activity",
                "description": "Organize a community cleanup or environmental project",
                "category": "eco",
                "icon": "fa-leaf",
                "coin_reward": 25,
                "experience_reward": 20
            }
        ]

@app.route("/generate_ai_tasks", methods=["POST"])
def generate_ai_tasks():
    """Generate personalized tasks using the Hugging Face API based on user's mood."""
    if 'user_id' not in session:
        return jsonify({'success': False, 'error': 'Not authenticated'})
    
    try:
        print("Starting AI task generation...")
        print(f"HF_TOKEN present: {bool(HF_TOKEN)}")
        
        if not HF_TOKEN:
            print("Error: No Hugging Face token found")
            return jsonify({
                "success": False,
                "error": "Hugging Face API token not configured"
            })

        # Get user's latest mood from database
        conn = get_db_connection()
        mood_entry = conn.execute(
            '''SELECT mood_score, notes FROM mood_entries 
               WHERE user_id = ? 
               ORDER BY created_at DESC LIMIT 1''',
            (session['user_id'],)
        ).fetchone()
        
        # Get recently completed tasks for better personalization
        recent_tasks = conn.execute(
            '''SELECT t.title, t.category FROM user_tasks ut
               JOIN tasks t ON ut.task_id = t.id
               WHERE ut.user_id = ?
               AND DATE(ut.completed_at) >= DATE('now', '-7 days')
               ORDER BY ut.completed_at DESC
               LIMIT 10''',
            (session['user_id'],)
        ).fetchall()
        
        # Get user preferences if available
        user = conn.execute(
            'SELECT full_name FROM users WHERE id = ?',
            (session['user_id'],)
        ).fetchone()
        
        conn.close()
        
        # Extract mood information
        mood = mood_entry['mood_score'] if mood_entry else 5
        mood_notes = mood_entry['notes'] if mood_entry and mood_entry['notes'] else ""
        
        user_data = request.json or {}
        interests = user_data.get('interests', [])
        completed_tasks = [task['title'] for task in recent_tasks] if recent_tasks else []
        
        # Determine mood-appropriate categories and guidance
        if mood <= 3:
            mood_guidance = "low (feeling down, needs gentle, uplifting activities)"
            preferred_categories = ["mindfulness", "wellness"]
            mood_note = "Focus on gentle self-care and calming activities. Avoid overwhelming tasks."
            task_difficulty = "very easy and comforting"
        elif mood <= 6:
            mood_guidance = "moderate (balanced mix of activities)"
            preferred_categories = ["mindfulness", "wellness", "learning"]
            mood_note = "Include variety with manageable challenges"
            task_difficulty = "moderate, achievable"
        else:
            mood_guidance = "high (feeling great, ready for social and active tasks)"
            preferred_categories = ["social", "learning", "eco"]
            mood_note = "Include energizing, social, and impactful activities"
            task_difficulty = "challenging and rewarding"
        
        # Add context from mood notes if available
        mood_context = f" User notes: {mood_notes[:100]}" if mood_notes else ""
        
        # Craft a detailed prompt based on user context
        prompt = f"""You are a mental health and wellness task generator. Create exactly 3 personalized daily habit tasks based on the user's current mood.

USER CONTEXT:
- Current Mood: {mood}/10 ({mood_guidance}){mood_context}
- User Name: {user['full_name'] if user else 'User'}
- Recently Completed Tasks: {', '.join(completed_tasks[:5]) if completed_tasks else 'None yet'}
- Interests: {', '.join(interests) if interests else 'General wellness and personal growth'}

MOOD-BASED GUIDANCE: {mood_note}
Task Difficulty: {task_difficulty}
Prioritize categories: {', '.join(preferred_categories)}

REQUIREMENTS:
1. Return ONLY a valid JSON array - no markdown, no explanations
2. Structure:
[
  {{
    "title": "Clear, action-oriented title (max 50 chars)",
    "description": "Specific, encouraging description (50-100 chars)",
    "category": "one of: mindfulness, social, learning, eco, wellness",
    "icon": "Font Awesome class (fa-brain, fa-heart, fa-leaf, fa-book, fa-users, fa-smile, fa-running, fa-coffee, etc.)",
    "coin_reward": number between 10-25,
    "experience_reward": number between 10-20
  }}
]

3. Make tasks appropriate for mood level {mood}/10
4. At least 2 tasks MUST be from: {', '.join(preferred_categories)}
5. Avoid tasks similar to recently completed: {', '.join(completed_tasks[:3]) if completed_tasks else 'None'}
6. Use supportive, encouraging language
7. Keep tasks realistic and achievable in one day

IMPORTANT: Return ONLY the JSON array, starting with [ and ending with ]"""

        print("Making API request to Hugging Face...")
        
        # Call Hugging Face API with retry logic
        max_retries = 3
        retry_delay = 2
        
        for attempt in range(max_retries):
            try:
                response = requests.post(
                    "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2",
                    headers={"Authorization": f"Bearer {HF_TOKEN}"},
                    json={
                        "inputs": prompt, 
                        "parameters": {
                            "max_new_tokens": 1000,
                            "temperature": 0.8,
                            "top_p": 0.9,
                            "return_full_text": False
                        }
                    },
                    timeout=60
                )
                
                print(f"API Response Status Code: {response.status_code}")
                print(f"API Response Headers: {response.headers.get('content-type', 'unknown')}")
                
                # Check if response is HTML (model loading)
                content_type = response.headers.get('content-type', '')
                if 'text/html' in content_type or response.text.startswith('<!'):
                    print(f"Received HTML response (attempt {attempt + 1}/{max_retries})")
                    if attempt < max_retries - 1:
                        print(f"Model may be loading, waiting {retry_delay} seconds...")
                        import time
                        time.sleep(retry_delay)
                        retry_delay *= 2  # Exponential backoff
                        continue
                    else:
                        return jsonify({
                            "success": False,
                            "error": "AI model is currently loading. Please wait a minute and try again."
                        })
                
                # Try to parse JSON response
                result = response.json()
                break  # Success, exit retry loop
                
            except requests.exceptions.Timeout:
                if attempt < max_retries - 1:
                    print(f"Request timeout (attempt {attempt + 1}/{max_retries}), retrying...")
                    continue
                else:
                    return jsonify({
                        "success": False,
                        "error": "Request timed out. The AI service may be busy. Please try again."
                    })
            except json.JSONDecodeError as e:
                print(f"JSON decode error: {str(e)}")
                print(f"Response text: {response.text[:500]}")
                if attempt < max_retries - 1:
                    print(f"Retrying (attempt {attempt + 1}/{max_retries})...")
                    import time
                    time.sleep(retry_delay)
                    continue
                else:
                    return jsonify({
                        "success": False,
                        "error": "AI model is warming up. Please wait 30 seconds and try again."
                    })

        # Handle API errors (use fallback if HF returns an error)
        if isinstance(result, dict) and "error" in result:
            print(f"HuggingFace API returned error: {result['error']}")
            # Use fallback mood-based tasks
            fallback_tasks = get_fallback_tasks(mood)
            # Save fallback tasks to database
            conn = get_db_connection()
            for task in fallback_tasks:
                conn.execute('''
                    INSERT INTO tasks (title, description, category, icon, coin_reward, experience_reward, is_active)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                ''', (
                    task['title'],
                    task['description'],
                    task['category'],
                    task['icon'],
                    task['coin_reward'],
                    task['experience_reward'],
                    True
                ))
            conn.commit()
            conn.close()
            return jsonify({
                "success": True,
                "tasks": fallback_tasks,
                "fallback": True,
                "message": "Generated using mood-based recommendations (AI returned an error)"
            })

        # Extract JSON from response
        if isinstance(result, list) and len(result) > 0:
            generated_text = result[0].get("generated_text", "")
        else:
            return jsonify({"success": False, "error": "Invalid API response format"})

        # Clean up and parse JSON
        import re
        match = re.search(r"\[.*?\]", generated_text, re.DOTALL)
        if not match:
            return jsonify({"success": False, "error": "Could not find JSON array in response"})

        try:
            tasks = json.loads(match.group(0))
        except json.JSONDecodeError as e:
            return jsonify({"success": False, "error": f"Invalid JSON: {str(e)}"})

        # Validate tasks
        validated_tasks = []
        for task in tasks:
            is_valid, error = validate_task(task)
            if is_valid:
                validated_tasks.append(task)
            else:
                print(f"Invalid task: {error}")  # Log the error

        if not validated_tasks:
            return jsonify({
                "success": False,
                "error": "No valid tasks were generated"
            })

        # Save tasks to database
        conn = get_db_connection()
        for task in validated_tasks:
            conn.execute('''
                INSERT INTO tasks (title, description, category, icon, coin_reward, experience_reward, is_active)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', (
                task['title'],
                task['description'],
                task['category'].lower(),
                task['icon'],
                task['coin_reward'],
                task['experience_reward'],
                True
            ))
        conn.commit()
        conn.close()

        return jsonify({
            "success": True,
            "tasks": validated_tasks
        })

    except requests.RequestException as e:
        print(f"API Request Error: {str(e)}")
        # Use fallback tasks
        print("Using fallback mood-based tasks...")
        fallback_tasks = get_fallback_tasks(mood)
        
        # Save fallback tasks to database
        conn = get_db_connection()
        for task in fallback_tasks:
            conn.execute('''
                INSERT INTO tasks (title, description, category, icon, coin_reward, experience_reward, is_active)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', (
                task['title'],
                task['description'],
                task['category'],
                task['icon'],
                task['coin_reward'],
                task['experience_reward'],
                True
            ))
        conn.commit()
        conn.close()
        
        return jsonify({
            "success": True,
            "tasks": fallback_tasks,
            "fallback": True,
            "message": "Generated using mood-based recommendations (AI temporarily unavailable)"
        })
    except json.JSONDecodeError as e:
        print(f"JSON Parse Error: {str(e)}")
        print(f"Response content: {response.text[:500] if 'response' in locals() else 'No response'}")
        # Use fallback tasks
        print("Using fallback mood-based tasks...")
        fallback_tasks = get_fallback_tasks(mood)
        
        # Save fallback tasks to database
        conn = get_db_connection()
        for task in fallback_tasks:
            conn.execute('''
                INSERT INTO tasks (title, description, category, icon, coin_reward, experience_reward, is_active)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', (
                task['title'],
                task['description'],
                task['category'],
                task['icon'],
                task['coin_reward'],
                task['experience_reward'],
                True
            ))
        conn.commit()
        conn.close()
        
        return jsonify({
            "success": True,
            "tasks": fallback_tasks,
            "fallback": True,
            "message": "Generated using mood-based recommendations (AI temporarily unavailable)"
        })
    except Exception as e:
        import traceback
        print("Unexpected error in generate_ai_tasks:")
        print(traceback.format_exc())
        # Use fallback tasks as last resort
        try:
            print("Using fallback mood-based tasks...")
            fallback_tasks = get_fallback_tasks(mood if 'mood' in locals() else 5)
            
            # Save fallback tasks to database
            conn = get_db_connection()
            for task in fallback_tasks:
                conn.execute('''
                    INSERT INTO tasks (title, description, category, icon, coin_reward, experience_reward, is_active)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                ''', (
                    task['title'],
                    task['description'],
                    task['category'],
                    task['icon'],
                    task['coin_reward'],
                    task['experience_reward'],
                    True
                ))
            conn.commit()
            conn.close()
            
            return jsonify({
                "success": True,
                "tasks": fallback_tasks,
                "fallback": True,
                "message": "Generated using mood-based recommendations"
            })
        except:
            return jsonify({
                "success": False,
                "error": f"Unable to generate tasks. Please try again later."
            })


if __name__ == '__main__':
    # Initialize DB and seed only when running the module directly
    init_db()
    seed_initial_data()
    # Run the Flask development server. For production use a WSGI server.
    app.run(debug=True)
