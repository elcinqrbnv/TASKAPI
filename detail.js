const API_URL = "https://northwind.vercel.app/api/categoriess";
const detailBox = document.getElementById("detailBox");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

async function getDetail() {
    const res = await fetch(`${API_URL}/${id}`);
    const data = await res.json();

    detailBox.innerHTML = `
        <h4>ID: ${data.id}</h4>
        <h5>Name: ${data.name || "No name"}</h5>
        <p>Description: ${data.description || "No description"}</p>
    `;
}

getDetail();