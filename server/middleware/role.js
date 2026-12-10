const role = (...allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                message: "Brak autoryzacji."
            });
        }
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Nie masz uprawnień do tej funkcji."
            });
        }
        next();
    };
};
module.exports = role;

