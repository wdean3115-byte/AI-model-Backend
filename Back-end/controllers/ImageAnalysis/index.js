const client = require("../../huggingface-inference");

const getImageAnalysis = async (req, res) => {
  const imageUrl = req.body.imageUrl;
  try {
    // const base64Image = req.file.buffer.toString("base64");
    const chatCompletion = await client.chatCompletion({
      model: "zai-org/GLM-4.6V-Flash:zai-org",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "Describe this image in one sentence.",
            },
            {
              type: "image_url",
              image_url: {
                url: imageUrl,
              },
            },
          ],
        },
      ],
    });
    res.json({ analysis: chatCompletion.choices[0].message.content });
  } catch (error) {
    console.error("Error during image analysis:", error);
  }
};
module.exports = getImageAnalysis;
