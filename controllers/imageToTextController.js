export const imageToText = (req, res) => {
  res.json({
    success: true,
    extracted_text: "Ini teks dummy hasil deteksi dari gambar."
  });
};
