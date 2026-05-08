const modal = document.querySelector('.modal');
const modalOpenButton = document.querySelector('#btn-get');
const modalCloseButton = document.querySelector('.modal_close');

const openModal = () => {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

const closeModal = () => {
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

modalOpenButton.onclick = () => openModal();
modalCloseButton.onclick = () => closeModal();

modal.onclick = () => {
    if (event.target === modal) {
        closeModal();
    }
}

// homework

setTimeout(openModal, 10000);
function scrollModal() {
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
        window.removeEventListener('scroll', scrollModal);
        openModal();
    }
}

window.addEventListener('scroll', scrollModal);
