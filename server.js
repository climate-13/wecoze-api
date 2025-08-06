import express from "express";
import fetch from "node-fetch";
import multer from "multer";
import cors from "cors";
import fs from "fs";
import FormData from "form-data";

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

// 从环境变量获取 Coze API 配置
const COZE_API_URL = process.env.COZE_API_URL; 
const COZE_API_KEY = process.env.COZE_API_KEY;

app.post("/chat", upload.single("image"), async (req, res) => {
  try {
    let formData = new FormData();

    if (req.file) {
      formData.append("image", fs.createReadStream(req.file.path));
    }
    if (req.body.text) {
      formData.append("text", req.body.text);
    }

    const response = await fetch(COZE_API_URL, {
      method: "POST",
      headers: {
        "Authorization": COZE_API_KEY
      },
      body: formData
    });

    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).send("服务器错误");
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));