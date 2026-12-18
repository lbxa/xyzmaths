include ../../mk/book.mk

LATEXPAND ?= latexpand

.PHONY: export-problem

export-problem: problems/$(SET).tex
	mkdir -p build/export
	$(LATEXPAND) "$<" > "build/export/$(SET).tex"
