// Initialize Locomotive Scroll
const scroll = new LocomotiveScroll({
    el: document.querySelector("#container"),
    smooth: true
});

// Mouse-following circle
function minicircle() {
    window.addEventListener('mousemove', function (dets) {
        document.querySelector(".circle").style.transform =
            `translate(${dets.clientX}px, ${dets.clientY}px) translate(-50%, -50%)`;
    });
}

// GSAP animations
function firstpageanim() {
    var tl = gsap.timeline();

    // Animate .boundingelem (initial)
    tl.from(".boundingelem", {
        y: -10,
        opacity: 0,
        duration: 0.5,
        ease: "expo.inOut"
    });

    // Animate .boundingelem with stagger
    tl.from(".boundingelem", {
        y: -10,
        ease: "expo.inOut",
        duration: 0.5,
        stagger: 0.2
    });

    // Animate .bounding with overlap
tl.from(".boundinge", {
        y: -10,
        opacity: 0,
        ease: "expo.inOut",
        duration: 0.5,
        stagger: 0.2
    }, "-=1"); // Overlaps last animation by 1 second
}


// Call functions
firstpageanim();
minicircle();
