
const db = require("../config/db");

// GET ALL STORES

exports.getStores = (req, res) => {

  const sql = `
    SELECT stores.*,
    AVG(ratings.rating) AS averageRating
    FROM stores
    LEFT JOIN ratings
    ON stores.id = ratings.store_id
    GROUP BY stores.id
  `;

  db.query(sql, (err, result) => {

    if (err) {

      console.log("STORE ERROR:", err);

      return res.status(500).json({
        message: "Error fetching stores"
      });

    }

    res.json(result);

  });

};

