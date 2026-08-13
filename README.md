# RC Crop Print

RC Crop Print is a React-based image crop and print-layout tool for preparing repeated photo prints on a single sheet.

## Current Features

### 1. Image Upload
- Upload a single image from your device
- Supported input types:
  - JPEG
  - PNG
  - SVG

### 2. Fixed-Ratio Cropping
- Crop images using a fixed `4:5` aspect ratio
- Uses `CropperJS` for interactive image positioning
- Crop box is fixed for consistent output

### 3. Image Adjustments
- Rotate image with a slider from `-90°` to `90°`
- Flip image horizontally
- Flip image vertically
- Reset rotation
- Reset all crop adjustments

### 4. Cropped Output Generation
- Cropped image is exported at a fixed size:
  - `360 x 450` pixels
- Maintains a consistent portrait photo format for repeated print layouts

### 5. Grid-Based Print Layout
After cropping, the app generates a printable canvas containing repeated copies of the cropped image.

#### Supported paper sizes
- `A4`
- `4x6`
- `5x7`

#### Layout controls
- Select number of rows
- Select number of columns
- Toggle portrait / landscape page orientation
- Choose background color for each photo slot

### 6. Sheet Rendering
- Builds a print sheet on an HTML canvas
- Draws repeated copies of the cropped image
- Applies:
  - white page background
  - configurable slot background color
  - black border around each image
- Skips grid cells that overflow outside the selected paper size

### 7. Download Output
- Download the generated sheet as an image
- Output file uses the source image MIME type when possible
- File name format:
  - `IMG_<timestamp>.<extension>`

### 8. Re-upload and Re-crop Flow
- Upload a new image after generating a layout
- Re-crop the current image without restarting the app

## Current User Flow
1. Upload an image
2. Adjust crop position
3. Rotate / flip if needed
4. Crop the image
5. Choose paper size and grid settings
6. Preview generated sheet
7. Download the final output image

## Tech Stack
- React 18
- Vite
- Redux Toolkit
- React Redux
- React Router DOM
- CropperJS
- Tailwind CSS

## Project Structure
- `src/pages/CropAndGrid/CropAndGrid.jsx` - main crop and grid workflow
- `src/pages/CropAndGrid/SubComponents/CropTools.jsx` - crop controls UI
- `src/pages/CropAndGrid/SubComponents/GridTools.jsx` - grid and export controls UI
- `src/store/slices/cropSlice.js` - shared app state

## Current Limitations
- Only one active tool/page is exposed in routing
- Crop ratio is fixed to `4:5`
- Cropped output size is fixed to `360 x 450`
- Grid gap and margin are not user-configurable
- Rows and columns are selected manually
- No auto-fit layout calculation
- No PDF export or direct print support yet

## Development

### Install dependencies
```bash
npm install
```

### Start development server
```bash
npm run dev
```

### Build for production
```bash
npm run build
```

### Run lint
```bash
npm run lint
```
