with open('scratch_map.html', 'r', encoding='utf-8') as f:
    text = f.read()

import re
scripts = re.findall(r'<script[^>]*>(.*?)</script>', text, re.DOTALL)
print(f"Found {len(scripts)} scripts")
for i, s in enumerate(scripts):
    if "0x390d032ab66acb0f" in s or "4606db7eb25795b8" in s:
        print(f"Script {i} matches!")
        # Find readable strings in this script
        strings = re.findall(r'\"([^\"]{4,100})\"', s)
        print("Sample strings:", strings[:40])
        # Find any address-like or name-like strings
        for st in strings:
            if any(k in st.lower() for k in ['road', 'marg', 'delhi', 'gurgaon', 'haryana', 'noida', 'sector', 'banquet', 'resort', 'hotel', 'hall', 'lawn', 'gardens', 'palace', 'enclave', 'faridabad']):
                print("Found match:", st)
