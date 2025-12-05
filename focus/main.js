const pos = document.documentElement;

function handleMousemove(event) {
    pos.style.setProperty("--x", event.clientX + "px");
    pos.style.setProperty("--y", event.clientY + "px");
}

pos.addEventListener("mousemove", handleMousemove);
