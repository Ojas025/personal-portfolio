set shell := ["zsh", "-cu"]

run env="development":
    if [ "{{env}}" = "development" ]; then \
        echo "Running in development mode"; \
        npm run dev; \
    fi
