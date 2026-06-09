const shareButton = document.querySelector(".share_icon");
const closeButton = document.querySelector(".share_close");

const nameContainer = document.querySelector(".name_container");
const shareContainer = document.querySelector(".share_container");

shareButton.addEventListener("click", () => {
    nameContainer.classList.add("not_active");
    shareContainer.classList.remove("not_active");
});

closeButton.addEventListener("click", () => {
    nameContainer.classList.remove("not_active");
    shareContainer.classList.add("not_active");
});