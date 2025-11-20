# Video Optimization Guide

## Current Video
- **File**: `wellness-carousel/public/background-video.mp4`
- **Size**: 7.7MB
- **Usage**: Background video in features outro section

## Recommended Optimizations

### Option 1: Use Online Tool (Easiest)
1. Go to https://www.freeconvert.com/video-compressor
2. Upload `background-video.mp4`
3. Settings:
   - Target size: 2-3 MB
   - Quality: Medium-High
   - Resolution: 1920x1080 (if larger, reduce to 1280x720)
   - Format: MP4 (H.264)
4. Download optimized video
5. Replace original file

### Option 2: Install FFmpeg (Best Quality)
```bash
# Install via Chocolatey
choco install ffmpeg

# Or download from: https://ffmpeg.org/download.html
```

Then run:
```bash
cd wellness-carousel/public
ffmpeg -i background-video.mp4 -vcodec libx264 -crf 28 -preset slow -vf "scale=1280:-2" background-video-optimized.mp4
```

### Option 3: Convert to WebM (Modern Format)
```bash
ffmpeg -i background-video.mp4 -c:v libvpx-vp9 -crf 30 -b:v 0 -vf "scale=1280:-2" background-video.webm
```

Then update HTML to use both formats:
```html
<video autoplay muted loop playsinline preload="auto">
  <source src="/background-video.webm" type="video/webm">
  <source src="/background-video.mp4" type="video/mp4">
</video>
```

## Expected Results
- **Original**: 7.7MB
- **Optimized**: 2-3MB (60-70% reduction)
- Quality will remain high for background video use

## Alternative: Replace with Image
If the video isn't essential, consider replacing it with a high-quality image:
1. Extract a frame: `ffmpeg -i background-video.mp4 -frames:v 1 background-image.jpg`
2. Optimize with Sharp (already optimized in project)
3. Update HTML to use image instead
4. This would save 7+ MB
