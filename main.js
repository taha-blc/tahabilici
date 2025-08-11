const navMenu = document.getElementById('nav-menu')
const navToggle = document.getElementById('nav-toggle')
const navClose = document.getElementById('nav-close')
const navLink = document.querySelectorAll('.nav__link')

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add("show-menu")
    })
}


if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu')
    })
}

const linkAction = () => {
    const navMenu = document.getElementById('nav-menu')
    navMenu.classList.remove('show-menu')
}

navLink.forEach(n => n.addEventListener('click', linkAction))



const shadowlHeader = () => {
    const header = document.getElementById('header')
    this.scrollY != 50 ? header.classList.add('shadow-header')
        : header.classList.remove('shadow-header')
}
window.addEventListener('scroll', shadowlHeader)


const contactForm = document.getElementById('contact-form')
const contactMessage = document.getElementById('contact-message')

const sendEmail = (e) => {
    e.preventDefault()
    emailjs.sendForm('service_lxfviom', 'template_iazl78d', '#contact-form', 'Lv-lvrTT0vX72yqO8')
        .then(() => {
            /* show sent message */
            contactMessage.textContent = 'Message sent successfully ✅'


            setTimeout(() => {
                contactMessage.textContent = ''
            }, 5000)

            contactForm.reset()
        }, () => {
            contactMessage.textContent = 'Message not sent (service error) ❌'
        })
}

contactForm.addEventListener('submit', sendEmail)
const scrolUp = () => {
    const scrollUp = document.getElementById('scroll-up')

    this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
        : scrollUp.classList.remove('show-scroll')
}

window.addEventListener('scroll', scrolUp);
const sections = document.querySelectorAll('section[id]')
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'ri-sun-line'
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')
const getCurrentThem = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'ri-moon-line' : 'ri-sun-line';
if (selectedTheme) {
    document.body.classList[selectedTheme === 'dar' ? 'add' : 'remove'](darkTheme)

    themeButton.classList[selectedIcon === 'ri-moon-line' ? 'add' : 'remove'](iconTheme)
}
themeButton.addEventListener('click', () => {
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)
    localStorage.setItem('selected-theme', getCurrentThem())
    localStorage.setItem('selected-icon', getCurrentIcon())

})
// document.addEventListener('contextmenu', function (e) {
//     e.preventDefault();
//     alert('The system allows this')
// });
const sr = ScrollReveal({
    origin: 'top',
    distane: '60px',
    duration: 2500,
    delay: 300,
})
sr.reveal(`.home__perfil, .abuot__image, .contact__mail`, { origin: 'right' })
sr.reveal(`.home__name, .home__info, .about__container .section__title-1, .about__info, .contact__social, .contact__data , .about__image`, { origin: 'left' })
sr.reveal(`.services__card , .projects__card`, { intervar: 100 })
