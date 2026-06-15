console.log("Script Loaded")
async function SendBot() {

    const input = document.getElementById("userResponse");
    const message = input.value.trim();

    if (!message) {
        return;
    }

    const chatBox = document.getElementById("chat-box");

    chatBox.innerHTML += `
        <p><b>You:</b> ${message}</p>
    `;

    try {

        const response = await fetch('/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        chatBox.innerHTML += `
            <p><b>Bot:</b> ${data.reply}</p>
        `;

        chatBox.scrollTop = chatBox.scrollHeight;

    } catch(error) {

        chatBox.innerHTML += `
            <p><b>Bot:</b> Error connecting to server.</p>
        `;
    }

    input.value = "";
}

document.getElementById("userResponse")
.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        SendBot();
    }
});