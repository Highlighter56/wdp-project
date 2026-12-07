// console.log("User!")
import {fetchData, setCurrentUser, getCurrentUser, removeCurrentUser} from "./main.js"


const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const deleteProfileButton = document.getElementById("deleteProfileButton")

if (loginForm) loginForm.addEventListener("submit", login);
if (registerForm) registerForm.addEventListener("submit", register);
if (deleteProfileButton) deleteProfileButton.addEventListener("click", deleteProfile)


// Same thing but as an Arrow Function
function login(e) {
	/**
	 * The default behavior of a form is to 
	 * refresh the page (which would prevent the 
	 * info from being submitted. This stops it)
	 */
	e.preventDefault()

	let user = {
		username: document.getElementById("username").value,
		password: document.getElementById("pswd").value
	}

	console.log(`Login User: ${user}`)

	fetchData('/users/login', user, "POST")
	.then(data => {
		// If there is no (error) message, redirect the user to index.html
		if(!data.message) {
			setCurrentUser(data)
			window.location.href = "index.html"
		}
	})
	.catch(err => {
		// *** Which error display works for my code?
		// Professors Error Display
		let errorSection = document.querySelector('#loginForm #error')
		errorSection.innerText=err.message

		// My Error Display
		// let errorMessage = "Username or Password is Incorrect"
		// let p = document.getElementById("error")
		// p.innerText = errorMessage
	})
}


function register(e){

	// Prevent Reloading of Page
	e.preventDefault()

	let user = {
		username: document.getElementById("username").value,
		email: document.getElementById("email").value,
		password: document.getElementById("pswd").value
	}

	fetchData('/users/register', user, "POST")
	.then(data => {
		if(!data.message) {
			setCurrentUser(data)
			window.location.href = "index.html"
		}
	})
	.catch(err => {
		// Professors Error Display Code
		let errorSection = document.querySelector("#registerForm #error")
		errorSection.innerText=err.message

		// My Error Display Code
		// let errorMessage = "Enter more Complex Password"
		// let p = document.getElementById("error")
		// p.innerText = errorMessage
	})
}


async function deleteProfile(){

	const cuser = getCurrentUser()
	const errorSection = document.getElementById("deleteProfileButtonError")

	errorSection.textContent = ""

	// If the user is not logged in, dont allow deletion of profile
	if (!cuser || !cuser.UserID) {
		errorSection.textContent = "You must be logged in to delete a Profile."
		return
	}

	// Confirm with user before deletion
	if (!window.confirm("Are you sure you want to delete your profile?")) {
		return
	}

	try {
		await fetchData("/users/profile", {userID: cuser.UserID}, "DELETE")

		removeCurrentUser()
		window.location.href = "index.html"
	} catch(err) {
		errorSection.textContent = err.message || "Could not Delete Profile."
	}
} 