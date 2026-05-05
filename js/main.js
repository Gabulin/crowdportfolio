'use strict';


const scrollReveal = () => {
  const options = {
    threshold: 0.08 
  };

  const callback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');

        observer.unobserve(entry.target);
      }
    });
  };

  const observer = new IntersectionObserver(callback, options);
  
  document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
};


document.addEventListener('DOMContentLoaded', scrollReveal);