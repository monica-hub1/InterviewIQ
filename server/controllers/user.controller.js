import User from "../models/user.model.js"


export const addCredits = async (req, res) => {
  try {
    const { credits } = req.body;
    if (!credits || credits <= 0) {
      return res.status(400).json({ message: "Invalid credits amount" });
    }

    const userId = req.userId;
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { $inc: { credits: credits } },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json({
      success: true,
      user: updatedUser
    });
  } catch (error) {
    return res.status(500).json({ message: `Failed to add credits: ${error}` });
  }
}

export const getCurrentUser = async (req,res) => {
    try {
        const userId = req.userId
        const user = await User.findById(userId)
        if(!user) {
            return res.status(404).json({message:"user does not found"})
        }
        return res.status(200).json(user)
    } catch (error) {
         return res.status(500).json({message:`failed to get currentUser ${error}`})
    }
}
