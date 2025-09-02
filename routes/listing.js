const express = require("express")
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js")
const Listing = require("../models/listing.js");
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controller/listing.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js");
const upload = multer({ storage })

// Router.routes
router.route("/")
    // Index Route
    .get(wrapAsync(listingController.index))
    // Post Route
    // .post(isLoggedIn, validateListing, wrapAsync(listingController.createListing));
    .post(upload.single('listing[image]'), (req, res) => {
        res.send(req.file);
    })

// New Route
router.get("/new", isLoggedIn, listingController.renderNewForm);

router.route("/:id")
    // Show Route
    .get(wrapAsync(listingController.showListing))
    // Update Route
    .put(isLoggedIn, isOwner, validateListing, wrapAsync(listingController.updateListing))
    // Delete Route
    .delete(isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));

// Edit Route
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.editListing))

module.exports = router;