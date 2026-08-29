const reportService = require('../services/reportService');
const { asyncHandler } = require('../middleware/asyncHandler');

const reportController = {
  weekly: asyncHandler(async (req, res) => {
    const summary = await reportService.getWeeklySummary(req.user.user_id, req.query.date);
    res.json({ success: true, data: summary });
  }),

  monthly: asyncHandler(async (req, res) => {
    const summary = await reportService.getMonthlySummary(
      req.user.user_id, req.query.year, req.query.month
    );
    res.json({ success: true, data: summary });
  }),
};

module.exports = reportController;
