const express = require("express")
const router = express.Router({mergeParams: true});
const ExpressError = require("../utils/ExpressError.js");
const wrapAsync = require("../utils/wrapAsync.js")
const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js")
const {validateReview, isLoggedIn, isAuthor} = require("../middleware.js")



// Review
router.post("/", isLoggedIn, validateReview, wrapAsync(async(req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review)
    let {id} = req.params;
    newReview.author = req.user._id;
    listing.review.push(newReview);

    await newReview.save();
    // console.log(newReview);
    await listing.save();
    req.flash("success", "Review added successfully!")

    console.log("Comment saved!")
    res.redirect(`/listings/${id}`)
}))

// Delete Review Route
router.delete("/:reviewId",isLoggedIn, isAuthor, wrapAsync(async (req, res) => {
    let {id, reviewId} = req.params;
    await Listing.findByIdAndUpdate(id, {$pull: {review: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("error", "Review deleted successfully!")

    res.redirect(`/listings/${id}`);
}))

module.exports = router;