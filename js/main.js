"use strict";

// let dropdowns = document.querySelectorAll('.drop-down');
// dropdowns.forEach(function (dropdown) {
//     let submenu = dropdown.querySelector('.submenu'),
//         dropdownBtn = dropdown.querySelector('.drop-down-btn')
//     dropdown.addEventListener('click', function () {
//         submenu.classList.add('active');
//         dropdownBtn.style.display = 'none';
//     })
// })

let deleteBtn = document.querySelector('.delete');
const canselBtn=document.getElementById('cancelBtn');
const modal = document.getElementById('modal');
deleteBtn.addEventListener('click', function () {
        modal.style.display='flex';
})
canselBtn.addEventListener('click', function () {
        modal.style.display='none';
})
