import os

base_dir = r"C:\Users\sasiv\.gemini\antigravity-ide\scratch\railpulse-ai"

with open(os.path.join(base_dir, "index.html"), "r", encoding="utf-8") as f:
    html = f.read()

# Inline CSS
css_files = ["main.css", "digital-twin.css", "marey.css"]
combined_css = ""
for cf in css_files:
    css_path = os.path.join(base_dir, "css", cf)
    with open(css_path, "r", encoding="utf-8") as f:
        combined_css += f"\n/* --- {cf} --- */\n" + f.read()

html = html.replace('<link rel="stylesheet" href="css/main.css">', '')
html = html.replace('<link rel="stylesheet" href="css/digital-twin.css">', '')
html = html.replace('<link rel="stylesheet" href="css/marey.css">', f"<style>{combined_css}</style>")

# Inline JS in dependency order
js_files = [
    "config.js",
    "physics.js",
    "safety-validator.js",
    "baseline-simulator.js",
    "signalling.js",
    "ai-optimizer.js",
    "copilot-nlp.js",
    "demo-mode.js",
    "marey-graph.js",
    "audio.js",
    "scenarios.js",
    "pdf-export.js",
    "app.js"
]

combined_js = ""
for jf in js_files:
    js_path = os.path.join(base_dir, "js", jf)
    if os.path.exists(js_path):
        with open(js_path, "r", encoding="utf-8") as f:
            combined_js += f"\n// --- {jf} ---\n" + f.read()
    html = html.replace(f'<script src="js/{jf}"></script>', '')

html = html.replace('</body>', f'<script>{combined_js}</script>\n</body>')

output_path = os.path.join(base_dir, "railpulse-standalone.html")
with open(output_path, "w", encoding="utf-8") as f:
    f.write(html)

print("Successfully generated updated standalone bundle at:", output_path)
