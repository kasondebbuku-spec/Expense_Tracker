const reportService = require('../services/reportService');

const reportController = {
  async weekly(req, res, next) {
    try {
      const summary = await reportService.getWeeklySummary(req.user.user_id, req.query.date);
      res.json({ success: true, data: summary });
    } catch (err) { next(err); }
  },

  async monthly(req, res, next) {
    try {
      const summary = await reportService.getMonthlySummary(
        req.user.user_id, req.query.year, req.query.month
      );
      res.json({ success: true, data: summary });
    } catch (err) { next(err); }
  },
};

module.exports = reportController;
