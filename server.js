const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.static(__dirname));

/* VIDEO STORAGE */

const videoStorage = multer.diskStorage({
 destination: "videos/",
 filename: (req, file, cb) => {
  cb(null, Date.now() + "-" + file.originalname);
 }
});

const uploadVideo = multer({ storage: videoStorage });

/* IMAGE STORAGE */

const imageStorage = multer.diskStorage({
 destination: "images/",
 filename: (req, file, cb) => {
  cb(null, Date.now() + "-" + file.originalname);
 }
});

const uploadImage = multer({ storage: imageStorage });

/* VIDEO UPLOAD */

app.post("/uploadVideo", uploadVideo.single("video"), (req, res) => {

 res.json({
  url: "videos/" + req.file.filename,
  name: req.file.originalname
 });

});

/* IMAGE UPLOAD */

app.post("/uploadImage", uploadImage.single("image"), (req, res) => {

 res.json({
  url: "images/" + req.file.filename
 });

});

/* GET VIDEO LIST */

app.get("/videos", (req,res)=>{

 const files = fs.readdirSync("videos");

 const list = files.map(f=>({
  name:f,
  url:"videos/"+f
 }));

 res.json(list);

});

/* GET IMAGE LIST */

app.get("/images", (req,res)=>{

 const files = fs.readdirSync("images");

 const list = files.map(f=>"images/"+f);

 res.json(list);

});

app.listen(3000,()=>{
 console.log("Server running http://localhost:3000");
});