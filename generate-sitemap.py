"""Regenerate sitemap.xml from the public pages' canonical tags."""
from pathlib import Path
import re
from xml.etree.ElementTree import Element, SubElement, indent, ElementTree

root = Path(__file__).resolve().parent
pages = [root / name for name in ('index.html', 'about.html', 'privacy.html')]
pages += sorted(root.glob('locations/*.html'))
pages += sorted(root.glob('bars/*.html'))
sitemap = Element('urlset', xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
seen = set()
for page in pages:
    text = page.read_text()
    canonical = re.search(r'<link rel="canonical" href="(https://ratedbythomas.com/[^"#?]*)">', text)
    if not canonical or canonical[1] in seen or 'content="noindex"' in text:
        raise ValueError(f'Check canonical and indexing settings in {page.name}')
    seen.add(canonical[1])
    SubElement(SubElement(sitemap, 'url'), 'loc').text = canonical[1]
indent(sitemap)
ElementTree(sitemap).write(root / 'sitemap.xml', encoding='utf-8', xml_declaration=True)
