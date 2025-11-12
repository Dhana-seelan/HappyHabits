# 📚 Library PDF Setup Guide

## Overview
This guide explains how to add PDF files to your library so users can view them when they click "View Content".

---

## ✅ What Was Changed

### 1. Template Updates (library.html)
- Enhanced "View Content" button with smart icons:
  - 📄 PDF icon for PDF files
  - ▶️ Play icon for videos
  - 🔗 External link icon for other content
- Added security attributes (`rel="noopener noreferrer"`)
- Added fallback for missing content URLs
- Better error handling

### 2. Static Folder Structure
```
static/
└── pdfs/           ← NEW FOLDER
    ├── README.txt
    └── (your PDF files go here)
```

### 3. Helper Script
Created `add_pdf_library.py` to easily manage library content

---

## 🚀 How to Add PDFs to Your Library

### Step 1: Place PDF Files
Put your PDF files in the `static/pdfs/` folder:

```
static/pdfs/
├── mindfulness-guide.pdf
├── stress-management.pdf
├── sleep-workbook.pdf
└── breathing-exercises.pdf
```

### Step 2: Add Content to Database

**Option A: Use the helper script** (Recommended)
```bash
# Add sample PDF content
python add_pdf_library.py add

# List all content
python add_pdf_library.py list

# Update a specific content URL
python add_pdf_library.py update 1 /static/pdfs/mindfulness-guide.pdf
```

**Option B: Manual SQL**
```sql
INSERT INTO library_content 
(title, description, content_type, category, coin_cost, content_url)
VALUES 
('Mindfulness Guide', 'A beginner-friendly guide', 'pdf', 'articles', 50, '/static/pdfs/mindfulness-guide.pdf');
```

### Step 3: Test It Out
1. Start your Flask app: `python app.py`
2. Go to http://127.0.0.1:5000/library
3. Unlock content with HappyCoins
4. Click "View Content" - PDF opens in new tab!

---

## 📝 Database Schema

The `library_content` table structure:
```sql
CREATE TABLE library_content (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    content_type TEXT NOT NULL,        -- 'pdf', 'video', 'article', etc.
    category TEXT NOT NULL,             -- 'articles', 'videos', 'exercises', etc.
    coin_cost INTEGER NOT NULL,         -- Cost in HappyCoins
    content_url TEXT,                   -- Path to the file (e.g., /static/pdfs/file.pdf)
    thumbnail_url TEXT,
    created_at TIMESTAMP
);
```

---

## 🎨 Content Categories

Available categories:
- **articles** - Written content, PDFs, blog posts
- **videos** - Video tutorials, recorded sessions
- **podcasts** - Audio content
- **exercises** - Worksheets, workbooks, interactive content

---

## 💡 Example Content URLs

### For PDFs (Local Files)
```
/static/pdfs/mindfulness-guide.pdf
/static/pdfs/stress-management.pdf
/static/pdfs/cbt-worksheets.pdf
```

### For External Videos
```
https://www.youtube.com/watch?v=VIDEO_ID
https://vimeo.com/VIDEO_ID
```

### For External Articles
```
https://example.com/article.html
https://blog.example.com/post
```

---

## 🔧 Sample Content Entries

Here are some ready-to-use content entries:

```python
# Mindfulness PDF
{
    'title': 'Mindfulness Guide for Beginners',
    'description': 'A comprehensive guide to starting your mindfulness journey',
    'content_type': 'pdf',
    'category': 'articles',
    'coin_cost': 50,
    'content_url': '/static/pdfs/mindfulness-guide.pdf'
}

# Stress Management PDF
{
    'title': 'Stress Management Techniques',
    'description': 'Evidence-based stress reduction strategies',
    'content_type': 'pdf',
    'category': 'articles',
    'coin_cost': 30,
    'content_url': '/static/pdfs/stress-management.pdf'
}

# Breathing Exercises PDF
{
    'title': 'Breathing Exercises Guide',
    'description': 'Master breathing techniques for relaxation',
    'content_type': 'pdf',
    'category': 'exercises',
    'coin_cost': 25,
    'content_url': '/static/pdfs/breathing-exercises.pdf'
}
```

---

## 🎯 How Users Access PDFs

### User Journey:
1. **Browse Library** - User visits /library page
2. **Select Content** - Clicks on a locked PDF item
3. **Unlock** - Spends HappyCoins to unlock (if they have enough)
4. **View** - "View Content" button appears
5. **Read** - PDF opens in new browser tab

### What Happens When They Click "View Content":
- PDF files open directly in the browser
- Browser's PDF viewer displays the document
- Users can read, download, or print
- PDF stays in the browser (doesn't download automatically)

---

## 🔒 Security & Access Control

### Already Implemented:
✅ Users must be logged in to access library  
✅ Content is locked by default  
✅ Requires HappyCoins to unlock  
✅ Unlock status is tracked per user  
✅ Links open in new tab with security attributes  

### The System:
- First time: User pays coins → Content unlocked
- After unlock: Free access forever
- Database tracks: `user_unlocked_content` table

---

## 📊 Managing Library Content

### List All Content
```bash
python add_pdf_library.py list
```

Output:
```
📚 Current Library Content:
--------------------------------------------------------------------------------
ID: 1
Title: Mindfulness Guide for Beginners
Category: articles
Cost: 50 coins
URL: /static/pdfs/mindfulness-guide.pdf
--------------------------------------------------------------------------------
```

### Update Content URL
```bash
python add_pdf_library.py update 1 /static/pdfs/new-mindfulness-guide.pdf
```

### Add New Content
Edit `add_pdf_library.py` and add to the `pdf_contents` list, then run:
```bash
python add_pdf_library.py add
```

---

## 🎨 Icon System

The template automatically shows the right icon based on content type:

| Content Type | Icon | Color |
|--------------|------|-------|
| PDF file | 📄 file-pdf | Primary |
| Video (YouTube/Vimeo) | ▶️ play-circle | Success |
| Other links | 🔗 external-link-alt | Info |

---

## ✅ Testing Checklist

- [ ] PDFs are in `static/pdfs/` folder
- [ ] Database entries created with correct URLs
- [ ] URLs match actual filenames
- [ ] Flask app is running
- [ ] User has enough HappyCoins
- [ ] Click "Unlock Content" button
- [ ] See "View Content" button appear
- [ ] Click "View Content"
- [ ] PDF opens in new tab
- [ ] PDF displays correctly

---

## 🐛 Troubleshooting

### Problem: "Content Not Available" button shows
**Solution**: The `content_url` field is empty in the database
```bash
python add_pdf_library.py update CONTENT_ID /static/pdfs/your-file.pdf
```

### Problem: 404 Not Found when opening PDF
**Solution**: 
1. Check the PDF file exists in `static/pdfs/`
2. Check the filename matches exactly (case-sensitive)
3. Check the URL in database starts with `/static/pdfs/`

### Problem: PDF doesn't open
**Solution**:
1. Check browser console for errors
2. Try accessing PDF directly: http://127.0.0.1:5000/static/pdfs/filename.pdf
3. Ensure file isn't corrupted

### Problem: Can't unlock content
**Solution**:
1. Check user has enough HappyCoins
2. Check they're logged in
3. Check content hasn't been unlocked already

---

## 📁 File Structure Summary

```
your-app/
├── app.py                          # Flask application
├── add_pdf_library.py              # Helper script (NEW)
├── happyhabits.db                  # SQLite database
├── static/
│   └── pdfs/                       # PDF storage (NEW)
│       ├── README.txt
│       ├── mindfulness-guide.pdf
│       ├── stress-management.pdf
│       └── (more PDFs...)
└── templates/
    └── library.html                # Updated template
```

---

## 🚀 Quick Start Example

**Complete workflow to add a PDF:**

```bash
# 1. Add your PDF file
# Place "my-guide.pdf" in static/pdfs/

# 2. Add to database
python add_pdf_library.py list  # See existing content

# Then manually add via Python:
python
>>> import sqlite3
>>> conn = sqlite3.connect('happyhabits.db')
>>> conn.execute("""
...     INSERT INTO library_content 
...     (title, description, content_type, category, coin_cost, content_url)
...     VALUES (?, ?, ?, ?, ?, ?)
... """, ('My Guide', 'Description here', 'pdf', 'articles', 40, '/static/pdfs/my-guide.pdf'))
>>> conn.commit()
>>> conn.close()

# 3. Test it
# Start app: python app.py
# Visit: http://127.0.0.1:5000/library
# Unlock and view!
```

---

## 🎉 Features Now Available

✅ **PDF Viewing** - PDFs open directly in browser  
✅ **Smart Icons** - Different icons for different content types  
✅ **Security** - Opens in new tab with security attributes  
✅ **Error Handling** - Shows "Content Not Available" if URL missing  
✅ **User Tracking** - Remembers what users have unlocked  
✅ **Coin System** - Unlock with HappyCoins  
✅ **Categories** - Filter by articles, videos, exercises, etc.  

---

## 📞 Need Help?

The system is ready to use! Just:
1. Add PDFs to `static/pdfs/`
2. Run `python add_pdf_library.py add` to populate database
3. Start the app and test

Everything is configured and working! 🎊
