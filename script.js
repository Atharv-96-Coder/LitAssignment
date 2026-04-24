document.addEventListener('DOMContentLoaded', () => {

    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
    }


    const lenis = new Lenis({
        duration: 2,
        direction: 'vertical',
        smoothWheel: true,
        smoothTouch: true
    })


    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0);
 
    const intro = document.querySelector("#intro"); 
    intro.addEventListener("mouseenter", () => {
      intro.play();
    });

    document.querySelectorAll(".card1, .card2, .card3").forEach(card => {
        const video = card.querySelector("video");

        card.addEventListener("mouseenter", () => video.play());
        card.addEventListener("mouseleave", () => video.pause());
    });


    const enter = document.querySelector('.enterbtn');
    enter.addEventListener('click', (e) => {
        document.querySelector('.two').scrollIntoView({
            behavior: 'smooth',
        });
    });
   

//
    let count = 50;
    const counterEl = document.querySelector('#counter');

    setInterval(() => {
        count += 1;
        counterEl.textContent = count + 'M+';
    }, 15000);

    clearInterval();


    const twoSection = document.querySelector('.two');
    const twoHeading = twoSection.querySelector('.content h2');
    const twoPara = twoSection.querySelector('.content p');
    const twoStats = twoSection.querySelector('.stats');

    const twoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                gsap.to(twoHeading, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power3.out"
                });
                gsap.to(twoPara, {
                    opacity: 0.85,
                    y: 0,
                    duration: 1,
                    delay: 0.2,
                    ease: "power3.out"
                });
                gsap.to(twoStats, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    delay: 0.4,
                    ease: "power3.out"
                });
            }
        });
    }, { threshold: 0.3 });

    twoObserver.observe(twoSection);

    // Section Five Animations
    const fiveSection = document.querySelector('.five');
    const fiveHeading = fiveSection.querySelector('h2');
    const fivePara = fiveSection.querySelector('p');
    const fiveButtons = fiveSection.querySelector('.cta-buttons');

    const fiveObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                gsap.to(fiveHeading, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power3.out"
                });
                gsap.to(fivePara, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    delay: 0.3,
                    ease: "power3.out"
                });
                gsap.to(fiveButtons, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    delay: 0.5,
                    ease: "power3.out"
                });
            }
        });
    }, { threshold: 0.3 });

    fiveObserver.observe(fiveSection);

    let leasing = document.querySelector('.leasing');
    let brand = document.querySelector('.brand');
    let booking = document.querySelector('.booking');

    leasing.addEventListener('click', (e) => {
        window.location.href = 'loader.html?next=leasing.html';
    });
    brand.addEventListener('click', () => {
        window.location.href = 'loader.html?next=brand.html';

    });
    booking.addEventListener('click', () => {
        window.location.href = 'loader.html?next=booking.html';

    });
gsap.registerPlugin(ScrollTrigger);

gsap.from(".four h1", {
    opacity: 0,
    y: 80,
    duration: 1,
    ease: "power3.out",
    scrollTrigger: {
        trigger: ".four",
        start: "top 70%",
    }
});

gsap.from(".split1 .content4", {
    x: -80,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".split1",
        start: "top 80%",
    }
});

gsap.from(".split1 img", {
    x: 80,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".split1",
        start: "top 80%",
    }
});


gsap.from(".split2 img", {
    x: -80,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".split2",
        start: "top 80%",
    }
});

gsap.from(".split2 .content5", {
    x: 80,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".split2",
        start: "top 80%",
    }
});

gsap.from(".split3 .content6", {
    x: -80,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".split3",
        start: "top 80%",
    }
});

gsap.from(".split3 img", {
    x: 80,
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: ".split3",
        start: "top 80%",
    }
});


});
//   gsap.set('.card', {opacity: 0, y: 60, scale: 0.95});
//     gsap.set('.video', {scale: 0.85, filter: 'brightness(0.7)'});

//     ScrollTrigger.create({
//         trigger: '#cards-section',
//         start: 'top 80%',
//         once: true,
//         onEnter: () => {
//             gsap.to('.card', {
//                 opacity: 1,
//                 y: 0,
//                 scale: 1,
//                 duration: 1.1,
//                 ease: 'power3.out',
//                 stagger: 0.22
//             });
//             gsap.to('.video', {
//                 scale: 1,
//                 filter: 'brightness(1)',
//                 duration: 1.2,
//                 ease: 'power2.out',
//                 stagger: 0.22
//             });
//         }
//     });