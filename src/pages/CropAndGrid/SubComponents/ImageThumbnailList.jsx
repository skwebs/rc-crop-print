import PropTypes from "prop-types";
import { twMerge } from "tailwind-merge";

const EyeIcon = ({ active }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    className={twMerge("h-4 w-4", active ? "text-blue-600" : "text-slate-400")}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M2.25 12s3.75-6.75 9.75-6.75S21.75 12 21.75 12s-3.75 6.75-9.75 6.75S2.25 12 2.25 12Z"
    />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    className="h-4 w-4 text-slate-400"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l18 18" />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M10.58 10.58A3 3 0 0012 15a3 3 0 002.42-4.42"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9.88 5.09A10.9 10.9 0 0112 4.5c6 0 9.75 7.5 9.75 7.5a16.92 16.92 0 01-4.04 4.77"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.61 6.61A16.9 16.9 0 002.25 12s3.75 7.5 9.75 7.5a10.5 10.5 0 004.08-.81"
    />
  </svg>
);

const PortraitIcon = ({ active }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    className={twMerge(
      "h-3.5 w-3.5",
      active ? "text-slate-700" : "text-slate-400",
    )}
  >
    <rect x="7" y="4" width="10" height="16" rx="2" />
  </svg>
);

const LandscapeIcon = ({ active }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    className={twMerge(
      "h-3.5 w-3.5",
      active ? "text-slate-700" : "text-slate-400",
    )}
  >
    <rect x="4" y="7" width="16" height="10" rx="2" />
  </svg>
);

const RemoveIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    className="h-3.5 w-3.5"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M9 3.75h6M4.5 6.75h15"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6.75 6.75l.75 12a2.25 2.25 0 002.24 2.1h4.52a2.25 2.25 0 002.24-2.1l.75-12"
    />
    <path strokeLinecap="round" strokeLinejoin="round" d="M10 10.5v6m4-6v6" />
  </svg>
);

EyeIcon.propTypes = {
  active: PropTypes.bool,
};

PortraitIcon.propTypes = {
  active: PropTypes.bool,
};

LandscapeIcon.propTypes = {
  active: PropTypes.bool,
};

const ImageThumbnailList = ({
  images,
  activeImageId,
  onSelectImage,
  onToggleImage,
  onRemoveImage,
  onUploadMore,
  onScroll,
}) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">Images</h3>
          <p className="text-xs text-slate-500">
            Select an image, toggle its preview visibility, or add more.
          </p>
        </div>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1" onWheel={onScroll}>
        {images.map((image, index) => {
          const imageRows = image.numRows ?? 1;
          const imageCols = image.numCols ?? 1;
          const isPortrait = image.isPortrait !== false;
          const isActive = activeImageId === image.id;
          const imageSrc = image.croppedDataUrl || image.originalUrl;

          return (
            <div
              key={image.id}
              className={twMerge(
                "group overflow-hidden relative flex min-w-[135px] max-w-[148px] flex-shrink-0 flex-col rounded-xl border bg-white transition-all",
                isActive
                  ? "border-blue-600 shadow-sm ring-1 ring-blue-100"
                  : "border-slate-200 hover:border-slate-300",
                image.isSelected ? "opacity-100" : "opacity-80",
              )}
            >
              <div className="w-full">
                <div className="grid px-2 pt-2 grid-cols-[48px_minmax(0,1fr)_28px] items-start gap-2">
                  {/* <div className=" px-1 pt-1 bg-green-200 grid grid-cols-[48px_max-content_28px] items-start gap-1"> */}
                  <button
                    type="button"
                    onClick={() => onSelectImage(image.id)}
                    className="flex justify-center"
                  >
                    <img
                      src={imageSrc}
                      alt={image.name}
                      className="h-15 aspect-[4/5] rounded-lg border border-slate-200 object-cover"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectImage(image.id)}
                    className="min-w-0 space-y-1 text-left text-[10px] text-slate-500"
                  >
                    <div className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-600">
                      #{index + 1}
                    </div>
                    <div className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-600">
                      {imageRows}×{imageCols}
                    </div>
                    <div className="inline-flex rounded bg-slate-100 px-1.5 py-0.5">
                      {isPortrait ? (
                        <PortraitIcon active />
                      ) : (
                        <LandscapeIcon active />
                      )}
                    </div>
                  </button>

                  <div className="flex w-[28px] flex-col items-center gap-1 justify-self-end">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onToggleImage(image.id);
                      }}
                      title={
                        image.isSelected
                          ? "Hide from preview"
                          : "Show on preview"
                      }
                      aria-label={
                        image.isSelected
                          ? `Hide ${image.name} from preview`
                          : `Show ${image.name} on preview`
                      }
                      className={twMerge(
                        "flex h-7 w-7 items-center justify-center rounded-full border transition-colors",
                        image.isSelected
                          ? "border-blue-200 bg-blue-50 hover:bg-blue-100"
                          : "border-slate-200 bg-slate-50 hover:bg-slate-100",
                      )}
                    >
                      {image.isSelected ? <EyeIcon active /> : <EyeOffIcon />}
                    </button>

                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        onRemoveImage(image.id);
                      }}
                      className="flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold text-slate-400 transition-colors hover:bg-red-50 border hover:text-red-600"
                      title="Remove image"
                      aria-label={`Remove ${image.name}`}
                    >
                      <RemoveIcon />
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectImage(image.id)}
                  className="bg-slate-100 px-1 w-full truncate text-center text-[11px] font-semibold text-slate-700"
                  title={image.name}
                >
                  {image.name}
                </button>
              </div>
            </div>
          );
        })}

        <button
          type="button"
          onClick={onUploadMore}
          className="flex min-w-[110px] max-w-[110px] flex-shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-3 text-slate-500 transition-all hover:border-blue-400 hover:bg-blue-50 hover:text-blue-600"
          aria-label="Add more images"
        >
          <div className="flex flex-col items-center gap-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-dashed border-current text-2xl leading-none">
              +
            </div>
            <span className="text-xs font-medium">Add image</span>
          </div>
        </button>
      </div>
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
    }),
  ).isRequired,
  activeImageId: PropTypes.string,
  onSelectImage: PropTypes.func.isRequired,
  onToggleImage: PropTypes.func.isRequired,
  onRemoveImage: PropTypes.func.isRequired,
  onUploadMore: PropTypes.func.isRequired,
  onScroll: PropTypes.func,
};

export default ImageThumbnailList;
