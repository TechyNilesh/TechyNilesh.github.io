# Nilesh Verma - Academic CV

Single-column academic / research CV built with XeLaTeX using a small custom class (`academic-cv.cls`).

## Structure

```
cv/
├── src/
│   ├── resume.tex        # CV content (all sections, publications listed inline)
│   ├── academic-cv.cls   # Single-column class: layout, fonts, entry macros
│   └── fonts/            # Lato & Raleway fonts (bundled)
└── output/               # Versioned PDF exports
```

## Compile

Run from inside `src/` (two passes so page numbers resolve):

```bash
cd src
xelatex resume.tex
xelatex resume.tex
```

No BibTeX step: publications are written directly in `resume.tex` using the
`publist` environment and `\pub{C7}` style labels (newest paper gets the highest
number within each group: C = conference, J = journal / chapter, P = patent,
B = book, O = other).

## Export

After compiling, copy the PDF to `output/` with today's date:

```bash
cp src/resume.pdf output/Nilesh-Verma-CV-DD-Mon-YYYY.pdf
```

## Requirements

- TeX Live with XeLaTeX
- Packages: `fontspec`, `fontawesome5`, `enumitem`, `titlesec`, `fancyhdr`, `lastpage`, `hyperref`, `xcolor`

## YAAC version (current)

`yaac/cv.tex` is the same CV in the [YAAC: Another Awesome CV](https://github.com/darwiin/yaac-another-awesome-cv)
template (LPPL 1.3c, class file and Source Sans Pro fonts bundled in `yaac/`). The local class copy has two
small changes, both marked in the file: `luainputenc` and the unused `biblatex` block are disabled so it
compiles on current TeX Live.

```bash
cd yaac
lualatex cv.tex
lualatex cv.tex
cp cv.pdf ../output/Nilesh-Verma-CV-DD-Mon-YYYY.pdf
```
