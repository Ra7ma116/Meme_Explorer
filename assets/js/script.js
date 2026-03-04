const showBtn = document.querySelector(".showBtn");
const Input = document.querySelector(".Input");
const Title = document.querySelector(".Title");
const Img = document.querySelector(".Img");
let Data = [];

document.addEventListener('DOMContentLoaded', () => {
    fetch('https://api.imgflip.com/get_memes')
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                Data = data.data.memes;
            } else {
                console.error("Failed to fetch memes");
            }
        }).catch(error =>
            console.error("Error fetching memes:", error));

    showBtn.addEventListener('click', () => {
        const userInput = parseInt(Input.value, 10);
        Input.value = ''; 
        if (isNaN(userInput) || userInput < 0 || userInput > 99) {
            Title.textContent = "Invalid Input";
            Title.style.color = "red";
            Img.classList.add('d-none'); 
            return;
        }
        if (Data.length > 0) {
            const meme = Data[userInput];
            if (meme) {
                Title.textContent = meme.name;
                Title.style.color = "yellow";
                Img.src = meme.url;
                Img.alt = meme.name;
                Img.classList.remove('d-none'); 
            }
        } else {
            Title.textContent = "Memes still loading. Try again!";
            Title.style.color = "red";
        }
    });
});
