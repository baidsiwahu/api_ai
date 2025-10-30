export const styleTransfer = (req, res) => {
  const { style } = req.body;
  res.json({
    success: true,
    styled_image_url: `https://dummyimage.com/600x400/444/fff&text=Style:+${encodeURIComponent(style)}`
  });
};
