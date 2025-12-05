let text = document.querySelector("textarea");
text.addEventListener("input",(e)=>{
    if(e.target.value) localStorage.setItem("text","");
    let written = e.target.value;
    localStorage.setItem("text",written);
})
text.textContent = localStorage.getItem("text");