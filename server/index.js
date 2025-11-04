const express = require('express');
const cors = require('cors');
const fileUpload = require('express-fileupload');
const app = express();

app.use(cors());
app.use(express.json());
app.use(fileUpload({
  limits: { fileSize: 15 * 1024 * 1024 * 1024 }, // 15 GB
  useTempFiles: true,
  tempFileDir: '/tmp/'
}));

app.post('/upload', (req, res) => {
  if (!req.files || !req.files.file) {
    return res.status(400).send('No file uploaded.');
  }

  const file = req.files.file;
  file.mv(`./uploads/${file.name}`, err => {
    if (err) return res.status(500).send(err);
    res.send('File uploaded successfully.');
  });
});

app.listen(5000, () => console.log('Server running on port 5000'));
