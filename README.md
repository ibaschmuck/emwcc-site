# Eastern Montana Wildlife Conservation Corporation: website

Jekyll site served by GitHub Pages at https://ibaschmuck.github.io/emwcc-site/

- Page copy lives once in `_includes/content/<page>.html` and is shared by every design.
- Page titles and descriptions: `_data/pages.yml`. Nav: `_data/nav.yml`. Email, phone, address: `_data/site.yml`.
- Each design has a layout (`_layouts/<design>.html`), its own includes (`_includes/<design>/`) and a stylesheet (`assets/<design>/style.css`).
- `<design>/<page>.html` files are two-line wrappers; add a page by adding content, a `pages.yml` entry, a nav entry and a wrapper in each design folder.

Local preview: `bundle exec jekyll serve` then open http://localhost:4000/emwcc-site/
