const fileInput = document.getElementById("fileInput");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const generateBtn = document.getElementById("generate");
const downloadBtn = document.getElementById("download");

let images = [];

fileInput.addEventListener("change", (e) => {
  const files = Array.from(e.target.files).slice(0, 4); // 최대 4장
  images = [];

  files.forEach(file => {
    const reader = new FileReader();
    reader.onload = function(event) {
      const img = new Image();
      img.onload = () => {
        images.push(img);
        if (images.length === files.length) {
          console.log("모든 이미지 로딩 완료");
        }
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
});

generateBtn.addEventListener("click", () => {
  if (images.length < 4) {
    alert("사진 4장을 업로드해주세요.");
    return;
  }

  const width = canvas.width;
  const height = canvas.height / 4;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  images.forEach((img, index) => {
    ctx.drawImage(img, 0, height * index, width, height);
  });
});

downloadBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "inssa4cut.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});