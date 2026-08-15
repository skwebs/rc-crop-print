import PropTypes from "prop-types";
import { useDispatch, useSelector } from "react-redux";
import { twMerge } from "tailwind-merge";
import {
  setIsLandscapeLayout,
  setPaperSize,
  setBackgroundColor,
  setImageGridSize,
  setImagePortraitMode,
} from "../../../store/slices/cropSlice";

const SegmentedButton = ({ active, disabled, onClick, children, title }) => (
  <button
    type="button"
    title={title}
    disabled={disabled}
    onClick={onClick}
    className={twMerge(
      "flex h-9 items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors",
      active ? "border-blue-600 bg-blue-600 text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
      disabled && "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400 hover:bg-slate-100"
    )}>
    {children}
  </button>
);

const IconLabel = ({ children, label }) => (
  <span className="inline-flex items-center gap-1.5">
    {children}
    <span>{label}</span>
  </span>
);

const PortraitSymbol = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
    <rect x="7" y="4" width="10" height="16" rx="2" />
  </svg>
);

const LandscapeSymbol = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
    <rect x="4" y="7" width="16" height="10" rx="2" />
  </svg>
);

const GridTools = ({
  downloadCanvas,
  handleImageChange,
  totalImages,
  visibleImagesCount,
  activeImage,
  onEditActiveImage,
  hasDownloadableOutput,
}) => {
  const dispatch = useDispatch();
  const isLandscapeLayout = useSelector((state) => state.isLandscapeLayout);
  const paperSize = useSelector((state) => state.paperSize);
  const backgroundColor = useSelector((state) => state.backgroundColor);

  const selectedImageRows = activeImage?.numRows ?? 1;
  const selectedImageCols = activeImage?.numCols ?? 6;
  const selectedImageIsPortrait = activeImage?.isPortrait ?? true;
  const hasActiveImage = Boolean(activeImage);

  const handleRowsChange = (delta) => {
    if (!activeImage) {
      return;
    }

    dispatch(
      setImageGridSize({
        id: activeImage.id,
        numRows: Math.min(10, Math.max(1, selectedImageRows + delta)),
      })
    );
  };

  const handleColsChange = (delta) => {
    if (!activeImage) {
      return;
    }

    dispatch(
      setImageGridSize({
        id: activeImage.id,
        numCols: Math.min(10, Math.max(1, selectedImageCols + delta)),
      })
    );
  };

  return (
    <div className="flex h-full max-h-full flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-slate-800">Tools</h2>
          <p className="text-xs text-slate-500">Manage images, page layout, and export.</p>
        </div>
        <div className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
          {visibleImagesCount}/{totalImages} visible
        </div>
      </div>

      <div className="space-y-4 overflow-y-auto pr-1">
        <section className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-sm font-semibold text-slate-700">Active image</h3>
              <p className="text-xs text-slate-500">Rows, columns, orientation, and crop edit apply to the selected thumbnail.</p>
            </div>
            {hasActiveImage && <span className="rounded-full bg-blue-100 px-2 py-1 text-[11px] font-medium text-blue-700">Active</span>}
          </div>

          {hasActiveImage ? (
            <div className="space-y-3">
              <button
                type="button"
                onClick={onEditActiveImage}
                className="flex h-9 w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50">
                Edit image
              </button>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-slate-200 bg-white p-2">
                  <div className="mb-2 text-xs font-medium text-slate-500">Rows</div>
                  <div className="flex items-center gap-2">
                    <SegmentedButton disabled={!hasActiveImage || selectedImageRows <= 1} onClick={() => handleRowsChange(-1)}>-</SegmentedButton>
                    <div className="flex-1 rounded-lg bg-slate-50 px-2 py-2 text-center text-sm font-semibold text-slate-700">{selectedImageRows}</div>
                    <SegmentedButton disabled={!hasActiveImage || selectedImageRows >= 10} onClick={() => handleRowsChange(1)}>+</SegmentedButton>
                  </div>
                </div>

                <div className="rounded-lg border border-slate-200 bg-white p-2">
                  <div className="mb-2 text-xs font-medium text-slate-500">Columns</div>
                  <div className="flex items-center gap-2">
                    <SegmentedButton disabled={!hasActiveImage || selectedImageCols <= 1} onClick={() => handleColsChange(-1)}>-</SegmentedButton>
                    <div className="flex-1 rounded-lg bg-slate-50 px-2 py-2 text-center text-sm font-semibold text-slate-700">{selectedImageCols}</div>
                    <SegmentedButton disabled={!hasActiveImage || selectedImageCols >= 10} onClick={() => handleColsChange(1)}>+</SegmentedButton>
                  </div>
                </div>
              </div>

              <div>
                <div className="mb-2 text-xs font-medium text-slate-500">Orientation</div>
                <div className="grid grid-cols-2 gap-2">
                  <SegmentedButton
                    active={selectedImageIsPortrait}
                    disabled={!hasActiveImage}
                    onClick={() =>
                      activeImage &&
                      dispatch(
                        setImagePortraitMode({
                          id: activeImage.id,
                          isPortrait: true,
                        })
                      )
                    }>
                    <IconLabel label="Portrait">
                      <PortraitSymbol />
                    </IconLabel>
                  </SegmentedButton>
                  <SegmentedButton
                    active={!selectedImageIsPortrait}
                    disabled={!hasActiveImage}
                    onClick={() =>
                      activeImage &&
                      dispatch(
                        setImagePortraitMode({
                          id: activeImage.id,
                          isPortrait: false,
                        })
                      )
                    }>
                    <IconLabel label="Landscape">
                      <LandscapeSymbol />
                    </IconLabel>
                  </SegmentedButton>
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-slate-200 bg-white px-3 py-5 text-center text-sm text-slate-500">
              Upload or select an image to enable image tools.
            </div>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="mb-3">
            <h3 className="text-sm font-semibold text-slate-700">Page</h3>
            <p className="text-xs text-slate-500">Quick controls for paper size, page orientation, and background.</p>
          </div>

          <div className="space-y-3">
            <div>
              <div className="mb-2 text-xs font-medium text-slate-500">Paper size</div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "A4", value: "A4" },
                  { label: "4×6", value: "4x6" },
                  { label: "5×7", value: "5x7" },
                ].map((option) => (
                  <SegmentedButton
                    key={option.value}
                    active={paperSize === option.value}
                    onClick={() => dispatch(setPaperSize(option.value))}>
                    {option.label}
                  </SegmentedButton>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-2 text-xs font-medium text-slate-500">Page orientation</div>
              <div className="grid grid-cols-2 gap-2">
                <SegmentedButton active={!isLandscapeLayout} onClick={() => dispatch(setIsLandscapeLayout(false))}>
                  <IconLabel label="Portrait">
                    <PortraitSymbol />
                  </IconLabel>
                </SegmentedButton>
                <SegmentedButton active={isLandscapeLayout} onClick={() => dispatch(setIsLandscapeLayout(true))}>
                  <IconLabel label="Landscape">
                    <LandscapeSymbol />
                  </IconLabel>
                </SegmentedButton>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white px-3 py-2">
              <div className="mb-2 text-xs font-medium text-slate-500">Background</div>
              <input
                type="color"
                value={backgroundColor}
                onChange={(e) => dispatch(setBackgroundColor(e.target.value))}
                className="h-10 w-full cursor-pointer rounded border border-slate-200 bg-white"
                title="Background Color"
              />
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-slate-50 p-3">
          <div className="mb-3">
            <h3 className="text-sm font-semibold text-slate-700">Output</h3>
            <p className="text-xs text-slate-500">Add more images or download the generated sheet.</p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-1">
            <label className="flex h-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white px-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50">
              <input
                accept="image/jpeg, image/png, image/svg+xml"
                type="file"
                className="sr-only"
                onChange={handleImageChange}
                multiple
              />
              Upload images
            </label>

            <button
              type="button"
              title="Download image"
              onClick={downloadCanvas}
              disabled={!hasDownloadableOutput}
              className={twMerge(
                "flex h-10 items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors",
                hasDownloadableOutput
                  ? "border-blue-600 bg-blue-600 text-white hover:bg-blue-700"
                  : "cursor-not-allowed border-slate-200 bg-slate-200 text-slate-400"
              )}>
              Download
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

SegmentedButton.propTypes = {
  active: PropTypes.bool,
  disabled: PropTypes.bool,
  onClick: PropTypes.func,
  children: PropTypes.node,
  title: PropTypes.string,
};

IconLabel.propTypes = {
  children: PropTypes.node,
  label: PropTypes.string.isRequired,
};

GridTools.propTypes = {
  downloadCanvas: PropTypes.func.isRequired,
  handleImageChange: PropTypes.func.isRequired,
  totalImages: PropTypes.number.isRequired,
  visibleImagesCount: PropTypes.number.isRequired,
  activeImage: PropTypes.shape({
    id: PropTypes.string.isRequired,
    numRows: PropTypes.number,
    numCols: PropTypes.number,
    isPortrait: PropTypes.bool,
  }),
  onEditActiveImage: PropTypes.func.isRequired,
  hasDownloadableOutput: PropTypes.bool.isRequired,
};

export default GridTools;
