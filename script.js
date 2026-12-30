
const fileInput = document.getElementById("fileInput");
const analyzeBtn = document.getElementById("analyzeBtn");
const clearBtn = document.getElementById("clearBtn");
const status = document.getElementById("status");

const fileName = document.getElementById("fileName");
const extension = document.getElementById("extension");
const fileSize = document.getElementById("fileSize");
const mimeType = document.getElementById("mimeType");
const category = document.getElementById("category");
const lastModified = document.getElementById("lastModified");

// Convert bytes into readable units.
function formatFileSize(bytes) {
  if (bytes === 0) return "0 Bytes";

  const units = ["Bytes", "KB", "MB", "GB"];
  const index = Math.floor(Math.log(bytes) / Math.log(1024));

  const size = bytes / Math.pow(1024, index);

  return `${size.toFixed(2)} ${units[index]}`;
}

// Extract the extension from the filename.
function getExtension(name) {
  const dotIndex = name.lastIndexOf(".");

  if (dotIndex <= 0 || dotIndex === name.length - 1) {
    return "No extension";
  }

  return name.substring(dotIndex + 1).toLowerCase();
}

// Identify a broad category from the MIME type.
function getCategory(type) {
  if (!type) return "Unknown";

  if (type.startsWith("image/")) return "Image";
  if (type.startsWith("video/")) return "Video";
  if (type.startsWith("audio/")) return "Audio";
  if (type.startsWith("text/")) return "Text";

  if (type === "application/pdf") return "PDF Document";

  if (type.includes("zip") || type.includes("compressed")) {
    return "Archive";
  }

  if (type.includes("javascript")) return "JavaScript";

  if (type.includes("json")) return "JSON Data";

  return "Other";
}

// Analyze the selected file.
analyzeBtn.addEventListener("click", () => {
  const file = fileInput.files[0];

  if (!file) {
    status.textContent = "Please select a file first.";
    return;
  }

  fileName.textContent = file.name;
  extension.textContent = getExtension(file.name);
  fileSize.textContent = formatFileSize(file.size);
  mimeType.textContent = file.type || "Unknown";
  category.textContent = getCategory(file.type);

  lastModified.textContent = new Date(
    file.lastModified
  ).toLocaleString();

  status.textContent = "File metadata analyzed successfully!";
});

// Reset all fields.
clearBtn.addEventListener("click", () => {
  fileInput.value = "";

  fileName.textContent = "Not available";
  extension.textContent = "Not available";
  fileSize.textContent = "Not available";
  mimeType.textContent = "Not available";
  category.textContent = "Not available";
  lastModified.textContent = "Not available";

  status.textContent = "Select a file to begin.";
});
