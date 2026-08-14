import PropTypes from "prop-types";
import { twMerge } from "tailwind-merge";

const ImageThumbnailList = ({
  images,
  activeImageId,
  onSelectImage,
  onToggleImage,
  onRemoveImage,
}) => {
  if (!images.length) {
    return null;
  }

  return (
    <div className="mb-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-2 flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-700">Images</h3>
          <p className="text-xs text-slate-500">
            Tap a thumbnail to make it active. Use the checkbox to show or hide it on canvas.
          </p>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2">
        {images.map((image, index) => {
          const imageRows = image.numRows ?? 1;
          const imageCols = image.numCols ?? 1;
          const imageOrientation = image.isPortrait === false ? "L" : "P";

          return (
            <div key={image.id} className="flex-shrink-0">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => onSelectImage(image.id)}
                  className={twMerge(
                    "relative block rounded-lg bg-white p-1 transition-all",
                    activeImageId === image.id
                      ? "border-2 border-blue-600 shadow"
                      : "border border-gray-200 hover:border-gray-300",
                    image.isSelected ? "opacity-100" : "opacity-60"
                  )}>
                  <img
                    src={image.croppedDataUrl || image.originalUrl}
                    alt={image.name}
                    className="h-12 w-10 rounded object-cover"
                  />
                  <span className="mt-1 block w-10 truncate text-[10px] text-gray-600" title={image.name}>
                    {index + 1}
                  </span>
                  <div className="mt-1 flex w-10 flex-col gap-0.5 text-[9px] text-slate-500">
                    <span className="rounded bg-slate-100 px-1 py-0.5 text-center font-medium text-slate-600">
                      {imageRows}×{imageCols}
                    </span>
                    <span className="rounded bg-slate-100 px-1 py-0.5 text-center font-medium text-slate-600">
                      {imageOrientation}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onRemoveImage(image.id);
                  }}
                  className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full border border-red-200 bg-white text-[11px] font-bold leading-none text-red-600 shadow-sm hover:bg-red-50"
                  title="Remove image"
                  aria-label={`Remove ${image.name}`}>
                  ×
                </button>
              </div>

              <label className="mt-1 flex items-center justify-center gap-1 text-[10px] text-gray-700">
                <input
                  type="checkbox"
                  checked={!!image.isSelected}
                  onChange={() => onToggleImage(image.id)}
                />
                Show
              </label>
            </div>
          );
        })}
      </div>

      <p className="mt-1 text-xs text-gray-500">
        Blue border = active image. `P` = portrait, `L` = landscape. `2×3` = rows × columns for that image.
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
      numRows: PropTypes.number,
      numCols: PropTypes.number,
      isPortrait: PropTypes.bool,
    })
  ).isRequired,
  activeImageId: PropTypes.string,
  onSelectImage: PropTypes.func.isRequired,
  onToggleImage: PropTypes.func.isRequired,
  onRemoveImage: PropTypes.func.isRequired,
};

export default ImageThumbnailList;
