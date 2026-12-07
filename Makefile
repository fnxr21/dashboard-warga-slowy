.PHONY: help install run build preview lint format typecheck clean comments

help:
	@echo "make install    - install dependencies"
	@echo "make run        - jalankan server pengembangan (vite)"
	@echo "make build      - typecheck + build produksi ke dist/"
	@echo "make preview    - jalankan hasil build"
	@echo "make lint       - jalankan eslint"
	@echo "make format     - rapikan kode dengan prettier"
	@echo "make typecheck  - cek tipe typescript"
	@echo "make clean      - hapus dist/"
	@echo "make comments   - coba ambil komentar YouTube ke comments.json (butuh YOUTUBE_API_KEY di env)"

node_modules: package.json package-lock.json
	npm install
	@touch node_modules

install: node_modules

run: node_modules
	npm run dev

build: node_modules
	npm run build

preview: build
	npm run preview

lint: node_modules
	npm run lint

format: node_modules
	npm run format

typecheck: node_modules
	npm run typecheck

clean:
	rm -rf dist

# Needs YOUTUBE_API_KEY in the shell environment, e.g. `YOUTUBE_API_KEY=... make comments`.
comments:
	python3 scripts/fetch_youtube_comments.py --out comments.json
