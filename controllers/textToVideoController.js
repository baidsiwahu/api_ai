export const textToVideo = (req, res) => {
  const { prompt } = req.body;
  res.json({
    success: true,
    video_url: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
    message: `Video dummy dihasilkan dari prompt: "${prompt}"`
  });
};
