import PropTypes from "prop-types";

import Select from "../../../components/elements/select/Select";
import { useDispatch, useSelector } from "react-redux";
import {
  setIsLandscapeLayout,
  setNumRows,
  setNumCols,
  setPaperSize,
  setBackgroundColor,
  setLayoutMode,
  setImageGridSize,
  setImagePortraitMode,
} from "../../../store/slices/cropSlice";

const GridTools = ({
  paperSizeOptions,
  rowOptions,
  colOptions,
  downloadCanvas,
  handleImageChange,
  totalImages,
  visibleImagesCount,
  activeImage,
  onEditActiveImage,
}) => {
  const dispatch = useDispatch();
  const isLandscapeLayout = useSelector((state) => state.isLandscapeLayout);
  const numRows = useSelector((state) => state.numRows);
  const numCols = useSelector((state) => state.numCols);
  const paperSize = useSelector((state) => state.paperSize);
  const backgroundColor = useSelector((state) => state.backgroundColor);
  const layoutMode = useSelector((state) => state.layoutMode);

  const selectedImageRows = activeImage?.numRows ?? 1;
  const selectedImageCols = activeImage?.numCols ?? 1;
  const selectedImageIsPortrait = activeImage?.isPortrait ?? true;

  const handleRowsChange = (value) => {
    const parsedValue = parseInt(value, 10);

    if (layoutMode === "multiple" && activeImage) {
      dispatch(
        setImageGridSize({
          id: activeImage.id,
          numRows: parsedValue,
        })
      );
      return;
    }

    dispatch(setNumRows(parsedValue));
  };

  const handleColsChange = (value) => {
    const parsedValue = parseInt(value, 10);

    if (layoutMode === "multiple" && activeImage) {
      dispatch(
        setImageGridSize({
          id: activeImage.id,
          numCols: parsedValue,
        })
      );
      return;
    }

    dispatch(setNumCols(parsedValue));
  };

  return (
    <>
      <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-semibold text-slate-700">Mode</span>
              <Select
                title="Layout Mode"
                value={layoutMode}
                onChange={(e) => dispatch(setLayoutMode(e.target.value))}>
                <option value="single">Single image repeat</option>
                <option value="multiple">Multiple images grid</option>
              </Select>
            </div>
          </div>

          {layoutMode === "multiple" && (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="mb-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-slate-700">Active Image</h3>
                  <p className="text-xs text-slate-500">
                    These controls affect the active thumbnail only.
                  </p>
                </div>
                {activeImage && (
                  <span className="self-start rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700 sm:self-auto">
                    Active selected
                  </span>
                )}
              </div>

              {activeImage ? (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  <button
                    type="button"
                    onClick={onEditActiveImage}
                    className="h-9 px-3 rounded border border-gray-300 bg-gray-50 text-sm text-gray-700 hover:bg-white">
                    Edit Active Image
                  </button>

                  <Select
                    title="Selected image rows"
                    value={selectedImageRows}
                    onChange={(e) => handleRowsChange(e.target.value)}>
                    {rowOptions}
                  </Select>

                  <Select
                    title="Selected image columns"
                    value={selectedImageCols}
                    onChange={(e) => handleColsChange(e.target.value)}>
                    {colOptions}
                  </Select>

                  <input
                    type="checkbox"
                    id="image-portrait-option"
                    checked={selectedImageIsPortrait}
                    className="hidden peer"
                    onChange={(e) =>
                      dispatch(
                        setImagePortraitMode({
                          id: activeImage.id,
                          isPortrait: e.target.checked,
                        })
                      )
                    }
                  />
                  <label
                    htmlFor="image-portrait-option"
                    title="Toggle Active Image Portrait/Landscape"
                    className="label-hover h-9 px-3 flex justify-center items-center bg-gray-50 border border-gray-300 rounded text-gray-700 cursor-pointer peer-checked:bg-blue-600 peer-checked:text-white transition-all text-sm">
                    {selectedImageIsPortrait ? "Portrait" : "Landscape"}
                  </label>
                </div>
              ) : (
                <p className="text-sm text-slate-500">Select a thumbnail to edit its settings.</p>
              )}
            </div>
          )}

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="mb-2">
              <h3 className="text-sm font-semibold text-slate-700">Page Layout</h3>
              <p className="text-xs text-slate-500">
                These settings control the output page and download.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              <Select
                title="Select Page Size"
                value={paperSize}
                onChange={(e) => dispatch(setPaperSize(e.target.value))}>
                {paperSizeOptions}
              </Select>

              {layoutMode === "single" && (
                <>
                  <Select
                    title="Select Number of Row"
                    value={numRows}
                    onChange={(e) => handleRowsChange(e.target.value)}>
                    {rowOptions}
                  </Select>

                  <Select
                    title="Select Number of Column"
                    value={numCols}
                    onChange={(e) => handleColsChange(e.target.value)}>
                    {colOptions}
                  </Select>
                </>
              )}

              <div className="flex h-9 items-center gap-2 rounded border border-gray-300 bg-white px-2">
                <span className="text-xs text-slate-500">Bg</span>
                <input
                  type="color"
                  value={backgroundColor}
                  onChange={(e) => dispatch(setBackgroundColor(e.target.value))}
                  className="h-7 w-7 rounded border border-gray-300 cursor-pointer"
                  title="Background Color"
                />
              </div>

              <input
                type="checkbox"
                id="react-option"
                checked={isLandscapeLayout}
                className="hidden peer"
                onChange={(e) => dispatch(setIsLandscapeLayout(e.target.checked))}
              />
              <label
                htmlFor="react-option"
                title="Toggle Page Landscape"
                className="label-hover h-9 px-3 flex justify-center items-center bg-gray-50 border border-gray-300 rounded text-gray-700 cursor-pointer peer-checked:bg-green-600 peer-checked:text-white transition-all text-sm">
                {isLandscapeLayout ? "Page Landscape" : "Page Portrait"}
              </label>

              <div>
                <input
                  accept="image/jpeg, image/png, image/svg+xml"
                  type="file"
                  id="re-upload-img"
                  className="sr-only peer"
                  onChange={handleImageChange}
                  multiple={layoutMode === "multiple"}
                />
                <label
                  htmlFor="re-upload-img"
                  className="label-hover h-9 w-full flex justify-center items-center bg-gray-50 border border-gray-300 rounded cursor-pointer text-sm text-gray-700"
                  title={layoutMode === "multiple" ? "Upload Images" : "Upload New Image"}>
                  Upload
                </label>
              </div>

              <button
                type="button"
                title="Download image"
                onClick={() => downloadCanvas()}
                className="h-9 px-3 rounded border border-gray-300 bg-gray-50 text-sm text-gray-700 hover:bg-white">
                Download
              </button>
            </div>
          </div>
        </div>
      </div>

      {layoutMode === "multiple" && totalImages > 0 && (
        <div className="mt-3 mb-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
          <p>
            Uploaded: <span className="font-medium">{totalImages}</span> | Selected for canvas: <span className="font-medium">{visibleImagesCount}</span>
          </p>
          {activeImage && (
            <p className="mt-1 text-xs text-slate-600">
              Active image block: <span className="font-medium">{selectedImageRows}</span> row(s) × <span className="font-medium">{selectedImageCols}</span> column(s) | Orientation: <span className="font-medium">{selectedImageIsPortrait ? "Portrait" : "Landscape"}</span>
            </p>
          )}
        </div>
      )}
    </>
  );
};

GridTools.propTypes = {
  paperSizeOptions: PropTypes.array.isRequired,
  rowOptions: PropTypes.array.isRequired,
  colOptions: PropTypes.array.isRequired,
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
};

export default GridTools;
