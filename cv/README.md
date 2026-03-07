# Nilesh Verma - CV

LaTeX resume built with XeLaTeX using the Deedy Resume OpenFonts template.

## Structure

```
Nilesh_Verma_CV/
├── src/                          # Source files
│   ├── resume.tex                # Main resume file
│   ├── publications.bib          # BibTeX publications
│   ├── deedy-resume-openfont.cls # Custom document class
│   └── fonts/                    # Lato & Raleway fonts
├── output/                       # Versioned PDF exports
└── build/                        # LaTeX temp files (ignore)
```

## Compile

Run from inside `src/`:

```bash
cd src
xelatex resume.tex
bibtex resume
xelatex resume.tex
xelatex resume.tex
```

> BibTeX pass is only needed when `publications.bib` changes.

## Export

After compiling, copy the PDF to `output/` with today's date:

```bash
cp src/resume.pdf output/Nilesh-Verma-CV-DD-Mon-YYYY.pdf
```

## Requirements

- TeX Live with XeLaTeX
- `fontawesome5` package
- `fancyhdr` package
