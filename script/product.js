
async function getData() {
    try {
        const response = await fetch('./script/product_list.json');

        if (!response.ok) {
            throw new Error('Lỗi khi tải file JSON');
        }

        return await response.json();

    } catch (error) {
        console.error('Có lỗi xảy ra:', error);
        return [];
    }
}

function Creat_Div(a, b, c){
    const newDiv = document.createElement('div');
    newDiv.className = "product_display";
    const newIMG = document.createElement("img");
    newIMG.src = "./img/product/"+c;
    newIMG.className = "product_display_img";
    newDiv.appendChild(newIMG);
    const newName = document.createElement("h1");
    newName.className = "product_display_name"
    newName.textContent = a;
    newDiv.appendChild(newName);
    const newPrice = document.createElement("h2");
    newPrice.className = "product_display_price";
    newPrice.textContent = b + " vnđ";
    newDiv.appendChild(newPrice); 
    return newDiv;

}


async function displayProducts() {
    const data = await getData();

    const getTo = document
        .getElementById('container')
        .querySelector('.content table');

    for (let i = 0; i < data.length; i += 2) {
        const row = document.createElement('tr');

        for (let j = i; j < i + 2 && j < data.length; j++) {
            const cell = document.createElement('td');
            cell.style.width = "50%";

            cell.appendChild(Creat_Div(data[j]["name"],data[j]["price"],data[j]["image"]));

            row.appendChild(cell);
        }

        getTo.appendChild(row);
    }
}

displayProducts();
