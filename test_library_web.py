"""
Test script to verify library functionality
"""
import requests

BASE_URL = "http://127.0.0.1:5000"

# Test 1: Access library without login (should redirect)
print("Test 1: Accessing library without login...")
response = requests.get(f"{BASE_URL}/library", allow_redirects=False)
print(f"  Status: {response.status_code}")
print(f"  Redirect: {'Yes' if response.status_code == 302 else 'No'}")
if response.status_code == 302:
    print(f"  Location: {response.headers.get('Location')}")
print()

# Test 2: Login and access library
print("Test 2: Login and access library...")
session = requests.Session()

# Login
login_data = {
    'username': 'admin',
    'password': 'admin123'
}
login_response = session.post(f"{BASE_URL}/login", data=login_data, allow_redirects=False)
print(f"  Login Status: {login_response.status_code}")

if login_response.status_code == 302:
    # Access library
    library_response = session.get(f"{BASE_URL}/library")
    print(f"  Library Status: {library_response.status_code}")
    
    if library_response.status_code == 200:
        # Check if content is in response
        content = library_response.text
        checks = {
            'Wellness Library title': 'Wellness Library' in content,
            'HappyCoins display': 'HappyCoins' in content,
            'Category filter': 'category-btn' in content,
            'Content grid': 'content-grid' in content,
            'Unlock button function': 'unlockContent' in content,
        }
        
        print("\n  Content checks:")
        for check, result in checks.items():
            print(f"    {check}: {'✓' if result else '✗'}")
        
        # Check if library items are rendered
        if 'Mindfulness Mastery Guide' in content:
            print("\n  ✓ Library items are being rendered!")
        else:
            print("\n  ✗ Library items are NOT rendered")
    else:
        print(f"  ERROR: Library page returned {library_response.status_code}")
else:
    print(f"  ERROR: Login failed with status {login_response.status_code}")

print("\n" + "="*50)
print("Test completed!")
