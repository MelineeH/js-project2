const circle = document.getElementById("circle")
const krug = document.getElementById("krug")

document.addEventListener("mousemove", (event) => {
    const position = circle.getBoundingClientRect();

    const centerX = position.left + position.width / 2;
    const centerY = position.top + position.height / 2;

    const dx = event.clientX - centerX;
    const dy = event.clientY - centerY;

    const angle = Math.atan2(dy, dx);

    const maxDistance = 30;

    const x = Math.cos(angle) * maxDistance;
    const y = Math.sin(angle) * maxDistance;

    krug.style.transform = `translate(${x}px, ${y}px)`
})