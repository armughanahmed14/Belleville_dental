    
document.addEventListener("DOMContentLoaded", function () {
    const style = document.createElement("style");
    style.textContent = `
        #belle-widget{position:fixed;right:22px;bottom:22px;z-index:99999;font-family:Arial,sans-serif}
        #belle-toggle{background:#087f83;color:white;border:0;border-radius:50%;width:62px;height:62px;font-size:27px;cursor:pointer;box-shadow:0 4px 18px #0003}
        #belle-box{display:none;width:340px;max-width:calc(100vw - 32px);height:450px;max-height:70vh;background:white;border-radius:15px;box-shadow:0 5px 25px #0004;overflow:hidden;margin-bottom:12px;color:#222}
        #belle-head{background:#087f83;color:white;padding:15px;font-weight:bold;display:flex;justify-content:space-between}
        #belle-close{background:none;border:0;color:white;font-size:22px;cursor:pointer}
        #belle-messages{height:320px;overflow-y:auto;padding:12px;background:#f6f8f8}
        .belle-msg{padding:10px 12px;margin:8px 0;border-radius:12px;max-width:85%;white-space:pre-wrap;overflow-wrap:anywhere;font-size:14px}
        .belle-user{background:#d8eeee;margin-left:auto}
        .belle-ai{background:white;border:1px solid #ddd}
        #belle-form{display:flex;padding:10px;gap:7px}
        #belle-input{min-width:0;flex:1;padding:10px;border:1px solid #ccc;border-radius:8px}
        #belle-send{background:#087f83;color:white;border:0;padding:10px 14px;border-radius:8px;cursor:pointer}
        @media(max-width:400px){#belle-widget{right:12px;bottom:12px}#belle-box{width:calc(100vw - 24px)}}
    `;
    document.head.appendChild(style);

    const widget = document.createElement("div");
    widget.id = "belle-widget";
    widget.innerHTML = `
        <div id="belle-box">
            <div id="belle-head">
                <span>Belle — Your Dental Assistant</span>
                <button id="belle-close">×</button>
            </div>
            <div id="belle-messages">
                <div class="belle-msg belle-ai">Hello! 👋 I'm Belle. How can I help you with your dental questions today?</div>
            </div>
            <form id="belle-form">
                <input id="belle-input" placeholder="Ask Belle anything..." autocomplete="off" required>
                <button id="belle-send" type="submit">Send</button>
            </form>
        </div>
        <button id="belle-toggle" aria-label="Open Belle chatbot">💬</button>
    `;
    document.body.appendChild(widget);

    const box = document.getElementById("belle-box");
    const messagesArea = document.getElementById("belle-messages");
    const input = document.getElementById("belle-input");
    const history = [];

    document.getElementById("belle-toggle").onclick = function () {
        box.style.display = box.style.display === "block" ? "none" : "block";
    };

    document.getElementById("belle-close").onclick = function () {
        box.style.display = "none";
    };

    function addMessage(text, type) {
        const message = document.createElement("div");
        message.className = "belle-msg " + type;
        message.textContent = text;
        messagesArea.appendChild(message);
        messagesArea.scrollTop = messagesArea.scrollHeight;
    }

    document.getElementById("belle-form").onsubmit = async function (event) {
        event.preventDefault();

        const question = input.value.trim();
        if (!question) return;

        addMessage(question, "belle-user");
        history.push({ role: "user", content: question });
        input.value = "";

        const sendButton = document.getElementById("belle-send");
        sendButton.disabled = true;
        sendButton.textContent = "...";

        try {
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: history })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Please try again.");
            }

            addMessage(data.reply, "belle-ai");
            history.push({ role: "assistant", content: data.reply });

        } catch (error) {
            addMessage(error.message, "belle-ai");
        }

        sendButton.disabled = false;
        sendButton.textContent = "Send";
        input.focus();
    };
});
