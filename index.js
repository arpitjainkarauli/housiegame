let recentnumbers = [];

let arr = [];

// 1 se 90 tak array
for (let i = 1; i <= 90; i++) {
    arr.push(i);
}

let main = document.getElementById("main");
let btn = document.getElementById("btn");

// Boxes banana
for (let i = 1; i <= 90; i++) {
    let box = document.createElement("div");
    box.classList.add("box");
    box.id = "box-" + i;
    box.innerText = i;
    main.appendChild(box);
}

// Button Click
btn.addEventListener("click", () => {

    if (arr.length === 0) {
        alert("Game Over");
        return;
    }

    btn.disabled = true;

    let timer = document.getElementById("timer");
    let countdown = 3;

    timer.classList.add("timercss");
    timer.innerText = `00:0${countdown}`;

    let interval = setInterval(() => {

        countdown--;

        if (countdown > 0) {
            timer.innerText = `00:0${countdown}`;
        } else {

            clearInterval(interval);

            timer.innerText = "";
            timer.classList.remove("timercss");

            btn.disabled = false;

            // Random Number
            let randomIndex = Math.floor(Math.random() * arr.length);
            let number = arr[randomIndex];

            arr.splice(randomIndex, 1);

            // Show Card
            let show = document.getElementById("showcards");
            show.innerHTML = number;
            show.classList.add("stylecard");

            // Red Color
            document.getElementById("box-" + number).classList.add("red");

            // Recent Numbers3
            recentnumbers.push(number);

            if (recentnumbers.length > 4) {
                recentnumbers.shift();
            }

            document.getElementById("ResentNumber").innerHTML =
                recentnumbers.join(", ");

        }

    }, 1000);

});


// ================= RESET =================

let resetbtn = document.getElementById("Reset");

resetbtn.addEventListener("click", () => {

    // Show Card Clear
    document.getElementById("showcards").innerHTML = "";

    // Timer Clear
    document.getElementById("timer").innerHTML = "";

    // Recent Number Clear
    recentnumbers = [];
    document.getElementById("ResentNumber").innerHTML = "";

    // Array Reset
    arr = [];

    for (let i = 1; i <= 90; i++) {
        arr.push(i);
    }

    // Remove Red Color
    let boxes = document.getElementsByClassName("box");

    for (let i = 0; i < boxes.length; i++) {
        boxes[i].classList.remove("red");
    }

});



