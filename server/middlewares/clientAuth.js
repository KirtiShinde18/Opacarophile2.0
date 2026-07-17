const jwt = require("jsonwebtoken");
const Client = require("../models/Client");

exports.clientAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ success: false, message: "Authorization denied: No token provided" });
    }

    const token = authHeader.split(" ")[1];
    
    if (!token) {
      return res.status(401).json({ success: false, message: "Authorization denied: Malformed token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_KEY);
    const client = await Client.findById(decoded._id).select("-password");

    if (!client) {
      return res.status(401).json({ success: false, message: "Authorization denied: Client not found" });
    }

    if (!client.isActive) {
      return res.status(403).json({ success: false, message: "Authorization denied: Client account is inactive" });
    }

    req.client = client;
    next();
  } catch (error) {
    console.error("Client Auth Middleware Error:", error);
    return res.status(401).json({ success: false, message: "Authorization denied: Invalid token" });
  }
};
