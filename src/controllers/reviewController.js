const { dbQuery } = require('../config/db');

// Retrieve latest reviews from SQLite
exports.getReviews = async (req, res) => {
  try {
    const reviews = await dbQuery.all('SELECT * FROM reviews ORDER BY date DESC LIMIT 15');
    return res.status(200).json({
      success: true,
      data: reviews
    });
  } catch (error) {
    console.error('[-] Error fetching reviews from SQLite:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while fetching reviews.'
    });
  }
};

// Create and store a new review in SQLite
exports.createReview = async (req, res) => {
  try {
    const { name, stars, comment } = req.body;

    // Validate inputs
    if (!name || !stars || !comment) {
      return res.status(400).json({
        success: false,
        message: 'Name, stars rating, and comment are required fields.'
      });
    }

    const rating = parseInt(stars, 10);
    if (isNaN(rating) || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Stars rating must be an integer between 1 and 5.'
      });
    }

    // Insert into database
    const result = await dbQuery.run(
      'INSERT INTO reviews (name, stars, comment) VALUES (?, ?, ?)',
      [name.trim(), rating, comment.trim()]
    );

    // Fetch the newly created review row
    const newReview = await dbQuery.get('SELECT * FROM reviews WHERE id = ?', [result.id]);

    return res.status(201).json({
      success: true,
      message: 'Thank you for your feedback! Review saved successfully.',
      data: newReview
    });
  } catch (error) {
    console.error('[-] Error saving review to SQLite:', error);
    return res.status(500).json({
      success: false,
      message: 'An error occurred while saving your review. Please try again.'
    });
  }
};
