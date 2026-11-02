const galleryItem= document.querySelector(".gallery");
const lightBox = document.querySelector(".lightbox");
const closeBtn = document.getElementById("close-btn");
const img = document.getElementById("lightbox-image");

galleryItem.addEventListener("click",(event) => {
  lightBox.style.display = "flex";
  img.src =event.target.src.replace("-thumbnail","");
})

lightBox.addEventListener("click", () => {
  lightBox.style.display= "none";
})
