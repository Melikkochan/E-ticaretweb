let itemCount = 0;
let totalAmount = 0;

function addToBasket(price) {
    itemCount++;
    totalAmount += price;
    document.getElementById('itemCount').textContent = itemCount;
    document.getElementById('totalAmount').textContent = totalAmount.toFixed(2);
}

function emptyCart() {
    itemCount = 0;
    totalAmount = 0;
    document.getElementById('itemCount').textContent = itemCount;
    document.getElementById('totalAmount').textContent = totalAmount.toFixed(2);
}

function checkout() {
    let name = document.getElementById('cardName').value;
    let expirem = document.getElementById('expMonth').value;
    let expirey = document.getElementById('expYear').value;
    let cvv = document.getElementById('cardCVV').value;
    let paymentMethod = document.querySelector('input[name="payment"]:checked');

    if (name && expirey && expirem && cvv && paymentMethod && itemCount > 0) {
        let finalAmount = totalAmount;
        if (totalAmount <= 1000) {
            let deliveryCost = totalAmount * 0.10;
            finalAmount += deliveryCost;
        }

        if (expirey == 2024 && expirem < 6)
            {
                alert('Checkout canceled. \n Your Credit Card date is passed.')
            
                return;
            }

        let confirmation = confirm(
            'Total Amount: $' + finalAmount.toFixed(2) + '\n' +
            'Do you accept this total amount for payment?'
        );

        if (confirmation) {
            alert('Checkout successful!\n' +
                  'Name: ' + name + '\n' +
                  'Payment Method: ' + paymentMethod.value + '\n' +
                  'Total Amount: $' + finalAmount.toFixed(2));
            emptyCart();
        } else {
            alert('Checkout canceled.');
        }
    } else {
        alert('Please fill all the details and add at least one item to the basket.');
    }
}



