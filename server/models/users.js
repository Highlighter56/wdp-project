

// ==== Proper Function Using the Database ====
// async function getAllUsers() {
// 	let sql = `
// 		SELECT * FROM Users;
// 	`

// 	return await confirm.query(sql)
// }

const con = require("./db_connect.js")



async function createTable() {
	let sql = `
		CREATE TABLE IF NOT EXISTS User (
		UserID INT AUTO_INCREMENT PRIMARY KEY,
		UserName VARCHAR(255) NOT NULL,
		Email VarChar(255) NOT NULL,
		Password VarChar(255) NOT NULL
		);
	`

	await con.query(sql)
}
// This is not needed, jsut so if someone who doesnt have the database set up runs the code, it will create the tables for them
createTable();


// ==== Temp ====
const users = [
	{
		username: "bobby",
		password: "badPassword"
	},
	{
		username: "charlie",
		password: "1234"
	},
	{
		username: "sam",
		password: "987"
	}
]

async function getAllUsers() {
	let sql = "SELECT * FROM Users";

	return await con.query(sql);
}

// Needed to allow other fiels to access the method
module.exports = {getAllUsers}