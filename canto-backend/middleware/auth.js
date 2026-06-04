const auth = (req, res, next) => {
    // Momentan, permitem accesul direct, fără verificare strictă
    next(); 
};

module.exports = auth;