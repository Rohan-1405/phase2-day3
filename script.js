// Sidebar Toggle

const menuBtn =
document.getElementById("menuBtn");

const sidebar =
document.getElementById("sidebar");

menuBtn.addEventListener("click",()=>{

    sidebar.classList.toggle("show");

});

// Dark Mode

const darkBtn =
document.getElementById("darkModeBtn");

darkBtn.addEventListener("click",()=>{

    document.body.classList.toggle("dark-mode");

});

// Welcome Message

const welcome =
document.getElementById("welcomeMessage");

const hour =
new Date().getHours();

if(hour < 12){

    welcome.innerHTML =
    "Good Morning, Admin 👋";

}
else if(hour < 18){

    welcome.innerHTML =
    "Good Afternoon, Admin 👋";

}
else{

    welcome.innerHTML =
    "Good Evening, Admin 👋";

}

// Notification Counter Demo

let count = 3;

setInterval(()=>{

    count++;

    document.getElementById(
        "notificationCount"
    ).innerText = count;

},15000);