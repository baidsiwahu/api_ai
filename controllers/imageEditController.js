export const editImage = (req, res) => {
  const { text } = req.body;
  res.json({
    success: true,
    edited_image_url: "https://dummyimage.com/600x400/222/fff&text=" + encodeURIComponent(text)
  });
};
