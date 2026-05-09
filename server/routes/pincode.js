const express = require("express");
const axios = require("axios");
const SearchHistory = require("../models/SearchHistory");

const router = express.Router();

router.get("/:code", async (req, res) => {
  const { code } = req.params;

  if (!/^\d{6}$/.test(code)) {
    return res.status(400).json({ error: "Invalid pincode. Must be 6 digits." });
  }

  try {
    const response = await axios.get(
      `https://api.postalpincode.in/pincode/${code}`
    );

    const data = response.data[0];

    if (data.Status === "Error" || !data.PostOffice || data.PostOffice.length === 0) {
      return res.status(404).json({ error: "Pincode not found." });
    }

    const postOffices = data.PostOffice;
    const state = postOffices[0].State;
    const district = postOffices[0].District;

    if (state !== "Karnataka") {
      return res
        .status(400)
        .json({ error: "Only Bangalore (Karnataka) pincodes are supported." });
    }

    const areas = postOffices.map((po) => ({
      name: po.Name,
      branchType: po.BranchType,
      deliveryStatus: po.DeliveryStatus,
      division: po.Division,
      region: po.Region,
      block: po.Block,
    }));

    await SearchHistory.findOneAndUpdate(
      { pincode: code },
      {
        pincode: code,
        areas: areas.map((a) => a.name),
        district,
        state,
        searchedAt: new Date(),
      },
      { upsert: true, new: true }
    );

    return res.json({ pincode: code, district, state, areas });
  } catch (err) {
    console.error(err.message);
    return res.status(500).json({ error: "Server error. Try again." });
  }
});

router.get("/history/all", async (req, res) => {
  try {
    const history = await SearchHistory.find()
      .sort({ searchedAt: -1 })
      .limit(10);
    return res.json(history);
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch history." });
  }
});

router.delete("/history/:id", async (req, res) => {
  try {
    await SearchHistory.findByIdAndDelete(req.params.id);
    return res.json({ message: "Deleted." });
  } catch (err) {
    return res.status(500).json({ error: "Failed to delete." });
  }
});

module.exports = router;
