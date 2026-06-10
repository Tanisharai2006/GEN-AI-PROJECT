const userModel = require("../models/user.model")
const blacklistTokenModel = require("../models/blacklist.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

/**
 * @name registerUserController
 * @desc Controller to handle user registration
 * @access Public
 */

async function registerUserController(req, res) {
    const { username, email, password } = req.body

    if (!username || !email || !password) {
        return res.status(400).json({ 
            message: "All fields are required" 
        })
    }

    const ifUserExists = await userModel.findOne({ 
        $or: [{ username }, { email }]
     })

    if (ifUserExists) {
        return res.status(400).json({ 
            message: "User already exists with this username and email" 
        })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await userModel.create ({
        username,
        email,
        password: hash
    })

    const token = jwt.sign(
        { id: user._id , username: user.username}, 
        process.env.JWT_SECRET, 
        { expiresIn: "1d" }
    )

    res.cookie("token", token)

    res.status(201).json({
        message: "User registered successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}

    /**
     * @name loginUserController
     * @desc Controller to handle user login
     * @access Public
     */

    async function loginUserController(req, res) {
        const { email, password } = req.body
        const user = await userModel.findOne({ email })

        if (!user) {
            return res.status(400).json({ 
                message: "Invalid email or password" 
            })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            return res.status(400).json({ 
                message: "Invalid email or password" 
            })
        }

        const token = jwt.sign(
            { id: user._id , username: user.username}, 
            process.env.JWT_SECRET, 
            { expiresIn: "1d" }
        )

        res.cookie("token", token)

        res.status(200).json({
            message: "User logged in successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        })
    }



/** * @name logoutUserController
 * @desc Controller to handle user logout
 * @access Public
 */
async function logoutUserController(req, res) {

    const token = req.cookies.token
    if (token) {
        await blacklistTokenModel.create({ token })
    }
    res.clearCookie("token")
    res.status(200).json({
        message: "User logged out successfully"
    })
}


/**@name getMeController
 * @desc Controller to get the currently logged in user's information
 * @access Private
 */


async function getMeController(req, res) {
    const user = await userModel.findById(req.user.id)

    res.status(200).json({
        message: "User information retrieved successfully",
        user: {
            id: user._id, 
            username: user.username,
            email: user.email         
        }
    })
}

module.exports = {
    registerUserController,
    loginUserController,
    logoutUserController,
    getMeController
}