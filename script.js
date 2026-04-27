function goToServices() {
    window.location.href = "services.html";
}

function goToSavings() {
    window.location.href = "savings.html";
}

function goToLogin() {
    window.location.href = "login.html";
}

// LOGIN SYSTEM
function login() {
    let user = document.getElementById("user").value;
    let pass = document.getElementById("pass").value;

    if(user === "admin" && pass === "1234"){
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("loginMsg").innerText = "Invalid login!";
    }
}

// LOAN CALCULATOR
function calculateLoan() {
    let amount = document.getElementById("amount").value;
    let rate = document.getElementById("rate").value;
    let months = document.getElementById("months").value;

    let interest = (amount * rate / 100);
    let total = parseFloat(amount) + interest;

    document.getElementById("result").innerText =
        "Total Repayment: M " + total;
}

// CONTACT FORM
function sendMessage(e) {
    e.preventDefault();
    alert("Message sent successfully!");
}
const slider = document.querySelector('.swipe-nav-container');

let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener('mousedown', (e) => {
    isDown = true;
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
});

slider.addEventListener('mouseleave', () => {
    isDown = false;
});

slider.addEventListener('mouseup', () => {
    isDown = false;
});

slider.addEventListener('mousemove', (e) => {
    if(!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 2;
    slider.scrollLeft = scrollLeft - walk;
});
// ROI CALCULATOR
function calculateROI() {
    let amount = document.getElementById("investAmount").value;
    let rate = document.getElementById("investRate").value;
    let months = document.getElementById("investMonths").value;

    let profit = (amount * rate / 100) * (months / 12);
    let total = parseFloat(amount) + profit;

    document.getElementById("roiResult").innerText =
        "Total Return: M " + total.toFixed(2);
}