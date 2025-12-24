const express = require("express");
const app = express();
const employeeRoutes = require("./routes/employeeRoutes");
const logger = require("./middlewares/loggerMiddleware");

app.use(express.json());
app.use(logger);

app.use("/", employeeRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "404 Not Found" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
