import urllib.request, re

url = 'https://www.google.com/maps/search/?api=1&query=place&query_place_id=ChIJ...wait'
# Let's search with google search for "4606db7eb25795b8"
req = urllib.request.Request('https://html.duckduckgo.com/html/?q="4606db7eb25795b8"', headers={'User-Agent': 'Mozilla/5.0'})
try:
    html = urllib.request.urlopen(req).read().decode('utf-8')
    print("DDG search results:")
    for m in re.findall(r'<a class="result__snippet[^>]*>(.*?)</a>', html):
        print(m)
except Exception as e:
    print(e)
