let uses = localStorage.getItem("uses") || 3;
const phoneSaved = localStorage.getItem("phone");

if(phoneSaved){
  showMain();
}

function login(){
  const phone=document.getElementById("phone").value.trim();
  if(phone.length<5) return alert("Enter valid number");
  localStorage.setItem("phone",phone);
  localStorage.setItem("uses",uses);
  showMain();
}

function showMain(){
  document.getElementById("login").classList.add("hidden");
  document.getElementById("main").classList.remove("hidden");
  document.getElementById("uses").textContent =
    `Attempts left: ${localStorage.getItem("uses")}`;
}

function goReading(){
  let u = localStorage.getItem("uses");
  if(u<=0) return alert("No attempts left");
  u--;
  localStorage.setItem("uses",u);
  window.location.href="reading.html";
}
