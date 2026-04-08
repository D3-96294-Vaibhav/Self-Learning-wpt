const btn = document.getElementById("btn");
const tbody = document.getElementById("tbody");
const h1 = document.getElementById("h1");

h1.textContent = "Using Then..Catch";

document.addEventListener("click" ,() => {
    fetch("http://127.0.0.1:5500/JS/books.json")
    .then((response) => {
        return response.json();
    })
    .then((data) => {
        for(e of data) {
            const row = `<tr>
                <td> ${e.id} </td> 
                <td> ${e.title} </td> 
                <td> ${e.author} </td> 
                <td> ${e.genre} </td> 
                <td> ${e.format} </td> 
                <td> ${e.price} </td>
                </tr> `;
                tbody.innerHTML += row;
        }
    })
    .catch((ex) => {
        console.log(ex)
    });
});