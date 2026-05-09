const mongoose = require("mongoose");

const searchHistorySchema = new mongoose.Schema({
  pincode: { type: String, required: true },
  areas: [{ type: String }],
  district: { type: String },
  state: { type: String },
  searchedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("SearchHistory", searchHistorySchema);
