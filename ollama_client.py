import json
import httpx

OLLAMA_URL = "http://localhost:11434/api/generate"


async def stream_response(message: str, model: str):
    payload = {"model": model, "prompt": message, "stream": True}
    try:
        async with httpx.AsyncClient(timeout=120.0) as client:
            async with client.stream("POST", OLLAMA_URL, json=payload) as response:
                if response.status_code != 200:
                    error_text = await response.aread()
                    yield f"data: [ERROR] Ollama returned {response.status_code}: {error_text.decode()}\n\n"
                    return
                async for line in response.aiter_lines():
                    if not line.strip():
                        continue
                    try:
                        chunk = json.loads(line)
                    except json.JSONDecodeError:
                        continue
                    token = chunk.get("response", "")
                    if token:
                        yield f"data: {token}\n\n"
                    if chunk.get("done"):
                        yield "data: [DONE]\n\n"
                        return
    except httpx.ConnectError:
        yield "data: [ERROR] Ollama is not running. Start it with: ollama serve\n\n"
    except httpx.TimeoutException:
        yield "data: [ERROR] Request timed out. The model may be loading — try again in a moment.\n\n"
