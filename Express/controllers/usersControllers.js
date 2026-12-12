import express, { json } from "express"
import database from "../Db/database.js"

const users = database.users

export const getAllUsers = (req, res) => {
    return res.json(users)
}

//this return only one user ie the first user in the list => not recommended if their are many user
/* export const getUserByRole = (req, res) =>{
    const { role } = req.params
    const user = users.find((u) => u.role === role)
    if(!user){
        return res.status(404).json({error: "invalid user role"})
    }

    return res.json(user)
} */


//return all user if their are many
export const getUserByRole = (req, res) =>{
    const { role } = req.params
    const user = users.filter((u) => u.role === role)
    
    return res.json(user)
}

export const getUserByID = (req, res) => {
    const { id } = req.params
    const user = users.find((u) => u.id === Number(id))
    if(!user){
        return res.status(404).json({error: "user does not exist"})
    }

    return res.json(user)
}

export const addNewUser =  (req, res) => {
    const {fullname, email, role, is_active} = req.body
    if(!fullname || !email || !role || !is_active){
        return res.status(404).json({error: "all fields are required"})
    }

    const newUser = {
        id: users.length + 1,
        fullname,
        email,
        role,
        is_active
    }

    users.push(newUser)

    return res.status(201).json(users)
}

export const updateUserByID = (req, res) => {
    const { id } = req.params
    const updateUser = users.find((u) => u.id === Number(id))
    if(!updateUser){
        return res.status(404).json({error: "invalid user"})
    }

    const {fullname, email, role, is_active} = req.body

    updateUser.fullname = fullname
    updateUser.email = email
    updateUser.role = role
    updateUser.is_active = is_active

    return res.json(users)
}

export const deleteUserById = (req, res) => {
    const { id } = req.params 
    const userIndex = users.findindex((u) => u.id === Number(id))
    if(!userIndex){
        return res.status(404),json({error: "invalid user"})
    }

    const deleteUser = users.splice(userIndex, 1)

   return res.json({
        message: "user deleted successfully",
        users: deleteUser[0]
    })

}