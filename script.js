const img = document.querySelector("img");
const btn = document.querySelector("button");
const searchBar = document.querySelector("input");

btn.addEventListener("click", getRandomGif);

searchBar.addEventListener("keydown", (event) => {
    const search = searchBar.value;
    getRandomGif(search);
});

function getRandomGif(tag) {
    img.src = "load.png";
    fetch(
        `https://api.giphy.com/v1/gifs/random?api_key=GkPfPdJlL2By7L296CKTa0hjGHmHgMTg&tag=${tag}&rating=g`,
    )
        .then(function (response) {
            return response.json();
        })
        .then(function (response) {
            img.src = response.data.images.original.url;
            console.log(img.src);
        });
}

getRandomGif();
