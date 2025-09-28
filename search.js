// Simple client-side search across a static catalog of pages/products
const SEARCH_ITEMS = [
	// Pages
	{ title: 'Home', url: 'index.html', tags: ['home', 'landing'] },
	{ title: 'New Arrivals', url: 'newarrivals.html', tags: ['new', 'arrivals'] },
	{ title: 'Collections', url: 'collection.html', tags: ['collections', 'catalog'] },
	{ title: 'Pants', url: 'pants.html', tags: ['pants', 'bottoms'] },
	{ title: 'Hoodies', url: 'hoodie.html', tags: ['hoodie', 'hoodies', 'sweatshirt'] },
	{ title: 'Essential', url: 'essential.html', tags: ['essential', 'basics'] },
	{ title: 'T-Shirts', url: 'tshirts.html', tags: ['tshirt', 't-shirts', 'tees'] },
	{ title: 'Accessories', url: 'accessories.html', tags: ['accessories'] },
	{ title: 'Outerwear', url: 'outerwear.html', tags: ['outerwear', 'jackets'] },
	{ title: 'Shopping Bag', url: 'shopingbag.html', tags: ['cart', 'bag'] },
	{ title: 'Sign In', url: 'person.html', tags: ['login', 'signin'] },
	{ title: 'Sign Up', url: 'signup.html', tags: ['register', 'signup'] },
	// Product views (sample)
	{ title: 'Chunky-Ribbed Corduroy Workwear Jacket White', url: 'view.html', tags: ['jacket', 'white', 'corduroy'] },
	{ title: 'Rosy Glow Vintage-Style Hoodie Red', url: 'view2.html', tags: ['hoodie', 'red'] },
	{ title: 'West Coast LA - Denim Big Embroidery Hoodie Black', url: 'view3.html', tags: ['hoodie', 'black'] },
	{ title: "White-Black Logo Patchwork Hoodie", url: 'view4.html', tags: ['hoodie', 'white', 'black'] },
	{ title: 'Corduroy Workwear Jacket Green', url: 'view5.html', tags: ['jacket', 'green'] },
	{ title: "'D.Desirable' Logo Hoodie Light Purple", url: 'view6.html', tags: ['hoodie', 'purple'] },
	{ title: "Purple-Black 'D' Logo Work Hoodie", url: 'view7.html', tags: ['hoodie', 'purple', 'black'] },
	{ title: "White-Spot 'D.Desirable' Logo Hoodie Black", url: 'view8.html', tags: ['hoodie', 'black'] },
	{ title: 'NY City Vibe Graphic T-Shirt Black', url: 'view9.html', tags: ['tshirt', 'black'] },
	{ title: 'NY City Vibe Graphic T-Shirt Black (4)', url: 'view10.html', tags: ['tshirt', 'black'] },
	{ title: 'NY City Vibe Graphic T-Shirt White (4)', url: 'view11.html', tags: ['tshirt', 'white'] },
	{ title: "'D.Desirable' 'D' Logo Sport T-Shirt Black", url: 'view12.html', tags: ['tshirt', 'sport', 'black'] },
	{ title: 'Holiday Vibe Block Sports Long-Sleeve T-Shirt Pink', url: 'view13.html', tags: ['tshirt', 'pink'] },
	{ title: 'Embroidered Straight-Leg Sweatpants - Blue', url: 'view14.html', tags: ['pants', 'blue'] },
	{ title: '18-inch Silver Embroidery Segment Jogger Pants', url: 'view15.html', tags: ['pants', 'jogger'] },
	{ title: 'Corduroy Workwear Pants Green', url: 'view16.html', tags: ['pants', 'green'] },
];

function normalize(text) {
	return String(text || '').toLowerCase();
}

function searchCatalog(query) {
	const q = normalize(query);
	if (!q) return [];
	return SEARCH_ITEMS.filter(item => {
		const haystack = [item.title, ...(item.tags || [])].map(normalize).join(' ');
		return haystack.includes(q);
	});
}

function renderResults(results) {
	const container = document.getElementById('searchResults');
	if (!container) return;
	if (!results.length) {
		container.innerHTML = '<p>No results found.</p>';
		return;
	}
	const list = results.map(r => {
		return `<div style="padding:12px 0;border-bottom:1px solid #eee;">
			<a href="${r.url}" style="text-decoration:none;color:purple;"><b>${r.title}</b></a>
			<div style="color:#666;font-size:13px;">${(r.tags||[]).join(', ')}</div>
		</div>`;
	}).join('');
	container.innerHTML = list;
}

document.addEventListener('DOMContentLoaded', function () {
	const form = document.getElementById('searchForm');
	const input = document.getElementById('searchInput');
	const container = document.getElementById('searchResults');
	if (!form || !input) return;

	form.addEventListener('submit', function (e) {
		e.preventDefault();
		const q = input.value;
		const results = searchCatalog(q);
		renderResults(results);
	});

	input.addEventListener('input', function () {
		const q = input.value;
		if (!q) {
			if (container) container.innerHTML = '';
			return;
		}
		const results = searchCatalog(q);
		renderResults(results);
	});
});


