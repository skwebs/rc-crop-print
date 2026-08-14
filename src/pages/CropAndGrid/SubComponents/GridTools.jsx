import PropTypes from "prop-types";
import ButtonIcon from "../../../components/elements/Button/ButtonIcon";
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
      <div className="py-2 flex gap-2 flex-wrap items-center">
        <div className="flex gap-1 flex-wrap items-center">
          <div>
            <Select
              title="Layout Mode"
              value={layoutMode}
              onChange={(e) => dispatch(setLayoutMode(e.target.value))}>
              <option value="single">Single image repeat</option>
              <option value="multiple">Multiple images grid</option>
            </Select>
          </div>
          <div>
            <Select
              title="Select Page Size"
              value={paperSize}
              onChange={(e) => dispatch(setPaperSize(e.target.value))}>
              {paperSizeOptions}
            </Select>
          </div>
          <div>
            <Select
              title={layoutMode === "multiple" ? "Selected image rows" : "Select Number of Row"}
              value={layoutMode === "multiple" ? selectedImageRows : numRows}
              onChange={(e) => handleRowsChange(e.target.value)}>
              {rowOptions}
            </Select>
          </div>
          <div>
            <Select
              title={layoutMode === "multiple" ? "Selected image columns" : "Select Number of Column"}
              value={layoutMode === "multiple" ? selectedImageCols : numCols}
              onChange={(e) => handleColsChange(e.target.value)}>
              {colOptions}
            </Select>
          </div>

          <div className="flex items-center">
            <input
              type="color"
              value={backgroundColor}
              onChange={(e) => dispatch(setBackgroundColor(e.target.value))}
              className="h-9 w-9 rounded border border-gray-300 cursor-pointer"
              title="Background Color"
            />
          </div>

          <div>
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
              className="label-hover h-9 w-9 flex justify-center items-center bg-gray-50 border border-gray-300 rounded text-gray-700 cursor-pointer peer-checked:bg-green-600 peer-checked:text-white transition-all">
              {isLandscapeLayout ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="h-6" viewBox="0 0 16 16">
                  <path d="M8 9.05a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
                  <path d="M2 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H2Zm10.798 11c-.453-1.27-1.76-3-4.798-3-3.037 0-4.345 1.73-4.798 3H2a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-1.202Z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" height="1.2em" fill="currentColor" viewBox="0 0 384 512">
                  <path d="M384 64c0-35.3-28.7-64-64-64H64C28.7 0 0 28.7 0 64V448c0 35.3 28.7 64 64 64H320c35.3 0 64-28.7 64-64l0-384zM128 192a64 64 0 1 1 128 0 64 64 0 1 1 -128 0zM80 356.6c0-37.9 30.7-68.6 68.6-68.6h86.9c37.9 0 68.6 30.7 68.6 68.6c0 15.1-12.3 27.4-27.4 27.4H107.4C92.3 384 80 371.7 80 356.6z" />
                </svg>
              )}
            </label>
          </div>

          {layoutMode === "multiple" && activeImage && (
            <>
              <button
                type="button"
                onClick={onEditActiveImage}
                className="h-9 px-3 rounded border border-gray-300 bg-gray-50 text-sm text-gray-700 hover:bg-white">
                Edit
              </button>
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
            </>
          )}
        </div>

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
            className="label-hover w-9 h-9 flex justify-center items-center bg-gray-50 border border-gray-300 rounded cursor-pointer"
            title={layoutMode === "multiple" ? "Upload Images" : "Upload New Image"}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5">
              <path d="M9.25 13.25a.75.75 0 001.5 0V4.636l2.955 3.129a.75.75 0 001.09-1.03l-4.25-4.5a.75.75 0 00-1.09 0l-4.25 4.5a.75.75 0 101.09 1.03L9.25 4.636v8.614z" />
              <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
            </svg>
          </label>
        </div>

        <ButtonIcon title="Download image" onClick={() => downloadCanvas()}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
          </svg>
        </ButtonIcon>
      </div>

      {layoutMode === "multiple" && totalImages > 0 && (
        <div className="mb-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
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
