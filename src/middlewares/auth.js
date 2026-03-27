import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
  const authToken = req.headers.authorization;

  if (!authToken) {
    return res.status(401).json("Token not provided");
  }

  const token = authToken.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    req.userName = decoded.name;
    req.userEmail = decoded.email;
    return next();
  } catch (error) {
    return res.status(403).json("Token not authorized");
  }
};

export default authMiddleware;
