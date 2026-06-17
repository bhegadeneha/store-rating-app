const db = require("../config/db");

exports.addRating = (req, res) => {

  const { storeId, rating } = req.body;

  // temporary user id = 1
  const userId = 1;

  const sql =
    "INSERT INTO ratings(user_id,store_id,rating) VALUES(?,?,?)";

  db.query(
    sql,
    [userId, storeId, rating],
    (err, result) => {

      if (err) {

        console.log("RATING ERROR:", err);

        return res.status(500).json({
          message: "Rating Failed"
        });
      }

      res.json({
        message: "Rating Submitted"
      });

    }
  );
};

