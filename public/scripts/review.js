import { fetchData, getCurrentUser } from "./main.js";

const reviewForm = document.getElementById("reviewForm");
const reviewMessage = document.getElementById("reviewMessage");
const reviewList = document.getElementById("review_list");
const reviewListMessage = document.getElementById("reviewListMessage");
const editReviewForm = document.getElementById("editReviewForm");
const editReviewCurrent = document.getElementById("editReviewCurrent");
const editReviewMessage = document.getElementById("editReviewMessage");

if (reviewForm) {
	reviewForm.addEventListener("submit", leaveReview);
}

if (reviewList) {
	loadReviews();
}

if (editReviewForm) {
	editReviewForm.addEventListener("submit", saveReviewChanges);
	loadReviewForEditing();
}

async function leaveReview(event) {
	event.preventDefault();
	reviewMessage.textContent = "";

	const currentUser = getCurrentUser();
	if (!currentUser || !currentUser.UserID) {
		reviewMessage.textContent = "Log in before leaving a review.";
		return;
	}

	const selectedStar = document.querySelector(
		'input[name="starReview"]:checked'
	);
	const comment = document.getElementById("review").value.trim();

	if (!selectedStar || !comment) {
		reviewMessage.textContent = "Enter a comment and choose a rating.";
		return;
	}

	try {
		await fetchData("/reviews/write", {
			UserID: currentUser.UserID,
			rating: Number(selectedStar.value),
			comment
		}, "POST");

		reviewForm.reset();
		reviewMessage.textContent = "Review saved.";
		await loadReviews();
	} catch (error) {
		reviewMessage.textContent = error.message || "Could not save review.";
	}
}

async function loadReviews() {
	reviewListMessage.textContent = "Loading reviews...";
	reviewList.replaceChildren();

	try {
		const reviews = await fetchData("/reviews/getAllReviews", null, "GET");
		if (reviews.length === 0) {
			reviewListMessage.textContent = "No reviews have been posted yet.";
			return;
		}

		reviewListMessage.textContent = "";
		const currentUser = getCurrentUser();

		for (const review of reviews) {
			reviewList.appendChild(createReviewElement(review, currentUser));
		}
	} catch (error) {
		reviewListMessage.textContent = error.message || "Could not load reviews.";
	}
}

function createReviewElement(review, currentUser) {
	const article = document.createElement("article");
	article.className = "user_review";

	const authorAndRating = document.createElement("div");
	authorAndRating.className = "ratting_and_name";
	authorAndRating.textContent = `${review.rating} / 5 stars | ${review.UserName}`;
	article.appendChild(authorAndRating);

	const actions = document.createElement("div");
	actions.className = "edit_delete";

	if (currentUser && Number(currentUser.UserID) === Number(review.UserID)) {
		const editButton = document.createElement("button");
		editButton.className = "editReviewButton";
		editButton.type = "button";
		editButton.textContent = "Edit";
		editButton.addEventListener("click", () => {
			window.location.href =
				`edit-review.html?ReviewID=${encodeURIComponent(review.ReviewID)}`;
		});

		const deleteButton = document.createElement("button");
		deleteButton.className = "deleteReviewButton";
		deleteButton.type = "button";
		deleteButton.textContent = "Delete";
		deleteButton.addEventListener("click", () => deleteReview(review));

		actions.append(editButton, document.createTextNode(" | "), deleteButton);
	}
	article.appendChild(actions);

	const comment = document.createElement("div");
	comment.className = "review_text";
	comment.textContent = review.comment;
	article.appendChild(comment);

	return article;
}

async function deleteReview(review) {
	if (!window.confirm("Are you sure you want to delete this review?")) {
		return;
	}

	const currentUser = getCurrentUser();
	if (!currentUser || !currentUser.UserID) {
		reviewListMessage.textContent = "Log in before deleting a review.";
		return;
	}

	try {
		await fetchData(
			`/reviews/${encodeURIComponent(review.ReviewID)}`,
			{UserID: currentUser.UserID},
			"DELETE"
		);
		reviewListMessage.textContent = "Review deleted.";
		await loadReviews();
	} catch (error) {
		reviewListMessage.textContent = error.message || "Could not delete review.";
	}
}

async function loadReviewForEditing() {
	editReviewForm.hidden = true;
	editReviewMessage.textContent = "";

	const currentUser = getCurrentUser();
	const reviewID = new URLSearchParams(window.location.search).get("ReviewID");
	if (!currentUser || !currentUser.UserID) {
		editReviewCurrent.textContent = "Log in to edit a review.";
		return;
	}
	if (!reviewID) {
		editReviewCurrent.textContent = "No review was selected.";
		return;
	}

	try {
		const review = await fetchData(
			`/reviews/${encodeURIComponent(reviewID)}`,
			null,
			"GET"
		);
		if (Number(review.UserID) !== Number(currentUser.UserID)) {
			editReviewCurrent.textContent = "You can only edit your own reviews.";
			return;
		}

		editReviewCurrent.textContent =
			`Current rating: ${review.rating} / 5. Current text: ${review.comment}`;
		editReviewForm.dataset.reviewId = review.ReviewID;
		editReviewForm.hidden = false;
	} catch (error) {
		editReviewCurrent.textContent = error.message || "Could not load this review.";
	}
}

async function saveReviewChanges(event) {
	event.preventDefault();
	editReviewMessage.textContent = "";

	const currentUser = getCurrentUser();
	if (!currentUser || !currentUser.UserID) {
		editReviewMessage.textContent = "Log in before editing a review.";
		return;
	}

	const selectedStar = document.querySelector(
		'input[name="editStarReview"]:checked'
	);
	const comment = document.getElementById("editReviewComment").value.trim();

	try {
		await fetchData(
			`/reviews/${encodeURIComponent(editReviewForm.dataset.reviewId)}`,
			{
				UserID: currentUser.UserID,
				rating: selectedStar ? Number(selectedStar.value) : null,
				comment
			},
			"PUT"
		);
		window.location.href = "comments.html";
	} catch (error) {
		editReviewMessage.textContent = error.message || "Could not update review.";
	}
}
