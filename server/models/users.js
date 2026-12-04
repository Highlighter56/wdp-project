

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


// Create/Register Function
async function register(user) {
	// Check to see if Username is Already in Use
	let cuser = await userExists(user)
	if(cuser != undefined) throw Error("Username or Email already in use!")
		
		// Hashing the password with 10 rounds
		let hashedPassword = await bcrypt.hash(user.password, 10)
		
		let sql = `
		INSERT INTO Users(userName, email, password)
		VALUES(?, ?, ?);
	`

	// console.log("---Right before Inserting---")
	
	// Inserting doesnt return anything, so we dont need await here
	await con.query(sql, [user.username, user.email, hashedPassword])
	
	// console.log("User Registered")
	// console.log(user)
	// console.log("=============")
	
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

// Checks if a User Exists
async function userExists(user) {
	let sql = `
		SELECT * FROM users 
		WHERE username=? OR
		email=?;
	`
	

	let cuser = await con.query(sql, [user.username, user.email]);
	
	// console.log("=============")
	// console.log("==User Exists==")
	
	// console.log("---cuser---")
	// console.log(cuser)
	// console.log("---cuser[0]---")
	// console.log(cuser[0])

	// if(cuser.length == 0) {
	// 	console.log("False")
	// } else {
	// 	console.log("True")
	// }
	// console.log("-------------")


	return cuser[0]
}


/**
 * Login
 * This wil only work with rows that have hashed passwords becuase of bcrypt.compare 
 * If you dont remember any, register a new one and then test
 */
async function login(user) {

	// console.log("---Log In---")

	let cuser = await userExists(user)

	// console.log("---cuser---")
	// console.log(cuser)
	// if(cuser == undefined) {
	// 	console.log("Undefined")
	// }

	if(cuser == undefined) throw Error("Username or Email not in use!")

	// console.log("---Right Before Comparing Passwords---")
	// console.log("---user---")
	// console.log(user)
	// console.log("---cuser---")
	// console.log(cuser)

	// *** I dont knwo why user needs password and cuser needs Password - Def fix this later ***
	let match = await bcrypt.compare(user.password, cuser.Password)

	// In the real world you dont want to let them know what is wrong, but for learning purposes
	if (!match) throw Error("Password incorrect!")

	return cuser
}

async function getAllUsers() {
	let sql = "SELECT * FROM Users";

	return await con.query(sql);
}

// Needed to allow other fiels to access the method
module.exports = {getAllUsers, register, login}