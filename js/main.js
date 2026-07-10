/* Cyber Brutalism — Interactive Behaviors */

document.addEventListener("DOMContentLoaded", () => {
  initVaultPreview();
  initTransmissionForm();
  initActiveNav();
});

/* ─── Vault: Hover Preview Image ─── */

function initVaultPreview() {
  const rows = document.querySelectorAll(".vault-row[data-preview]");
  if (!rows.length) return;

  const preview = document.createElement("div");
  preview.className = "vault-preview";
  preview.innerHTML = `
    <img src="" alt="Project preview" />
    <div class="vault-preview-label"></div>
  `;
  document.body.appendChild(preview);

  const img = preview.querySelector("img");
  const label = preview.querySelector(".vault-preview-label");

  let activeRow = null;

  rows.forEach((row) => {
    row.addEventListener("mouseenter", () => {
      activeRow = row;
      const src = row.dataset.preview;
      const title = row.dataset.title || row.querySelector(".vault-title")?.textContent || "";

      img.src = src;
      img.alt = title;
      label.textContent = title;
      preview.classList.add("visible");
    });

    row.addEventListener("mousemove", (e) => {
      if (!activeRow) return;

      const offsetX = 24;
      const offsetY = 24;
      const previewW = 320;
      const previewH = 220;

      let x = e.clientX + offsetX;
      let y = e.clientY + offsetY;

      if (x + previewW > window.innerWidth) {
        x = e.clientX - previewW - offsetX;
      }
      if (y + previewH > window.innerHeight) {
        y = e.clientY - previewH - offsetY;
      }

      preview.style.left = `${x}px`;
      preview.style.top = `${y}px`;
    });

    row.addEventListener("mouseleave", () => {
      if (activeRow === row) {
        activeRow = null;
        preview.classList.remove("visible");
      }
    });
  });
}

/* ─── Transmission: Terminal Form Submit ─── */

function initTransmissionForm() {
  const form = document.getElementById("transmission-form");
  if (!form) return;

  const terminal = form.closest(".form-terminal");
  const header = terminal?.querySelector(".form-terminal-header span:last-child");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (header) {
      header.innerHTML = 'TRANSMITTING<span class="blink-cursor">_</span>';
      header.style.color = "var(--neon)";
    }

    setTimeout(() => {
      if (header) {
        header.textContent = "TRANSMISSION COMPLETE // SIGNAL RECEIVED";
        header.style.color = "var(--neon-alt)";
      }
      form.reset();
    }, 1800);
  });

  const inputs = form.querySelectorAll(".form-input, .form-textarea");
  inputs.forEach((input) => {
    input.addEventListener("focus", () => {
      input.dataset.prev = input.placeholder;
      input.placeholder = "";
    });
    input.addEventListener("blur", () => {
      if (!input.value && input.dataset.prev) {
        input.placeholder = input.dataset.prev;
      }
    });
  });
}

/* ─── Active Nav Highlight ─── */

function initActiveNav() {
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === current || (current === "" && href === "index.html")) {
      link.classList.add("active");
    }
  });
}
