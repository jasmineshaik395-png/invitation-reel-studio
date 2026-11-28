
const $ = (id) => document.getElementById(id);

const STORAGE_KEY = "invitation-reel-studio";

const fields = [
  "eventType",
  "hostNames",
  "eventDate",
  "eventTime",
  "venue",
  "message",
  "hostLine",
  "format"
];

const defaults = {
  eventType: "Wedding",
  hostNames: "Aarav & Meera",
  eventDate: "2027-02-14",
  eventTime: "18:30",
  venue: "The Grand Palace, Guntur",
  message: "Your presence would make our day complete.",
  hostLine: "Together with their families",
  format: "portrait"
};

let style = "royal";
let accent = "#c49a52";

const invitation = $("invitation");

function formatDate(value) {
  if (!value) return "DATE TO BE ANNOUNCED";

  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  return date
    .toLocaleDateString("en-US", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    })
    .toUpperCase()
    .replace(",", " ·");
}

function formatTime(value) {
  if (!value) return "";

  const [hours, minutes] = value.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const displayHours = hours % 12 || 12;

  return `AT ${displayHours}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

function updatePreview() {
  const event = $("eventType").value.toUpperCase();
  const names = $("hostNames").value.trim() || "Your names here";
  const venue = $("venue").value.trim() || "Venue to be announced";

  $("previewHost").textContent =
    $("hostLine").value.trim().toUpperCase() ||
    "YOU ARE CORDIALLY INVITED";

  $("previewNames").textContent = names;

  $("previewEvent").textContent =
    event === "CELEBRATION"
      ? "THE CELEBRATION"
      : `THE ${event}`;

  $("previewDate").textContent =
    formatDate($("eventDate").value);

  $("previewTime").textContent =
    formatTime($("eventTime").value);

  $("previewVenue").textContent =
    venue.toUpperCase();

  $("previewMessage").textContent =
    $("message").value.trim();

  invitation.className = `invitation ${style}`;

  invitation.style.setProperty("--accent", accent);

  invitation.dataset.format = $("format").value;

  saveDraft();
}

function saveDraft() {
  const data = {};

  fields.forEach(id => {
    data[id] = $(id).value;
  });

  data.style = style;
  data.accent = accent;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.warn("Could not save invitation:", error);
  }
}

function loadDraft() {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) || "null"
    );

    if (!saved) return;

    fields.forEach(id => {
      if (saved[id] !== undefined) {
        $(id).value = saved[id];
      }
    });

    style = saved.style || "royal";
    accent = saved.accent || "#c49a52";

    document.querySelectorAll(".style-card").forEach(button => {
      button.classList.toggle(
        "active",
        button.dataset.style === style
      );
    });

    document.querySelectorAll(".color-dot").forEach(button => {
      button.classList.toggle(
        "selected",
        button.dataset.color === accent
      );
    });

  } catch (error) {
    console.warn("Could not restore saved invitation:", error);
  }
}

function toast(message) {
  const element = $("toast");

  element.textContent = message;
  element.classList.add("show");

  clearTimeout(toast.timer);

  toast.timer = setTimeout(() => {
    element.classList.remove("show");
  }, 2600);
}

// Live preview
fields.forEach(id => {
  $(id).addEventListener("input", updatePreview);
  $(id).addEventListener("change", updatePreview);
});

// Design themes
document.querySelectorAll(".style-card").forEach(button => {
  button.addEventListener("click", () => {
    style = button.dataset.style;

    document.querySelectorAll(".style-card").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    updatePreview();
  });
});

// Accent colours
document.querySelectorAll(".color-dot").forEach(button => {
  button.addEventListener("click", () => {
    accent = button.dataset.color;

    document.querySelectorAll(".color-dot").forEach(item => {
      item.classList.toggle("selected", item === button);
    });

    updatePreview();
  });
});

// Scroll to editor
function goCreate() {
  $("studio").scrollIntoView({
    behavior: "smooth"
  });
}

["topCreate", "heroCreate", "bottomCreate"].forEach(id => {
  $(id).addEventListener("click", goCreate);
});

// Reset invitation
$("resetBtn").addEventListener("click", () => {
  if (!confirm("Are you sure you want to reset your invitation?")) {
    return;
  }

  fields.forEach(id => {
    $(id).value = defaults[id];
  });

  style = "royal";
  accent = "#c49a52";

  document.querySelectorAll(".style-card").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.style === style
    );
  });

  document.querySelectorAll(".color-dot").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.color === accent
    );
  });

  updatePreview();
  toast("Your invitation has been reset.");
});

// Print / Save PDF
$("printBtn").addEventListener("click", () => {
  window.print();
});

// Fullscreen preview
$("fullscreenBtn").addEventListener("click", () => {
  document.querySelector(".preview-panel")
    .classList.toggle("expanded");
});

// Download SVG
$("downloadSvg").addEventListener("click", () => {
  const clone = invitation.cloneNode(true);

  const width = invitation.offsetWidth;
  const height = invitation.offsetHeight;

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         xmlns:xhtml="http://www.w3.org/1999/xhtml"
         width="${width}"
         height="${height}"
         viewBox="0 0 ${width} ${height}">

      <foreignObject width="100%" height="100%">
        <div xmlns="http://www.w3.org/1999/xhtml">
          <style>
            @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Playfair+Display:wght@500;600&display=swap');

            * {
              box-sizing: border-box;
            }

            .invitation {
              width: ${width}px;
              height: ${height}px;
              box-shadow: none;
            }

            .invite-frame {
              height: 100%;
            }
          </style>

          ${clone.outerHTML}
        </div>
      </foreignObject>
    </svg>
  `;

  const blob = new Blob(
    [svg],
    { type: "image/svg+xml;charset=utf-8" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "my-invitation.svg";

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);

  toast("Your invitation download has started.");
});

// Mobile navigation
$("menuToggle").addEventListener("click", () => {
  document.querySelector(".top-links").classList.toggle("open");
});

document.querySelectorAll(".top-links a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".top-links").classList.remove("open");
  });
});

// Current copyright year
$("year").textContent = new Date().getFullYear();

// Restore saved invitation when page opens
loadDraft();
updatePreview();
