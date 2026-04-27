const Listing = require("./models/listing");
const { listingSchema,reviewSchema } = require("./schema.js");
const Review = require("./models/reviews");
module.exports.isLoggedIn = (req,res,next) => {
     if(!req.isAuthenticated()){
     req.session.redirectUrl = req.originalUrl;
    req.flash("error", "you must be logged in to create listings!");
     return res.redirect("/login");
  }
   next();
};

module.exports.savedRedirectUrl = (req,res,next) =>{
   if(req.session.redirectUrl){
      res.locals.redirectUrl = req.session.redirectUrl;
   }
   next();
};

module.exports.isOwner = async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);

    if (!listing.owner._id.equals(res.locals.currUser._id)) {
        req.flash("error", "You don't have permission to edit");
        return res.redirect(`/listings/${id}`);
    }

    next(); // ✅ VERY IMPORTANT
};

module.exports. validateListing = (req, res, next) => {
  const { error } = listingSchema.validate(req.body);
  if (error) {
    throw new Error(error.details[0].message);
  }
  next();
};

module.exports.  validateReview = (req, res, next) => {
    req.body.review.rating = Number(req.body.review.rating); // 🔥 fix

    const { error } = reviewSchema.validate(req.body);
    if (error) {
        throw new Error(error.details[0].message);
    }
    next();
};

module.exports.isReviewAuthor = async (req, res, next) => {
    let { id, reviewId } = req.params;

    let review = await Review.findById(reviewId);

    if (!review) {
        req.flash("error", "Review not found");
        return res.redirect(`/listings/${id}`);
    }

    if (!res.locals.currUser) {
        req.flash("error", "You must be logged in");
        return res.redirect("/login");
    }

    if (!review.author.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the author of this review");
        return res.redirect(`/listings/${id}`);
    }

    next();
};