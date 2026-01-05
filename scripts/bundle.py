import os

def bundle():
    print("Bundling game...")

    with open('index.html', 'r') as f:
        html = f.read()

    with open('style.css', 'r') as f:
        css = f.read()

    js_files = ['js/input.js', 'js/car.js', 'js/game.js']
    js_content = ""
    for js in js_files:
        with open(js, 'r') as f:
            js_content += f.read() + "\n"

    # Replace link tag
    html = html.replace('<link rel="stylesheet" href="style.css">', f'<style>{css}</style>')

    # Replace script tags
    # We remove all existing script tags and append one big one at the end
    # Or replace them one by one?
    # Easier: Remove the specific src script tags and inject the content before </body>

    for js in js_files:
        html = html.replace(f'<script src="{js}"></script>', '')

    # Inject JS
    html = html.replace('</body>', f'<script>\n{js_content}\n</script>\n</body>')

    if not os.path.exists('dist'):
        os.makedirs('dist')

    with open('dist/vice-city-game.html', 'w') as f:
        f.write(html)

    print("Bundle created at dist/vice-city-game.html")

if __name__ == "__main__":
    bundle()