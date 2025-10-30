export const chatAI = (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ error: "message tidak boleh kosong" });

  res.json({
    success: true,
    reply: `🤖 Dummy AI menjawab: "${message}" — (ini hanya simulasi, belum real model)`
  });
};
