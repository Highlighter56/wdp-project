

const deleteProfileButton = document.getElementById("deleteProfileButton");
if(deleteProfileButton) {
	deleteProfileButton.addEventListener("click", () => {
		console.log("User Deleted")
		deleteProfile();
		window.location.href = "index.html"
	})
}


const userInfo = document.getElementById("DisplayUserInfo");
if(userInfo) {
	const user = getCurrentUser()
	userInfo.innerText = `
		Current Username: ${user.UserName}
		Current Email: ${user.Email}
	`
}



// Changes the Nav Bar on all pages
const nav = document.querySelector('nav');
// If there is a User Logged In
if(getCurrentUser()) {
	nav.innerHTML = `
		<nav>
			<!-- <h2>Nav Bar</h2> -->
			<ul>
				<li><a href="#index.htlm">Home</a></li>
				<li><a href="profile.html">Profile</a></li>
				<li><button id="logoutButton" type="button">Log Out</button></li>
				<li><a href="comments.html">Comments</a></li>
			</ul>
		</nav>
	`
	// If there is an element that has the id displayUserName (if were on the home page)
	const displayUser = document.getElementById("displayUserName")
	if(displayUser) {
		displayUser.innerText = `
			Current User: ${getCurrentUser().UserName}
		`
	}


// If there is No user logged in
} else {
	nav.innerHTML = `
		<nav>
			<!-- <h2>Nav Bar</h2> -->
			<ul>
				<li><a href="index.htlm">Home</a></li>
				<li><a href="register.html">Register</a></li>
				<li><a href="login.html">Login</a></li>
				<li><a href="comments.html">Comments</a></li>
			</ul>
		</nav>
	`
}




const logoutButton = document.getElementById("logoutButton");
if(logoutButton) {
	logoutButton.addEventListener("click", () => {
		console.log("Logout Button Pressed")
		removeCurrentUser();
		window.location.href = "index.html"
	})
}


// === User Related Methods to Export ===
// fetchData
async function fetchData(route = '', data = {}, methodType) {
	const response = await fetch(`http://localhost:3000${route}`, {
		method: methodType, // *POST, PUT, DELETE, ect...
		headers: {
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(data)
	});
	if(response.ok) {
		return await response.json();
	} else {
		throw await response.json();
	}
}

// Will set a key value pair to the local stroage in the broweser
function setCurrentUser(user) {
	// 					   key		   value
	localStorage.setItem('user', JSON.stringify(user));
}

// Get the Current User
function getCurrentUser() {
	let user = JSON.parse(localStorage.getItem('user'));
	console.log(user)
	return user
}

// Logout the User / remove them from the local in browser stroage
function removeCurrentUser() {
	localStorage.removeItem('user');
	console.log("Remvoe User")
}

export {fetchData, setCurrentUser, getCurrentUser, removeCurrentUser}