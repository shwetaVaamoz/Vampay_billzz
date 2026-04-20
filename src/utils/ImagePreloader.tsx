const ImagePreloader = () => {
  const images = import.meta.glob("/src/assets/**/*.svg", { eager: true });

  Object.values(images).forEach((img: any) => {
    const imageObj = new Image();
    imageObj.src = img.default;
  });

  return null;
};

export default ImagePreloader;
