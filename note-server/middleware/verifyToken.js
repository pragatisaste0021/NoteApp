const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {

    try{

        const authHeader = req.headers.authorization;

        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                message: "Access denied. No Token"
            });
        }

        // Extract token from Authentication header

        const token = authHeader.split(" ")[1];

        // Verify the token using JWT SECRET KEY and attach user info to request
        const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

        req.user = decoded;

        next();
    }
    catch(error){
        console.log(error.message);
        return res.status(401).json({
            message: "Invalid or Expired Token"
        })
    }
}

module.exports = verifyToken