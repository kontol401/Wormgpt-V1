document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendButton = document.getElementById('send-button');

    sendButton.addEventListener('click', () => {
        const userMessage = userInput.value;
        if (userMessage.trim() === '') return;

        // Tambahkan pesan pengguna ke chat box
        chatBox.innerHTML += `<p><strong>Kamu:</strong> ${userMessage}</p>`;

        // Kirim permintaan ke WormGPT
        fetch('https://wrmgpt.com/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: userMessage })
        })
        .then(response => response.json())
        .then(data => {
            // Tambahkan jawaban WormGPT ke chat box
            chatBox.innerHTML += `<p><strong>WormGPT:</strong> ${data.response}</p>`;
        })
        .catch(error => {
            console.error('Error:', error);
            chatBox.innerHTML += `<p><strong>WormGPT:</strong> Terjadi kesalahan saat menyambung ke server.</p>`;
        });

        // Bersihkan input pengguna
        userInput.value = '';
    });
});
