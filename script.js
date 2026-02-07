const loginForm =document.getElementById("loginForm");

const registerForm =document.getElementById("registerForm");

const loginTab =document.getElementById("loginTab");
const registerTab =document.getElementById("registerTab");

function showLogin(){
    loginForm.style.display= "block" ;
    registerForm.style.display="none";

    loginTab.classList.add("active");
    registerTab.classList.remove("active");
}

function showRegister(){
    
    registerForm.style.display="block";

    loginForm.style.display="none";

    loginTab.classList.remove("active");
    registerTab.classList.add("active");
}
showLogin();