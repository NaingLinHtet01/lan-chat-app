from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles

app = FastAPI()
clients = []

# Mount static folder
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/")
async def get():
    return HTMLResponse(open("static/index.html").read())

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    nickname = await websocket.receive_text()  # first message = nickname
    clients.append({"nickname": nickname, "ws": websocket})

    try:
        while True:
            msg = await websocket.receive_text()
            for client in clients:
                await client["ws"].send_text(f"{nickname}: {msg}")
    except WebSocketDisconnect:
        clients.remove({"nickname": nickname, "ws": websocket})
        for client in clients:
            await client["ws"].send_text(f"{nickname} left the chat")
