module.exports = function activityValidation(req, res, next) {
  const { title, date, location } = req.body;

  if (!title || !date || !location) {
    return res.status(400).json({ message: "Data kegiatan tidak lengkap" });
  }
  next();
};
