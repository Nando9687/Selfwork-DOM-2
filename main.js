let titolo = document.querySelector('#titolo');
let paragrafo = document.querySelector('#paragrafo');
let btnCrea = document.querySelector('#crea');
let articoli = document.querySelector('#articoli');

btnCrea.addEventListener('click', () => {
    if (titolo.value == '' || paragrafo.value == '') {
        alert('Devi inserire sia il titolo che il paragrafo');
    } else {
        let articolo = document.createElement('article');
        articolo.innerHTML = `<h2>${titolo.value}</h2><p>${paragrafo.value}</p>`;
        articoli.appendChild(articolo);

        titolo.value = '';
        paragrafo.value = '';
    }
});
