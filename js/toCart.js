let toCart = document.querySelector('.toCart');
const modalCart = document.getElementById('modalCart');
toCart.addEventListener('click', function () {
    modalCart.style.display = 'flex';
    setTimeout(() => {
        modalCart.style.display = 'none';
    }, 3000);
})
