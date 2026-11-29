import urllib.request

url = 'https://www.google.com/maps/preview/place?authuser=0&hl=en&gl=in&q=&pb=!1m15!1s0x390d032ab66acb0f:0x4606db7eb25795b8'
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'})
try:
    content = urllib.request.urlopen(req).read().decode('utf-8', 'ignore')
    with open('preview_map.txt', 'w', encoding='utf-8') as f:
        f.write(content)
    print("Downloaded preview length:", len(content))
except Exception as e:
    print("Error:", e)
