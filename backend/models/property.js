const mongoose = require("mongoose");

const PropertySchema = new mongoose.Schema({

name:String,
location:String,
price:Number,
image:String

});

module.exports = mongoose.model("Property",PropertySchema);