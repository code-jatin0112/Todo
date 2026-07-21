import Activity from "../models/Activity.js";

// ===========================
// Get User Activity
// ===========================
export const getActivities = async (req, res) => {
  try {
    const activities = await Activity.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: activities.length,
      data: activities,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ===========================
// Delete All Activities
// ===========================
export const clearActivities = async (req, res) => {
  try {
    await Activity.deleteMany({
      user: req.user._id,
    });

    res.status(200).json({
      success: true,
      message: "Activity History Cleared Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};