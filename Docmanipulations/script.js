const submitBtn=document.getElementById("submitBtn");
const output=document.getElementById("output");
console.log(username)

submitBtn.addEventListener("click",(e)=>{
const username=document.getElementById("username").value;
e.preventDefault();
output.innerHTML=username
})