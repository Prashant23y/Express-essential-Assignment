module.exports = function allowedRoles(...roles) {
  return (req, res, next) => {
    const userRole = req.headers["x-role"];
    if (!userRole || !roles.includes(userRole.toLowerCase())) {
      return res.status(403).json({ error: "Unauthorized: insufficient role" });
    }
    next();
  };
};
