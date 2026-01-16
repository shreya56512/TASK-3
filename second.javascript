function searchClothes() {
    let query = document.getElementById("searchInput").value;

    if (query === "") {
        alert("Please enter a search item");
        return;
    }

    // API call (Clothes / Products Search)
    fetch(`https://dummyjson.com/products/search?q=${query}`)
        .then(response => response.json())
        .then(data => {
            let output = "";

            if (data.products.length === 0) {
                output = "<h3>No products found</h3>";
            }

            data.products.forEach(item => {
                output += `
                    <div class="card">
                        <img src="${item.thumbnail}">
                        <h3>${item.title}</h3>
                        <p class="price">₹ ${item.price}</p>
                    </div>
                `;
            });

            document.getElementById("productList").innerHTML = output;
        })
        .catch(error => {
            console.log("API Error:", error);
        });
}