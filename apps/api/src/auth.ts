import jwt from "jsonwebtoken";
const dotenv = require('dotenv');
dotenv.config();

export const verifyToken = (req: any, res: any, next: any) => {
  const header = req.headers.authorization;

  if (!header) {
    return res.status(401).json({ error: "Token faltante" });
  }

  const token = header.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET ?? '');
    req.user = decoded; // Info del usuario
    next();
  } catch (err) {
    return res.status(401).json({ error: "Token inválido" });
  }
};
