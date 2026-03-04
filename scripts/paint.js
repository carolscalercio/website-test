/**
 * Microsoft 2000s Desktop - Paint Canvas Logic
 * Tools: Pencil (thin), Brush (thick + sizes), Eraser, Clear canvas
 */

(function () {
  const canvas = document.getElementById('paint-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const tools = document.querySelectorAll('.paint-tool');
  const paletteColors = document.querySelectorAll('.palette-color');
  const foregroundBox = document.querySelector('.color-box.foreground');
  const clearBtn = document.getElementById('paint-clear-btn');
  const brushSizeBtns = document.querySelectorAll('.brush-size-btn');

  let isDrawing = false;
  let currentTool = 'pencil';
  let currentColor = '#000000';
  let brushSize = 8; // S=4, M=8, L=16
  let lastX = 0;
  let lastY = 0;

  function clearCanvas() {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  clearCanvas();

  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function getLineWidth() {
    if (currentTool === 'pencil') return 1;
    if (currentTool === 'brush') return brushSize;
    if (currentTool === 'eraser') return 12;
    return 2;
  }

  function startDraw(e) {
    const { x, y } = getCanvasCoords(e);
    lastX = x;
    lastY = y;
    isDrawing = true;
  }

  function draw(e) {
    if (!isDrawing) return;

    const { x, y } = getCanvasCoords(e);

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(x, y);
    ctx.strokeStyle = currentTool === 'eraser' ? '#ffffff' : currentColor;
    ctx.lineWidth = getLineWidth();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    lastX = x;
    lastY = y;
  }

  function endDraw() {
    isDrawing = false;
  }

  // Tool selection
  tools.forEach((tool) => {
    tool.addEventListener('click', () => {
      tools.forEach((t) => t.classList.remove('selected'));
      tool.classList.add('selected');
      currentTool = tool.dataset.tool;
    });
  });

  // Clear canvas button
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      clearCanvas();
    });
  }

  // Brush size selection
  brushSizeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      brushSizeBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      brushSize = parseInt(btn.dataset.size, 10);
    });
  });

  // Color selection from palette
  paletteColors.forEach((swatch) => {
    swatch.addEventListener('click', (e) => {
      paletteColors.forEach((s) => s.classList.remove('selected'));
      swatch.classList.add('selected');
      currentColor = swatch.dataset.color;
      foregroundBox.style.background = currentColor;
    });
  });

  // Canvas drawing events
  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', endDraw);
  canvas.addEventListener('mouseleave', endDraw);
})();
