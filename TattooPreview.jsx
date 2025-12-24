// TattooPreview.jsx - react-image-crop + improved canvas background removal
import React, { useState, useRef, useCallback } from "react";
import "./TattooPreview.css";
import ReactCrop from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";



const TattooPreview = () => {
  const [bodyImageUrl, setBodyImageUrl] = useState("");
  const [tattooImageUrl, setTattooImageUrl] = useState("");
  const [processedTattooUrl, setProcessedTattooUrl] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectedBodyPart, setSelectedBodyPart] = useState("arm");

  const [tattooPos, setTattooPos] = useState({ x: 80, y: 120 });
  const [tattooScale, setTattooScale] = useState(1);
  const [tattooRotation, setTattooRotation] = useState(0);

  const dragStateRef = useRef({ dragging: false, offsetX: 0, offsetY: 0 });
  const previewAreaRef = useRef(null);
  const bgCanvasRef = useRef(null);    // for background removal
  const cropCanvasRef = useRef(null);  // for cropping

  // crop state
  const [showCrop, setShowCrop] = useState(false);
  const [crop, setCrop] = useState({
    unit: "%",
    x: 10,
    y: 10,
    width: 80,
    height: 80,
  });
  const [completedCrop, setCompletedCrop] = useState(null);
  const cropImgRef = useRef(null);

  // -------- improved canvas background removal --------
  const removeBackground = useCallback((imageSrc) => {
    setIsProcessing(true);
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = bgCanvasRef.current;
      if (!canvas) {
        setProcessedTattooUrl(imageSrc);
        setIsProcessing(false);
        return;
      }
      const ctx = canvas.getContext("2d");
      canvas.width = img.width;
      canvas.height = img.height;

      // draw original
      ctx.drawImage(img, 0, 0);

      // small blur to smooth noise (if supported)
      try {
        ctx.filter = "blur(0.7px)";
        ctx.drawImage(canvas, 0, 0);
        ctx.filter = "none";
      } catch (e) {
        // ignore if not supported
      }

      let imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let data = imageData.data;

      // 1) sample background color from image borders only
      const bgSamples = [];
      const w = canvas.width;
      const h = canvas.height;
      const border = 4; // px

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const isBorder =
            x < border ||
            x >= w - border ||
            y < border ||
            y >= h - border;
          if (!isBorder) continue;
          const i = (y * w + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          bgSamples.push({ r, g, b });
        }
      }

      let rSum = 0,
        gSum = 0,
        bSum = 0;
      bgSamples.forEach((p) => {
        rSum += p.r;
        gSum += p.g;
        bSum += p.b;
      });
      const bgColor = {
        r: rSum / bgSamples.length,
        g: gSum / bgSamples.length,
        b: bSum / bgSamples.length,
      };

      const dist = (r, g, b) => {
        const dr = r - bgColor.r;
        const dg = g - bgColor.g;
        const db = b - bgColor.b;
        return Math.sqrt(dr * dr + dg * dg + db * db);
      };

      // 2) create alpha mask based on color distance
      const minDist = 25;  // fully background
      const maxDist = 120; // fully ink

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];

        const d = dist(r, g, b);

        if (d <= minDist) {
          data[i + 3] = 0; // pure bg
        } else if (d >= maxDist) {
          data[i + 3] = 255; // pure fg
        } else {
          const t = (d - minDist) / (maxDist - minDist); // 0..1
          data[i + 3] = Math.round(t * 255); // smooth feather
        }
      }

      ctx.putImageData(imageData, 0, 0);

      // 3) light erosion: remove thin halos around bg
      imageData = ctx.getImageData(0, 0, w, h);
      data = imageData.data;
      const copy = new Uint8ClampedArray(data);
      const idx = (x, y) => (y * w + x) * 4;

      for (let y = 1; y < h - 1; y++) {
        for (let x = 1; x < w - 1; x++) {
          const i = idx(x, y);
          const a = copy[i + 3];
          if (a === 0) continue;

          let transparentNeighbours = 0;
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (dx === 0 && dy === 0) continue;
              const ni = idx(x + dx, y + dy);
              if (copy[ni + 3] < 40) transparentNeighbours++;
            }
          }
          if (transparentNeighbours >= 5) {
            data[i + 3] = Math.max(0, a - 120);
          }
        }
      }

      ctx.putImageData(imageData, 0, 0);

      const transparentUrl = canvas.toDataURL("image/png", 1.0);
      setProcessedTattooUrl(transparentUrl);
      setIsProcessing(false);
    };
    img.onerror = () => {
      setProcessedTattooUrl(imageSrc);
      setIsProcessing(false);
    };
    img.src = imageSrc;
  }, []);

  // -------- handlers --------
  const handleBodyImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setBodyImageUrl(url);
    setTattooPos({ x: 80, y: 120 });
  };

  const handleTattooImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setTattooImageUrl(url);
    setProcessedTattooUrl("");
    setTattooPos({ x: 80, y: 120 });
    setTattooScale(1);
    setTattooRotation(0);
    setCrop({ unit: "%", x: 10, y: 10, width: 80, height: 80 });
    setShowCrop(true);
  };

  
  const resetTattooPosition = () => {
    setTattooPos({ x: 80, y: 120 });
    setTattooScale(1);
    setTattooRotation(0);
  };

  const downloadPreview = () => {
  if (!bodyImageUrl || !processedTattooUrl) return;

  // 1. Use the preview container's rendered size
  const previewEl = previewAreaRef.current;
  if (!previewEl) return;

  const previewRect = previewEl.getBoundingClientRect();
  const width = Math.round(previewRect.width);
  const height = Math.round(previewRect.height);

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  canvas.width = width;
  canvas.height = height;

  // 2. Draw the body image exactly as in preview (cover)
  const bodyImg = new Image();
  const tattooImg = new Image();

  bodyImg.onload = () => {
    // simulate CSS object-fit: cover
    const bodyAspect = bodyImg.width / bodyImg.height;
    const canvasAspect = width / height;

    let drawW, drawH, offsetX, offsetY;
    if (bodyAspect > canvasAspect) {
      // image is wider
      drawH = height;
      drawW = bodyAspect * drawH;
      offsetX = (width - drawW) / 2;
      offsetY = 0;
    } else {
      // image is taller
      drawW = width;
      drawH = drawW / bodyAspect;
      offsetX = 0;
      offsetY = (height - drawH) / 2;
    }

    ctx.drawImage(bodyImg, offsetX, offsetY, drawW, drawH);

    // 3. Draw the tattoo using the same preview coordinates
    tattooImg.onload = () => {
      ctx.save();

      // tattooPos is already in preview px
      const centerX = tattooPos.x + (tattooImg.width / 2) * tattooScale;
      const centerY = tattooPos.y + (tattooImg.height / 2) * tattooScale;

      ctx.translate(centerX, centerY);
      ctx.rotate((tattooRotation * Math.PI) / 180);
      ctx.scale(tattooScale, tattooScale);
      ctx.globalAlpha = 0.94;

      ctx.drawImage(
        tattooImg,
        -tattooImg.width / 2,
        -tattooImg.height / 2
      );

      ctx.restore();

      // 4. Save final image (PNG to keep transparency baked into blend)
      const link = document.createElement("a");
      link.download = `tattoo-preview-${Date.now()}.png`;
      link.href = canvas.toDataURL("image/png", 1.0);
      link.click();
    };

    tattooImg.src = processedTattooUrl;
  };

  bodyImg.src = bodyImageUrl;
};


  // dragging on preview
  const handleMouseDown = (e) => {
    if (!processedTattooUrl || isProcessing) return;
    const rect = previewAreaRef.current.getBoundingClientRect();
    const startX = e.clientX - rect.left;
    const startY = e.clientY - rect.top;
    dragStateRef.current = {
      dragging: true,
      offsetX: startX - tattooPos.x,
      offsetY: startY - tattooPos.y,
    };
  };

  const handleMouseMove = (e) => {
    if (!dragStateRef.current.dragging) return;
    const rect = previewAreaRef.current.getBoundingClientRect();
    const currentX = e.clientX - rect.left;
    const currentY = e.clientY - rect.top;
    setTattooPos({
      x: currentX - dragStateRef.current.offsetX,
      y: currentY - dragStateRef.current.offsetY,
    });
  };

  const stopDragging = () => {
    dragStateRef.current.dragging = false;
  };

  const canPreview = bodyImageUrl && processedTattooUrl && !isProcessing;

  // -------- crop: use react-image-crop result --------
  const applyCrop = () => {
    if (!completedCrop || !cropImgRef.current) {
      setShowCrop(false);
      return;
    }
    const image = cropImgRef.current;
    const canvas = cropCanvasRef.current;
    const cropObj = completedCrop;

    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    const width = cropObj.width * scaleX;
    const height = cropObj.height * scaleY;

    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");

    ctx.drawImage(
      image,
      cropObj.x * scaleX,
      cropObj.y * scaleY,
      cropObj.width * scaleX,
      cropObj.height * scaleY,
      0,
      0,
      width,
      height
    );

    const croppedDataUrl = canvas.toDataURL("image/png");
    setShowCrop(false);
    removeBackground(croppedDataUrl);
  };

  return (
    <div className="tattoo-app">
      <h2 className="tattoo-title">Tattoo Preview on Body</h2>
      <p className="tattoo-subtitle">
        Upload body photo, crop your tattoo, then auto‑remove most of the background for a cleaner, more realistic overlay. 
      </p>

      <div className="tattoo-layout">
        {/* LEFT: controls */}
        <div className="tattoo-controls">
          <div className="control-block">
            <label className="control-label">1. Upload body photo</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleBodyImageChange}
              className="file-input"
            />
            {bodyImageUrl && (
              <div className="image-preview-small">
                <img src={bodyImageUrl} alt="Body preview" />
              </div>
            )}
            {!bodyImageUrl && (
              <p className="hint-text">
                Use a clear photo of your {selectedBodyPart} in good light.
              </p>
            )}
          </div>

          <div className="control-block">
            <label className="control-label">2. Upload tattoo image</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleTattooImageChange}
              className="file-input"
              disabled={isProcessing}
            />
            {isProcessing && (
              <div className="processing-indicator">
                ⚡ Processing tattoo for cleaner edges...
              </div>
            )}
            {processedTattooUrl && !isProcessing && (
              <div className="image-preview-small">
                <div className="transparent-preview">
                  <img src={processedTattooUrl} alt="Tattoo preview" />
                  <span className="transparent-badge">
                    Cropped + Transparent
                  </span>
                </div>
              </div>
            )}
            {!tattooImageUrl && (
              <p className="hint-text">
                JPG / PNG both work. Plain background gives best result.
              </p>
            )}
          </div>

          
          

          {canPreview && (
            <div className="control-block">
              <label className="control-label">4. Adjust tattoo</label>

              <div className="slider-group">
                <span className="slider-label">Size</span>
                <input
                  type="range"
                  min="0.3"
                  max="3"
                  step="0.1"
                  value={tattooScale}
                  onChange={(e) =>
                    setTattooScale(parseFloat(e.target.value))
                  }
                  className="slider"
                />
                <span className="slider-value">
                  {tattooScale.toFixed(1)}x
                </span>
              </div>

              <div className="slider-group">
                <span className="slider-label">Rotate</span>
                <input
                  type="range"
                  min="-90"
                  max="90"
                  step="1"
                  value={tattooRotation}
                  onChange={(e) =>
                    setTattooRotation(parseFloat(e.target.value))
                  }
                  className="slider"
                />
                <span className="slider-value">
                  {tattooRotation.toFixed(0)}°
                </span>
              </div>

              <div className="action-buttons">
                <button className="btn-reset" onClick={resetTattooPosition}>
                  Reset
                </button>
                <button className="btn-download" onClick={downloadPreview}>
                  💾 Save Preview
                </button>
              </div>

              <p className="hint-text">
                Drag the tattoo on the preview to position it perfectly.
              </p>
            </div>
          )}
        </div>

        {/* hidden canvases */}
        <canvas ref={bgCanvasRef} style={{ display: "none" }} />
        <canvas ref={cropCanvasRef} style={{ display: "none" }} />

        {/* RIGHT: preview */}
        <div className="tattoo-preview-area">
          <div
            className="preview-container"
            ref={previewAreaRef}
            onMouseMove={handleMouseMove}
            onMouseUp={stopDragging}
            onMouseLeave={stopDragging}
          >
            {bodyImageUrl ? (
              <img
                src={bodyImageUrl}
                alt="Body"
                className="preview-body-image"
              />
            ) : (
              <div className="preview-placeholder">
                <span>📸 Upload your body photo</span>
                <small>Hand, arm, shoulder, back, or wrist.</small>
              </div>
            )}

            {processedTattooUrl && bodyImageUrl && !isProcessing && (
              <div
                className="preview-tattoo-wrapper"
                style={{ left: tattooPos.x, top: tattooPos.y }}
                onMouseDown={handleMouseDown}
              >
                <img
                  src={processedTattooUrl}
                  alt="Tattoo overlay"
                  className="preview-tattoo-image"
                  style={{
                    transform: `scale(${tattooScale}) rotate(${tattooRotation}deg)`,
                  }}
                />
                <div className="tattoo-drag-handle">⋮⋮</div>
              </div>
            )}
          </div>

          <div className="preview-status">
            {isProcessing ? (
              <p>⚡ Processing tattoo for transparent background...</p>
            ) : canPreview ? (
              <p>✅ Ready! Move, scale, and rotate the tattoo on your skin.</p>
            ) : (
              <p>📤 Upload a body photo and tattoo image to start.</p>
            )}
          </div>
        </div>
      </div>

      {/* Crop modal */}
      {showCrop && tattooImageUrl && (
        <div className="crop-modal-backdrop">
          <div className="crop-modal">
            <h3>Crop your tattoo</h3>
            <div className="crop-area">
              <ReactCrop
                crop={crop}
                onChange={(c) => setCrop(c)}
                onComplete={(c) => setCompletedCrop(c)}
                keepSelection
                ruleOfThirds
              >
                <img
                  src={tattooImageUrl}
                  alt="Tattoo to crop"
                  ref={cropImgRef}
                />
              </ReactCrop>
            </div>
            <div className="crop-actions">
              <button
                className="btn-reset"
                onClick={() => {
                  setShowCrop(false);
                  setProcessedTattooUrl("");
                }}
              >
                Cancel
              </button>
              <button className="btn-download" onClick={applyCrop}>
                Apply Crop
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TattooPreview;
