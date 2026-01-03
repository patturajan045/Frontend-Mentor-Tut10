const form = document.getElementById("newsletterForm");

const emailInput = document.getElementById("exampleInputEmail1");

const emailError = document.getElementById("emailError");

const newLetterCard = document.querySelector(".newsletter-Content");

const subMissionCard = document.querySelector(".submission-card");


form.addEventListener("submit", e => {
    e.preventDefault();

    if (!emailInput.checkValidity()) {
        emailError.classList.remove("d-none")
        emailInput.classList.add("input-error")
        return;
    }

    emailError.classList.add("d-none");
    emailInput.classList.remove("input-error");

    
    newLetterCard.classList.add("d-none");
    subMissionCard.classList.remove("d-none");


});


dismissButton.addEventListener('click' , function () {
    subMissionCard.classList.add("d-none")
    newLetterCard.classList.remove("d-none")
})

