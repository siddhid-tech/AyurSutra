let remediesData = [];

fetch("remedies.json")
.then(response => response.json())
.then(data => {

    remediesData = data.remedies;
    console.log("Remedies loaded:", remediesData);

})
.catch(error => {
    console.error("JSON loading error:", error);
});


const input = document.getElementById("chatInput");
const chatWindow = document.getElementById("chatWindow");


input.addEventListener("keydown", function(event){

if(event.key === "Enter" && input.value.trim() !== "")
{

let userText = input.value.toLowerCase();

addMessage(userText,"user");

let result = remediesData.find(item =>
  userText.includes(item.symptom.toLowerCase())
);

if(result)
{

let reply = `
🌿 <b>Herb:</b> ${result.herb}<br>
⚖ <b>Dosha:</b> ${result.dosha}<br>
✨ <b>Benefits:</b> ${result.benefits}<br>
📖 <b>Usage:</b> ${result.usage}
`;

addMessage(reply,"guru");

}
else
{

addMessage(
"I could not find remedy. Try: cough, cold, stress, digestion, headache.",
"guru"
);

}

input.value="";

}

});


function addMessage(text,sender)
{

let div = document.createElement("div");

div.classList.add("message");

div.classList.add(sender);

div.innerHTML = text;

chatWindow.appendChild(div);

chatWindow.scrollTop = chatWindow.scrollHeight;

}


function openJadibootiRoom(){

// 🔥 Clear previous patient data
localStorage.removeItem("allowedHerbs");
localStorage.removeItem("currentPatient");

// Navigate
window.location.href = "jadibooti_room.html";

}