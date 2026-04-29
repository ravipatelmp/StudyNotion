const mongoose = require("mongoose");
require("dotenv").config();

exports.connect = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("DB connection Done");
    } catch (error) {
        console.log("DB connection Failed");
        console.error(error);
        process.exit(1);
    }
};