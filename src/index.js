const express = require('express');
const app = express();
const postRouter = require('./routes/posts.routes.js');
const PORT = 3000;


app.use("/api/v1/posts", postRouter);

app.get('/', (req, res) => {
  res.send("Hello to the homepage");
});
// app.use('/post', postRouter);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
