"""Test relief page rendering after login"""
import requests
from bs4 import BeautifulSoup

BASE_URL = "http://127.0.0.1:5000"

# Create session and login
session = requests.Session()
login_data = {'username': 'admin', 'password': 'admin123'}
login_response = session.post(f"{BASE_URL}/login", data=login_data)

print("Login Status:", login_response.status_code)

if login_response.status_code == 200:
    # Access relief page
    relief_response = session.get(f"{BASE_URL}/relief")
    print("Relief Page Status:", relief_response.status_code)
    
    if relief_response.status_code == 200:
        soup = BeautifulSoup(relief_response.text, 'html.parser')
        
        print("\n✅ Relief Page Content Checks:")
        
        checks = {
            "Quick Relief Tools heading": bool(soup.find('h1', string='Quick Relief Tools')),
            "Breathing Exercise": bool(soup.find('h2', string='Breathing Exercise')),
            "5-4-3-2-1 Grounding": bool(soup.find('h2', string='5-4-3-2-1 Grounding')),
            "Positive Affirmations": bool(soup.find('h2', string='Positive Affirmations')),
            "Emergency Support": bool(soup.find('h2', string='Emergency Support')),
            "Breathing circle": bool(soup.find('div', {'id': 'breathingCircle'})),
            "CSS styles present": '<style>' in relief_response.text,
            "JavaScript functions": 'startBreathingExercise' in relief_response.text,
            "Affirmations array": 'const affirmations' in relief_response.text,
            "Button styling (.btn)": '.btn {' in relief_response.text,
            "Breathing animation": '@keyframes breatheIn' in relief_response.text,
        }
        
        for check, result in checks.items():
            status = "✓" if result else "✗"
            print(f"  {status} {check}")
        
        # Check if all critical elements are present
        all_passed = all(checks.values())
        print(f"\n{'✅ All checks passed!' if all_passed else '⚠️ Some checks failed'}")
    else:
        print(f"ERROR: Relief page returned {relief_response.status_code}")
else:
    print("ERROR: Login failed")
