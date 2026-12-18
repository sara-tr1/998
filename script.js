const dishes = {
    kebab: ["كباب عراقي", 12000],
    chicken: ["تكة دجاج", 10000],
    mixed: ["مشاوي مشكلة", 25000],
    hummus: ["حمص بالطحينة", 4000],
    salad: ["سلطة فتوش", 5000]
};

const dish = document.getElementById("dish");
const quantity = document.getElementById("quantity");
const method = document.getElementById("method");

function updateOrder() {
    const item = dishes[dish.value];
    const count = Math.max(1, Number(quantity.value) || 1);
    const delivery = method.value === "delivery" ? 3000 : 0;

    document.getElementById("dishName").textContent = item[0];
    document.getElementById("unitPrice").textContent =
        item[1].toLocaleString() + " د.ع";

    document.getElementById("count").textContent = count;

    document.getElementById("deliveryPrice").textContent =
        delivery.toLocaleString() + " د.ع";

    document.getElementById("totalPrice").textContent =
        (item[1] * count + delivery).toLocaleString() + " د.ع";
}

if (dish && quantity && method) {
    const selected = new URLSearchParams(location.search).get("dish");

    if (dishes[selected]) dish.value = selected;

    dish.addEventListener("change", updateOrder);
    quantity.addEventListener("input", updateOrder);
    method.addEventListener("change", updateOrder);

    updateOrder();

    document.getElementById("orderForm").addEventListener("submit", function(e) {
        e.preventDefault();
        alert("تم إنشاء الطلب التجريبي بنجاح");
    });
}