const Item = require('../models/Item');
const Claim = require('../models/Claim');

// @desc    Get platform statistics
// @route   GET /api/stats
exports.getStats = async (req, res) => {
  try {
    const [totalLost, totalFound, totalResolved, totalActive, categoryBreakdown, recentItems] = await Promise.all([
      Item.countDocuments({ type: 'lost' }),
      Item.countDocuments({ type: 'found' }),
      Item.countDocuments({ status: 'resolved' }),
      Item.countDocuments({ status: 'active' }),
      Item.aggregate([
        { $group: { _id: '$category', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 5 },
      ]),
      Item.find({ status: 'active' }).sort('-createdAt').limit(5).select('type title location.city createdAt category'),
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalLost,
        totalFound,
        totalResolved,
        totalActive,
        successRate: totalResolved > 0 ? Math.round((totalResolved / (totalLost + totalFound)) * 100) : 0,
        categoryBreakdown,
        recentItems,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Something went wrong. Please try again later.' });
  }
};
