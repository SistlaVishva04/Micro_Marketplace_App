const User = require("../models/User");

exports.getMe = async (req, res) => {
  const user = await User.findById(req.user._id)
    .select("-password")
    .populate("favorites");

  res.json(user);
};