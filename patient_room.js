// Load patients when page opens

document.addEventListener("DOMContentLoaded", loadPatients);

let patientsData = [];
let currentPatient = null;


// Fetch patients.json

function loadPatients(){

fetch("http://127.0.0.1:5000/patients")
.then(response => response.json())
.then(data => {

console.log("DATA:", data); // ✅ HERE

patientsData = data;

displayPatients();

})
.catch(error => {
    console.error("Error:", error);
});

}


// Create patient cards

function displayPatients(){

const container = document.getElementById("patientContainer");

container.innerHTML = "";

patientsData.forEach(patient => {

let card = document.createElement("div");

card.className = "patientCard";

card.innerHTML = `
<img src="${patient.avatar}">
<h3>${patient.name}</h3>
<p>${patient.disease}</p>
`;

card.addEventListener("click", () => openPopup(patient));

container.appendChild(card);

});

}


// Open popup

function openPopup(patient){

currentPatient = patient;

document.getElementById("popup").classList.remove("hidden");

document.getElementById("popupAvatar").src = patient.avatar;

document.getElementById("popupName").innerText = patient.name;

document.getElementById("popupDescription").innerText = patient.description;

document.getElementById("popupDisease").innerText = patient.disease;


// Show herbs list

let herbList = document.getElementById("herbList");

herbList.innerHTML = "";

patient.herbs.forEach(herb => {

let li = document.createElement("li");

li.innerText = herb;

herbList.appendChild(li);

});

}


// Close popup

document.getElementById("closePopup").onclick = closePopup;

document.getElementById("cancelBtn").onclick = closePopup;

function closePopup(){

document.getElementById("popup").classList.add("hidden");

}


// Start treatment button

document.getElementById("startBtn").onclick = function(){

if(!currentPatient) return;


// store herbs list for next room

localStorage.setItem("allowedHerbs", JSON.stringify(currentPatient.herbs));
localStorage.setItem("steps", JSON.stringify(currentPatient.steps)); // 🔥 ADD THIS
localStorage.setItem("patientDisease", currentPatient.disease); // optional
localStorage.setItem("currentPatient", currentPatient.name);

// redirect to Jadibooti Room

window.location.href = "jadibooti_room.html";

};



