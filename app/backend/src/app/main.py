from fastapi import FastAPI

app = FastAPI(
    title="Cloud Native DevOps Platform",
    version="1.0.0",
)

@app.get("/")
def root():
    return {
        "message": "Welcome to Cloud Native DevOps Platform"
    }

@app.get("/health")
def health():
    return {
        "status": "UP"
    }
