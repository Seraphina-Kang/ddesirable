// Product page wiring: capture size and qty, add to cart
(function () {
	function getText(el) {
		return el ? (el.textContent || '').trim() : '';
	}

	function parsePrice(text) {
		// expects like "$163.00"
		const num = String(text || '').replace(/[^0-9.]/g, '');
		return Number(num || 0);
	}

	document.addEventListener('DOMContentLoaded', function () {
		const titleEl = document.querySelector('.viewtext h2');
		const priceEl = document.querySelector('.viewtext h3');
		const firstImg = document.querySelector('.viewimg');
		const sizeButtons = document.querySelectorAll('[data-size]');
		const qtyInput = document.getElementById('qty');
		const okBtn = document.getElementById('okToCart');

		if (!okBtn) return;

		let selectedSize = null;
		sizeButtons.forEach(function (btn) {
			btn.addEventListener('click', function () {
				selectedSize = btn.getAttribute('data-size');
				// visual state
				sizeButtons.forEach(function (b) { b.style.color = ''; });
				btn.style.color = 'red';
			});
		});

		okBtn.addEventListener('click', function (e) {
			e.preventDefault();
			const title = getText(titleEl) + (selectedSize ? (' - ' + selectedSize) : '');
			const price = parsePrice(getText(priceEl));
			const image = firstImg ? firstImg.getAttribute('src') : '';
			const url = location.pathname.split('/').pop();
			const idBase = url || title || 'product';
			const id = selectedSize ? (idBase + '::' + selectedSize) : idBase;
			const qty = Math.max(1, Number(qtyInput && qtyInput.value ? qtyInput.value : 1));

			if (typeof addToCart !== 'function') {
				// alert('Cart is not available.');
				return;
			}
			const ok = addToCart({ id, title, price, image, url, qty });
			if (ok) {
				window.location.href = 'thankyou.html';
			}
		});
	});
})();


