with open('scratch_map.html', 'r', encoding='utf-8') as f:
    text = f.read()

pos = 0
while True:
    idx = text.find('0x390d032ab66acb0f', pos)
    if idx == -1:
        break
    print(f"Match at {idx}:")
    print(text[max(0, idx - 100):min(len(text), idx + 300)])
    pos = idx + 1
