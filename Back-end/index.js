const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const getImageAnalysis = require("./controllers/ImageAnalysis/index");
const getImeageGenerator = require("./controllers/FoodImage/index");
const getIngredientGenerator = require("./controllers/IngredientRecognition/index");
const getAI = require("./controllers/AI-Assistant/index");
const multer = require("multer");
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

dotenv.config();

const app = express();
const PORT = process.env.PORT || 999;

app.use(cors());
app.use(express.json());

app.post("/image-analysis", getImageAnalysis);
app.post("/image-generator", getImeageGenerator);
app.post("/ingredient-generator", getIngredientGenerator);
app.post("/chat", getAI);

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
