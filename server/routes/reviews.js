
const express = require('express');
const Review = require('../models/reviews.js');
const router = express.Router();

/**
 * READ
 * Get All Reviews
 * select u.username, r.rating, r.comment from users as u join reviews as r on u.userid = r.userid;
 */
router.get('/getAllReviews', async (req, res) => {
	try {
		const reviews = await Review.getAllReviews();
		res.send(reviews);
	} catch (err) {
		res.status(401).send({message: err.message});
	}
});

/**
 * CREATE
 * Write/Leave a Review
 */
router.post('/write', async (req, res) => {
	try {
		const review = await Review.write(req.body)
		// *** May want to change this so it includes the username instead of the userid
		res.send(review)
	} catch(err) {
		res.status(401).send({message: err.message})
	}
})



module.exports = router;