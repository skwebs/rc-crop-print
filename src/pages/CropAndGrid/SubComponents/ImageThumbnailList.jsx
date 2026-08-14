import PropTypes from "prop-types";
import { twMerge } from "tailwind-merge";

const ImageThumbnailList = ({
  images,
  activeImageId,
  onSelectImage,
  onToggleImage,
}) => {
  if (!images.length) {
    return null;
  }

  return (
    <div className="mb-3">
      <div className="mb-2 text-sm font-medium text-gray-700">Images</div>
      <div className="flex gap-2 overflow-x-auto pb-2">
        {images.map((image, index) => (
          <div key={image.id} className="flex-shrink-0">
            <button
              type="button"
              onClick={() => onSelectImage(image.id)}
              className={twMerge(
                "relative block rounded-lg bg-white p-1 transition-all",
                activeImageId === image.id
                  ? "border-2 border-blue-600 shadow"
                  : "border border-gray-200 hover:border-gray-300"
              )}>
              <img
                src={image.croppedDataUrl || image.originalUrl}
                alt={image.name}
                className="h-12 w-10 rounded object-cover"
              />
              <span className="mt-1 block w-10 truncate text-[10px] text-gray-600" title={image.name}>
                {index + 1}
              </span>
            </button>
            <label className="mt-1 flex items-center justify-center gap-1 text-[10px] text-gray-700">
              <input
                type="checkbox"
                checked={!!image.isSelected}
                onChange={() => onToggleImage(image.id)}
              />
              Show
            </label>
          </div>
        ))}
      </div>
      <p className="mt-1 text-xs text-gray-500">
        Blue border = active image for tools. Checkbox = show or hide image on canvas.
      </p>
    </div>
  );
};

ImageThumbnailList.propTypes = {
  images: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      originalUrl: PropTypes.string.isRequired,
      croppedDataUrl: PropTypes.string,
      isSelected: PropTypes.bool,
    })
  ).isRequired,
  activeImageId: PropTypes.string,
  onSelectImage: PropTypes.func.isRequired,
  onToggleImage: PropTypes.func.isRequired,
};

export default ImageThumbnailList;
