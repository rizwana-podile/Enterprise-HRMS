.PHONY: all build start dev test seed clean

all: build

build:
	npm run build

start:
	npm run start

dev:
	npm run dev

test:
	npm test

seed:
	npm run seed

clean:
	rm -rf dist build backend/dist frontend/dist
