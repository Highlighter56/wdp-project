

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
		SELECT u.UserName, r.rating, r.comment
		FROM Users AS u JOIN reviews AS r
		ON u.UserID = r.UserID;
	`

	// let sql= `select * from reviews;`

	return await con.query(sql)
}

/**
 * Get Review
 */
async function getReview(review) {
	let sql = `
		SELECT * FROM reviews WHERE 
		UserID=? and
		rating=? and
		comment=?;
	`
	// console.log("===")
	// console.log(review.UserID)
	// console.log(review.rating)
	// console.log(review.comment)
	// console.log("===")
	
	let greview = await con.query(
		sql, 
		[
			review.UserID, 
			review.rating,
			review.comment
		]
	);
	
	// console.log(greview)
	// console.log(greview[0])

	return greview[0]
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
	/**
	 * Its ok if reviews are the same as other reviews, so
	 * dont need to check for uniquness. Eventualy add check
	 * for profanity
	 */
	if(!isClean(review)) 
		throw Error("Review must use Clean Language.")

	let sql = `
		INSERT INTO reviews(UserID, rating, comment)
		VALUES(?, ?, ?);
	`

	await con.query(
		sql, 
		[
			review.UserID, 
			review.rating,
			review.comment
		]
	)

	console.log("--Inserted Review--")
	return getReview(review)
}

// Needed to allow other fiels to access the method
module.exports = {getAllReviews, write}