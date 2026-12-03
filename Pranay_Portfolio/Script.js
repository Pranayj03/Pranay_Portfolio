
document.querySelector('.menu').onclick = () =>
    document.querySelector('nav').classList.toggle('open');

document.querySelectorAll('nav a').forEach(a =>
    a.onclick = () => document.querySelector('nav').classList.remove('open')
);

const observer = new IntersectionObserver(entries =>
    entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('show');
    }), { threshold: .12 }
);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelector('#year').textContent = new Date().getFullYear();