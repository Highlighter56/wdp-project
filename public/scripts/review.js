
import { fetchData, getCurrentUser } from "./main.js";


let reviewForm = document.getElementById("reviewForm");
let reviewMessage = document.getElementById("reviewMessage");

if (reviewForm) reviewForm.addEventListener("submit", leaveReview);

async function leaveReview(e) {
	// Prevent the page from reloading
	e.preventDefault();
	reviewMessage.textContent = "";

	// If not logged in
	const currentUser = getCurrentUser()
	if (!currentUser || !currentUser.UserID) {
		reviewMessage.textContent = "Log in before leaving a Review"
		return
	}

	// Get Form Submissions
	const selectedStar = document.querySelector(
		'input[name="starReview"]:checked'
	)
	const comment = document.getElementById("review").value

	// Forces a full Review
	if(!selectedStar || !comment) {
		reviewMessage.textContent = "Must enter a Rating and a Comment"
		return
	}

	const review = {
		UserID: currentUser.UserID,
		rating: Number(selectedStar.value),
		comment
	}

	try {
		await fetchData(
			"/reviews/write",
			review,
			"POST"
		)
		reviewForm.reset()
		reviewMessage.textContent = "Review Saved"
	} catch (err) {
		reviewMessage.textContent = err.message || "Could not save Review"
	}

}
