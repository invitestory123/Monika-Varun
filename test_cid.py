import urllib.request, re

cid = 0x4606db7eb25795b8
print("CID decimal:", cid)
url = f"https://maps.google.com/?cid={cid}"
req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
try:
    res = urllib.request.urlopen(req)
    final_url = res.geturl()
    print("Redirected URL:", final_url)
    content = res.read().decode('utf-8', 'ignore')
    titles = re.findall(r'<title>(.*?)</title>', content)
    print("Title:", titles)
    metas = re.findall(r'<meta content="([^"]+)" itemprop="name"', content)
    print("Meta itemprop:", metas)
except Exception as e:
    print("Error:", e)
