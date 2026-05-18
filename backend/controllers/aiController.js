const { getAIRecommendations } = require('../services/aiService');

// @desc    Generate AI recommendation for an employee
// @route   POST /api/ai/recommend
// @access  Private
const recommendEmployee = async (req, res, next) => {
  try {
    const { employeeId } = req.body;
    
    if (!employeeId) {
      res.status(400);
      return next(new Error('Employee ID is required'));
    }

    const aiAnalysis = await getAIRecommendations(employeeId);
    res.json(aiAnalysis);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  recommendEmployee
};
