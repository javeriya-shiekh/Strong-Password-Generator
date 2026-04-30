 function generate(){
    let passlength = document.getElementById("length").value || 10;
    let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_-+=`~,.<>/?':;";
    let password = "";

    for(let i = 0; i<passlength; i++){
    password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById("password").value = password;
} 

function copyPass() {
    let pass = document.getElementById("password");

    if (pass.value === "") {
        pass.classList.add("apply-shake");
        
        swal({
            title: "Empty",
            text:"Nothing to copy!",
            icon: "error",
            dangerMode: true,
        });

        setTimeout(() => {
            pass.classList.remove("apply-shake");
        }, 400);
        return;
    }

    pass.select();
    navigator.clipboard.writeText(pass.value);
    
    swal({
        title: "Password Copied",
        text: "Copied to the clipboard",
        icon: "success"
    });
}

function toggleDark() {
    let body = document.body;
    let btn = document.getElementById(".theme-btn");
    
    body.classList.toggle("dark-theme");

    if (body.classList.contains("dark-theme")) {
        btn.innerText = "☀️ Light Mode";
    } else {
        btn.innerText = "🌙 Dark Mode";
    }
}