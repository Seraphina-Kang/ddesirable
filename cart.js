// Simple cart using localStorage. Exposes window.addToCart(product)
const CART_KEY = 'dd_cart';
const SESSION_KEY = 'dd_session';

function readSession() {
	try {
		const raw = localStorage.getItem(SESSION_KEY);
		return raw ? JSON.parse(raw) : null;
	} catch (e) {
		return null;
	}
}

function readCart() {
	try {
		const raw = localStorage.getItem(CART_KEY);
		return raw ? JSON.parse(raw) : [];
	} catch (e) {
		return [];
	}
}

function writeCart(items) {
	localStorage.setItem(CART_KEY, JSON.stringify(items));
}

function addToCart(product) {
	// Require sign-in
	const session = readSession();
    if (!session) {
        // alert('Please sign in to add items to your cart.');
        window.location.href = 'person.html';
        return false;
    }
	const items = readCart();
	const id = String(product.id || product.url || product.title);
	const idx = items.findIndex(i => i.id === id);
	if (idx !== -1) {
		items[idx].qty += product.qty ? Number(product.qty) : 1;
	} else {
		items.push({
			id,
			title: product.title || 'Item',
			price: Number(product.price || 0),
			image: product.image || '',
			url: product.url || '#',
			qty: product.qty ? Number(product.qty) : 1
		});
	}
	writeCart(items);
    // alert('Added to cart');
    return true;
}

function removeFromCart(id) {
	const items = readCart().filter(i => i.id !== id);
	writeCart(items);
}

function updateQty(id, delta) {
	const items = readCart();
	const item = items.find(i => i.id === id);
	if (!item) return;
	item.qty = Math.max(1, item.qty + delta);
	writeCart(items);
}

function formatCurrency(n) {
	return '$' + (Number(n || 0)).toFixed(2);
}

function renderCart() {
	const container = document.getElementById('cartContainer');
	if (!container) return;
	const items = readCart();
	if (!items.length) {
		container.innerHTML = '<div class="shoptext"><h1>Cart</h1><p>Your cart is currently empty.</p><p><a href="index.html">Continue shopping</a></p></div>';
		return;
	}
    let subtotal = 0;
    let totalQty = 0;
    const list = items.map(i => {
        subtotal += i.price * i.qty;
        totalQty += i.qty;
		return `
			<div class="carttotal">
				<img src="${i.image}" alt="" class="one" />
				<div class="two">
					<div class="three"><a href="${i.url}" class="four">${i.title}</a></div>
					<div class="five">Price: ${formatCurrency(i.price)}</div>
				</div>
				<div class="six">
					button.minus
				</div>
				<div class="seven">
					<button data-action="dec" data-id="${i.id}">-</button>
					<span>${i.qty}</span>
					<button data-action="inc" data-id="${i.id}">+</button>
				</div>
				<div class="eight">${formatCurrency(i.price * i.qty)}</div>
				<button data-action="remove" data-id="${i.id}" class="removebtn">Remove</button>
			</div>`;
	}).join('');

    const itemWord = totalQty === 1 ? 'item' : 'items';
    container.innerHTML = `
        <h1 style="margin:20px 0;">Cart</h1>
        <p style="margin: 0 0 12px 0;"><b>${totalQty} ${itemWord} ordered.</b></p>
		<div>${list}</div>
		<div style="display:flex;justify-content:flex-end;margin-top:16px;gap:24px;align-items:center;">
			<div style="font-weight:bold;">Subtotal: ${formatCurrency(subtotal)}</div>
			<button id="checkoutBtn"><a class="button" href="thanks.html">Confirm</a></button>
		</div>
	`;

	container.addEventListener('click', function (e) {
		const target = e.target;
		if (!(target instanceof HTMLElement)) return;
		const action = target.getAttribute('data-action');
		const id = target.getAttribute('data-id');
		if (!action || !id) return;
		if (action === 'inc') updateQty(id, +1);
		if (action === 'dec') updateQty(id, -1);
		if (action === 'remove') removeFromCart(id);
		renderCart();
	});

	const checkout = document.getElementById('checkoutBtn');
	if (checkout) {
		checkout.onclick = function () {
			const session = readSession();
			if (!session) {
				alert('Please sign in to checkout.');
				window.location.href = 'person.html';
				return;
			}
			// alert('Your order has received.');
		};
	}
}

// Expose addToCart globally for product pages
window.addToCart = addToCart;

document.addEventListener('DOMContentLoaded', function () {
	// Only render on cart page where container exists
	if (document.getElementById('cartContainer')) {
		renderCart();
	}
});




