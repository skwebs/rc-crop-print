import Cropper from "cropperjs";
import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import "cropperjs/dist/cropper.css";
import GridTools from "./SubComponents/GridTools";
import CropTools from "./SubComponents/CropTools";
import ImageThumbnailList from "./SubComponents/ImageThumbnailList";
import { useSelector, useDispatch } from "react-redux";
import {
  addImages,
  replaceImages,
  removeImage,
  setActiveImageId,
  setEditingImageId,
  setImageCroppedDataUrl,
  setTitle,
  toggleImageSelected,
} from "../../store/slices/cropSlice";

const CropAndGrid = () => {
  const dispatch = useDispatch();
  const images = useSelector((state) => state.images);
  const activeImageId = useSelector((state) => state.activeImageId);
  const editingImageId = useSelector((state) => state.editingImageId);
  const layoutMode = useSelector((state) => state.layoutMode);
  const isImageLoaded = useSelector((state) => state.isImageLoaded);
  const targetImageWidth = useSelector((state) => state.targetImageWidth);
  const targetImageHeight = useSelector((state) => state.targetImageHeight);
  const backgroundColor = useSelector((state) => state.backgroundColor);
  const numRows = useSelector((state) => state.numRows);
  const numCols = useSelector((state) => state.numCols);
  const isLandscapeLayout = useSelector((state) => state.isLandscapeLayout);
  const paperSizeKey = useSelector((state) => state.paperSize);

  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const cropperRef = useRef(null);

  const [rotateValue, setRotateValue] = useState(0);
  const [outputCanvasImageBlob, setOutputCanvasImageBlob] = useState(null);

  useEffect(() => {
    dispatch(setTitle("Crop & Grid"));
  }, [dispatch]);

  const activeImage = useMemo(
    () => images.find((image) => image.id === activeImageId) ?? null,
    [images, activeImageId]
  );

  const editingImage = useMemo(
    () => images.find((image) => image.id === editingImageId) ?? null,
    [images, editingImageId]
  );

  const drawableImages = useMemo(() => {
    const cropped = images.filter((image) => image.croppedDataUrl && image.isSelected);
    if (layoutMode === "single") {
      return cropped.slice(0, 1);
    }
    return cropped;
  }, [images, layoutMode]);

  const visibleImagesCount = drawableImages.length;

  const multiModeBlocks = useMemo(() => {
    if (layoutMode !== "multiple") {
      return [];
    }

    return drawableImages.map((image) => ({
      image,
      rows: Math.max(image.numRows || 1, 1),
      cols: Math.max(image.numCols || 1, 1),
      isPortrait: image.isPortrait !== false,
    }));
  }, [drawableImages, layoutMode]);

  const initCropper = useCallback(() => {
    if (!imageRef.current) {
      return;
    }

    if (cropperRef.current) {
      cropperRef.current.destroy();
    }

    cropperRef.current = new Cropper(imageRef.current, {
      viewMode: 3,
      dragMode: "move",
      aspectRatio: 4 / 5,
      autoCropArea: 1,
      restore: false,
      modal: false,
      highlight: false,
      cropBoxMovable: false,
      cropBoxResizable: false,
      toggleDragModeOnDblclick: false,
      ready() {
        if (imageRef.current) {
          imageRef.current.style.visibility = "visible";
        }
      },
    });
  }, []);

  useEffect(() => {
    const imageElement = imageRef.current;

    if (!editingImage || !imageElement) {
      return;
    }

    imageElement.style.visibility = "hidden";
    imageElement.src = editingImage.originalUrl;
    setRotateValue(0);

    imageElement.onload = () => {
      initCropper();
    };

    return () => {
      imageElement.onload = null;
    };
  }, [editingImage, initCropper]);

  useEffect(() => {
    return () => {
      if (cropperRef.current) {
        cropperRef.current.destroy();
      }
    };
  }, []);

  const createImageItem = (file) => ({
    id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2, 8)}`,
    name: file.name,
    mimeType: file.type || "image/png",
    originalUrl: URL.createObjectURL(file),
    croppedDataUrl: null,
    isSelected: true,
    isPortrait: true,
    numRows: 1,
    numCols: 6,
  });

  const handleImageChange = (event) => {
    const selectedFiles = Array.from(event.target.files || []);

    if (!selectedFiles.length) {
      return;
    }

    const imageItems = selectedFiles.map(createImageItem);

    if (layoutMode === "single") {
      dispatch(replaceImages([imageItems[0]]));
      dispatch(setEditingImageId(imageItems[0].id));
      dispatch(setActiveImageId(imageItems[0].id));
    } else {
      dispatch(addImages(imageItems));
      if (imageItems[0]) {
        dispatch(setActiveImageId(imageItems[0].id));
      }
    }

    event.target.value = "";
  };

  const handleCropImage = () => {
    if (!cropperRef.current || !editingImage) {
      return;
    }

    const croppedImageData = cropperRef.current.getCroppedCanvas({
      width: targetImageWidth,
      height: targetImageHeight,
    });

    dispatch(
      setImageCroppedDataUrl({
        id: editingImage.id,
        croppedDataUrl: croppedImageData.toDataURL(editingImage.mimeType || "image/png"),
      })
    );
    dispatch(setEditingImageId(null));
  };

  const handleRotate = (value) => {
    const val = parseFloat(value);
    setRotateValue(val);
    if (cropperRef.current) {
      cropperRef.current.rotateTo(val);
    }
  };

  const handleFlip = (direction) => {
    if (cropperRef.current) {
      const imageData = cropperRef.current.getImageData();
      if (direction === "h") {
        cropperRef.current.scaleX(imageData.scaleX === 1 ? -1 : 1);
      } else {
        cropperRef.current.scaleY(imageData.scaleY === 1 ? -1 : 1);
      }
    }
  };

  const handleResetRotate = () => {
    setRotateValue(0);
    if (cropperRef.current) {
      cropperRef.current.rotateTo(0);
    }
  };

  const handleResetAll = () => {
    setRotateValue(0);
    if (cropperRef.current) {
      cropperRef.current.reset();
    }
  };

  const paperSizes = useMemo(
    () => ({
      A4: { width: 2480, height: 3505 },
      "4x6": { width: 1200, height: 1800 },
      "5x7": { width: 1500, height: 2100 },
    }),
    []
  );

  const paperSizeOptions = Object.entries(paperSizes).map(([label]) => (
    <option key={label} value={label}>
      Paper {label}
    </option>
  ));

  const paperSize = paperSizes[paperSizeKey] || paperSizes.A4;

  const drawImageGrid = useCallback(() => {
    const outputCanvas = canvasRef.current;
    if (!outputCanvas) {
      return;
    }

    const ctx = outputCanvas.getContext("2d");
    const width = isLandscapeLayout ? paperSize.height : paperSize.width;
    const height = isLandscapeLayout ? paperSize.width : paperSize.height;

    outputCanvas.width = width;
    outputCanvas.height = height;

    const photoResolution = 300;
    const screenResolution = 96;
    const scaleFactor = photoResolution / screenResolution;
    outputCanvas.style.maxWidth = `${width / scaleFactor}px`;

    ctx.clearRect(0, 0, outputCanvas.width, outputCanvas.height);
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, outputCanvas.width, outputCanvas.height);

    const gap = 40;
    const margin = gap / 2;

    const loadImage = (src) =>
      new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = src;
      });

    if (!drawableImages.length) {
      setOutputCanvasImageBlob(null);
      return;
    }

    if (layoutMode === "single") {
      const singleImage = drawableImages[0];

      loadImage(singleImage.croppedDataUrl)
        .then((sourceImage) => {
          for (let row = 0; row < numRows; row++) {
            for (let col = 0; col < numCols; col++) {
              const x = col * (targetImageWidth + gap) + margin;
              const y = row * (targetImageHeight + gap) + margin;

              if (x + targetImageWidth > width || y + targetImageHeight > height) {
                continue;
              }

              ctx.fillStyle = backgroundColor;
              ctx.fillRect(x, y, targetImageWidth, targetImageHeight);
              ctx.drawImage(sourceImage, x, y, targetImageWidth, targetImageHeight);
              ctx.strokeStyle = "black";
              ctx.lineWidth = 5;
              ctx.strokeRect(x, y, targetImageWidth, targetImageHeight);
            }
          }

          outputCanvas.toBlob((blob) => {
            setOutputCanvasImageBlob(blob);
          }, singleImage.mimeType || "image/png");
        })
        .catch(() => setOutputCanvasImageBlob(null));

      return;
    }

    if (!multiModeBlocks.length) {
      setOutputCanvasImageBlob(null);
      return;
    }

    Promise.all(
      multiModeBlocks.map(async (block) => ({
        ...block,
        sourceImage: await loadImage(block.image.croppedDataUrl),
      }))
    )
      .then((loadedBlocks) => {
        const rowLayouts = [];
        let currentY = margin;

        loadedBlocks.forEach((block) => {
          const { sourceImage, rows, cols, isPortrait } = block;
          const slotWidth = isPortrait ? targetImageWidth : targetImageHeight;
          const slotHeight = isPortrait ? targetImageHeight : targetImageWidth;

          for (let row = 0; row < rows; row += 1) {
            const cells = [];
            let rowMaxHeight = 0;

            for (let col = 0; col < cols; col += 1) {
              const x = col * (slotWidth + gap) + margin;
              const renderHeight = slotHeight;

              if (x + slotWidth > width) {
                continue;
              }

              rowMaxHeight = Math.max(rowMaxHeight, renderHeight);
              cells.push({
                sourceImage,
                x,
                width: slotWidth,
                height: renderHeight,
                isPortrait,
              });
            }

            if (!cells.length) {
              continue;
            }

            rowLayouts.push({
              y: currentY,
              height: rowMaxHeight,
              cells,
            });

            currentY += rowMaxHeight + gap;
          }
        });

        rowLayouts.forEach((rowLayout) => {
          if (rowLayout.y + rowLayout.height > height) {
            return;
          }

          rowLayout.cells.forEach((cell) => {
            const { sourceImage, x, width: cellWidth, height: cellHeight, isPortrait } = cell;
            const y = rowLayout.y;

            if (x + cellWidth > width || y + cellHeight > height) {
              return;
            }

            ctx.fillStyle = backgroundColor;
            ctx.fillRect(x, y, cellWidth, cellHeight);

            if (isPortrait) {
              ctx.drawImage(sourceImage, x, y, cellWidth, cellHeight);
            } else {
              ctx.save();
              ctx.translate(x + cellWidth / 2, y + cellHeight / 2);
              ctx.rotate(-Math.PI / 2);
              ctx.drawImage(
                sourceImage,
                -cellHeight / 2,
                -cellWidth / 2,
                cellHeight,
                cellWidth
              );
              ctx.restore();
            }

            ctx.strokeStyle = "black";
            ctx.lineWidth = 5;
            ctx.strokeRect(x, y, cellWidth, cellHeight);
          });
        });

        const mimeType = loadedBlocks[0]?.image?.mimeType || "image/png";
        outputCanvas.toBlob((blob) => {
          setOutputCanvasImageBlob(blob);
        }, mimeType);
      })
      .catch(() => setOutputCanvasImageBlob(null));
  }, [
    layoutMode,
    drawableImages,
    multiModeBlocks,
    isLandscapeLayout,
    paperSize,
    numCols,
    numRows,
    targetImageWidth,
    targetImageHeight,
    backgroundColor,
  ]);

  useEffect(() => {
    drawImageGrid();
  }, [drawImageGrid]);

  const downloadCanvas = () => {
    if (outputCanvasImageBlob) {
      const timestamp = new Date().getTime();
      const mimeType = drawableImages[0]?.mimeType || "image/png";
      const ext = mimeType.split("/")[1] || "png";
      const fileName = `IMG_${timestamp}.${ext}`;
      const link = document.createElement("a");
      link.download = fileName;
      link.href = URL.createObjectURL(outputCanvasImageBlob);
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 100);
    }
  };

  const gridRows = 10;
  const rowOptions = Array.from({ length: gridRows }).map((_, index) => {
    const rowNumber = index + 1;
    return (
      <option key={`row-${rowNumber}`} value={rowNumber}>
        Row {rowNumber}
      </option>
    );
  });

  const gridCols = 10;
  const colOptions = Array.from({ length: gridCols }).map((_, index) => {
    const colNumber = index + 1;
    return (
      <option key={`col-${colNumber}`} value={colNumber}>
        Column {colNumber}
      </option>
    );
  });

  return (
    <div className="w-full">
      <div className="max-w-screen-xl p-4 mx-auto">
        <div className="max-w-screen-sm mx-auto">
          {layoutMode === "multiple" && images.length > 0 && (
            <ImageThumbnailList
              images={images}
              activeImageId={activeImageId}
              onSelectImage={(id) => dispatch(setActiveImageId(id))}
              onToggleImage={(id) => dispatch(toggleImageSelected(id))}
              onRemoveImage={(id) => dispatch(removeImage(id))}
            />
          )}

          <GridTools
            handleImageChange={handleImageChange}
            colOptions={colOptions}
            downloadCanvas={downloadCanvas}
            paperSizeOptions={paperSizeOptions}
            rowOptions={rowOptions}
            totalImages={images.length}
            visibleImagesCount={visibleImagesCount}
            activeImage={activeImage}
            onEditActiveImage={() => {
              if (activeImageId) {
                dispatch(setEditingImageId(activeImageId));
              }
            }}
          />

          {drawableImages.length > 0 && <canvas className="w-full shadow-lg mb-4" ref={canvasRef} />}

          {!isImageLoaded && (
            <div className="relative rounded p-5 hover:bg-white inline-block shadow-md bg-slate-100 transition-all duration-100 w-full">
              <div className="shadow flex justify-center flex-col relative border border-blue-500 w-60 max-w-xs aspect-[4/5] overflow-hidden mx-auto">
                <div className="flex flex-col items-center p-6 text-center">
                  <div className="flex items-center flex-wrap justify-center">
                    Below click on
                    <div className="p-1 rounded mx-2 shadow border">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6">
                        <path d="M9.25 13.25a.75.75 0 001.5 0V4.636l2.955 3.129a.75.75 0 001.09-1.03l-4.25-4.5a.75.75 0 00-1.09 0l-4.25 4.5a.75.75 0 101.09 1.03L9.25 4.636v8.614z" />
                        <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
                      </svg>
                    </div>
                    for uploading image{layoutMode === "multiple" ? "s" : ""}.
                  </div>
                </div>
              </div>
            </div>
          )}

          {editingImage && (
            <CropTools
              handleCropImage={handleCropImage}
              handleRotate={handleRotate}
              handleFlip={handleFlip}
              handleResetRotate={handleResetRotate}
              handleResetAll={handleResetAll}
              rotateValue={rotateValue}
              activeImageName={editingImage?.name}
              onClose={() => dispatch(setEditingImageId(null))}
              imageRef={imageRef}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default CropAndGrid;
