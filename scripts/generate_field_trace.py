#!/usr/bin/env python3
"""Generate the portfolio's original branching field-trace SVG.

The drawing uses a small turtle-style pen: position, heading, forward,
left/right turns, and push/pop branching. It has no browser runtime or
third-party dependencies.
"""
from math import cos, radians, sin
from pathlib import Path

WIDTH, HEIGHT = 620, 430


class Pen:
    def __init__(self, x, y, heading=90):
        self.x, self.y, self.heading = x, y, heading
        self.segments, self.stack = [], []

    def forward(self, distance):
        nx = self.x + cos(radians(self.heading)) * distance
        ny = self.y - sin(radians(self.heading)) * distance
        self.segments.append((self.x, self.y, nx, ny))
        self.x, self.y = nx, ny

    def left(self, angle):
        self.heading += angle

    def right(self, angle):
        self.heading -= angle

    def push(self):
        self.stack.append((self.x, self.y, self.heading))

    def pop(self):
        self.x, self.y, self.heading = self.stack.pop()


def grow(pen, depth, length, spread):
    pen.forward(length)
    if depth == 0:
        return
    pen.push()
    pen.left(spread)
    grow(pen, depth - 1, length * .73, spread * .82)
    pen.pop()
    pen.push()
    pen.right(spread * .76)
    grow(pen, depth - 1, length * .70, spread * .84)
    pen.pop()


def render(segments):
    lines = []
    for index, (x1, y1, x2, y2) in enumerate(segments):
        color = "#9a5d43" if index in (0, 4, 10) else "#506b59"
        width = 1.8 if index < 4 else 1.05
        lines.append(
            f'<path d="M{x1:.1f} {y1:.1f} L{x2:.1f} {y2:.1f}" '
            f'stroke="{color}" stroke-width="{width:.2f}" opacity=".88"/>'
        )
    nodes = []
    for index in (0, 2, 5, 8, 11, 14):
        _, _, x, y = segments[index]
        nodes.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="3.2"/>')
    return """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 430" role="img" aria-labelledby="title desc">
<title id="title">Field trace</title>
<desc id="desc">An original branching pen-plotter study: one path divides into smaller routes, suggesting exploration and connected systems.</desc>
<rect width="620" height="430" fill="#f2eee4"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
""" + "\n".join(lines) + """
</g>
<g fill="#f2eee4" stroke="#506b59" stroke-width="1.5">
""" + "\n".join(nodes) + """
</g>
<g fill="#77776d" font-family="monospace" font-size="8" letter-spacing="1.1">
<text x="25" y="408">FIELD TRACE / 01</text>
<text x="490" y="24">GROWTH STUDY</text>
</g>
</svg>
"""


if __name__ == "__main__":
    pen = Pen(310, 385)
    grow(pen, depth=3, length=72, spread=38)
    output = Path(__file__).resolve().parents[1] / "public" / "images" / "field-trace.svg"
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(render(pen.segments), encoding="utf-8")
    print(f"Wrote {output} ({len(pen.segments)} strokes)")
