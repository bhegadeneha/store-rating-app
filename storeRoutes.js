const express = require("express");

const router = express.Router();

const {
  getStores
} = require("../controllers/storeController");


// GET ALL STORES

router.get("/", getStores);


module.exports = router;

