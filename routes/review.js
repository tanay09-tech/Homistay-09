const express = require("express");
const router = express.Router({mergeParams: true});
const wrapAsync = require("../utils/wrapAsync");
const Review = require("../models/reviews.js");
const Listing = require("../models/listing.js");

const { validateReview,isLoggedIn, isReviewAuthor } = require("../middleware.js");

const reviewController = require("../controllers/review.js");


// Reviews
// Post Route

router.post("/",isLoggedIn,validateReview,reviewController.postReview);

// Delete review route
router.delete(
  "/:reviewId",
  isLoggedIn,
  isReviewAuthor,reviewController.destroyReview
  
);

module.exports = router;