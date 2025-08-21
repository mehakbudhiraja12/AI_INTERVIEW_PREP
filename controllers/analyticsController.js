// controllers/analyticsController.js

const getAnalytics = async (req, res) => {
  try {
    // Dummy data for now (replace later with DB queries)
    const analytics = {
      totalUsers: 10,
      totalInterviews: 5,
      totalQuestions: 50,
    };

    res.status(200).json(analytics);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { getAnalytics };
