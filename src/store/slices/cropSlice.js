import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  images: [],
  activeImageId: null,
  editingImageId: null,
  layoutMode: "single",
  isImageLoaded: false,
  targetImageWidth: 360,
  targetImageHeight: 450,
  backgroundColor: "#008080",
  numRows: 1,
  numCols: 6,
  paperSize: "A4",
  isLandscapeLayout: false,
  title: null,
};

export const cropSlice = createSlice({
  name: "crop",
  initialState,
  reducers: {
    addImages(state, action) {
      const newImages = action.payload;
      state.images.push(...newImages);

      if (!state.activeImageId && newImages.length > 0) {
        state.activeImageId = newImages[0].id;
      }

      if (!state.editingImageId && newImages.length > 0) {
        state.editingImageId = newImages[0].id;
      }

      state.isImageLoaded = state.images.length > 0;
    },
    replaceImages(state, action) {
      state.images = action.payload;
      state.activeImageId = state.images[0]?.id ?? null;
      state.editingImageId = state.images[0]?.id ?? null;
      state.isImageLoaded = state.images.length > 0;
    },
    setActiveImageId(state, action) {
      state.activeImageId = action.payload;
    },
    setEditingImageId(state, action) {
      state.editingImageId = action.payload;
    },
    setImageCroppedDataUrl(state, action) {
      const { id, croppedDataUrl } = action.payload;
      const image = state.images.find((item) => item.id === id);
      if (image) {
        image.croppedDataUrl = croppedDataUrl;
      }
    },
    setImageGridSize(state, action) {
      const { id, numRows, numCols } = action.payload;
      const image = state.images.find((item) => item.id === id);
      if (image) {
        if (typeof numRows === "number") {
          image.numRows = numRows;
        }
        if (typeof numCols === "number") {
          image.numCols = numCols;
        }
      }
    },
    setImagePortraitMode(state, action) {
      const { id, isPortrait } = action.payload;
      const image = state.images.find((item) => item.id === id);
      if (image) {
        image.isPortrait = isPortrait;
      }
    },
    toggleImageSelected(state, action) {
      const image = state.images.find((item) => item.id === action.payload);
      if (image) {
        image.isSelected = !image.isSelected;
      }
    },
    removeImage(state, action) {
      const removeId = action.payload;
      const removeIndex = state.images.findIndex((item) => item.id === removeId);

      if (removeIndex === -1) {
        return;
      }

      state.images.splice(removeIndex, 1);

      if (state.activeImageId === removeId) {
        state.activeImageId = state.images[removeIndex]?.id ?? state.images[removeIndex - 1]?.id ?? null;
      }

      if (state.editingImageId === removeId) {
        state.editingImageId = null;
      }

      state.isImageLoaded = state.images.length > 0;
    },
    clearAllImages(state) {
      state.images = [];
      state.activeImageId = null;
      state.editingImageId = null;
      state.isImageLoaded = false;
    },
    setLayoutMode(state, action) {
      state.layoutMode = action.payload;
      if (action.payload === "single" && state.images.length > 1) {
        state.images = state.images.slice(0, 1);
        state.activeImageId = state.images[0]?.id ?? null;
        state.editingImageId = state.images[0]?.id ?? null;
      }
      state.isImageLoaded = state.images.length > 0;
    },
    setIsImageLoaded(state, action) {
      state.isImageLoaded = action.payload;
    },
    setTargetImageWidth(state, action) {
      state.targetImageWidth = action.payload;
    },
    setTargetImageHeight(state, action) {
      state.targetImageHeight = action.payload;
    },
    setBackgroundColor(state, action) {
      state.backgroundColor = action.payload;
    },
    setNumRows(state, action) {
      state.numRows = action.payload;
    },
    setNumCols(state, action) {
      state.numCols = action.payload;
    },
    setPaperSize(state, action) {
      state.paperSize = action.payload;
    },
    setIsLandscapeLayout(state, action) {
      state.isLandscapeLayout = action.payload;
    },
    setTitle(state, action) {
      state.title = action.payload;
    },
  },
});

export const {
  addImages,
  replaceImages,
  setActiveImageId,
  setEditingImageId,
  setImageCroppedDataUrl,
  setImageGridSize,
  setImagePortraitMode,
  toggleImageSelected,
  removeImage,
  clearAllImages,
  setLayoutMode,
  setIsImageLoaded,
  setTargetImageWidth,
  setTargetImageHeight,
  setBackgroundColor,
  setNumRows,
  setNumCols,
  setPaperSize,
  setIsLandscapeLayout,
  setTitle,
} = cropSlice.actions;

export default cropSlice.reducer;
