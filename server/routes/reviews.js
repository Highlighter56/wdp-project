
const express = require('express');
const Review = require('../models/reviews.js');
const router = express.Router();

/**
 * READ
 * Get All Reviews
 * select u.UserName, r.rating, r.comment from Users as u join reviews as r on u.UserID = r.UserID;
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
		res.status(201).json(review)
	} catch(err) {
		res.status(400).json({message: err.message})
	}
})

router.get('/:ReviewID', async (req, res) => {
	try {
		const review = await Review.getReviewByID(req.params.ReviewID)
		if (!review) {
			return res.status(404).json({message: "Review not found."})
		}
		res.json(review)
	} catch(err) {
		res.status(400).json({message: err.message})
	}
})

router.put('/:ReviewID', async (req, res) => {
	try {
		const review = await Review.updateReview(req.params.ReviewID, req.body)
		res.json(review)
	} catch(err) {
		const status = err.message === "Review not found." ? 404 :
			err.message === "You can only edit your own reviews." ? 403 : 400
		res.status(status).json({message: err.message})
	}
})

router.delete('/:ReviewID', async (req, res) => {
	try {
		await Review.deleteReview(req.params.ReviewID, req.body.UserID)
		res.json({message: "Review deleted."})
	} catch(err) {
		res.status(400).json({message: err.message})
	}
})


module.exports = router;