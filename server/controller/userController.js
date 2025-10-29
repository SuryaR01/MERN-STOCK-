import User from "../model/userModel.js";

// ================================POST METHOD FUNCTIONS=============================

export const create = async (req, res) => {
  try {
    const newUser = new User(req.body);
    const { email } = newUser;

    const userexit = await User.findOne({ email: req.body.email });
    if (userexit) {
      return res.status(400).json({ message: "user alert exists." });
    }
    const savedData = await newUser.save();
    // res.status(200).json(savedData);
    res.status(200).json({message: "user Created successfully"});
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

// ================================GRT METHOD FUNCTIONS====================================

export const getAllUsers = async (req, res) => {
  try {
    const userData = await User.find();
    if (!userData || userData === 0) {
      return res.status(404).json({ message: "User Data Not Found." });
    }
    res.status(200).json(userData);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

// ============================================GET USER BY ID=============================================

export const getUserById = async (req, res) => {
  try {
    const id = req.params.id;
    const userexist = await User.findById(id);
    if (!userexist) {
      return res.status(404).json({ message: "User Data Not Found." });
    }
    return res.status(200).json(userexist);
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

//=======================================UPDATE USES ===============================================

export const update = async (req, res) => {
  try {
    const id = req.params.id;
    const userexist = await User.findById(id);
    if (!userexist) {
      return res.status(404).json({ message: "User Data Not Found." });
    }
    const updatedData = await User.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    // res.status(200).json(updatedData);
    res.status(200).json({message : "User Updated Successfully"});
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};

// ========================================DELETE USER FROM DATEBASE====================================

export const deleteUser = async (req, res) => {
  try {
    const id = req.params.id;
    const userexist = await User.findById(id);
    if (!userexist) {
      return res.status(404).json({ message: "User Data Not Found." });
    }
    await User.findByIdAndDelete(id)
    res.status(200).json({message : "user ID Delete Successfully"})
  } catch (error) {
    res.status(500).json({ errorMessage: error.message });
  }
};



