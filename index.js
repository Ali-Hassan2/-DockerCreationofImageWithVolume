const express = require("express");
const app = express();

const port = 4000;

app.use("/", (req, res) => {
  res.send([
    {
      id: "a",
      name: "Ali Hassan",
      score: "999",
    },
    {
      id: "b",
      name: "Noman Azam Gondal",
      score: "999",
    },
    {
      id: "c",
      name: "Awais ISI",
      score: "999",
    },
  ]);
});

app.listen(port, () => {
  console.log(`Server is running at port number: ${port}`);
});
