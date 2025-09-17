    let ws;
    let nickname = sessionStorage.getItem("nickname");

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
      document.getElementById("nickname-section").classList.add('hide');
      document.getElementById("chat-section").classList.remove('hide');;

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

    const msg = document.querySelector("#msg");

    msg.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        sendMessage();
      }
    });
