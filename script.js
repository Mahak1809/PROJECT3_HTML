// Elements select karo
const title = document.querySelector("#title");
const message = document.querySelector("#message");
const box = document.querySelector("#box");
const changeTitleBtn = document.querySelector("#changeTitle");
const changeColorBtn = document.querySelector("#changeColor");
const toggleBtn = document.querySelector("#toggleHighlight");

// Button 1 — Title change
changeTitleBtn.addEventListener("click", function() {
    title.textContent = "Title Change Ho Gaya! 🎉";
    message.innerHTML = "<b>Message bhi change hua!</b>";
});

// Button 2 — Color change
changeColorBtn.addEventListener("click", function() {
    box.style.backgroundColor = "coral";
    box.style.color = "white";
    box.textContent = "Color Change! 🎨";
});

// Button 3 — Highlight toggle
toggleBtn.addEventListener("click", function() {
    box.classList.toggle("highlight");
});