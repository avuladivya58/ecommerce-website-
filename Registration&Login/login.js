document.getElementById("formContainer").addEventListener("submit",(e)=>{
    e.preventDefault();

    let email=document.getElementById("email").value.trim();
    let password=document.getElementById("password").value.trim();

    let userData=JSON.parse(localStorage.getItem("userInfo"));

    if(!userData){
        alert("No user found !! Please Register First.");
        window.location.href="../Registration&Login/registration.html";
        return;
    }

    else if(userData.userEmail==email && userData.userPassword==password){
        alert("Login Successful !!");
        window.location.href="../home/home.html";
    }else{
        alert("Invalid Credentials !!!");
        // window.location.reload();
    }
})