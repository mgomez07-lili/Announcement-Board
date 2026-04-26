const postButton = document.getElementById('postButton');
const outputBox = document.getElementById('outputBox');
const messageInput = document.getElementById('messageInput');

postButton.addEventListener('click', function() {
    const text = messageInput.value;
    outputBox.innerText = text;
    messageInput.value = '';  
});