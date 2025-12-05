const m1 = document.querySelector(".m1");
const cards = document.querySelectorAll(".card");
const restart_btn = document.querySelector(".restart_btn");

const frontImagePath = "./images/fast-food.png";
const passImagePath = "./images/check.png";
const bombImagePath = "./images/explode.png";

let bomb = Math.ceil(Math.random() * 7);

cards.forEach((card) => {
    const imgHTML = `<img class="front_img" src="${frontImagePath}">`;
    card.insertAdjacentHTML('beforeend', imgHTML);

    card.addEventListener('click', (e) => {
        let target = e.target;

        if (target.tagName === 'IMG') {
            target = target.parentNode;
        }

        target.classList.add('flipped');
        target.querySelector('.front_img').style.transform = "translate(-50%, -50%) rotateY(180deg)";
        
        if (card === cards[bomb]) {
            target.querySelector('.front_img').src = bombImagePath;
        } else {
            target.querySelector('.front_img').src = passImagePath;
        }
    });
});