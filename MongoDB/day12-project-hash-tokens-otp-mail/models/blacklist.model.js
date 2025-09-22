const { default: mongoose } = require("mongoose");

const BlackListSchema = mongoose.Schema({
  token: {
    type: String,
    required: true,
  },
});

const BlackList = mongoose.model("BlackList",BlackListSchema);

module.exports = {BlackList};
