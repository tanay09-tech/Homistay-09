const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Import safely (handles both CommonJS and ESModule cases)
const passportLocalMongooseRaw = require("passport-local-mongoose");
const passportLocalMongoose =
  passportLocalMongooseRaw.default || passportLocalMongooseRaw;

const userSchema = new Schema({
  email: {
    type: String,
    required: true,
  },
});

// Apply plugin (this MUST be a function now)
userSchema.plugin(passportLocalMongoose);

module.exports = mongoose.model("User", userSchema);