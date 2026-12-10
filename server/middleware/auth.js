const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {

    const token = req.header("x-auth-token");

    if (!token) {

        return res.status(401).json({

            success: false,

            message: "Brak tokenu autoryzacji."

        });

    }

    try {

        const decoded = jwt.verify(

            token,

            process.env.JWTPRIVATEKEY

        );

        req.user = decoded;

        next();

    }

    catch (err) {

        res.status(401).json({

            success: false,

            message: "Nieprawidłowy token."

        });

    }

};