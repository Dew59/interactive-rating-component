const ratingButtons = document.querySelectorAll(".rating-btn");
console.log(ratingButtons);

const submitButton = document.getElementById("submit-btn");
console.log(submitButton);

const ratingCard = document.getElementById("rating-card");
console.log(ratingCard);

const thankYouCard = document.getElementById("thank-you-card");
console.log(thankYouCard);

const selectedRatingText = document.getElementById("selected-rating");
console.log(selectedRatingText);

const errorMessage = document.getElementById("error-message");
console.log(errorMessage);

let selectedRating = 0;

ratingButtons.forEach((button) => {

  button.addEventListener("click", () => {

    selectedRating = Number(button.dataset.rating);

    ratingButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    errorMessage.textContent = "";

  });

});

submitButton.addEventListener("click", () => {

  if (selectedRating === 0) {
    errorMessage.textContent = "Please select a rating first.";
    return;
  }

  selectedRatingText.textContent = `You selected ${selectedRating} out of 5`;

  ratingCard.classList.add("hidden");

  thankYouCard.classList.remove("hidden");

});