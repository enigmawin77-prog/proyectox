import os

filepath = 'c:/Users/HP/Documents/package-monster/index.html'
with open(filepath, 'r', encoding='utf-8') as f:
    content = f.read()

# Extract <style>
start_style = content.find('<style>')
end_style = content.find('</style>') + len('</style>')
style_content = content[start_style + len('<style>'):end_style - len('</style>')]

css_path = 'c:/Users/HP/Documents/package-monster/css/style.css'
os.makedirs(os.path.dirname(css_path), exist_ok=True)
with open(css_path, 'w', encoding='utf-8') as f:
    f.write(style_content.strip())

new_content = content[:start_style] + '<link rel="stylesheet" href="css/style.css">\n' + content[end_style:]

# Extract JS <script> at the bottom.
start_script = new_content.rfind('<script>')
end_script = new_content.rfind('</script>') + len('</script>')
script_content = new_content[start_script + len('<script>'):end_script - len('</script>')]

js_path = 'c:/Users/HP/Documents/package-monster/js/main.js'
os.makedirs(os.path.dirname(js_path), exist_ok=True)
with open(js_path, 'w', encoding='utf-8') as f:
    f.write(script_content.strip())

new_content = new_content[:start_script] + '<script src="js/main.js"></script>\n' + new_content[end_script:]

with open(filepath, 'w', encoding='utf-8') as f:
    f.write(new_content)
    
print('Extraction complete!')
