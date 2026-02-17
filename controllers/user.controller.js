import User from "../models/user.model.js";

export const getAllUsers = async (req, res, next) => {

  
  try {
    const users = await User
      .find()
      .select("name email -_id")
      .lean(); // performance optimization

    if (users.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No users found"
      });
    }

    return res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });

  } catch (error) {
    next(error); // pass to global error handler
  }
};
