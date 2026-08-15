import Cropper from "cropperjs";
import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import "cropperjs/dist/cropper.css";
import GridTools from "./SubComponents/GridTools";
import CropTools from "./SubComponents/CropTools";
import ImageThumbnailList from "./SubComponents/ImageThumbnailList";
import { useSelector, useDispatch } from "react-redux";
import {
  addImages,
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
  const isImageLoaded = useSelector((state) => state.isImageLoaded);
  const targetImageWidth = useSelector((state) => state.targetImageWidth);
  const targetImageHeight = useSelector((state) => state.targetImageHeight);
  const backgroundColor = useSelector((state) => state.backgroundColor);
  const isLandscapeLayout = useSelector((state) => state.isLandscapeLayout);
  const paperSizeKey = useSelector((state) => state.paperSize);

  const imageRef = useRef(null);
  const canvasRef = useRef(null);
  const cropperRef = useRef(null);
  const uploadInputRef = useRef(null);

  const [rotateValue, setRotateValue] = useState(0);
  const [outputCanvasImageBlob, setOutputCanvasImageBlob] = useState(null);
  const [isToolsDrawerOpen, setIsToolsDrawerOpen] = useState(false);

  useEffect(() => {
    dispatch(setTitle("Crop & Grid"));
  }, [dispatch]);

  const activeImage = useMemo(
    () => images.find((image) => image.id === activeImageId) ?? null,
    [images, activeImageId],
  );

  const editingImage = useMemo(
    () => images.find((image) => image.id === editingImageId) ?? null,
    [images, editingImageId],
  );

  const drawableImages = useMemo(
    () => images.filter((image) => image.croppedDataUrl && image.isSelected),
    [images],
  );

  const visibleImagesCount = drawableImages.length;

  const multiModeBlocks = useMemo(
    () =>
      drawableImages.map((image) => ({
        image,
        rows: Math.max(image.numRows || 1, 1),
        cols: Math.max(image.numCols || 1, 1),
        isPortrait: image.isPortrait !== false,
      })),
    [drawableImages],
  );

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
    dispatch(addImages(imageItems));

    if (imageItems[0]) {
      dispatch(setActiveImageId(imageItems[0].id));
      dispatch(setEditingImageId(imageItems[0].id));
    }

    event.target.value = "";
    setIsToolsDrawerOpen(false);
  };

  const openUploadPicker = () => {
    uploadInputRef.current?.click();
  };

  const handleThumbnailWheelScroll = (event) => {
    const hasHorizontalOverflow =
      event.currentTarget.scrollWidth > event.currentTarget.clientWidth;
    if (!hasHorizontalOverflow) {
      return;
    }

    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      event.currentTarget.scrollLeft += event.deltaY;
    }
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
        croppedDataUrl: croppedImageData.toDataURL(
          editingImage.mimeType || "image/png",
        ),
      }),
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
    [],
  );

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

    if (!multiModeBlocks.length) {
      setOutputCanvasImageBlob(null);
      return;
    }

    Promise.all(
      multiModeBlocks.map(async (block) => ({
        ...block,
        sourceImage: await loadImage(block.image.croppedDataUrl),
      })),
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
            const {
              sourceImage,
              x,
              width: cellWidth,
              height: cellHeight,
              isPortrait,
            } = cell;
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
                cellWidth,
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
    drawableImages,
    multiModeBlocks,
    isLandscapeLayout,
    paperSize,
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

  const toolsPanel = (
    <GridTools
      handleImageChange={handleImageChange}
      downloadCanvas={downloadCanvas}
      totalImages={images.length}
      visibleImagesCount={visibleImagesCount}
      activeImage={activeImage}
      hasDownloadableOutput={Boolean(outputCanvasImageBlob)}
      onEditActiveImage={() => {
        if (activeImageId) {
          dispatch(setEditingImageId(activeImageId));
          setIsToolsDrawerOpen(false);
        }
      }}
    />
  );

  return (
    <div className="w-full">
      <div className="mx-auto max-w-screen-2xl px-4 py-4 lg:px-6">
        <input
          ref={uploadInputRef}
          accept="image/jpeg, image/png, image/svg+xml"
          type="file"
          className="sr-only"
          onChange={handleImageChange}
          multiple
        />

        <div className="sticky top-0 z-20 mb-4">
          <ImageThumbnailList
            images={images}
            activeImageId={activeImageId}
            onSelectImage={(id) => dispatch(setActiveImageId(id))}
            onToggleImage={(id) => dispatch(toggleImageSelected(id))}
            onRemoveImage={(id) => dispatch(removeImage(id))}
            onUploadMore={openUploadPicker}
            onScroll={handleThumbnailWheelScroll}
          />
        </div>

        <div className="grid gap-4 lg:h-[calc(100vh-120px)] lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_400px]">
          <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:h-full lg:min-h-0">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-slate-800">
                  Print preview
                </h2>
                <p className="text-xs text-slate-500">
                  Preview updates from visible, cropped thumbnails in order.
                </p>
              </div>
              {images.length > 0 && (
                <div className="rounded-full text-nowrap bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                  {visibleImagesCount} shown
                </div>
              )}
            </div>

            {drawableImages.length > 0 ? (
              <div className="overflow-x-hidden overflow-y-auto rounded-xl bg-slate-50 p-2 sm:p-3 lg:h-[calc(100%-52px)]">
                <div className="flex min-h-full min-w-0 justify-center">
                  <canvas
                    className="block h-auto w-full max-w-full object-contain shadow-lg sm:w-auto"
                    ref={canvasRef}
                  />
                </div>
              </div>
            ) : !isImageLoaded ? (
              <button
                type="button"
                onClick={openUploadPicker}
                className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-300 bg-slate-50 px-6 py-16 text-center transition-colors hover:border-blue-500 hover:bg-blue-50"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-blue-300 text-2xl font-light text-blue-600">
                  +
                </div>
                <div className="text-base font-semibold text-slate-700">
                  Upload images
                </div>
                <div className="mt-1 text-sm text-slate-500">
                  Start by adding one or more images to crop and arrange.
                </div>
              </button>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 px-6 py-16 text-center text-sm text-slate-500">
                No visible cropped images to preview. Select the eye icon and
                crop at least one image.
              </div>
            )}
          </section>

          <aside className="hidden lg:block lg:h-full lg:min-h-0 lg:overflow-hidden">
            {toolsPanel}
          </aside>
        </div>

        {isToolsDrawerOpen && (
          <div className="fixed inset-x-0 bottom-0 z-30 lg:hidden pointer-events-none ">
            <div className="pointer-events-auto mx-2 mb-2 flex max-h-[62vh]  flex-col overflow-hidden rounded-t-3xl rounded-b-2xl border border-slate-200 bg-slate-400 shadow-2xl">
              <div className="relative flex flex-shrink-0 items-center justify-center   p-2 ">
                <button
                  type="button"
                  onClick={() => setIsToolsDrawerOpen(false)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-600"
                >
                  Close
                </button>
              </div>
              <div className="min-h-0 flex-1 px-4 bg-slate-400 overflow-y-auto">
                {toolsPanel}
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
        {!isToolsDrawerOpen && (
          <button
            type="button"
            onClick={() => setIsToolsDrawerOpen(true)}
            className="fixed bottom-4 right-4 z-20 flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-lg lg:hidden"
          >
            Tools
          </button>
        )}
      </div>
    </div>
  );
};

export default CropAndGrid;
