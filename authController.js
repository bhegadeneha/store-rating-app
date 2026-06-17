
const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");




// ================= REGISTER =================

exports.registerUser = async (req, res) => {

  try {

    const { name, email, password, address } = req.body;

    console.log("REGISTER DATA:", req.body);

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    console.log("HASHED PASSWORD:", hashedPassword);

    const sql =
      "INSERT INTO user(name,email,password,address,role) VALUES(?,?,?,?,?)";

    db.query(
      sql,
      [name, email, hashedPassword, address, "user"],
      (err, result) => {

        if (err) {
          console.log("MYSQL REGISTER ERROR:", err);

          return res.status(500).json({
            message: "Registration Failed"
          });
        }

        res.json({
          message: "Registered Successfully"
        });
      }
    );

  } catch (error) {

    console.log("REGISTER CATCH ERROR:", error);

    res.status(500).json({
      message: "Server Error"
    });

  }
};


// ================= LOGIN =================

exports.loginUser = (req, res) => {

  const { email, password } = req.body;

  console.log("LOGIN EMAIL:", email);
  console.log("LOGIN PASSWORD:", password);

  const sql = "SELECT * FROM user WHERE email=?";

  db.query(sql, [email], async (err, result) => {

    console.log("DB RESULT:", result);

    if (err) {
      console.log("MYSQL LOGIN ERROR:", err);

      return res.status(500).json({
        message: "Database Error"
      });
    }

    if (result.length === 0) {

      console.log("USER NOT FOUND");

      return res.status(400).json({
        message: "User Not Found"
      });
    }

    const user = result[0];
    console.log("DB PASSWORD:",user.password);

    const match = await bcrypt.compare(
      password,
      user.password
    );

    console.log("PASSWORD MATCH:", match);

    if (!match) {

      console.log("WRONG PASSWORD");

      return res.status(400).json({
        message: "Wrong Password"
      });
    }

    const token = jwt.sign(
      { id: user.id },
      "secretkey"
    );

    res.json({
      token: token,
      role: user.role
    });

  });

};

