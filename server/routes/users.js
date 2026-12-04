
// require is how you import in js
const express = require('express');
const User = require('../models/users.js');
const router = express.Router();

router.get('/getAllUsers', async (req, res) => {
	try {
		const users = await User.getAllUsers();
		res.send(users);
	} catch (err) {
		res.status(401).send({message: err.message});
	}
});

// Register
router.post('/register', async (req, res) => {
	try {
		const user = await User.register(req.body)
		res.send({...user, password: undefined})
	} catch(err) {
		res.status(401).send({message: err.message})
	}
})

// Login
router.post('/login', async (req, res) => {
	try {
		const user = await User.login(req.body)
		res.send({...user, password: undefined})
	} catch(err) {
		res.status(401).send({message: err.message})
	}
})


module.exports = router;