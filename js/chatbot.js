
function initializeChatbot(){}

fetch('components/chatbot.html')
.then(r=>r.text())
.then(html=>{
 const el=document.getElementById('chatbot-container');
 if(el) el.innerHTML=html;
})
.catch(console.error);



const chatbot = document.querySelector(".chatbot");
const toggler = document.querySelector(".chatbot-toggler");
const closeBtn = document.querySelector(".close-btn");
const chatBody = document.querySelector(".chat-body");

toggler.onclick = () => {
  chatbot.style.display = "flex";
}

closeBtn.onclick = () => {
  chatbot.style.display = "none";
}

function sendMessage(){

  const input = document.getElementById("user-input");

  const text = input.value.trim();

  if(text === "") return;

  const userMsg = document.createElement("div");

  userMsg.classList.add("user-message");

  userMsg.innerText = text;

  chatBody.appendChild(userMsg);

  let reply = "Please contact Ruban for more details.";

  const lower = text.toLowerCase();

  if(lower.includes("experience")){
    reply = "Ruban has 5+ years of experience in Workload Automation and MFT Solutions.";
  }

  else if(lower.includes("skills")){
    reply = "Stonebranch, IBM IWS/TWS, Automic UC4, Python, Shell Scripting, AWS, MFT.";
  }

  else if(lower.includes("contact")){
    reply = "You can contact Ruban at rubandevadhas@gmail.com";
  }

  else if(lower.includes("projects")){
    reply = "Ruban has worked with Adient, SBI, Jefferies, and Bank Syariah projects.";
  }

  const botMsg = document.createElement("div");

  botMsg.classList.add("bot-message");

  botMsg.innerText = reply;

  setTimeout(() => {

    chatBody.appendChild(botMsg);

    chatBody.scrollTop = chatBody.scrollHeight;

  },500);

  input.value = "";

}

