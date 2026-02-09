async function register(){

 const username = document.getElementById("regUser").value.trim();
 const password = document.getElementById("regPass").value.trim();

 if(username === "" || password === ""){
   alert("Enter username and password");
   return;
 }

 const res = await fetch("/register",{
  method:"POST",
  headers:{ "Content-Type":"application/json"},
  body: JSON.stringify({username,password})
 });

 const msg = await res.text();
 alert(msg);

 // 👇 after success go to login page
 window.location = "index.html";
}

async function login(){

 const username = document.getElementById("loginUser").value.trim();
 const password = document.getElementById("loginPass").value.trim();
 const errorBox = document.getElementById("loginError");

 errorBox.innerText = "";

 // empty validation
 if(username === "" || password === ""){
   errorBox.innerText = "Please enter username and password";
   return;
 }

 const res = await fetch("/login",{
  method:"POST",
  headers:{ "Content-Type":"application/json"},
  body: JSON.stringify({username,password})
 });

 let data;
 try{
   data = await res.json();
 }catch{
   data = null;
 }

 if(data && data.userId){
   localStorage.setItem("userId",data.userId);
   window.location="dashboard.html";
 }else{
   errorBox.innerText = "Invalid username or password";
 }
}


function show(msg){
  document.getElementById("msg").innerText = msg;
}

