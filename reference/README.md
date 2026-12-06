# Reference designs

The approved Laurel & Vale pages from the design canvas, one HTML file per page, plus `Nav.dc.html` and `Footer.dc.html`.

**They are visual specs, not code to copy.** They use canvas-only tags (`<dc-import>`, `{{holes}}`, `<sc-for>`) that won't run in Next.js, so lists, filters and the shared header/footer won't render when you open the files directly. Use them for layout, spacing, sizes, colours and copy (with `lv.css` applied), and use PAGES.md for the content and behaviour of each section. The interactive logic for each page is in the `<script type="text/x-dc">` block at the bottom of its file if you want to see how the prototype behaves.
