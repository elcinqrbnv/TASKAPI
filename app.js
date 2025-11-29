const API_URL = "https://northwind.vercel.app/api/categories"; 

const cardContainer = document.getElementById("cardContainer");
const form = document.getElementById("categoryForm");
const nameInput = document.getElementById("name");
const descriptionInput = document.getElementById("description");

async function getData() {
    const res = await fetch(API_URL);
    const data = await res.json();
    renderCards(data);
}

function renderCards(data) {
    cardContainer.innerHTML = "";
    data.forEach(item => {
        cardContainer.innerHTML += `
            <div class="col-md-4">
                <div class="card p-3">
                    <h5>${item.name}</h5>
                    <p>${item.description}</p>
                    <div class="d-flex justify-content-between">
                        <a href="detail.html?id=${item.id}" class="btn btn-info">Detail</a>
                        <button class="btn btn-danger" onclick="deleteItem(${item.id})">Delete</button>
                    </div>
                </div>
            </div>
        `;
    });
}

async function deleteItem(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    getData();
}
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const newItem = {
        name: nameInput.value,
        description: descriptionInput.value
    };

    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newItem)
    });

    nameInput.value = "";
    descriptionInput.value = "";

    getData();
});

getData();