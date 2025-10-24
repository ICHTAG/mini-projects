const textareaEL = document.getElementById("textarea");
const totalCounterEL = document.getElementById("Total-Counter");
const remainingCounterEL = document.getElementById("Remaining-Counter");
textareaEL.addEventListener("keyup", () => {
    updateCounter();
})

function updateCounter() {
    totalCounterEL.innerText = textareaEL.value.length;
    remainingCounterEL.innerText = textareaEL.getAttribute("Maxlength") - textareaEL.value.length;

}
updateCounter();