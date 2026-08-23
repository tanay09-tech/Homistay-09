const express = require("express");
const router = express.Router();

const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const wrapAsync = require("../utils/wrapAsync");

const multer = require('multer');

const {storage} = require("../cloudconfig.js");

const upload = multer({storage});



// INDEX + CREATE
router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    validateListing,
    upload.single("listing[image]"),
    wrapAsync(listingController.createListing)
  );
// NEW
router.get("/new", isLoggedIn, listingController.renderNewForm);

// MY LISTINGS

router.get("/my-listings", isLoggedIn, wrapAsync(listingController.myListings));

// SHOW + UPDATE + DELETE
router
  .route("/:id")
  .get(listingController.showListing)
  .put(isLoggedIn, isOwner, upload.single("listing[image]"), validateListing, listingController.updateListing)
  .delete(isLoggedIn, isOwner, listingController.destroyListing);

// EDIT
router.get("/:id/edit", isLoggedIn, isOwner, listingController.editListing);

module.exports = router;