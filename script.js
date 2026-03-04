const openBtn = document.getElementById("openBtn");
const backBtn = document.getElementById("backBtn");
const greetingCard = document.getElementById("greetingCard");
const inviteCard = document.getElementById("inviteCard");

openBtn.addEventListener("click", () => {
    greetingCard.classList.add("hidden");
    inviteCard.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
});

backBtn.addEventListener("click", () => {
    inviteCard.classList.add("hidden");
    greetingCard.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
});