.PHONY: help install run build preview lint format typecheck clean

help:
	@echo "make install    - install dependencies"
	@echo "make run        - jalankan server pengembangan (vite)"
	@echo "make build      - typecheck + build produksi ke dist/"
	@echo "make preview    - jalankan hasil build"
	@echo "make lint       - jalankan eslint"
	@echo "make format     - rapikan kode dengan prettier"
	@echo "make typecheck  - cek tipe typescript"
	@echo "make clean      - hapus dist/"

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
