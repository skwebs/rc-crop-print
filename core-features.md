# Core Features

## Image input
- Upload one or more images
- Supports JPEG, PNG, and SVG input files

## Image cropping
- Crop each image with a fixed `4:5` aspect ratio
- Adjust crop position before saving
- Rotate crop
- Flip crop horizontally
- Flip crop vertically
- Reset crop rotation
- Reset all crop adjustments

## Per-image settings
Each image can have its own:
- crop result
- row count
- column count
- portrait / landscape output mode
- visibility state for canvas output

## Multi-image print composition
- Multiple images can be included in one output sheet
- Each image forms its own repeated block
- Rows and columns define the repeated block size for that image
- Blocks render in image order
- Blocks stack vertically on the output page

## Image orientation handling
- Portrait mode keeps the cropped image in normal orientation
- Landscape mode rotates the cropped image by `90°`
- Rotated images use swapped width/height space in output

## Output page settings
- Paper sizes:
  - `A4`
  - `4x6`
  - `5x7`
- Page portrait / landscape mode
- Background color for image cells

## Canvas generation
- Generates the final layout on an HTML canvas
- Draws a colored background behind each image cell
- Draws a border around each output image
- Uses per-row height calculation in multi-image layout to avoid overlap issues

## Export
- Download the generated sheet as an image
- Uses source image MIME type when possible
- Output filename format:
  - `IMG_<timestamp>.<extension>`
