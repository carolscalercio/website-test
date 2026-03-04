/**
 * Microsoft 2000s Desktop - Window Management & Desktop Logic
 */

(function () {
  const desktop = document.querySelector('.desktop');
  const desktopIcons = document.querySelectorAll('.desktop-icon');
  const windows = document.querySelectorAll('.window');
  const taskbarTasks = document.getElementById('taskbar-tasks');
  const taskbarClock = document.getElementById('taskbar-clock');

  // Window positions (for Paint and content windows)
  const windowPositions = {};

  // Initialize clock
  function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const mins = now.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const h = hours % 12 || 12;
    const m = mins < 10 ? '0' + mins : mins;
    taskbarClock.textContent = `${h}:${m} ${ampm}`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // Open window
  function openWindow(windowId) {
    const win = document.getElementById(`window-${windowId}`);
    if (!win) return;

    win.classList.remove('minimized');
    win.classList.add('visible');

    // Restore position or set default
    if (windowPositions[windowId]) {
      Object.assign(win.style, windowPositions[windowId]);
    } else if (windowId === 'paint') {
      win.style.left = '20px';
      win.style.bottom = '50px';
      win.style.top = 'auto';
      win.style.right = 'auto';
    } else if (windowId === 'mixtapes') {
      win.style.left = '50%';
      win.style.top = '45%';
      win.style.transform = 'translate(-50%, -50%)';
      win.style.width = '420px';
      win.style.height = '440px';
    } else {
      win.style.left = '50%';
      win.style.top = '50%';
      win.style.transform = 'translate(-50%, -50%)';
      win.style.width = '400px';
      win.style.height = '400px';
    }

    bringToFront(win);
  }

  // Close window
  function closeWindow(windowId) {
    const win = document.getElementById(`window-${windowId}`);
    if (!win) return;

    win.classList.remove('visible');
    win.classList.add('minimized');
    updateTaskbar();
  }

  // Minimize window
  function minimizeWindow(windowId) {
    const win = document.getElementById(`window-${windowId}`);
    if (!win) return;

    win.classList.add('minimized');
    win.classList.remove('visible');
    updateTaskbar();
  }

  // Maximize / Restore window
  function toggleMaximize(windowId) {
    const win = document.getElementById(`window-${windowId}`);
    if (!win) return;

    win.classList.toggle('maximized');
  }

  // Track frontmost window for taskbar active state
  let frontmostWindow = null;

  // Update taskbar with open windows
  function updateTaskbar() {
    taskbarTasks.innerHTML = '';
    const visibleWindows = Array.from(windows).filter(
      (w) => w.classList.contains('visible') && !w.classList.contains('minimized')
    );

    visibleWindows.forEach((win) => {
      const id = win.dataset.window;
      const title = win.querySelector('.window-title')?.textContent || id;
      const btn = document.createElement('button');
      btn.className = 'taskbar-task' + (win === frontmostWindow ? ' active' : '');
      btn.textContent = title;
      btn.addEventListener('click', () => {
        bringToFront(win);
        frontmostWindow = win;
        win.classList.remove('minimized');
        win.classList.add('visible');
        updateTaskbar();
      });
      taskbarTasks.appendChild(btn);
    });
  }

  // Bring window to front
  function bringToFront(win) {
    const maxZ = Math.max(
      ...Array.from(windows).map((w) => parseInt(getComputedStyle(w).zIndex) || 10)
    );
    win.style.zIndex = maxZ + 1;
    frontmostWindow = win;
    updateTaskbar();
  }

  // Desktop icon click - open corresponding window (single-click)
  desktopIcons.forEach((icon) => {
    icon.addEventListener('click', () => {
      const windowId = icon.dataset.window;
      openWindow(windowId);
    });
  });

  // Window controls
  windows.forEach((win) => {
    const id = win.dataset.window;
    const titlebar = win.querySelector('.window-titlebar');
    const minimizeBtn = win.querySelector('.win-btn.minimize');
    const maximizeBtn = win.querySelector('.win-btn.maximize');
    const closeBtn = win.querySelector('.win-btn.close');

    // Prevent close on Paint - just minimize (or we can allow close)
    closeBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      closeWindow(id);
    });

    minimizeBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      minimizeWindow(id);
    });

    maximizeBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMaximize(id);
    });

    // Dragging
    let isDragging = false;
    let startX, startY, startLeft, startTop;

    titlebar?.addEventListener('mousedown', (e) => {
      if (e.target.closest('.window-controls')) return;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      const rect = win.getBoundingClientRect();
      startLeft = rect.left;
      startTop = rect.top;
      win.classList.remove('maximized');
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      win.style.left = startLeft + dx + 'px';
      win.style.top = startTop + dy + 'px';
      win.style.bottom = 'auto';
      win.style.right = 'auto';
      win.style.transform = 'none';
    });

    document.addEventListener('mouseup', () => {
      if (isDragging) {
        isDragging = false;
        windowPositions[id] = {
          left: win.style.left,
          top: win.style.top,
          width: win.style.width,
          height: win.style.height,
        };
      }
    });

    // Click on window to bring to front
    win.addEventListener('mousedown', () => bringToFront(win));
  });

  // Start menu
  const startButton = document.getElementById('start-button');
  const startMenu = document.getElementById('start-menu');
  const startMenuItems = document.querySelectorAll('.start-menu-item');

  startButton?.addEventListener('click', (e) => {
    e.stopPropagation();
    startMenu?.classList.toggle('open');
  });

  startMenuItems?.forEach((item) => {
    item.addEventListener('click', () => {
      const windowId = item.dataset.window;
      openWindow(windowId);
      startMenu?.classList.remove('open');
    });
  });

  document.addEventListener('click', (e) => {
    if (!startMenu?.contains(e.target) && !startButton?.contains(e.target)) {
      startMenu?.classList.remove('open');
    }
  });

  // Open Paint on load
  openWindow('paint');
})();
