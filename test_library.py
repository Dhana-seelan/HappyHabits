import sqlite3

conn = sqlite3.connect('happyhabits_greenquest.db')
conn.row_factory = sqlite3.Row

# Check if users exist
users = conn.execute('SELECT id, username, happy_coins FROM users').fetchall()
print(f"Found {len(users)} users:")
for user in users:
    print(f"  - {user['username']} (ID: {user['id']}, Coins: {user['happy_coins']})")

print("\n" + "="*50)

# Check library content
content = conn.execute('SELECT COUNT(*) as count FROM library_content').fetchone()
print(f"\nLibrary content count: {content['count']}")

# Test the library query for user 1
if len(users) > 0:
    user_id = users[0]['id']
    print(f"\nTesting library query for user {user_id}...")
    
    try:
        result = conn.execute('''
            SELECT lc.*, 
                   CASE WHEN uc.id IS NOT NULL THEN 1 ELSE 0 END as is_unlocked
            FROM library_content lc
            LEFT JOIN user_unlocked_content uc 
                ON lc.id = uc.content_id AND uc.user_id = ?
            ORDER BY lc.created_at DESC
        ''', (user_id,)).fetchall()
        
        print(f"Query successful! Found {len(result)} items:")
        for item in result[:3]:
            print(f"  - {item['title']} ({item['category']}) - {item['coin_cost']} coins - Unlocked: {bool(item['is_unlocked'])}")
    except Exception as e:
        print(f"ERROR: {e}")

conn.close()
