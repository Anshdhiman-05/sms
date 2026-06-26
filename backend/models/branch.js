const mongoose = require("mongoose");

const branchSchema = new mongoose.Schema({
  name: String,
  courseId: String
});

module.exports = mongoose.model("Branch", branchSchema);