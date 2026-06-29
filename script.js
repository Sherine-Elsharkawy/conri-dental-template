(function () {
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    mobileNav.hidden = isOpen;
  });

  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.hidden = true;
    });
  });
})();

(function () {
  const slider = document.getElementById("baSlider");
  const canvas = document.getElementById("baCanvas");
  const handle = document.getElementById("baHandle");
  const ctx = canvas.getContext("2d");

  let position = 50;
  let isDragging = false;
  let beforeImage = null;
  let afterImage = null;
  let imagesReady = false;

  function createPlaceholderImage(label, baseColor, accentColor) {
    const offCanvas = document.createElement("canvas");
    offCanvas.width = 1200;
    offCanvas.height = 900;
    const offCtx = offCanvas.getContext("2d");

    const gradient = offCtx.createLinearGradient(0, 0, 1200, 900);
    gradient.addColorStop(0, baseColor);
    gradient.addColorStop(1, accentColor);
    offCtx.fillStyle = gradient;
    offCtx.fillRect(0, 0, 1200, 900);

    offCtx.fillStyle = "rgba(255, 255, 255, 0.08)";
    for (let i = 0; i < 6; i++) {
      offCtx.beginPath();
      offCtx.ellipse(
        Math.random() * 1200,
        Math.random() * 900,
        160 + Math.random() * 120,
        100 + Math.random() * 80,
        Math.random() * Math.PI,
        0,
        Math.PI * 2
      );
      offCtx.fill();
    }

    offCtx.font = "600 64px Inter, sans-serif";
    offCtx.fillStyle = "rgba(244, 241, 232, 0.85)";
    offCtx.textAlign = "center";
    offCtx.textBaseline = "middle";
    offCtx.fillText(label, 600, 450);

    const img = new Image();
    img.src = offCanvas.toDataURL();
    return img;
  }

  function loadImages() {
    beforeImage = createPlaceholderImage("Before", "#0a3326", "#155c44");
    afterImage = createPlaceholderImage("After", "#155c44", "#c9a24b");

    let loadedCount = 0;
    function onLoad() {
      loadedCount += 1;
      if (loadedCount === 2) {
        imagesReady = true;
        resizeCanvas();
        draw();
      }
    }
    beforeImage.onload = onLoad;
    afterImage.onload = onLoad;
  }

  function resizeCanvas() {
    const rect = slider.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawCover(image, width, height) {
    const imageRatio = image.width / image.height;
    const targetRatio = width / height;
    let drawWidth, drawHeight, offsetX, offsetY;

    if (imageRatio > targetRatio) {
      drawHeight = height;
      drawWidth = height * imageRatio;
      offsetX = (width - drawWidth) / 2;
      offsetY = 0;
    } else {
      drawWidth = width;
      drawHeight = width / imageRatio;
      offsetX = 0;
      offsetY = (height - drawHeight) / 2;
    }

    ctx.drawImage(image, offsetX, offsetY, drawWidth, drawHeight);
  }

  function draw() {
    if (!imagesReady) return;
    const rect = slider.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const splitX = (position / 100) * width;

    ctx.clearRect(0, 0, width, height);

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, splitX, height);
    ctx.clip();
    drawCover(afterImage, width, height);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.rect(splitX, 0, width - splitX, height);
    ctx.clip();
    drawCover(beforeImage, width, height);
    ctx.restore();

    handle.style.left = position + "%";
    slider.setAttribute("aria-valuenow", String(Math.round(position)));
  }

  function setPositionFromClientX(clientX) {
    const rect = slider.getBoundingClientRect();
    const ratio = (clientX - rect.left) / rect.width;
    position = Math.min(100, Math.max(0, ratio * 100));
    draw();
  }

  function startDrag(event) {
    isDragging = true;
    const clientX = event.touches ? event.touches[0].clientX : event.clientX;
    setPositionFromClientX(clientX);
    event.preventDefault();
  }

  function moveDrag(event) {
    if (!isDragging) return;
    const clientX = event.touches ? event.touches[0].clientX : event.clientX;
    setPositionFromClientX(clientX);
  }

  function endDrag() {
    isDragging = false;
  }

  canvas.addEventListener("mousedown", startDrag);
  canvas.addEventListener("touchstart", startDrag, { passive: false });
  window.addEventListener("mousemove", moveDrag);
  window.addEventListener("touchmove", moveDrag, { passive: false });
  window.addEventListener("mouseup", endDrag);
  window.addEventListener("touchend", endDrag);

  slider.addEventListener("keydown", (event) => {
    const step = event.shiftKey ? 10 : 4;
    if (event.key === "ArrowLeft") {
      position = Math.max(0, position - step);
      draw();
      event.preventDefault();
    } else if (event.key === "ArrowRight") {
      position = Math.min(100, position + step);
      draw();
      event.preventDefault();
    } else if (event.key === "Home") {
      position = 0;
      draw();
      event.preventDefault();
    } else if (event.key === "End") {
      position = 100;
      draw();
      event.preventDefault();
    }
  });

  window.addEventListener("resize", () => {
    resizeCanvas();
    draw();
  });

  loadImages();
  resizeCanvas();
})();

(function () {
  const form = document.getElementById("conciergeForm");
  const steps = Array.from(form.querySelectorAll(".form-step"));
  const prevBtn = document.getElementById("prevStepBtn");
  const nextBtn = document.getElementById("nextStepBtn");
  const submitBtn = document.getElementById("submitFormBtn");
  const progressFill = document.getElementById("progressFill");
  const progressLabel = document.getElementById("progressLabel");
  const announcer = document.getElementById("stepAnnouncer");
  const confirmationSummary = document.getElementById("confirmationSummary");
  const formSuccess = document.getElementById("formSuccess");

  const stepTitles = ["Your Profile", "Your Goals", "Preferred Care", "Confirmation"];
  let currentStep = 1;
  const totalSteps = steps.length;

  function getFieldsForStep(stepEl) {
    return Array.from(stepEl.querySelectorAll("input, select, textarea"));
  }

  function validateStep(stepEl) {
    const fields = getFieldsForStep(stepEl);
    let isValid = true;
    fields.forEach((field) => {
      if (!field.checkValidity()) {
        isValid = false;
        field.reportValidity();
      }
    });
    return isValid;
  }

  function buildSummary() {
    const data = new FormData(form);
    const lines = [
      "Name: " + (data.get("fullName") || "—"),
      "Email: " + (data.get("email") || "—"),
      "Phone: " + (data.get("phone") || "—"),
      "Goal: " + (data.get("goal") || "—"),
      "Studio: " + (data.get("location") || "—"),
      "Timeline: " + (data.get("timeline") || "—"),
    ];
    confirmationSummary.textContent = lines.join("\n");
  }

  function updateUI() {
    steps.forEach((stepEl) => {
      const stepNumber = Number(stepEl.dataset.step);
      const isActive = stepNumber === currentStep;
      stepEl.classList.toggle("is-active", isActive);
      stepEl.setAttribute("aria-hidden", String(!isActive));
    });

    progressFill.style.width = (currentStep / totalSteps) * 100 + "%";
    progressLabel.textContent = "Step " + currentStep + " of " + totalSteps;
    announcer.textContent = "Step " + currentStep + " of " + totalSteps + ": " + stepTitles[currentStep - 1];

    prevBtn.disabled = currentStep === 1;

    if (currentStep === totalSteps) {
      nextBtn.hidden = true;
      submitBtn.hidden = false;
      buildSummary();
    } else {
      nextBtn.hidden = false;
      submitBtn.hidden = true;
    }
  }

  nextBtn.addEventListener("click", () => {
    const activeStep = steps[currentStep - 1];
    if (!validateStep(activeStep)) return;
    currentStep = Math.min(totalSteps, currentStep + 1);
    updateUI();
  });

  prevBtn.addEventListener("click", () => {
    currentStep = Math.max(1, currentStep - 1);
    updateUI();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const activeStep = steps[currentStep - 1];
    if (!validateStep(activeStep)) return;

    form.hidden = true;
    formSuccess.hidden = false;
    formSuccess.focus?.();
    announcer.textContent = "Request submitted. Thank you.";
  });

  updateUI();
})();
