LATEXMK ?= latexmk
LATEXMK_FLAGS ?= -pdf -interaction=nonstopmode -halt-on-error -file-line-error -synctex=1
PROBLEM_SETS := $(wildcard problems/ps*.tex)
# Accept the previous selector and file stems for existing editor tasks.
SET ?= $(or $(HW),ps01)
override SET := $(patsubst hw%,ps%,$(SET))
LOCKED_MAKE = python3 -B ../../scripts/with-book-lock.py $(MAKE)
READER_ASSETS := python3 -B ../../scripts/web-notes/cover.py build/main.pdf \
  ../../src/generated/notes/$(notdir $(CURDIR))/cover.png build/reader.pdf

.PHONY: all book release-pdf formula-sheet problem problems check check-texshop watch watch-problems clean

all: book

# One lock per book across terminals and Stop hooks. Never hold it while
# latexmk watches for changes or while building a release in its own tree.
ifndef BOOK_BUILD_LOCKED
book formula-sheet problem problems check check-texshop clean:
	+@$(LOCKED_MAKE) BOOK_BUILD_LOCKED=1 $@
else
book:
	$(LATEXMK) $(LATEXMK_FLAGS) -outdir=build main.tex
	$(READER_ASSETS)

formula-sheet:
	$(LATEXMK) $(LATEXMK_FLAGS) -outdir=build formula-sheet.tex

problem: problems/$(SET).tex
	$(LATEXMK) $(LATEXMK_FLAGS) -outdir=build/problems "$<"

problems:
	@set -e; for source in $(PROBLEM_SETS); do \
		$(LATEXMK) $(LATEXMK_FLAGS) -outdir=build/problems "$$source"; \
	done

# Match TeXShop's working directory and keep its build cache separate.
check-texshop:
	@set -e; cd problems; for source in $(notdir $(PROBLEM_SETS)); do \
		$(LATEXMK) $(LATEXMK_FLAGS) "$$source"; \
	done

check: book formula-sheet problems check-texshop

clean:
	$(RM) build/reader.pdf build/reader.json
	$(RM) -r build/edition build/watch
	$(LATEXMK) -C -outdir=build main.tex
	$(LATEXMK) -C -outdir=build formula-sheet.tex
	$(LATEXMK) -C formula-sheet.tex
	@set -e; for source in $(PROBLEM_SETS); do \
		$(LATEXMK) -C -outdir=build/problems "$$source"; \
	done
	@set -e; cd problems; for source in $(notdir $(PROBLEM_SETS)); do \
		$(LATEXMK) -C "$$source"; \
	done
endif

# Record the complete dependency list, including Biber, and omit volatile PDF metadata.
release-pdf:
	mkdir -p build/edition
	$(LATEXMK) $(LATEXMK_FLAGS) -outdir=build/edition \
	  -deps-escape=none -deps-out=build/edition/main.deps \
	  -usepretex='\pdfinfoomitdate=1 \pdfsuppressptexinfo=-1 \pdftrailerid{}' main.tex

# Continuous previews have private auxiliary files. Lock only the short copy
# of a finished preview to the paths used by the editor and web reader.
watch:
	$(LATEXMK) $(LATEXMK_FLAGS) -pvc -view=none -outdir=build/watch \
	  -e '$$success_cmd = q{$(LOCKED_MAKE) preview-book}' main.tex

watch-problems: problems/$(SET).tex
	$(LATEXMK) $(LATEXMK_FLAGS) -pvc -view=none -outdir=build/watch/problems \
	  -e '$$success_cmd = q{$(LOCKED_MAKE) preview-problem SET=$(SET)}' "$<"

.PHONY: preview-book preview-problem
preview-book:
	cp build/watch/main.pdf build/watch/main.synctex.gz build/
	$(READER_ASSETS)

preview-problem:
	mkdir -p build/problems
	cp build/watch/problems/$(SET).pdf build/watch/problems/$(SET).synctex.gz build/problems/
