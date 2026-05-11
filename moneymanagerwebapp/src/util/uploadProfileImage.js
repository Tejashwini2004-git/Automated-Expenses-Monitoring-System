const CLOUD_NAME = "ds288nzo8"; // your actual cloud name
const UPLOAD_PRESET = "moneymanager"; // must exist & be unsigned

const uploadProfileImage = async (file) => {
  if (!file) return "";

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  try {
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      {
        method: "POST",
        body: formData,
      },
    );

    const data = await res.json();

    if (!res.ok) {
      const message = data.error?.message || res.statusText;
      throw new Error(message);
    }

    console.log("Image uploaded successfully:", data.secure_url);
    return data.secure_url;
  } catch (err) {
    console.error("Cloudinary upload failed:", err.message);
    throw new Error("Cloudinary upload failed: " + err.message);
  }
};

export default uploadProfileImage;
