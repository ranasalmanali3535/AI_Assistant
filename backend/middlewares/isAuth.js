
import jwt from 'jsonwebtoken'

const isAuth = async (req, res, next) => {
    try {
        const token = req.cookies?.token
        console.log("Cookies:", req.cookies)
console.log("Token:", token)

        if (!token) {
            return res.status(401).json({
                message: "User is not authenticated."
            })
        }

        const verifyToken = jwt.verify(token, process.env.JWT_SECRET)

        req.userId = verifyToken.userId

        next()

    } catch (error) {
        console.log("Auth Middleware Error:", error)

        return res.status(401).json({
            message: "Invalid or expired token."
        })
    }
}

export { isAuth }
