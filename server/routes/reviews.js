
const express = require('express');
const Review = require('../models/reviews.js');
const router = express.Router();

/**
 * --- Get All Reviews ---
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

// --- Write/Leave a Review ---

// --- 




module.exports = router;