"""Builds app/icon.svg: a "G" monogram (Geist SemiBold outline) on the accent. Run: python3 scripts/make-icon-svg.py"""
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

font = TTFont("node_modules/geist/dist/fonts/geist-sans/Geist-SemiBold.ttf")
gs = font.getGlyphSet()
name = font.getBestCmap()[ord("G")]
bp = BoundsPen(gs); gs[name].draw(bp)
x0, y0, x1, y1 = bp.bounds
w, h = x1 - x0, y1 - y0
size, target = 64, 38.0  # glyph cap height in a 64 box
s = target / h
tx = (size - w * s) / 2 - x0 * s
ty = (size + h * s) / 2 + y0 * s  # flip y
pen = SVGPathPen(gs)
gs[name].draw(TransformPen(pen, (s, 0, 0, -s, tx, ty)))
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
<rect width="64" height="64" rx="14" fill="#0060D1"/>
<path fill="#FFFFFF" d="{pen.getCommands()}"/>
</svg>
'''
open("app/icon.svg", "w").write(svg)
print("wrote app/icon.svg", len(svg))
