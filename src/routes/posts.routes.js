const express = require('express');
const router = express.Router();
const postController = require("../controllers/posts.controller.js");



// router.get('/routes', (req, res) => {
//   res.send('Fetching all blog posts from the modular router!');
// });

router.get("/", postController.getAllPosts);




module.exports = router;
