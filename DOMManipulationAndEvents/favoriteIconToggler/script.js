const btns = document.querySelectorAll(".favorite-icon");

btns.forEach((btn) => {
  btn.addEventListener("click",() => {
    const isFilled = btn.classList.contains("filled");
    if(isFilled){
      btn.classList.remove("filled");
    } else {
    btn.className = "filled";
    }
  btn.innerHTML = isFilled ? "&#9825;" : "&#10084";
  })
});
console.log(btns);