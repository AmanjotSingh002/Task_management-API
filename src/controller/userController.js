// standardised response function

const { 
    createUserService, 
    deleteUserService, 
    getAllUsersService, 
    getUserByIdService, 
    updateUserService 
    } = require("../models/userModel");

const HandleResponse = (res,status,message ,data= null)=>{
    res.status(status).json({
        status,
        message,
        data,
    })
}

const createUser = async(req,res,next)=>{
    const {name ,email} = req.body;
    try{
       const newUser = await createUserService(name,email);
       HandleResponse(res,201,"User created successfully",newUser)
    }catch(err){
        next(err);
    }
}

const getAllUsers = async(req,res,next)=>{
    try{
       const users = await getAllUsersService();
       HandleResponse(res,200,"User fetched successfully",users)
    }catch(err){
        next(err);
    }
}

const getUserBYID = async(req,res,next)=>{
    try{
       const users = await getUserByIdService(req.params.id);
       if(!users) return HandleResponse(res,404,"user not found")
       HandleResponse(res,201,"User fetched successfully",users)
    }catch(err){
        next(err);
    }
}

const UpdateUser = async(req,res,next)=>{
    const {name,email} = req.body;
    try{
       const updatedusers = await updateUserService(req.params.id, name,email);
       if(!updatedusers) return HandleResponse(res,404,"user not found")
       HandleResponse(res,201,"User updated successfully",updatedusers)
    }catch(err){
        next(err);
    }
}

const deleteUser = async(req,res,next)=>{
    try{
       const deletedusers = await deleteUserService(req.params.id);
       if(!deletedusers) return HandleResponse(res,404,"user not found")
       HandleResponse(res,201,"User updated successfully",deletedusers)
    }catch(err){
        next(err);
    }
}
module.exports = {
    createUser,
    getAllUsers,
    getUserBYID,
    deleteUser,
    UpdateUser
};

