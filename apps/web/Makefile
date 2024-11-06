SHELL=/bin/bash

IMAGE_NAME = usechow.com/frontend
IMAGE_TAG = local

build:
	docker build . -t "${IMAGE_NAME}:${IMAGE_TAG}"

run-local:
	docker run -p 3000:3000 --rm --env-file <(infisical export --format=dotenv) "${IMAGE_NAME}:${IMAGE_TAG}"

