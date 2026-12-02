%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
% academic-cv.cls - single-column academic / research CV class
% Compiled with XeLaTeX (uses the bundled Lato & Raleway fonts)
%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%
\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{academic-cv}[2026/09/05 Academic CV class]
\DeclareOption*{\PassOptionsToClass{\CurrentOption}{article}}
\ProcessOptions\relax
\LoadClass[10.5pt]{article}

% ---------- Layout ----------
\RequirePackage[a4paper, top=1.6cm, bottom=1.6cm, left=1.9cm, right=1.9cm]{geometry}
\RequirePackage[hidelinks]{hyperref}
\RequirePackage{fancyhdr}
\RequirePackage{enumitem}
\RequirePackage{titlesec}
\RequirePackage{xcolor}
\RequirePackage{fontawesome5}
\RequirePackage{lastpage}

\setlength{\parindent}{0pt}
\tolerance=2000
\emergencystretch=2em
\hyphenpenalty=300
\setlength{\parskip}{0pt}
\raggedbottom

% ---------- Colours ----------
\definecolor{primary}{HTML}{1F1F1F}
\definecolor{headings}{HTML}{2C3E50}
\definecolor{muted}{HTML}{6A6A6A}
\definecolor{cvrule}{HTML}{B8C2CC}
\definecolor{accent}{HTML}{1A5276}

% ---------- Fonts ----------
\RequirePackage{fontspec}
\setmainfont[
  Path = fonts/lato/,
  UprightFont = Lato-Reg, BoldFont = Lato-Bol,
  ItalicFont = Lato-RegIta, BoldItalicFont = Lato-BolIta,
  Color = primary
]{Lato}
\newfontfamily\namefont[Ligatures=TeX, Path = fonts/lato/]{Lato-Hai}
\newfontfamily\headingfont[Ligatures=TeX, Path = fonts/lato/]{Lato-Bol}
\newfontfamily\subfont[Ligatures=TeX, Path = fonts/raleway/]{Raleway-Medium}
\newfontfamily\lightfont[Ligatures=TeX, Path = fonts/lato/]{Lato-Lig}

% ---------- Header / footer ----------
\pagestyle{fancy}
\fancyhf{}
\renewcommand{\headrulewidth}{0pt}
\fancyfoot[L]{\color{muted}\lightfont\small Nilesh Verma \textbullet{} Curriculum Vitae}
\fancyfoot[R]{\color{muted}\lightfont\small Page \thepage\ of \pageref{LastPage}}

% ---------- Name block ----------
% \makeheader{First}{Last}{Tagline}{Contact line 1}{Contact line 2}
\newcommand{\makeheader}[5]{%
  \begin{center}
    {\namefont\fontsize{30pt}{34pt}\selectfont\color{headings} #1 {\lightfont #2}}\\[8pt]
    \ifx\relax#3\relax\else{\subfont\fontsize{11pt}{14pt}\selectfont\color{accent} #3}\\[6pt]\fi
    {\lightfont\fontsize{9.5pt}{12pt}\selectfont\color{muted} #4}\\[2pt]
    {\lightfont\fontsize{9.5pt}{12pt}\selectfont\color{muted} #5}
  \end{center}
  \vspace{2pt}
  {\color{cvrule}\hrule height 0.8pt}
  \vspace{6pt}
}

% ---------- Sections ----------
\titleformat{\section}
  {\headingfont\fontsize{12pt}{14pt}\selectfont\color{headings}}
  {}{0em}{\MakeUppercase}[{\color{cvrule}\titlerule[0.5pt]}]
\titlespacing{\section}{0pt}{11pt}{6pt}

% ---------- Entries ----------
% \entry{Title}{Right-aligned date}{Subtitle / institution}{Location or note}
\newcommand{\entry}[4]{%
  \noindent{\headingfont #1}\hfill{\lightfont\color{muted} #2}\par
  \noindent{\subfont\small\color{accent} #3}\hfill{\lightfont\small\color{muted} #4}\par
}
% \entryline{Left text}{Right-aligned text} : compact one-line entry
\newcommand{\entryline}[2]{%
  \noindent\parbox[t]{\dimexpr\textwidth-3.0cm\relax}{\raggedright #1\strut}%
  \hspace{0.3cm}\makebox[2.7cm][r]{\lightfont\textcolor{muted}{#2}}\par
  \vspace{1.5pt}
}
\newcommand{\entrysep}{\vspace{5pt}}

% ---------- Lists ----------
\newenvironment{bullets}
  {\begin{itemize}[leftmargin=1.2em, itemsep=1pt, parsep=0pt, topsep=2pt, label=\textbullet]}
  {\end{itemize}}

% Publication list: labels are given manually, e.g. \pub{C7} ... , so the
% newest paper carries the highest number in each group.
\newenvironment{publist}
  {\begin{itemize}[leftmargin=2.6em, labelwidth=2.2em, labelsep=0.4em, align=left,
                   itemsep=3pt, parsep=0pt, topsep=2pt]}
  {\end{itemize}}
\newcommand{\pub}[1]{\item[{\headingfont\small\color{accent}[#1]}]}
\newcommand{\me}{\textbf{N.~Verma}}
\newcommand{\venue}[1]{\textit{#1}}

% Skills row: \skillrow{Label}{Content}
\newcommand{\skillrow}[2]{%
  \noindent\parbox[t]{3.6cm}{\raggedright\headingfont\small #1\strut}%
  \hspace{0.3cm}\parbox[t]{\dimexpr\textwidth-3.9cm\relax}{\raggedright\small #2\strut}\par
  \vspace{2.5pt}
}
