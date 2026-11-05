const themes = [{name: "light",message: "This is light theme."},{name: "dark",message: "This is dark theme."}];

const switcherBtn = document.getElementById("theme-switcher-button");
const down = document.getElementById("theme-dropdown");
const theme =  document.querySelectorAll("[role='menuitem']");
const p = document.querySelector('[aria-live="polite"]')
switcherBtn.addEventListener("click",() => {
  switcherBtn.setAttribute("aria-expanded",!(switcherBtn.getAttribute("aria-expanded") === "true"));
  down.hidden = !down.hidden;
      theme.forEach(d=> {
        d.addEventListener("click",(event) => {
          event.stopPropagation();
      const them = themes.find(f => f.name === d.innerText);
      document.body.removeAttribute("class");
      document.body.classList.add(`theme-${them.name}`);
      p.textContent=them.message;
     })
      })
     
});