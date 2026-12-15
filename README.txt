VISHU ROHILLA - DIGITAL MARKETING PORTFOLIO
===========================================

Files
-----
index.html   Page structure and content (all sections, text, and images).
styles.css   All styling, including the mobile-responsive rules.
script.js    Mobile menu toggle, scroll-reveal animations,
             auto-updating footer year, and the hero character
             that follows the mouse pointer (desktop only).

How to open
-----------
1. Keep all three files (index.html, styles.css, script.js) in the SAME folder.
2. Double-click index.html to open it in any modern browser.

Internet note
-------------
The fonts (DM Sans and Mamenchisa) load from Google Fonts and CDNFonts,
so an internet connection is needed to see them as designed. Without a
connection the browser uses a fallback font.

Images
------
The hero character and the Google Search Console screenshots are embedded
inside index.html as base64 data, so no separate image files are needed.

How to edit
-----------
- Text, links, contact details, certifications : index.html
- Colours : the :root block at the top of styles.css
  (--deep, --violet, --pink, --mint)
- Menu, animations, footer year : script.js

How to publish
--------------
Upload all three files together to any static host, for example
Netlify, Vercel, GitHub Pages or Cloudflare Pages. index.html must be
at the root of the site.

Mobile layout note
------------------
The phone layout for the top (hero) section lives in the last blocks of
styles.css ("MOBILE HERO FIX"). Keep those blocks at the END of the file,
otherwise older rules above them can override the fix.
