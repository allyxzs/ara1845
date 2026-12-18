.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1845 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1845 demo
grafico:
	./bin/ara1845 grafico assets/grafico.svg
serve:
	./bin/ara1845 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1845 grafico /tmp/ara1845-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1845-grafico-check.svg
	./bin/ara1845 demo > /dev/null
	./bin/ara1845 explore exemplo/routes.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
