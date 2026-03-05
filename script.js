// alert("ma page est bien connectée"); 

// function messageAlert() {
//    return alert("GAGNE");
// }

const btn = document.getElementById("button"); 

const listMessages = [
    "GAGNE",
    "PERDU"
]

function getMessage () {
    const index = Math.floor(Math.random() * listMessages.length);    
    const message = listMessages[index];    
    document.getElementById('test').textContent = message; 
}

button.addEventListener('click', getMessage); 

