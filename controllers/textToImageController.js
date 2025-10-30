export const textToImage = (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: "prompt tidak boleh kosong" });

  res.json({
    success: true,
    image_url: "https://dummyimage.com/600x400/000/fff&text=" + encodeURIComponent(prompt)
  });
};
