const select = document.getElementById("product_select");
const form = document.getElementById("contact_form");
const message = document.getElementById("form_message");

fetch("./script/product_list.json")
    .then(res => res.json())
    .then(data => {
        const list = Array.isArray(data) ? data : data.products || [];

        list.forEach(item => {
            const option = document.createElement("option");
            const name = item.name || item.title || item.product_name;
            option.value = name;
            option.textContent = item.price ? `${name} - ${item.price} vnđ` : name;
            select.appendChild(option);
        });
    })
    .catch(err => {
        console.error("Không load được product_list.json:", err);
        message.style.color = "#ff0c0c";
        message.textContent = "Không tải được danh sách sản phẩm.";
    });

form.addEventListener("submit", e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    console.log("Form data:", data);

    message.style.color = "rgb(28, 138, 0)";
    message.textContent = "Cảm ơn bạn! Chúng tôi sẽ liên hệ sớm nhất.";
    form.reset();
});