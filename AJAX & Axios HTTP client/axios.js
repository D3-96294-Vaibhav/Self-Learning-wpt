const btn = document.getElementById("btn");
const tbody = document.getElementById("tbody");
const h1 = document.getElementById("h1");

h1.textContent = "Using Axios";

document.addEventListener("click", async function() {
    try {
        const response = await axios.get("http://127.0.0.1:5500/JS/books.json");
        const data = response.data;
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
    } catch (error) {
        console.log(error);
    }

})

