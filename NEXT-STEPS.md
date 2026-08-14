# NEXT STEPS

Project: `rc-crop-print`
Branch: `feature/additional-features`
Latest pushed commit: `de2674b` - `Polish multi-image controls`

## Current status

The app now supports both single-image and multiple-image workflows.

### Completed multi-image behavior
- Multiple uploaded images are supported
- Each image has its own:
  - crop result
  - rows
  - columns
  - portrait / landscape mode
  - show / hide state
- Thumbnail order controls canvas block order
- Selected images render as repeated blocks stacked vertically in thumbnail order
- Active thumbnail border indicates which image the toolbar affects
- Checkbox controls whether the image is shown on the canvas
- Crop UI is shown in a modal instead of always being visible
- Remove image action exists in the thumbnail strip
- Default per-image values:
  - rows: `1`
  - columns: `6`
  - portrait: `true`
  - selected: `true`

### Important rendering behavior
- In multiple mode, rows and columns define a repeated block for each image
- Blocks are rendered one after another vertically
- Landscape means the cropped image is rotated `90°`
- Landscape also swaps occupied width/height space on canvas
- Row layout is calculated per row, not by one shared height

## Key files
- `src/pages/CropAndGrid/CropAndGrid.jsx`
- `src/pages/CropAndGrid/SubComponents/GridTools.jsx`
- `src/pages/CropAndGrid/SubComponents/CropTools.jsx`
- `src/pages/CropAndGrid/SubComponents/ImageThumbnailList.jsx`
- `src/store/slices/cropSlice.js`

## Validation already done
- `npm run build` passed
- Diagnostics were clean on the recently changed files

## Recommended next improvement
1. Add thumbnail reordering controls
   - move left / right
   - keep UI compact and mobile-friendly
   - canvas output should continue following thumbnail order

## Optional later improvements
2. Add next / previous navigation in crop modal
3. Improve hidden thumbnail styling
4. Add a small compact status hint for active image settings

## Resume prompt for next chat
Use something like:

> Continue `rc-crop-print` on branch `feature/additional-features` from commit `de2674b`. Read `NEXT-STEPS.md` and continue with thumbnail reordering.
