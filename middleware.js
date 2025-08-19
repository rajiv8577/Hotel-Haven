const isLoggedIn = (req, res, next) => {
    if(!req.isAuthenticated()){
        req.flash("error", "You must logged in before making any changes.");
        res.redirect("/login")
    }
    next(); 
}

module.exports = isLoggedIn;