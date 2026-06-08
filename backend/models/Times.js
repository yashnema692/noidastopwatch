const mongoose = require ("mongoose");
const timeSchema = new mongoose.Schema(
    {
        time:{
            type: Number,
            required: true,
        },
    },
    {
        timestamps: true,
    }
);
module.exports = mongoose.model ("Time", timeSchema);