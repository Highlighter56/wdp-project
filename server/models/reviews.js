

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
		CONSTRAINT fk_reviews_userid FOREIGN KEY (UserID) REFERENCES users (UserID),
		CONSTRAINT reviews_rating_enum CHECK ((rating between 1 and 5))
		)
	`

	await con.query(sql)
}
createTable();



// ==== Proper Function Using the Database ====
async function getAllReviews() {
	let sql = `
		SELECT u.username, r.rating, r.comment 
		FROM users AS u JOIN reviews AS r 
		ON u.userid = r.userid;
	`

	// let sql= `select * from reviews;`

	return await con.query(sql)
}



// // ==== Temp ====
// const reviews = [
// 	{
// 		rating: 5,
// 		comment: "Great Game!"
// 	},
// 	{
// 		rating: 4,
// 		comment: "So Fun!"
// 	},
// 	{
// 		rating: 3,
// 		comment: "Cool!"
// 	}
// ]

// function getAllReviews() {
// 	return reviews;
// }

// Needed to allow other fiels to access the method
module.exports = {getAllReviews}