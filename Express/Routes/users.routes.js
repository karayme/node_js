import express from "express"
import {
    getAllUsers, 
    getUserByRole,
    getUserByID,
    addNewUser,
    updateUserByID,
    deleteUserById
} from "../controllers/usersControllers.js"

const route = express.Router()

route.get("/allUsers", getAllUsers)
route.get("/userRole/:role", getUserByRole)
route.get("/:id", getUserByID)
route.post("/addNewUser", addNewUser)
route.put("/updateUser/:id", updateUserByID)
route.delete("/deleteUser/:id", deleteUserById)

export default route

