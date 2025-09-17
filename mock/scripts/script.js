let ws;
let nickname = sessionStorage.getItem("nickname");

// If nickname was saved earlier in session, auto-join
if (nickname) {
  startChat();
}

function setNickname() {
  const input = document.getElementById("nickname");
  nickname = input.value.trim();
  if (nickname) {
    sessionStorage.setItem("nickname", nickname);
    startChat();
  }
}

function startChat() {
  document.getElementById("nickname-section").style.display = "none";
  document.getElementById("chat-section").style.display = "block";

  ws = new WebSocket("ws://" + location.host + "/ws");

  ws.onopen = () => {
    ws.send(nickname); // send nickname once connected
  };

  ws.onmessage = (event) => {
    const chat = document.getElementById("chat");
    chat.innerHTML += event.data + "<br>";
    chat.scrollTop = chat.scrollHeight;
  };
}

function sendMessage() {
  const input = document.getElementById("msg");
  if (input.value.trim() !== "") {
    ws.send(input.value);
    input.value = "";
  }
}
