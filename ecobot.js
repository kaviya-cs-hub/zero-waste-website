const chatWrap=document.getElementById("chat");
const userInput=document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");


sendBtn.addEventListener("click", sendMessage);
// when the person clicks this function sendMessage will be called

function sendMessage(){
    const msg = userInput.value.trim(); //grabs the msg sent
    if (msg==""){
        return
    };
    
  const userBubble = document.createElement("div")
// To keep chat history intact To style each message separately
  userBubble.className = "msg user"; //get the styles for each of them
  userBubble.textContent = msg; //puts the msg inside the bubble
  chatWrap.appendChild(userBubble); // typed message actually shows up in the chat window.

  userInput.value = ""; //clear so u can input another box

  //function for it to delay so it is not that robotic
 // the set time is asking it do wait before doing sth so the ()==> n arrow function, which contains the code you want to run after the wait.
  
  setTimeout(() => {
  const botBubble = document.createElement("div");//this div is for the reply
  botBubble.className = "msg bot";
  botBubble.textContent = generateBotReply(msg);
  chatWrap.appendChild(botBubble);
}, 500);  //500 millisseconds is the delay 
}

function generateBotReply(msg) {
  const lowerMsg = msg.toLowerCase();

  if (lowerMsg.includes("plastic")) {
    return "Try using reusable bags, bottles, or containers instead of single-use plastic!";
  } else if (lowerMsg.includes("recycle"))
     {
    return "Great! Make sure to clean items before recycling and sort them properly.";
  } else if (lowerMsg.includes("food waste")) 
    {
    return "You can reduce food waste by planning meals and storing food properly.";
  } else if (lowerMsg.includes("clothes") || lowerMsg.includes("upcycle"))
     {
    return "Consider thrifting or donating clothes instead of throwing them away!";
  } else if (lowerMsg.includes("hello") || lowerMsg.includes("hi")|| lowerMsg.includes("Whats's up")) 
    {
    return "Hello! I'm EcoBot 🌿. Ask me anything about Zero Waste lifestyle !";
  } 
  else if (lowerMsg.includes("bye") || lowerMsg.includes("byeee")|| lowerMsg.includes("thx,bye")) {
    return "It was a pleasure assisting you; I'm here whenever you need me! 👋";
  } 
  else if (lowerMsg.includes("reduce waste")){
    return "Reducing waste means cutting down on the amount of materials we throw away by making more conscious choices in how we consume, use, and dispose of resources. It's a key part of living sustainably and protecting the environment. ♻️"
  }
  else if(lowerMsg.includes("Zero-waste lifestyle?")|| lowerMsg.includes("Zero-Waste")){
    return "A zero-waste lifestyle aims to minimize individual and household waste by consciously refusing, reducing, reusing, recycling, and composting to prevent items from ending up in landfills"
  }
  
  else if(lowerMsg.includes ("ecobot")||lowerMsg.includes("who made u")){
    return "Glad You asked; Kaviya programmed me :D"
  }
  else if(lowerMsg.includes("fun facts")|| lowerMsg.includes("facts")){
    return "Did You Know that in SG a person waste about 321kg of waste in  a year!"
  }
  else if(lowerMsg.includes("real world examples")|| lowerMsg.includes("applications around the world")){
    return "Oh yes! There are many examples in the world one of it is :Totoya's Zero Waste Market Japan's first zero-waste supermarket in Kyoto, launched in 2021. The store sells unpackaged goods, requiring customers to bring their own containers."
  }
  else if (lowerMsg.includes("5Rs")){
    return "The 5 Rs are Refuse, Reduce, Reuse, Repair, and Recycle "
  }
  else if (lowerMsg.includes("okay")|| lowerMsg.includes("ok")||lowerMsg.includes("alright")){
    return "Great 😀!If you have questions, feel free to ask Me!"
  }

  else if (lowerMsg.includes("teacher")||lowerMsg.includes("lecturer ")){
    return "Mr Daryl is the best teacher in SP"
  }
 
  
  else {
    return "Hmm... I'm not sure about that yet. Try asking me about plastic, recycling, or food waste!";
  }

}
