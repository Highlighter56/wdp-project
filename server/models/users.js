

const con = require("./db_connect.js")
const bcrypt = require("bcrypt")


// This is not needed, jsut so if someone who doesnt have the database set up runs the code, it will create the tables for them
async function createTable() {
	let sql = `
		CREATE TABLE IF NOT EXISTS Users (
		UserID INT AUTO_INCREMENT PRIMARY KEY,
		UserName VARCHAR(255) NOT NULL,
		Email VarChar(255) NOT NULL,
		Password VarChar(255) NOT NULL
		);
	`

	await con.query(sql)
}
createTable();

// let cuser = {
// 	UserName: "Highlighter",
// 	Email: "patrick56hughes@gmail.com",
// 	Password: "password123"
// }
// console.log(await userExists(cuser))

async function getAllUsers() {
	let sql = "SELECT * FROM Users";

	return await con.query(sql);
}

// Checks if a User Exists
async function userExists(user) {
	let sql = `
		SELECT * FROM Users
		WHERE UserName=? OR
		Email=?;
	`

	const userName = user.UserName || user.Email
	const email = user.Email || user.UserName
	let cuser = await con.query(sql, [userName, email]);

	return cuser[0]
}

// Checks if a User Exists
async function userExistsID(userID) {
	let sql = `
		SELECT * FROM Users
		WHERE UserID=?;
	`
	
	let cuser = await con.query(sql, [userID]);

	return cuser[0]
}

/**
 * ---CREATE---
 * Register a new User
 */
async function register(user) {
	// Check to see if Username is Already in Use
	let cuser = await userExists(user)
	if(cuser != undefined) throw Error("Username or Email already in use!")
		
		// Hashing the password with 10 rounds
		let hashedPassword = await bcrypt.hash(user.Password, 10)
		
		let sql = `
		INSERT INTO Users(UserName, Email, Password)
		VALUES(?, ?, ?);
	`

	// Inserting doesnt return anything, so we dont need await here
	await con.query(sql, [user.UserName, user.Email, hashedPassword])
	
	/**
	 * Reason for Calling UserExists Again:
	 * Now that you have inserted the the new user into the table
	 * calling user exists allows you to fetch the user object
	 * including hashed password and userid from the database, then
	 * return it for future use
	 */
	cuser = await userExists(user)
	// console.log(cuser)
	return cuser
}

/**
 * ---READ---
 * Login
 * This wil only work with rows that have hashed passwords becuase of bcrypt.compare 
 * If you dont remember any, register a new one and then test
 */
async function login(user) {

	let cuser = await userExists(user)

	if(cuser == undefined) throw Error("Username or Email not in use!")

	// Compare the submitted password with the stored hash.
	let match = await bcrypt.compare(user.Password, cuser.Password)

	// In the real world you dont want to let them know what is wrong, but for learning purposes
	if (!match) throw Error("Password incorrect!")

	return cuser
}



/**
 * UPDATE
 * Update User Information
 */
async function updateProfile(userID, currentPassword, updatedUser) {

	const id = Number(userID)
	if (!Number.isInteger(id) || id <= 0) throw Error("Invalid user ID.")

	let cuser = await userExistsID(id)
	if(cuser == undefined) throw Error("User not found.")

	let match = await bcrypt.compare(currentPassword, cuser.Password)

	if (!match) throw Error("Incorrect Password!")

	// Parse Form Information / assign to vars
	// Username
	if(updatedUser.UserName != "") {
		let sql = "update Users set UserName=? where UserID=?;"
		await con.query(sql, [updatedUser.UserName, id])
	}
	// Email
	if(updatedUser.Email != "") {
		let sql = "update Users set Email=? where UserID=?;"
		await con.query(sql, [updatedUser.Email, id])
	}
	// Password
	if(updatedUser.Password != "") {
		let sql = "update Users set Password=? where UserID=?;"
		const hashedPassword = await bcrypt.hash(updatedUser.Password, 10)
		await con.query(sql, [hashedPassword, id])
	}

	cuser = await userExistsID(id)
	return cuser
}



/**
 * DELETE
 * Delete User
 */
async function deleteProfile(userID) {

	const id = Number(userID)
	if (!Number.isInteger(id) || id <= 0) throw Error("Invalid user ID.")


	let sql1 = "delete from stats where UserID=?;"
	let sql2 = "delete from reviews where UserID=?;"
	let sql3 = "delete from Users where UserID=?;"

	await con.query(sql1, [id])
	await con.query(sql2, [id])
	await con.query(sql3, [id])

	console.log("User Deleted")

}


// Needed to allow other fiels to access the method
module.exports = {getAllUsers, register, login, updateProfile, deleteProfile}