const express = require("express");
require("dotenv").config();
const app = express();

// MIDDLEWARE
app.use(express.json()); // to parse JSON bodies

//connect to database
const connectDB = require("./config/connectDB");
connectDB();

// ROUTES
///------------------------------- route test -------------------------------///
//app.get("/test", (req, res) => {
  //res.set("Content-Type", "text/html; charset=utf-8");
  //res.end("Hello World! 👋🌍");   
//});

///------------------------------- route (sous forme de middleware) -------------------------------///
app.use("/api/user", require("./routes/user.route"));

//------------------------------- fin de page -------------------------------///
const PORT = process.env.PORT;

app.listen(PORT, (err) => {
  err
    ? console.log(err)
    : console.log(`👌👌 Server is running on http://localhost:${PORT} 👌👌`);
});
