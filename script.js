const img = document.querySelector('img');
const btn = document.querySelector('button')
const searchBar = document.querySelector('input')
console.log(searchBar)
btn.addEventListener('click', getRandomGif)

searchBar.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        const search = searchBar.value
        img.src = "load.png"
        fetch(`https://api.giphy.com/v1/gifs/search?api_key=GkPfPdJlL2By7L296CKTa0hjGHmHgMTg&rating=g&q=${search}`)
            .then(function(response) {
                console.log(response)
                return response.json();
            })
            .then(function(response) {
                dataArray = response.data
                randomNo = Math.floor(Math.random() * dataArray.length)
                img.src = response.data[randomNo].images.original.url;
                console.log(img.src)
            });
    }
});

function getRandomGif(){
    img.src = "load.png"
    fetch('https://api.giphy.com/v1/gifs/random?api_key=GkPfPdJlL2By7L296CKTa0hjGHmHgMTg&tag=cats&rating=g')
        .then(function(response) {
            return response.json();
        })
        .then(function(response) {
            img.src = response.data.images.original.url;
            console.log(img.src)
        });
}


getRandomGif()