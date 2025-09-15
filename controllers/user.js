 const userStatus = (req, res) => {
  res.status(200).json({ message: "User route works!" });
};


module.exports = { userStatus };