import sqlite3

conn = sqlite3.connect('happyhabits_greenquest.db')
cursor = conn.cursor()

# Get all tables
tables = cursor.execute("SELECT name FROM sqlite_master WHERE type='table'").fetchall()
print("Tables in database:")
for table in tables:
    print(f"  - {table[0]}")

# Check if library_content exists
if ('library_content',) in tables:
    count = cursor.execute("SELECT COUNT(*) FROM library_content").fetchone()[0]
    print(f"\nlibrary_content has {count} items")
    
    # Show all items
    items = cursor.execute("SELECT id, title, content_url FROM library_content").fetchall()
    for item in items:
        print(f"  {item[0]}. {item[1]} - {item[2]}")
else:
    print("\n❌ library_content table does not exist!")

conn.close()
