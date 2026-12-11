const submitButton = document.querySelector(".submit-btn")
const ratingContainer = document.querySelector(".container")
const thankyouContainer = document.querySelector(".container-2");
const buttonContainer = document.querySelector(".button-container");
const selectedRating = document.querySelector(".selected-rating");
const errorDisplay = document.querySelector(".error-message");


let rating = 0;

buttonContainer.addEventListener("click", (e) => {
	// Find the exact button that was clicked
	const clickedBtn = e.target.closest("button");

	if (!clickedBtn) return; // if not clicked on button 

	buttonContainer.querySelectorAll("button").forEach((btn) => {
		btn.classList.remove("active");
		btn.setAttribute("aria-pressed", "false"); // remove the active state from other buttons
	});



	clickedBtn.classList.add("active")
	clickedBtn.setAttribute("aria-pressed", "true");
	//reading the content of button like 1 2 3 4 or 5
	errorDisplay.style.display = "none";
	rating = clickedBtn.textContent.trim();
});




submitButton.addEventListener("click", changePage);

function changePage(e) {
	e.preventDefault();
	if (rating !== 0) {
		selectedRating.textContent = rating;
		ratingContainer.style.display = "none";
		thankyouContainer.style.display = "flex";
	}
	else {
		errorDisplay.style.display = "block";
	}
}

