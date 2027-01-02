"""Joins the theme's registry.json, src/ and fonts/ into index.html, one file that needs nothing else.
Run it after any change in src/ or in the theme's colours and keys."""
import base64, json, pathlib

HERE = pathlib.Path(__file__).parent
SRC = HERE / 'src'

def read(*names):
    return '\n'.join((SRC / name).read_text() for name in names)

def font(name, file, weight):
    data = base64.b64encode((HERE / 'fonts' / file).read_bytes()).decode()
    return f"@font-face{{font-family:{name};font-weight:{weight};src:url(data:font/woff2;base64,{data}) format('woff2')}}"

def css(rules):
    return ''.join(f'{name}{{{css(value)}}}\n' if isinstance(value, dict) else f'{name}:{value};' for name, value in rules.items())

def theme():
    """The Coinophone colours and key styles, with each Tailwind utility turned into a plain class."""
    items = json.loads((HERE / '../../registry.json').read_text())['items']
    base = next(item for item in items if item['type'] == 'registry:base')
    colours = {f'--{name}': value for name, value in base['cssVars']['light'].items()}
    classes = {name.replace('@utility ', '.'): rules for name, rules in base['css'].items() if name.startswith('@utility')}
    return css({':root': {'--font-key': 'Oswald', **colours}, **classes})

fonts = font('Caprasimo', 'caprasimo.woff2', '400') + font('Oswald', 'oswald.woff2', '200 700') + font('Inter', 'inter.woff2', '100 900')
# later style sheets change earlier ones, so the order matters
styles = theme() + read('paper.css', 'machine.css', 'cabinet.css', 'nets.css')
menus = '\n'.join(menu.read_text() for menu in sorted((SRC / 'menus').glob('*.js')))
script = read('cabinet.js', 'displays.js', 'terminal.js', 'machine.js')

(HERE / 'index.html').write_text(f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Ticket machine</title><style>{fonts}{styles}</style></head><body>{read('machine.html')}<script>const MENUS=[];
{menus}
{script}</script></body></html>''')
