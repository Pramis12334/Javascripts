const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const htmlPreview = document.getElementById("preview");
function convertMarkdown(){
   return markdownInput.value
   .replace(/^### (.*)$/gm,"<h3>$1</h3>")
   .replace(/^## (.*)$/gm,"<h2>$1</h2>")
   .replace(/^# (.*)$/gm,"<h1>$1</h1>")
   .replace(/\*\*(.*?)\*\*|__(.*?)__/g,"<strong>$1$2</strong>")
   .replace(/\*(.*?)\*|_(.*?)_/g,"<em>$1$2</em>")
   .replace(/!\[(.*)\]\((.*)\)/g,'<img alt="$1" src="$2" />')
   .replace(/\[(.*?)\]\((.*?)\)/gm,'<a href="$2">$1</a>')
   .replace(/^> (.*)$/gm,"<blockquote>$1</blockquote>")
}
markdownInput.addEventListener("input",(e) => {
   let output = convertMarkdown();
   htmlOutput.textContent = output;
   htmlPreview.innerHTML = output;
})