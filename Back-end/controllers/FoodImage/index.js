const client = require("../../huggingface-inference");

const getImeageGenerator = async (req, res) => {
  try {
    const imageBlob= await client.textToImage({
      provider: "nebius",
      model: "black-forest-labs/FLUX.1-schnell",
      inputs: req.body.prompt,
      parameters: { num_inference_steps: 5 },
    });
    const buffer = Buffer.from(await imageBlob.arrayBuffer());
    const base64Image = buffer.toString("base64");
    res.json({
      success: true,
      image: `data:image/png;base64,${base64Image}`,
    });
  } catch (error) {
    console.error("Error during image generating:", error);
    res.status(500).json({ error: "Failed to generate image" });
  }
};
module.exports = getImeageGenerator;
