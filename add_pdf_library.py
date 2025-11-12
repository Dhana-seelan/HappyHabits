"""
Script to add PDF content to the library database

This script helps you add PDF files to your library content.
Place your PDF files in static/pdfs/ folder first, then run this script.
"""

import sqlite3

def add_pdf_content():
    """Add sample PDF content to the library"""
    
    conn = sqlite3.connect('happyhabits.db')
    cursor = conn.cursor()
    
    # Sample PDF content entries
    pdf_contents = [
        {
            'title': 'Mindfulness Guide for Beginners',
            'description': 'A comprehensive guide to starting your mindfulness journey with practical exercises and tips.',
            'content_type': 'pdf',
            'category': 'articles',
            'coin_cost': 50,
            'content_url': '/static/pdfs/mindfulness-guide.pdf'
        },
        {
            'title': 'Stress Management Techniques',
            'description': 'Evidence-based stress reduction strategies you can apply in daily life.',
            'content_type': 'pdf',
            'category': 'articles',
            'coin_cost': 30,
            'content_url': '/static/pdfs/stress-management.pdf'
        },
        {
            'title': 'Sleep Hygiene Workbook',
            'description': 'Improve your sleep quality with this interactive workbook and sleep tracker.',
            'content_type': 'pdf',
            'category': 'exercises',
            'coin_cost': 40,
            'content_url': '/static/pdfs/sleep-workbook.pdf'
        },
        {
            'title': 'Breathing Exercises Guide',
            'description': 'Master various breathing techniques for relaxation and anxiety relief.',
            'content_type': 'pdf',
            'category': 'exercises',
            'coin_cost': 25,
            'content_url': '/static/pdfs/breathing-exercises.pdf'
        },
        {
            'title': 'Cognitive Behavioral Therapy Worksheet',
            'description': 'CBT worksheets to help identify and change negative thought patterns.',
            'content_type': 'pdf',
            'category': 'exercises',
            'coin_cost': 60,
            'content_url': '/static/pdfs/cbt-worksheets.pdf'
        },
    ]
    
    # Insert PDF content
    for content in pdf_contents:
        try:
            cursor.execute('''
                INSERT INTO library_content 
                (title, description, content_type, category, coin_cost, content_url)
                VALUES (?, ?, ?, ?, ?, ?)
            ''', (
                content['title'],
                content['description'],
                content['content_type'],
                content['category'],
                content['coin_cost'],
                content['content_url']
            ))
            print(f"✅ Added: {content['title']}")
        except sqlite3.IntegrityError:
            print(f"⚠️  Already exists: {content['title']}")
    
    conn.commit()
    conn.close()
    print("\n✅ PDF content successfully added to the library!")
    print("\nNext steps:")
    print("1. Place your actual PDF files in the static/pdfs/ folder")
    print("2. Make sure the filenames match the URLs in the database")
    print("3. Users can unlock and view the PDFs from the library page")

def list_library_content():
    """List all library content"""
    conn = sqlite3.connect('happyhabits.db')
    cursor = conn.cursor()
    
    cursor.execute('SELECT id, title, category, coin_cost, content_url FROM library_content')
    contents = cursor.fetchall()
    
    print("\n📚 Current Library Content:")
    print("-" * 80)
    for content in contents:
        print(f"ID: {content[0]}")
        print(f"Title: {content[1]}")
        print(f"Category: {content[2]}")
        print(f"Cost: {content[3]} coins")
        print(f"URL: {content[4]}")
        print("-" * 80)
    
    conn.close()

def update_content_url(content_id, new_url):
    """Update the content URL for a specific item"""
    conn = sqlite3.connect('happyhabits.db')
    cursor = conn.cursor()
    
    cursor.execute('''
        UPDATE library_content 
        SET content_url = ? 
        WHERE id = ?
    ''', (new_url, content_id))
    
    conn.commit()
    conn.close()
    print(f"✅ Updated content ID {content_id} with URL: {new_url}")

if __name__ == '__main__':
    import sys
    
    if len(sys.argv) > 1:
        command = sys.argv[1]
        
        if command == 'add':
            add_pdf_content()
        elif command == 'list':
            list_library_content()
        elif command == 'update' and len(sys.argv) == 4:
            content_id = int(sys.argv[2])
            new_url = sys.argv[3]
            update_content_url(content_id, new_url)
        else:
            print("Usage:")
            print("  python add_pdf_library.py add           - Add sample PDF content")
            print("  python add_pdf_library.py list          - List all content")
            print("  python add_pdf_library.py update ID URL - Update content URL")
    else:
        print("🎯 PDF Library Management Tool")
        print("\nUsage:")
        print("  python add_pdf_library.py add           - Add sample PDF content")
        print("  python add_pdf_library.py list          - List all content")
        print("  python add_pdf_library.py update ID URL - Update content URL")
        print("\nExample:")
        print("  python add_pdf_library.py add")
        print("  python add_pdf_library.py update 1 /static/pdfs/new-file.pdf")
