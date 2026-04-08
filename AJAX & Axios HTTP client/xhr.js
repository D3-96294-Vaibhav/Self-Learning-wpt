const btn = document.getElementById("btn");
const tbody = document.getElementById("tbody");
const h1 = document.getElementById("h1");

h1.textContent = "Using XHR";

document.addEventListener("click", () => {
    const xhr = new XMLHttpRequest();
    xhr.open("GET", "http://127.0.0.1:5500/JS/books.json");
    xhr.send();
    xhr.onreadystatechange = () => {
        if(xhr.readyState == 4 && xhr.status == 200) {
            const data = JSON.parse(xhr.response);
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
        }
    }
});