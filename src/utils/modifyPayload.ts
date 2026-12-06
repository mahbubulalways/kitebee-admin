type Payload = any & {
  image?: File | FileList | null;
  images?: File[] | FileList | null;
};

export default function modifyPayload(payload: Payload): FormData {
  const { image, images, ...rest } = payload;

  const formData = new FormData();

  formData.append("data", JSON.stringify(rest));

  // Single image
  if (image instanceof File) {
    formData.append("image", image);
  } else if (image instanceof FileList && image.length > 0) {
    formData.append("image", image[0]);
  }

  // Multiple images
  if (images instanceof FileList || Array.isArray(images)) {
    Array.from(images).forEach((file) => {
      if (file instanceof File) {
        formData.append("images", file);
      }
    });
  }

  return formData;
}
