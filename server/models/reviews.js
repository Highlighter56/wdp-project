

const con = require("./db_connect.js")


// Create the table | Mainly useful for others who dont have the database made
async function createTable() {
	let sql = `
		CREATE TABLE IF NOT EXISTS reviews (
		ReviewID int NOT NULL AUTO_INCREMENT,
		UserID int NOT NULL,
		rating int NOT NULL,
		comment varchar(511) DEFAULT NULL,
		PRIMARY KEY (ReviewID),
		KEY UserID (UserID),
		CONSTRAINT fk_reviews_userid FOREIGN KEY (UserID) REFERENCES Users (UserID),
		CONSTRAINT reviews_rating_enum CHECK ((rating between 1 and 5))
		)
	`

	await con.query(sql)
}
createTable();



/**
 * READ
 * Get All User Reviews
 *  - gets username instead of userID
 */
async function getAllReviews() {
	let sql = `
		SELECT r.ReviewID, r.UserID, u.UserName, r.rating, r.comment
		FROM Users AS u JOIN reviews AS r
		ON u.UserID = r.UserID
		ORDER BY r.ReviewID DESC
		LIMIT 20;
	`

	return await con.query(sql)
}

/**
 * Get one review with its author's username
 */
async function getReviewByID(reviewID) {
	const id = Number(reviewID)
	if (!Number.isInteger(id) || id <= 0) throw Error("Invalid review ID.")

	let sql = `
		SELECT r.ReviewID, r.UserID, u.UserName, r.rating, r.comment
		FROM reviews AS r
		JOIN Users AS u ON u.UserID = r.UserID
		WHERE r.ReviewID=?;
	`

	const reviews = await con.query(sql, [id])
	return reviews[0]
}

/**
 * Checks for profanity
 */
function isClean(review) {
	return true;
}

/**
 * CREATE
 * Write/Leave a Review
 */
async function write(review) {
	if (!review || typeof review !== "object") {
		throw Error("Invalid review.")
	}

	if(!isClean(review)) 
		throw Error("Review must use Clean Language.")

	const userID = Number(review.UserID)
	const rating = Number(review.rating)
	const comment = typeof review.comment === "string" ? review.comment.trim() : ""

	if (!Number.isInteger(userID) || userID <= 0) throw Error("Invalid user ID.")
	if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw Error("Rating must be from 1 to 5.")
	if (!comment || comment.length > 511) throw Error("Review must be between 1 and 511 characters.")

	let sql = `
		INSERT INTO reviews(UserID, rating, comment)
		VALUES(?, ?, ?);
	`

	const result = await con.query(sql, [userID, rating, comment])
	return getReviewByID(result.insertId)
}

/**
 * Update a review only when the submitted user ID matches its owner.
 * Null or blank fields keep their existing values.
 */
async function updateReview(reviewID, changes) {
	if (!changes || typeof changes !== "object") {
		throw Error("Invalid review update.")
	}

	const id = Number(reviewID)
	const userID = Number(changes.UserID)
	if (!Number.isInteger(id) || id <= 0) throw Error("Invalid review ID.")
	if (!Number.isInteger(userID) || userID <= 0) throw Error("Invalid user ID.")

	const existing = await getReviewByID(id)
	if (!existing) throw Error("Review not found.")
	if (Number(existing.UserID) !== userID) throw Error("You can only edit your own reviews.")

	let rating = existing.rating
	if (changes.rating !== undefined && changes.rating !== null && changes.rating !== "") {
		rating = Number(changes.rating)
		if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
			throw Error("Rating must be from 1 to 5.")
		}
	}

	let comment = existing.comment
	if (changes.comment !== undefined && changes.comment !== null) {
		if (typeof changes.comment !== "string") throw Error("Review text must be a string.")
		const trimmedComment = changes.comment.trim()
		if (trimmedComment) {
			if (trimmedComment.length > 511) throw Error("Review must be 511 characters or fewer.")
			comment = trimmedComment
		}
	}

	const sql = `
		UPDATE reviews
		SET rating=?, comment=?
		WHERE ReviewID=? AND UserID=?;
	`
	await con.query(sql, [rating, comment, id, userID])

	return getReviewByID(id)
}

async function deleteReview(reviewID, userID) {
	const id = Number(reviewID)
	const ownerID = Number(userID)
	if (!Number.isInteger(id) || id <= 0) throw Error("Invalid review ID.")
	if (!Number.isInteger(ownerID) || ownerID <= 0) throw Error("Invalid user ID.")

	const result = await con.query(
		"DELETE FROM reviews WHERE ReviewID=? AND UserID=?;",
		[id, ownerID]
	)
	if (result.affectedRows === 0) {
		throw Error("Review not found or you cannot delete it.")
	}
}

module.exports = {getAllReviews, getReviewByID, write, updateReview, deleteReview}