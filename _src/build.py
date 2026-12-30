# -*- coding: utf-8 -*-
"""Assemble the self-contained index.html for the DY UTRAT 85 booking concept."""
import base64
import os
from urllib.parse import quote

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
SRC = HERE
OUT = os.path.join(ROOT, "index.html")


def read_text(path):
    with open(path, "r", encoding="utf-8") as fh:
        return fh.read()


def data_uri(path, mime):
    with open(path, "rb") as fh:
        raw = fh.read()
    b64 = base64.b64encode(raw).decode("ascii")
    return "data:%s;base64,%s" % (mime, b64), len(raw)


def wa_link(message):
    # Percent-encode everything except unreserved characters, including ! ' ( ) *
    return "https://wa.me/2348023030304?text=" + quote(message, safe="")


def ask(service):
    return wa_link(
        "Hello DY UTRAT 85 Salon & Spa, I'd like to ask about %s." % service
    )


def main():
    css_files = ["base.css", "sections-a.css", "sections-b1.css", "sections-b2.css"]
    css = "\n".join(read_text(os.path.join(SRC, name)) for name in css_files)

    fonts = {
        "__FONT_CORMORANT_NORMAL__": os.path.join(ROOT, "fonts", "cormorant-normal-latin.woff2"),
        "__FONT_CORMORANT_ITALIC__": os.path.join(ROOT, "fonts", "cormorant-italic-latin.woff2"),
        "__FONT_MANROPE__": os.path.join(ROOT, "fonts", "manrope-normal-latin.woff2"),
    }
    font_report = []
    for token, path in fonts.items():
        uri, size = data_uri(path, "font/woff2")
        css = css.replace(token, uri)
        font_report.append((os.path.basename(path), size))

    hero_uri, hero_size = data_uri(os.path.join(ROOT, "assets", "henna-hero.webp"), "image/webp")
    bridal_uri, bridal_size = data_uri(os.path.join(ROOT, "assets", "henna-bridal.webp"), "image/webp")

    js = read_text(os.path.join(SRC, "app.js"))
    html = read_text(os.path.join(SRC, "index.template.html"))

    direct = wa_link("Hello DY UTRAT 85 Salon & Spa, I'd like to ask about a booking.")
    map_url = "https://www.google.com/maps/search/?api=1&query=" + quote(
        "DY UTRAT 85 Salon & Spa, 72 Lamido Road, Nassarawa GRA, Kano, Nigeria", safe=""
    ).replace("&", "&amp;")

    replacements = {
        "__CSS__": css,
        "__JS__": js,
        "__IMG_HERO__": hero_uri,
        "__IMG_BRIDAL__": bridal_uri,
        "__WA_DIRECT__": direct,
        "__WA_ASK_HENNA__": ask("Henna"),
        "__WA_ASK_FACIAL__": ask("Facials"),
        "__WA_ASK_HYDRA__": ask("Hydra Facial"),
        "__WA_ASK_SPA__": ask("Spa"),
        "__WA_ASK_HAIR__": ask("Hair"),
        "__WA_ASK_PEDICURE__": ask("Pedicure"),
        "__MAP_URL__": map_url,
    }
    for token, value in replacements.items():
        if token not in html:
            print("note: token not present in template:", token)
        html = html.replace(token, value)

    leftovers = [t for t in ("__CSS__", "__JS__", "__FONT_", "__IMG_", "__WA_", "__MAP_") if t in html]
    if leftovers:
        raise SystemExit("Unreplaced tokens: %s" % ", ".join(leftovers))

    with open(OUT, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(html)

    print("Wrote", OUT)
    print("index.html bytes:", os.path.getsize(OUT))
    for name, size in font_report:
        print("  font", name, size, "bytes")
    print("  hero webp", hero_size, "bytes")
    print("  bridal webp", bridal_size, "bytes")
    print("  css chars", len(css), "| js chars", len(js))


if __name__ == "__main__":
    main()
