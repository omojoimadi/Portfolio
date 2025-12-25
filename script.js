const parts = [
    { id: "hey", text: "hey," },
    { id: "omojo", text: " omojo" },
    { id: "here", text: " here." }
];

let partIndex = 0;
let charIndex = 0;
const speed = 90;

function typeWriter() {
    if (partIndex >= parts.length) return;

    const current = parts[partIndex];
    const element = document.getElementById(current.id);

    element.textContent = current.text.substring(0, charIndex);

    if (charIndex < current.text.length) {
        charIndex++;
        setTimeout(typeWriter, speed);
    } else {
        charIndex = 0;
        partIndex++;
        setTimeout(typeWriter, speed);
    }
}

window.onload = function() {
    parts.forEach(p => {
        document.getElementById(p.id).textContent = "";
    });

    typeWriter();
};


const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".skills-panel");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {

        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");

        const target = tab.getAttribute("data-tab");
        panels.forEach(panel => {
            panel.classList.remove("active");
            if (panel.id === target) panel.classList.add("active");
        });
    });
});


document.getElementById("footer-year").textContent = new Date().getFullYear();


// document.addEventListener("DOMContentLoaded", () => {
//     const fadeElements = document.querySelectorAll(".fade-in");

//     const observer = new IntersectionObserver(
//         (entries, observer) => {
//             entries.forEach(entry => {
//                 if (entry.isIntersecting) {
//                     entry.target.classList.add("visible");
//                     observer.unobserve(entry.target);
//                 }
//             });
//         },
//         {
//             threshold: 0.4,
//             rootMargin: "0px 0px -80px 0px"
//         }
//     );

//     fadeElements.forEach(el => observer.observe(el));
// });

const svg = document.querySelector(".network-svg");
const lineGroup = svg.querySelector(".lines");
const nodeGroup = svg.querySelector(".nodes");

const points = [];
const cols = 6;
const rows = 8;

for (let y = 1; y <= rows; y++) {
    for (let x = 1; x <= cols; x++) {
        const px = x * 60 + (Math.random() * 10);
        const py = y * 60 + (Math.random() * 10);
        points.push({ x: px, y: py, dx: Math.random() * 0.4, dy: Math.random() * 0.4 });
    }
}

// draw lines
points.forEach((p, i) => {
    if (i % 2 === 0 && points[i + 1]) {
        const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
        line.setAttribute("x1", p.x);
        line.setAttribute("y1", p.y);
        line.setAttribute("x2", points[i + 1].x);
        line.setAttribute("y2", points[i + 1].y);
        lineGroup.appendChild(line);
    }
});

// draw nodes
points.forEach(p => {
    const c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", p.x);
    c.setAttribute("cy", p.y);
    c.setAttribute("r", 1.2);
    nodeGroup.appendChild(c);
});

// subtle motion
function animate() {
    points.forEach((p, i) => {
        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 20 || p.x > 380) p.dx *= -1;
        if (p.y < 20 || p.y > 480) p.dy *= -1;

        nodeGroup.children[i].setAttribute("cx", p.x);
        nodeGroup.children[i].setAttribute("cy", p.y);
    });

    [...lineGroup.children].forEach((l, i) => {
        const a = points[i * 2];
        const b = points[i * 2 + 1];
        if (!a || !b) return;
        l.setAttribute("x1", a.x);
        l.setAttribute("y1", a.y);
        l.setAttribute("x2", b.x);
        l.setAttribute("y2", b.y);
    });

    requestAnimationFrame(animate);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    animate();
}
