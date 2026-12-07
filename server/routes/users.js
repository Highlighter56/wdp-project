
// require is how you import in js
const express = require('express');
const User = require('../models/users.js');
const router = express.Router();

/**
 * READ
 * Get All Users
 */
router.get('/getAllUsers', async (req, res) => {
	try {
		const users = await User.getAllUsers();
		res.send(users);
	} catch (err) {
		res.status(401).send({message: err.message});
	}
});

/**
 * CREATE
 * Register a new User
 */
router.post('/register', async (req, res) => {
	try {
		const user = await User.register(req.body)
		res.send({...user, password: undefined})
	} catch(err) {
		res.status(401).send({message: err.message})
	}
})

/**
 * READ
 * Login as User
 */
router.post('/login', async (req, res) => {
	try {
		const user = await User.login(req.body)
		res.send({...user, password: undefined})
	} catch(err) {
		res.status(401).send({message: err.message})
	}
})

/**
 * UPDATE
 * Update User Information
 */
router.post('/profile', async (req, res) => {
	try {
		const user = await User.updateProfile(req.body)
		res.send({...user, password: undefined})
	} catch(err) {
		res.status(401).send({message: err.message})
	}
})

/**
 * DELETE
 * Delete User
 */
router.delete('/profile', async (req, res) => {
	try {
		await User.deleteProfile(req.body.userID)
		res.json({message: "Profile Deleted"})
	} catch(err) {
		res.status(401).send({message: err.message})
	}
})


module.exports = router;