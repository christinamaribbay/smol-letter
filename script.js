const envelope = document.getElementById("envelope");
const letter = document.getElementById("letter");

envelope.addEventListener("click", ()=>{
    envelope.style.display = "none";
    letter.style.display = "flex";
});

letter.addEventListener("click", () => {
    envelope.style.display = "inline";
    letter.style.display = "none";
});