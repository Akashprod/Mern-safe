const { default: mongoose } = require("mongoose");

const goldSchema = mongoose.Schema({
  name: {
    type: String,
    default: "Gold",
  },
  price: {
    type: Number,
  },
});

const GoldModel = mongoose.model("goldRate", goldSchema);

module.exports = { GoldModel };
