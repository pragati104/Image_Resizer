import React, { useState } from "react";

const App = () => {
  const [originalImage, setOriginalImage] = useState(
    "/elementor-placeholder-image.png"
  );
  const [resizedImage, setResizedImage] = useState(
    "/elementor-placeholder-image.png"
  );
  const [form, setForm] = useState({
    width: "",
    height: "",
  });

  const handleChange = (e) => {
    const input = e.target;
    const name = input.name;
    const value = input.value;
    setForm({
      ...form,
      [name]: Number(value),
    });
  };

  const showImage = (e) => {
    const input = e.target;
    const file = input.files[0];
    const url = URL.createObjectURL(file);
    setOriginalImage(url);
  };

  const resizeImage = (e) => {
    e.preventDefault();
    const image = new Image();
    image.src = originalImage;
    image.onload = () => {
      const canvas = document.createElement("canvas");
      const targetWidth = Number(form.width);
      const targetHeight = Number(form.height);
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext("2d");
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(image, 0, 0, targetWidth, targetHeight);
      const imageString = canvas.toDataURL("image/webp", 0.92);
      setResizedImage(imageString);
    };
  };

  return (
    <div className="bg-gray-200 min-h-screen py-12">
      <div className="mx-auto w-10/12 bg-white rounded-xl p-8 grid grid-cols-2 gap-6">
        <div className="space-y-6">
          <h1 className="text-2xl font-medium">Image Resizer</h1>
          <div className="relative">
            <img
              src={originalImage}
              className="w-full h-full rounded-lg object-cover object-center"
            />
            <input
              onChange={showImage}
              accept="image/*"
              type="file"
              className="absolute top-0 left-0 w-full h-full rounded-lg opacity-0 "
            />
          </div>
          <div>
            <form className="flex gap-3" onSubmit={resizeImage}>
              <input
                type="number"
                name="width"
                placeholder="width"
                className="border border-gray-300 p-2 rounded-lg"
                onChange={handleChange}
                required
                disabled={originalImage === "/elementor-placeholder-image.png"}
              />

              <input
                type="number"
                name="height"
                placeholder="height"
                className="border border-gray-300 p-2 rounded-lg"
                required
                onChange={handleChange}
                disabled={originalImage === "/elementor-placeholder-image.png"}
              />
              <button
                disabled={originalImage === "/elementor-placeholder-image.png"}
                className="bg-indigo-600 text-white font-medium py-2 px-8 rounded hover:bg-green-500 duration-300 hover:scale-105 transition-transform"
                onClick={resizeImage}
              >
                Resize
              </button>
            </form>
          </div>
        </div>

        <div className="space-y-6">
          <h1 className="text-2xl font-medium">Result</h1>
          <div className="flex items-center justify-center overflow-auto">
            <img
              src={resizedImage}
              className="rounded-lg"
              style={{
                width: form.width,
                height: form.height,
              }}
            />
          </div>
          <div></div>
        </div>
      </div>
    </div>
  );
};

export default App;
