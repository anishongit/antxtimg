
console.log("zscript.js loaded");

const fileInput = document.getElementById('imageInput');
const output = document.getElementById('output');
const uploadForm = document.getElementById('uploadForm');

// Create and insert image preview element
let previewImg = document.createElement('img');
previewImg.id = 'previewImg';
previewImg.style.maxWidth = '320px';
previewImg.style.maxHeight = '200px';
previewImg.style.display = 'none';
previewImg.style.margin = '15px auto';
previewImg.style.borderRadius = '16px';
previewImg.style.boxShadow = '0 2px 8px rgba(90, 150, 90, 0.10)';
uploadForm.parentNode.insertBefore(previewImg, uploadForm.nextSibling);

// Drag and drop area
let dropArea = document.createElement('div');
dropArea.id = 'dropArea';
dropArea.textContent = 'Drag & Drop Image Here';
dropArea.style.background = 'rgba(183, 201, 168, 0.15)';
dropArea.style.border = '2px dashed #588157';
dropArea.style.borderRadius = '16px';
dropArea.style.padding = '30px';
dropArea.style.textAlign = 'center';
dropArea.style.color = '#3a5a40';
dropArea.style.fontSize = '1.1rem';
dropArea.style.marginBottom = '20px';
uploadForm.parentNode.insertBefore(dropArea, uploadForm);

// Drag and drop events
dropArea.addEventListener('dragover', function(e) {
  e.preventDefault();
  dropArea.style.background = 'rgba(183, 201, 168, 0.35)';
});
dropArea.addEventListener('dragleave', function(e) {
  e.preventDefault();
  dropArea.style.background = 'rgba(183, 201, 168, 0.15)';
});
dropArea.addEventListener('drop', function(e) {
  e.preventDefault();
  dropArea.style.background = 'rgba(183, 201, 168, 0.15)';
  if (e.dataTransfer.files && e.dataTransfer.files[0]) {
    fileInput.files = e.dataTransfer.files;
    showPreview(fileInput.files[0]);
  }
});

// File input change event for preview
fileInput.addEventListener('change', function() {
  if (fileInput.files && fileInput.files[0]) {
    showPreview(fileInput.files[0]);
  }
});

function showPreview(file) {
  if (!file) {
    previewImg.style.display = 'none';
    previewImg.src = '';
    return;
  }
  const reader = new FileReader();
  reader.onload = function(e) {
    previewImg.src = e.target.result;
    previewImg.style.display = 'block';
  };
  reader.readAsDataURL(file);
}

uploadForm.addEventListener('submit', async function(e) {
  e.preventDefault();
  const file = fileInput.files[0];

  if (!file) {
    alert('Please select an image first.');
    return;
  }

  const formData = new FormData();
  formData.append('image', file);

  output.innerText = "Processing...";

  try {
    const response = await fetch('/ocr', {
      method: 'POST',
      body: formData
    });

    const data = await response.json();

    if (data.text) {
      output.innerText = "Extracted Text:\n" + data.text;
    } else {
      output.innerText = "Error: " + data.error;
    }
  } catch (err) {
    output.innerText = "Request failed: " + err;
  }
});
