// Simple client-side auth using localStorage (demo only)
// Keys
const STORAGE_KEYS = {
	users: 'dd_users',
	session: 'dd_session'
};

function readUsers() {
	try {
		const raw = localStorage.getItem(STORAGE_KEYS.users);
		return raw ? JSON.parse(raw) : [];
	} catch (e) {
		return [];
	}
}

function writeUsers(users) {
	localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
}

function createUser({ name, email, password }) {
	const users = readUsers();
	const emailLower = String(email).trim().toLowerCase();
	if (users.some(u => u.email === emailLower)) {
		throw new Error('Email is already registered');
	}
	const newUser = {
		id: 'u_' + Math.random().toString(36).slice(2, 10),
		name: String(name).trim(),
		email: emailLower,
		password: String(password)
	};
	users.push(newUser);
	writeUsers(users);
	return newUser;
}

function validateEmail(email) {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).toLowerCase());
}

function setSession(user) {
	localStorage.setItem(STORAGE_KEYS.session, JSON.stringify({ id: user.id, email: user.email, name: user.name }));
}
function getSession() {
	try {
		const raw = localStorage.getItem(STORAGE_KEYS.session);
		return raw ? JSON.parse(raw) : null;
	} catch (e) {
		return null;
	}
}

function handleSignupSubmit(event) {
	event.preventDefault();
	const nameEl = document.getElementById('signupName');
	const emailEl = document.getElementById('signupEmail');
	const passEl = document.getElementById('signupPassword');
	const confirmEl = document.getElementById('signupConfirm');
	const termsEl = document.getElementById('signupTerms');

	const name = nameEl.value;
	const email = emailEl.value;
	const password = passEl.value;
	const confirm = confirmEl.value;

	// Basic validation
	if (!name || name.trim().length < 2) {
		// alert('Please enter your full name');
		nameEl.focus();
		return;
	}
	if (!validateEmail(email)) {
		// alert('Please enter a valid email');
		emailEl.focus();
		return;
	}
	if (!password || password.length < 6) {
		// alert('Password must be at least 6 characters');
		passEl.focus();
		return;
	}
	if (password !== confirm) {
		// alert('Passwords do not match');
		confirmEl.focus();
		return;
	}
	if (!termsEl.checked) {
		// alert('You must agree to the Terms');
		return;
	}

	try {
		const user = createUser({ name, email, password });
		setSession(user);
		// alert('Account created! You are now signed in.');
		window.location.href = 'index.html';
		
	} catch (e) {
		// alert(e.message || 'Could not create account');
	}
}

function handleSigninSubmit(event) {
	event.preventDefault();
	const emailEl = document.getElementById('signinEmail');
	const passEl = document.getElementById('signinPassword');

	const email = String(emailEl.value || '').toLowerCase().trim();
	const password = String(passEl.value || '');

	if (!validateEmail(email)) {
		// alert('Enter a valid email');
		emailEl.focus();
		return;
	}
	const users = readUsers();
	const user = users.find(u => u.email === email && u.password === password);
	if (!user) {
		alert('Invalid email or password');
		return;
	}
	setSession(user);
	// alert('Signed in successfully');
	window.location.href = 'index.html';
}

function signOut() {
	localStorage.removeItem(STORAGE_KEYS.session);
}

function ensureAuthElements() {
	const nav = document.querySelector('.header .on') || document.querySelector('.on');
	if (!nav) return null;
	let signInLink = document.getElementById('authSignInLink');
	let greeting = document.getElementById('authGreeting');
	let userName = document.getElementById('authUserName');
	let signOutBtn = document.getElementById('authSignOut');
	let authPrompt = document.getElementById('authPrompt');

	if (!signInLink) {
		signInLink = document.createElement('a');
		signInLink.id = 'authSignInLink';
		signInLink.href = 'person.html';
		const span = document.createElement('span');
		span.className = 'material-symbols-outlined';
		span.textContent = 'person';
		signInLink.appendChild(span);
		nav.insertBefore(signInLink, nav.firstChild);
	}
	if (!greeting) {
		greeting = document.createElement('span');
		greeting.id = 'authGreeting';
		greeting.style.display = 'none';
		greeting.style.marginRight = '8px';
		greeting.appendChild(document.createTextNode('Hi, '));
		userName = document.createElement('b');
		const nameSpan = document.createElement('span');
		nameSpan.id = 'authUserName';
		userName.appendChild(nameSpan);
		greeting.appendChild(userName);
		nav.insertBefore(greeting, signInLink.nextSibling);
	}
	if (!signOutBtn) {
		signOutBtn = document.createElement('button');
		signOutBtn.id = 'authSignOut';
		signOutBtn.textContent = 'Sign out';
		signOutBtn.style.display = 'none';
		signOutBtn.style.marginRight = '8px';
		nav.insertBefore(signOutBtn, greeting.nextSibling);
	}
	if (!authPrompt) {
		authPrompt = document.createElement('span');
		authPrompt.id = 'authPrompt';
		authPrompt.style.display = 'none';
		authPrompt.style.marginRight = '8px';
		authPrompt.style.color = '#666';
		nav.insertBefore(authPrompt, signOutBtn.nextSibling);
	}
	return { signInLink, greeting, userName: document.getElementById('authUserName'), signOutBtn, authPrompt };
}

function renderAuthUI() {
	const session = getSession();
	const els = ensureAuthElements();
	if (!els) return;
	const { signInLink, greeting, userName, signOutBtn, authPrompt } = els;

	if (session) {
		if (signInLink) signInLink.style.display = 'none';
		if (greeting) greeting.style.display = '';
		if (userName) userName.textContent = session.name || session.email;
		if (signOutBtn) {
			signOutBtn.style.display = '';
			signOutBtn.onclick = function () {
				signOut();
				renderAuthUI();
			};
		}
		if (authPrompt) authPrompt.style.display = 'none';
	} else {
		if (signInLink) signInLink.style.display = '';
		if (greeting) greeting.style.display = 'none';
		if (signOutBtn) signOutBtn.style.display = 'none';
		if (authPrompt) authPrompt.style.display = '';
	}
}

// Auto-hook if elements exist on page
document.addEventListener('DOMContentLoaded', function () {
	const signupForm = document.getElementById('signupForm');
	if (signupForm) signupForm.addEventListener('submit', handleSignupSubmit);
	const signinForm = document.getElementById('signinForm');
	if (signinForm) signinForm.addEventListener('submit', handleSigninSubmit);

	renderAuthUI();
});