const express = require ("express");
const router = express.Router();

const {
    saveTime,
    getAllTimes,
} = require("../controllers/timeController");

router.post ("/save-time", saveTime);
router.get ("/times", getAllTimes);

module.exports = router;
