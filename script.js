const btn = document.getElementById("helloBtn");
const greeting = document.getElementById("greeting");

btn.addEventListener("click", () => {
    greeting.textContent = "Hello, World!";

    //Step 8 - Using ai 
    btn.style.backgroundColor = "hotpink";
    btn.style.color = "white";
    btn.style.border = "2px solid deeppink";
    btn.style.borderRadius = "20px";
});