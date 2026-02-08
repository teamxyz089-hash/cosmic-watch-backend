const validateWishlist = (req, res, next) => {
    const { asteroid } = req.body;
    if (!asteroid || (!asteroid.id && !asteroid.neo_reference_id)) {
        return res.status(400).json({ message: "Invalid asteroid data: ID is required" });
    }
    next();
};

module.exports = { validateWishlist };
