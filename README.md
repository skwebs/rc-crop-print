# RC Crop Print

RC Crop Print is a React-based image crop and print-layout tool for preparing repeated photo prints on a single sheet.

## Current Features

### 1. Two layout modes
- `Single image repeat`
- `Multiple images grid`

These modes share the same main page and print-sheet workflow.

### 2. Image upload
- Upload a single image in single mode
- Upload multiple images in multiple mode
- Supported input types:
  - JPEG
  - PNG
  - SVG

### 3. Fixed-ratio crop editing
- Crop images using a fixed `4:5` aspect ratio
- Uses `CropperJS` for interactive image positioning
- Crop editing supports:
  - rotate
  - flip horizontally
  - flip vertically
  - reset rotation
  - reset all

### 4. Crop editing modal
- Crop UI opens only when editing an image
- In multiple mode, the active image can be edited from the main tool group
- Keeps the main page focused on layout and output preview

### 5. Single image repeat mode
- Upload one image
- Crop it
- Repeat that image across the sheet using selected rows and columns
- Supports page portrait / landscape toggle

### 6. Multiple images mode
- Upload multiple images
- Show thumbnails at the top of the page
- Click a thumbnail to make it the active image
- Active image is indicated by a blue border
- Each thumbnail has a checkbox to control whether it is shown on the canvas
- Tool controls act on the active image

### 7. Per-image layout in multiple mode
Each selected image can have its own:
- row count
- column count
- portrait / landscape output orientation

In multiple mode:
- each image forms its own repeated block
- rows and columns define the block shape for that image
- blocks render in thumbnail order
- blocks stack vertically on the page

### 8. Page and output controls
- Supported paper sizes:
  - `A4`
  - `4x6`
  - `5x7`
- Page portrait / landscape toggle
- Background color picker
- Download final output image

### 9. Canvas rendering behavior
- Builds the final print sheet on an HTML canvas
- Uses white page background
- Draws a colored background behind each image cell
- Draws a black border around each output image
- In multiple mode, row layout is calculated per row to avoid overlap issues when orientations differ

### 10. Image orientation in multiple mode
- Each active image can be set to:
  - `Portrait`
  - `Landscape`
- Landscape mode rotates the cropped image by `90°`
- Rotated images also occupy swapped width/height space on the canvas

### 11. Download output
- Download the generated sheet as an image
- Output file uses the source image MIME type when possible
- File name format:
  - `IMG_<timestamp>.<extension>`

## Current User Flow

### Single mode
1. Upload an image
2. Edit crop if needed
3. Set rows, columns, paper size, page orientation, and background color
4. Preview generated sheet
5. Download output

### Multiple mode
1. Upload multiple images
2. Choose the active image from the thumbnail strip
3. Use checkbox to show or hide images on the canvas
4. Edit the active image when needed
5. Set rows, columns, and image orientation for the active image
6. Preview generated sheet
7. Download output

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
- `src/pages/CropAndGrid/SubComponents/CropTools.jsx` - crop modal UI
- `src/pages/CropAndGrid/SubComponents/GridTools.jsx` - grid, layout, and export controls
- `src/pages/CropAndGrid/SubComponents/ImageThumbnailList.jsx` - thumbnail strip for multi-image mode
- `src/store/slices/cropSlice.js` - shared app state

## Current Limitations
- Only one active tool/page is exposed in routing
- Crop ratio is currently fixed to `4:5`
- Cropped base output size is fixed to `360 x 450`
- Grid gap and margin are not user-configurable
- No PDF export or direct print support yet
- No advanced drag-and-drop block reordering yet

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
