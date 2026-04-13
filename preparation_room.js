let selectedTool = null;
let selectedHerbs = [];
let hasWater = false;
let remediesData = [];
let currentSteps = [];
let stepIndex = 0;
let fromJadibooti = localStorage.getItem("fromJadibooti");

if (!fromJadibooti) {
  localStorage.removeItem("selectedHerbs");
}

localStorage.removeItem("fromJadibooti");
let steps = JSON.parse(localStorage.getItem("steps")) || [];

/* 🔥 LOAD HERBS */
function loadHerbs() {
  let herbs = JSON.parse(localStorage.getItem("selectedHerbs")) || [];
  let herbList = document.getElementById("herbList");

  herbList.innerHTML = "";

  // 🔥 EMPTY STATE
  if (herbs.length === 0) {
    herbList.innerHTML = "🌿 No herbs selected";
    return;
  }

  // 🔥 NORMAL FLOW
  herbs.forEach(h => {
    let div = document.createElement("div");
    div.className = "herb-item";

    let imagePath = h.toLowerCase() + ".jpg";

    div.innerHTML = `
      <img src="${imagePath}" onerror="this.src='default.jpg'">
      <span>${h}</span>
    `;

    div.onclick = () => selectHerb(h);

    herbList.appendChild(div);
  });
}



/* 🔥 SELECT TOOL */
function selectTool(tool) {
  selectedTool = tool;

  if (tool === "mortar") updateWorkDisplay("🪵 Mortar Ready");
  if (tool === "burner") updateWorkDisplay("🔥 Burner Ready");
  if (tool === "beaker") updateWorkDisplay("🧪 Beaker Ready");
}

/* 🔥 UPDATE DISPLAY */
function updateWorkDisplay(text) {
  document.getElementById("workDisplay").innerHTML = text;
}

/* 🔥 ACTIONS */
function addWater() {

  if (!isActionAllowed("addWater")) {
    alert("❌ Not the correct step!");
    return;
  }

  hasWater = true;
  updateWorkDisplay("💧 Water Added");
  stepIndex++; 
  nextStep();
}

function grind() {

  if (!isActionAllowed("grind")) {
    alert("❌ Wrong step!");
    return;
  }

  if (selectedTool !== "mortar") return alert("Select Mortar!");

  updateWorkDisplay("🪵 Grinding...");
  stepIndex++; 
  nextStep();
}

function boil() {

  if (!isActionAllowed("boil")) {
    alert("❌ Wrong step!");
    return;
  }

  if (selectedTool !== "burner") return alert("Select Burner!");
  if (!hasWater) return alert("Add water first!");

  updateWorkDisplay("🔥 Boiling...");
  stepIndex++;
  nextStep();

}

/* 🔥 LOAD REMEDIES */
async function loadRemedies() {
  let res = await fetch("remedies.json");
  let data = await res.json();
  remediesData = data.remedies;
}





/* 🔥 NEXT STEP */
function nextStep() {
  let stepBox = document.getElementById("stepBox");

  if (currentSteps.length === 0) {
    currentSteps = steps;
    stepIndex = 0;
  }

  if (stepIndex < currentSteps.length) {
    stepBox.innerText = currentSteps[stepIndex].instruction;
  } else {
    showResult();
  }
}

function isActionAllowed(action) {
  if (stepIndex === 0) return false;

  let current = currentSteps[stepIndex - 1];
  return current.allowedActions.includes(action);
}

function selectHerb(herb) {

  if (!isActionAllowed("selectHerb")) {
    alert("❌ Follow the steps!");
    return;
  }

  let allowed = JSON.parse(localStorage.getItem("allowedHerbs")) || [];

  if (!allowed.includes(herb)) {
    alert("❌ Wrong herb for this patient!");
    return;
  }

  selectedHerbs.push(herb);
  updateWorkDisplay(`🌿 ${herb} added`);
  stepIndex++;
  nextStep();
}


function serve() {

  if (!isActionAllowed("serve")) {
    alert("❌ Wrong step!");
    return;
  }

  updateWorkDisplay("🧪 Medicine Served!");
  stepIndex++;
  nextStep();
}


/* 🔥 SEND MESSAGE */
function sendMessage() {
  let input = document.getElementById("chatInput");
  let text = input.value.trim();

  if (!text) return;

  addMessage(text, "user");
  input.value = "";

  let reply = getGuruResponse(text);
  setTimeout(() => addMessage(reply, "guru"), 500);
}

/* 🔥 ADD MESSAGE TO CHAT */
function addMessage(text, sender) {
  let chatBox = document.getElementById("chatBox");

  let div = document.createElement("div");
  div.className = "message " + sender;
  div.innerText = text;

  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

/* 🔥 KEYWORD MATCH LOGIC */
function getGuruResponse(userText) {
  userText = userText.toLowerCase();

  for (let remedy of remediesData) {
    if (userText.includes(remedy.symptom.toLowerCase())) {
      return `🧘 For ${remedy.symptom}, use ${remedy.herb}. 
${remedy.benefits}. 
👉 ${remedy.usage}`;
    }
  }

  return "🙏 I could not understand. Try mentioning symptoms like stress, cough, etc.";
}

/* 🔥 ENTER KEY SUPPORT */
document.getElementById("chatInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    sendMessage();
  }
});

/* 🔥 RESULT */
function showResult() {
  updateWorkDisplay("🧪 Medicine Ready!");
}

window.onload = () => {
  loadHerbs();

  currentSteps = steps;
  stepIndex = 0;

  nextStep(); // start steps
};
