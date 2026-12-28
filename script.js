const img = document.querySelector('img');
const btn = document.querySelector('button')
const searchBar = document.querySelector('input')

btn.addEventListener('click', getRandomGif)

// searchBar.addEventListener('keydown', (event) => {
//     if (event.key === 'Enter') {
//         img.src = searchBar.textContent
//     }
// });

function getRandomGif(){
    fetch('https://api.giphy.com/v1/gifs/random?api_key=GkPfPdJlL2By7L296CKTa0hjGHmHgMTg&tag=cats&rating=g')
        .then(function(response) {
        return response.json();
        })
        .then(function(response) {
        img.src = response.data.images.original.url;
        });
}


getRandomGif()