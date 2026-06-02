const errorHandler = (err, req, res, next) => {
    if (res.headersSent) {
        return next(err)
    }

    const statusCode = res.statusCode >= 400 ? res.statusCode : 500

    res.status(statusCode).json({
        msg: err.message,
        stack: process.env.NODE_ENV === "production" ? null : err.stack
    })
}

module.exports = {errorHandler}