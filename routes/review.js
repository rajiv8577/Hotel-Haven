const express = require("express")
const router = express.Router({mergeParams: true});
const ExpressError = require("../utils/ExpressError.js");
const wrapAsync = require("../utils/wrapAsync.js")
const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js")
const {validateReview, isLoggedIn, isAuthor} = require("../middleware.js")
const reviewController = require("../controller/review.js")



// Review
router.post("/", isLoggedIn, validateReview, wrapAsync(reviewController.createReview))

// Delete Review Route
router.delete("/:reviewId",isLoggedIn, isAuthor, wrapAsync(reviewController.deleteReview))

module.exports = router;