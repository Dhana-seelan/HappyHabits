"""
Manage Individual PDFs for Each Library Content Item

This script helps you:
1. Create separate PDF files for each content item
2. Update database URLs to point to the correct PDFs
3. List all content and their PDF requirements
"""

import sqlite3
import os
import shutil

DB_PATH = 'happyhabits_greenquest.db'
PDF_FOLDER = 'static/pdfs'
UPLOADS_FOLDER = 'static/uploads'

def ensure_folders():
    """Create necessary folders"""
    os.makedirs(PDF_FOLDER, exist_ok=True)
    os.makedirs(UPLOADS_FOLDER, exist_ok=True)
    print(f"✅ Folders ready: {PDF_FOLDER}")

def list_content_with_pdfs():
    """List all library content and show which PDFs are needed"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    cursor.execute('''
        SELECT id, title, content_type, category, coin_cost, content_url 
        FROM library_content 
        ORDER BY id
    ''')
    contents = cursor.fetchall()
    conn.close()
    
    print("\n" + "="*80)
    print("📚 LIBRARY CONTENT - PDF REQUIREMENTS")
    print("="*80)
    
    for content in contents:
        content_id, title, content_type, category, coin_cost, content_url = content
        
        print(f"\n📄 ID: {content_id}")
        print(f"   Title: {title}")
        print(f"   Type: {content_type}")
        print(f"   Category: {category}")
        print(f"   Cost: {coin_cost} coins")
        
        if content_url:
            # Check if it's already a full path
            if content_url.startswith('/static/'):
                pdf_path = content_url.replace('/static/', 'static/')
                print(f"   URL: {content_url}")
            else:
                # Old format - just filename
                pdf_path = f"{PDF_FOLDER}/{content_url}"
                print(f"   Current: {content_url} (needs update)")
                print(f"   Should be: /static/pdfs/{content_url}")
            
            # Check if file exists
            if os.path.exists(pdf_path):
                size = os.path.getsize(pdf_path) / 1024  # KB
                print(f"   Status: ✅ File exists ({size:.1f} KB)")
            else:
                print(f"   Status: ❌ File missing: {pdf_path}")
                print(f"   Action: Create PDF and save as: {pdf_path}")
        else:
            print(f"   URL: ❌ No URL set")
        
        print("-" * 80)
    
    print(f"\nTotal content items: {len(contents)}\n")

def update_all_urls_to_full_paths():
    """Update all content URLs to use full /static/pdfs/ paths"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    # Get all content with old-style URLs (just filenames)
    cursor.execute('''
        SELECT id, content_url 
        FROM library_content 
        WHERE content_url IS NOT NULL 
        AND content_url NOT LIKE '/static/%'
    ''')
    
    contents = cursor.fetchall()
    
    if not contents:
        print("✅ All URLs are already in correct format")
        conn.close()
        return
    
    print("\n🔄 Updating URLs to full paths...")
    
    for content_id, old_url in contents:
        # Determine file extension
        if old_url.endswith('.pdf'):
            new_url = f'/static/pdfs/{old_url}'
        elif old_url.endswith(('.mp3', '.wav')):
            new_url = f'/static/audio/{old_url}'
        elif old_url.endswith(('.mp4', '.webm')):
            new_url = f'/static/videos/{old_url}'
        else:
            new_url = f'/static/pdfs/{old_url}'
        
        cursor.execute('UPDATE library_content SET content_url = ? WHERE id = ?', 
                      (new_url, content_id))
        print(f"   ID {content_id}: {old_url} → {new_url}")
    
    conn.commit()
    conn.close()
    print("✅ All URLs updated!\n")

def create_pdf_template(content_id, title, description):
    """Create an HTML template that can be converted to PDF"""
    filename = f"template_{content_id}_{title.lower().replace(' ', '_')}.html"
    filepath = os.path.join(PDF_FOLDER, filename)
    
    html_content = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <style>
        body {{
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.8;
            max-width: 800px;
            margin: 40px auto;
            padding: 40px;
            background: white;
        }}
        h1 {{
            color: #2c3e50;
            border-bottom: 3px solid #3498db;
            padding-bottom: 15px;
            margin-bottom: 30px;
        }}
        h2 {{
            color: #3498db;
            margin-top: 30px;
        }}
        .tip {{
            background: #e8f4f8;
            border-left: 4px solid #3498db;
            padding: 15px;
            margin: 20px 0;
        }}
        footer {{
            margin-top: 50px;
            padding-top: 20px;
            border-top: 2px solid #ecf0f1;
            text-align: center;
            color: #7f8c8d;
        }}
    </style>
</head>
<body>
    <h1>{title}</h1>
    <p><em>{description}</em></p>
    
    <h2>Introduction</h2>
    <p>Add your content here...</p>
    
    <div class="tip">
        <strong>💡 Tip:</strong> Add helpful tips and insights here.
    </div>
    
    <h2>Main Content</h2>
    <p>Add detailed information here...</p>
    
    <h2>Key Takeaways</h2>
    <ul>
        <li>Point 1</li>
        <li>Point 2</li>
        <li>Point 3</li>
    </ul>
    
    <footer>
        <p><strong>HappyHabits + GreenQuest</strong></p>
        <p>© 2025 - Wellness Resources</p>
    </footer>
    
    <div style="text-align: center; margin-top: 30px; padding: 20px; background: #f8f9fa; border-radius: 8px;">
        <p><strong>📥 To convert to PDF:</strong></p>
        <p>1. Open this file in your browser</p>
        <p>2. Press Ctrl+P (or Cmd+P on Mac)</p>
        <p>3. Select "Save as PDF"</p>
        <p>4. Save as: <code>{title.lower().replace(' ', '_')}.pdf</code></p>
        <p>5. Move to: <code>static/pdfs/</code> folder</p>
    </div>
</body>
</html>"""
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(html_content)
    
    return filename

def generate_all_templates():
    """Generate HTML templates for all content items that need PDFs"""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    
    cursor.execute('''
        SELECT id, title, description, content_type, content_url 
        FROM library_content 
        WHERE content_type IN ('article', 'guide')
    ''')
    contents = cursor.fetchall()
    conn.close()
    
    if not contents:
        print("❌ No PDF content items found")
        return
    
    print("\n📝 Generating HTML templates for PDF content...")
    print("=" * 80)
    
    for content_id, title, description, content_type, content_url in contents:
        template_file = create_pdf_template(content_id, title, description or "Wellness resource")
        print(f"✅ Created: {template_file}")
        print(f"   Title: {title}")
        print(f"   Open in browser and print to PDF")
        print("-" * 80)
    
    print(f"\n✅ Generated {len(contents)} templates in {PDF_FOLDER}/")
    print("\nNext steps:")
    print("1. Open each HTML file in your browser")
    print("2. Press Ctrl+P (Cmd+P on Mac)")
    print("3. Save as PDF to static/pdfs/ folder")
    print("4. Run: python manage_library_pdfs.py check")

def move_pdf_from_uploads(source_filename, target_filename=None):
    """Move a PDF from uploads folder to pdfs folder"""
    if target_filename is None:
        target_filename = source_filename
    
    source = os.path.join(UPLOADS_FOLDER, source_filename)
    target = os.path.join(PDF_FOLDER, target_filename)
    
    if not os.path.exists(source):
        print(f"❌ Source file not found: {source}")
        return False
    
    if os.path.exists(target):
        print(f"⚠️  Target already exists: {target}")
        overwrite = input("Overwrite? (y/n): ")
        if overwrite.lower() != 'y':
            return False
    
    shutil.copy2(source, target)
    print(f"✅ Copied: {source_filename} → static/pdfs/{target_filename}")
    return True

def quick_setup_pdfs():
    """Quick setup for common PDFs"""
    print("\n🚀 Quick PDF Setup")
    print("=" * 80)
    
    # Check if mindfulness.pdf exists in uploads
    if os.path.exists('static/uploads/mindfulness.pdf'):
        print("\n📄 Found mindfulness.pdf in uploads folder")
        if move_pdf_from_uploads('mindfulness.pdf', 'mindfulness_guide.pdf'):
            # Update database
            conn = sqlite3.connect(DB_PATH)
            conn.execute('''
                UPDATE library_content 
                SET content_url = '/static/pdfs/mindfulness_guide.pdf'
                WHERE title LIKE '%Mindfulness%' AND content_type = 'article'
            ''')
            conn.commit()
            conn.close()
            print("✅ Database updated for Mindfulness Mastery Guide")
    
    # List what's still needed
    print("\n📋 Checking remaining PDF requirements...")
    list_content_with_pdfs()

def main_menu():
    """Interactive menu"""
    ensure_folders()
    
    print("\n" + "="*80)
    print("📚 LIBRARY PDF MANAGEMENT TOOL")
    print("="*80)
    print("\nCommands:")
    print("  1. list      - Show all content and their PDF requirements")
    print("  2. update    - Update all URLs to full /static/pdfs/ paths")
    print("  3. generate  - Generate HTML templates for PDF content")
    print("  4. setup     - Quick setup (move mindfulness.pdf and update)")
    print("  5. check     - Check which PDFs exist and which are missing")
    print("  6. move      - Move PDF from uploads to pdfs folder")
    print("=" * 80)

if __name__ == '__main__':
    import sys
    
    if len(sys.argv) > 1:
        command = sys.argv[1].lower()
        
        if command == 'list':
            ensure_folders()
            list_content_with_pdfs()
        
        elif command == 'update':
            ensure_folders()
            update_all_urls_to_full_paths()
            list_content_with_pdfs()
        
        elif command == 'generate':
            ensure_folders()
            generate_all_templates()
        
        elif command == 'setup':
            ensure_folders()
            quick_setup_pdfs()
        
        elif command == 'check':
            ensure_folders()
            list_content_with_pdfs()
        
        elif command == 'move' and len(sys.argv) >= 3:
            ensure_folders()
            source = sys.argv[2]
            target = sys.argv[3] if len(sys.argv) > 3 else source
            move_pdf_from_uploads(source, target)
        
        else:
            main_menu()
    else:
        main_menu()
