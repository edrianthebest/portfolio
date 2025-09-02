document.addEventListener('DOMContentLoaded', function() {
    const introSection = document.querySelector('.intro');
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    introSection.classList.add('animate');
                }
            });
        },
        { threshold: 0.3 }
    );
    observer.observe(introSection);
});

document.addEventListener('DOMContentLoaded', function() {
    const introSection = document.querySelector('.intro');
    const pictureHolder = document.querySelector('.picture-holder');
    const textHolder = document.querySelector('.text-holder');
    const introText = document.querySelector('.intro-text');
    const projectSection = document.querySelector('.project');
    const aboutSection = document.querySelector('.about');
    const socialSection = document.querySelector('.social');
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    introSection.classList.add('animate');
                    pictureHolder.classList.add('animate');
                    textHolder.classList.add('animate');
                    introText.classList.add('animate');
                }
                 if (entry.target.classList.contains('project') && entry.isIntersecting) {
                    projectSection.classList.add('animate');
                }
                if (entry.target.classList.contains('about') && entry.isIntersecting) {
                    aboutSection.classList.add('animate');
                }
                if (entry.target.classList.contains('social') && entry.isIntersecting) {
                    socialSection.classList.add('animate');
                }
            });
        },
        { threshold: 0.5 }
    );
    observer.observe(introSection);
    observer.observe(projectSection);
    observer.observe(aboutSection);
    observer.observe(socialSection);
});