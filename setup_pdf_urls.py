"""
Setup individual PDF files for each library content item
This script properly assigns PDF filenames to each content
"""

import sqlite3

# Connect to database
conn = sqlite3.connect('happyhabits_greenquest.db')
cursor = conn.cursor()

# Define the content with proper PDF filenames
pdf_assignments = [
    # (content_id, new_pdf_filename)
    (1, 'mindfulness_guide.pdf'),
    (2, 'stress_management.pdf'),
    (3, 'eco_guide.pdf'),
    (4, 'sleep_meditation.mp3'),  # Audio file
    (5, 'nature_workshop.mp4'),  # Video file
    (6, 'anxiety_relief.pdf'),
    (7, 'breathing_exercises.mp4'),  # Video file
    (8, 'mh_podcast.mp3'),  # Audio file
    (9, 'pmr_guide.pdf'),
]

print("🔄 Updating library content URLs...")
print("=" * 80)

for content_id, filename in pdf_assignments:
    # Determine the correct folder based on file extension
    if filename.endswith('.pdf'):
        url = f'/static/pdfs/{filename}'
        folder = 'static/pdfs'
    elif filename.endswith(('.mp3', '.wav')):
        url = f'/static/audio/{filename}'
        folder = 'static/audio'
    elif filename.endswith(('.mp4', '.webm')):
        url = f'/static/videos/{filename}'
        folder = 'static/videos'
    else:
        url = f'/static/pdfs/{filename}'
        folder = 'static/pdfs'
    
    # Update the database
    cursor.execute(
        'UPDATE library_content SET content_url = ? WHERE id = ?',
        (url, content_id)
    )
    
    print(f"✅ ID {content_id}: {url}")
    print(f"   File needed: {folder}/{filename}")

# Remove duplicate entries (10-18 are duplicates of 1-9)
print("\n🗑️  Removing duplicate entries...")
cursor.execute('DELETE FROM library_content WHERE id > 9')
deleted = cursor.rowcount
print(f"   Removed {deleted} duplicate entries")

conn.commit()

# Show final status
print("\n" + "=" * 80)
print("📚 FINAL LIBRARY CONTENT")
print("=" * 80)

cursor.execute('SELECT id, title, content_type, content_url FROM library_content ORDER BY id')
for row in cursor.fetchall():
    content_id, title, content_type, url = row
    print(f"\n{content_id}. {title}")
    print(f"   Type: {content_type}")
    print(f"   URL: {url}")

conn.close()

print("\n" + "=" * 80)
print("✅ Database updated successfully!")
print("\n📝 Next steps:")
print("1. Place your PDF files in static/pdfs/ folder")
print("2. File names should match exactly:")
print("   - mindfulness_guide.pdf")
print("   - stress_management.pdf")
print("   - eco_guide.pdf")
print("   - anxiety_relief.pdf")
print("   - pmr_guide.pdf")
print("\n3. For now, you can use the mindfulness.pdf you already have")
print("4. Copy it as: static/pdfs/mindfulness_guide.pdf")
