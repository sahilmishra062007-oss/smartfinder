const input = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");
const sendBtn = document.getElementById("sendBtn");
const voiceBtn = document.getElementById("voiceBtn"); // disabled

let chatMemory = []; // AI memory

// Button + Enter
sendBtn.addEventListener("click", sendMessage);
input.addEventListener("keydown", e => { if(e.key==="Enter") sendMessage(); });

// Voice button disabled
voiceBtn.addEventListener("click", () => {
  alert("Voice feature disabled. AI will respond in text only.");
});

// Add message
function addMessage(text, sender, link=null) {
  const div = document.createElement("div");
  div.className = "msg "+sender;
  div.innerHTML = text;

  if(link){
    const a = document.createElement("a");
    a.href = link;
    a.target="_blank";
    a.innerText="🔗 Open Link";
    a.style.display="block";
    a.style.marginTop="6px";
    div.appendChild(a);
  }

  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Send message
function sendMessage() {
  const text = input.value.trim();
  if(!text) return;

  addMessage(text, "user");
  input.value = "";
  chatMemory.push({sender:"user", text});

  setTimeout(()=> aiChat(text), 400);
}

// AI logic
function aiChat(q){
  const text = q.toLowerCase();
  let reply="";
  let link=null;

  // Very short / unclear
  if(text.length<3){
    reply="Hmm… thoda aur batao 🙂";
    addMessage(reply,"bot");
    return;
  }

  // PDF / Book request
  if(text.includes("pdf") || text.includes("book") || text.includes("ebook")){
    reply="Ye topic PDF me dekhna chahte ho? Try ye search:";
    link="https://www.google.com/search?q="+encodeURIComponent(q+" filetype:pdf");
  }

  // Video / YouTube request
  else if(text.includes("youtube") || text.includes("video") || text.includes("song")){
    reply="Video dekhna chahte ho? YouTube results yaha hai:";
    link="https://www.youtube.com/results?search_query="+encodeURIComponent(q);
  }

  // Direct / download request
  else if(text.includes("download") || text.includes("direct")){
    reply="Direct download try kar sakte ho yaha:";
    link="https://www.google.com/search?q="+encodeURIComponent(q);
  }

  // Normal conversation
  else {
    const convReplies = [
      "Haan, ye interesting hai 😄 Thoda aur explain karo.",
      "Hmm, mai samjha… tum kya soch rahe ho?",
      "Wow, ye topic kaafi mazedaar hai 😎",
      "Acha! Batao aur, mai guide karunga."
    ];
    reply = convReplies[Math.floor(Math.random()*convReplies.length)];
  }

  chatMemory.push({sender:"bot", text:reply});
  addMessage(reply,"bot", link);
}