document.getElementById("formContainer").addEventListener("submit",(e)=>{
    e.preventDefault();
    let name=document.getElementById("name").value.trim();
    let email=document.getElementById("email").value.trim();
    let password=document.getElementById("password").value.trim();
    let mobile=document.getElementById("number").value.trim();

    // console.log(name,email,password,mobile);
    let userData={
        username:name,
        userEmail:email,
        userPassword:password,
        userMobile:mobile
    }
    localStorage.setItem("userInfo",JSON.stringify(userData));
    alert("Registration Successful ! Please Login");
    window.location.href="./login.html";
    
})