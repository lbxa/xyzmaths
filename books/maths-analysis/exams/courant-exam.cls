\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{courant-exam}[2026/12/18 MA-GY 6213 practice exams]
\LoadClass[11pt,letterpaper,twoside]{amsart}
\RequirePackage{amssymb}
\ifdefined\examanswers
  \RequirePackage{xcolor}
\fi

% Keep the PDF sheet at US Letter even on installations that default to A4.
\ifdefined\pdfpagewidth
  \pdfpagewidth=\paperwidth
  \pdfpageheight=\paperheight
\fi

\setlength{\textwidth}{6.5in}
\setlength{\textheight}{9in}
\calclayout
\newcommand{\ps@exam}{%
  \ps@empty
  \def\@oddfoot{\normalfont\scriptsize\hfil\thepage}%
  \let\@evenfoot\@oddfoot
}
\pagestyle{exam}
\setlength{\parindent}{0pt}
\raggedbottom
\newcommand{\R}{\mathbb{R}}
\newcommand{\Q}{\mathbb{Q}}
\newcommand{\N}{\mathbb{N}}

% Use the same statements as the book. Omit exercise titles and solution
% links, and resolve references to other exercises on this paper.
\newcommand{\bookproblem}[1]{\input{../problems/#1/problem.tex}}
\newcommand{\solutionlink}[1]{\unskip}
\newcommand{\autoref}[1]{Problem~\ref{#1}}
\newcounter{bookitem}
\NewDocumentEnvironment{exercise}{o}{%
  \edef\@currentlabel{\arabic{problem}\ifnum\value{examPart}>0 (\alph{examPart})\fi}%
  \let\examlabel\label
  \renewcommand{\label}[1]{\examlabel{##1}\ignorespaces}%
  \ignorespaces
}{}

% For a shared stem, keep the original items until their answer slots.
% The last item also carries any note following the source list.
\ExplSyntaxOn
\seq_new:N \g_exam_items_seq
\NewDocumentCommand{\bookstem}{m}{
  \group_begin:
  \cs_set:Npn \label ##1 {\ignorespaces}
  \seq_gclear:N \g_exam_items_seq
  \RenewDocumentEnvironment{exercise}{o +b}{
    \tl_set:Nn \l_tmpa_tl {##2}
    \regex_replace_once:nnN {\c{begin}\cB.enumerate\cE.} {\c{exam_start_items:}} \l_tmpa_tl
    \regex_replace_once:nnN {\c{end}\cB.enumerate\cE.} {\c{exam_end_items:}} \l_tmpa_tl
    \tl_use:N \l_tmpa_tl
  }{}
  \bookproblem{#1}
  \group_end:
}
\NewDocumentCommand{\exam_start_items:}{o o}{\exam_read_items:w}
\cs_new_protected:Npn \exam_read_items:w #1 \exam_end_items: #2 \solutionlink #3 {
  \seq_gset_split:Nnn \g_exam_items_seq {\item} {#1 \par #2}
  \seq_gpop_left:NN \g_exam_items_seq \l_tmpa_tl
}
\NewDocumentCommand{\bookpart}{m}{
  \int_compare:nNnTF {#1} > {\seq_count:N \g_exam_items_seq}
    {\ClassError{courant-exam}{Missing~exercise~part~#1}{Check~the~book~statement.}}
    {\seq_item:Nn \g_exam_items_seq {#1}}
}
\ExplSyntaxOff

% Answer-key roots supply one entry per statement and writing slot.
\ExplSyntaxOn
\seq_new:N \g_exam_truth_seq
\seq_new:N \g_exam_answers_seq
\NewDocumentCommand{\TruthAnswers}{m}{
  \seq_gset_from_clist:Nn \g_exam_truth_seq {#1}
}
\NewDocumentCommand{\Answer}{+m}{
  \seq_gput_right:Nn \g_exam_answers_seq {#1}
}
\cs_new_protected:Npn \exam_take_answer:N #1 {
  \seq_if_empty:NTF #1
    {\ClassError{courant-exam}{Missing~answer}{Check~the~answer~key.}}
    {\seq_gpop_left:NN #1 \l_tmpa_tl \tl_use:N \l_tmpa_tl}
}
\newcommand{\truthanswer}{\exam_take_answer:N \g_exam_truth_seq}
\newcommand{\writtenanswer}{\exam_take_answer:N \g_exam_answers_seq}
\ifdefined\examanswers
  \examanswers
  \AtEndDocument{
    \seq_if_empty:NF \g_exam_truth_seq
      {\ClassError{courant-exam}{Unused~true/false~answers}{Check~the~answer~key.}}
    \seq_if_empty:NF \g_exam_answers_seq
      {\ClassError{courant-exam}{Unused~written~answers}{Check~the~answer~key.}}
  }
\fi
\ExplSyntaxOff

% The score table and every printed part are checked against one another.
\newcommand{\possible}[1]{\ifcase#1\or14\or12\or14\or16\or16\or14\or14\fi}
\newcounter{problem}
\newcounter{examPart}[problem]
\newcounter{points}[problem]
\newcounter{total}
\newcommand{\startproblem}{%
  \newpage
  \stepcounter{problem}%
  \setlength{\abovedisplayskip}{6pt}%
  \setlength{\belowdisplayskip}{6pt}%
  \setlength{\abovedisplayshortskip}{4pt}%
  \setlength{\belowdisplayshortskip}{5pt}%
}
\newcommand{\checkpoints}{%
  \ifnum\value{points}=\possible{\value{problem}}\relax
  \else
    \ClassError{courant-exam}{Problem \arabic{problem} has \arabic{points}
      points, expected \possible{\value{problem}}}{Check the part values.}%
  \fi
  \addtocounter{total}{\value{points}}%
  \typeout{Problem \arabic{problem}: \arabic{points} points}%
}
\AtEndDocument{%
  \ifnum\value{total}=100\else
    \ClassError{courant-exam}{Exam total is \arabic{total}, expected 100}{Check the problems.}%
  \fi
  \ifnum\value{page}=12\else
    \ClassError{courant-exam}{Expected twelve pages}{Check the answer pages.}%
  \fi
}

% Only the cover has fixed-height blocks.
\newcommand{\slot}[2]{%
  \par\nointerlineskip
  \vbox to #1{\noindent\rule{0pt}{\topskip}#2\par\vfil}%
}
\newcommand{\scoreline}[1]{%
  \rule{0pt}{21pt}#1 & \possible{#1} & \\[1pt]\hline
}
\newcommand{\examcover}[1]{%
  \thispagestyle{exam}%
  \slot{87pt}{\centering\large
    {\Large\sffamily Courant Institute, New York University}\\
    {\Large\scshape Mathematical Analysis I MA-GY 6213}\\
    \textsc{Final Exam (Practice Version #1)}%
    \ifdefined\examanswers\enspace{\color{red}\textsc{Answer Key}}\fi\\
    \textsc{December 22, 2026}}%
  \slot{180pt}{\centering
    \fbox{\begin{minipage}{4.5in}
      \setlength{\baselineskip}{26pt}%
      \vspace*{9pt}%
      Print Name:\\
      Signature:\\
      ID \#:\\
      Instructor: Yisong Yang
    \end{minipage}}}%
  \slot{92pt}{\centering\textbf{Time allowed: 120 minutes}}%
  \nointerlineskip
  \hbox to \textwidth{\hfil
    \begin{tabular}{||c||c||c||}
      \hline\hline
      Problem & Possible & \makebox[96pt]{Points received}\\\hline
      \scoreline{1}
      \scoreline{2}
      \scoreline{3}
      \scoreline{4}
      \scoreline{5}
      \scoreline{6}
      \scoreline{7}
      \hline
      \rule{0pt}{21pt}Total points & 100 & \\[1pt]\hline\hline
    \end{tabular}\hfil}%
}

% Only the problem number and letter hang in the margin. The point value
% starts the paragraph, so wrapped lines align with its opening parenthesis.
\newcommand{\examrow}[3]{%
  \par\nointerlineskip
  \moveright#1\vbox{%
    \hsize=\dimexpr\textwidth-#1\relax
    \linewidth=\hsize
    \columnwidth=\hsize
    \parindent=0pt
    \noindent\llap{#2}\ignorespaces#3\par
  }%
}
\newcommand{\numbered}{\makebox[16pt][l]{\arabic{problem}.}}
\newcommand{\lettered}{\makebox[22pt][l]{(\alph{examPart})}}
\newenvironment{truefalse}{%
  \startproblem
  \setlength{\abovedisplayskip}{4pt}%
  \setlength{\belowdisplayskip}{4pt}%
  \examrow{16pt}{\numbered}{(\possible{1} pts) Determine True (T) or False (F) for each of the following statements.}%
}{\checkpoints}
\newcommand{\statement}[1]{%
  \stepcounter{examPart}\stepcounter{points}%
  \vskip 13pt
  \examrow{38pt}{%
    \ifdefined\examanswers
      \llap{\textcolor{red}{\bfseries\truthanswer}\hspace{6pt}}%
    \fi
    \lettered}{#1\hspace*{1.5em}}%
}

% \room{n} reserves at least n handwriting lines at 19pt per line. Divide
% any extra paper among the answers in proportion to their line counts.
\newbox\answerpagebox
\newcounter{responses}
\newif\ifnumberneeded
\newcommand{\openanswerpage}{%
  \setcounter{responses}{0}%
  \setbox\answerpagebox=\vbox\bgroup
  \numberneededtrue
}
\newcommand{\closeanswerpage}{%
  \par\egroup
  \ifnum\value{responses}<1
    \ClassError{courant-exam}{No answer space on page \thepage}{Use \string\room\space after a prompt.}%
  \fi
  \ifnum\value{responses}>3
    \ClassError{courant-exam}{Too many responses on page \thepage}{Split the problem.}%
  \fi
  \ifdim\ht\answerpagebox>\textheight
    \ClassError{courant-exam}{Insufficient writing space on page \thepage}{Move a part to another page.}%
  \fi
  \typeout{Answer page \thepage: \arabic{responses} responses, \the\ht\answerpagebox\space reserved}%
  \nointerlineskip\vbox to \textheight{\unvbox\answerpagebox}%
}
\newenvironment{writtenproblem}[1]{%
  \startproblem
  \ifnum\value{problem}=#1\relax\else
    \ClassError{courant-exam}{Unexpected problem number #1}{Check problem order.}%
  \fi
  \openanswerpage
}{\closeanswerpage\checkpoints}
\newcommand{\heading}[1]{%
  \examrow{16pt}{\numbered}{#1}%
  \numberneededfalse
  \vskip 12pt
}
\NewDocumentCommand{\continued}{o}{%
  \closeanswerpage
  \newpage
  \openanswerpage
  \IfNoValueTF{#1}{\heading{\textit{(continued)}}}{\question{#1}{\textit{(continued)}}}%
}
\newcommand{\question}[2]{%
  \stepcounter{examPart}\addtocounter{points}{#1}%
  \setcounter{bookitem}{0}%
  \examrow{38pt}{\ifnumberneeded\numbered\fi\lettered}{(#1 pts)~#2}%
  \numberneededfalse
}
\newcommand{\subquestion}[1]{%
  \stepcounter{bookitem}%
  \vskip 8pt
  \examrow{62pt}{\makebox[24pt][l]{(\roman{bookitem})}}{\bookpart{#1}}%
}
\newcommand{\room}[1]{%
  \stepcounter{responses}%
  \ifdefined\examanswers
    \nointerlineskip
    \vbox to \dimexpr 19pt*#1\relax{%
      \vskip 8pt
      \leftskip=\ifnum\value{bookitem}>0 62pt\else 38pt\fi
      \color{red}\writtenanswer\par\vfil
    }%
    \vskip 0pt plus #1fil\relax
  \else
    \vskip \dimexpr 19pt*#1\relax plus #1fil\relax
  \fi
}
