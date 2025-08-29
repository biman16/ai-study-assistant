import jwt from "jsonwebtoken";

// Middleware to verify JWT token
const authMiddleware = (req, res, next) => {
  try {
    // 1️⃣ Get token from headers
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1]; // "Bearer <token>"

    //console.log("SECRET USED FOR VERIFYING:", process.env.JWT_SECRET);

    // 2️⃣ Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3️⃣ Attach user info to request object
    req.user = decoded; // req.user = { userId, email }

    next(); // allow access to route
  } catch (err) {
    console.error(err);
    res.status(401).json({ message: "Invalid token" });
  }
};

export default authMiddleware;
