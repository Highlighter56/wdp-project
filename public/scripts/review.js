

let reviewForm = document.getElementById("reviewForm");

reviewForm.addEventListener("submit", leaveReview);

function leaveReview(e) {
	// Prevent the page from reloading
	e.preventDefault();

	// Grab the review text (just like before)
	let reviewText = document.getElementById("review").value;

	// Find whichever radio button is currently checked
	let selectedStar = document.querySelector('input[name="starReview"]:checked');

	// Safely extract the value (in case they didn't pick a star)
	let rating = selectedStar ? selectedStar.value : "No rating selected";

	// Create an object literal with the form data
	const review = {
		rating: rating,
		review: reviewText
	};

	console.log(review);
}
