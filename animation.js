var timeLine = gsap.timeline();
timeLine.from("header .logo h3", {
    y:-50,
    opactity:0,
    duration:1,
    delay:0.5,
})
timeLine.from("header .nav ul li", {
    y:-30,
    opacity:0,
    duration:1,
    stagger:0.3
})
timeLine.from(".home h1", {
    y:20,
    opacity:0,
    duration:0.5,
    stagger:0.3,
    scale:0.5
})