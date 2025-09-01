const Review = require("../models/reviews")
const Listing = require("../models/listing")

module.exports.createReview = async(req, res) => {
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
}

module.exports.deleteReview = async (req, res) => {
    let {id, reviewId} = req.params;
    await Listing.findByIdAndUpdate(id, {$pull: {review: reviewId}});
    await Review.findByIdAndDelete(reviewId);
    req.flash("error", "Review deleted successfully!")

    res.redirect(`/listings/${id}`);
}