// Shared header/footer and nav activation for Jumanji site
document.addEventListener('DOMContentLoaded', () => {
	injectHeader();
	injectFooter();
	setActiveNavLink();
	applyFullHeight();
});

function injectHeader() {
	const headerSlot = document.getElementById('app-header');
	if (!headerSlot) return;
	headerSlot.innerHTML = getHeaderHTML();
}

function injectFooter() {
	const footerSlot = document.getElementById('app-footer');
	if (!footerSlot) return;
	footerSlot.innerHTML = getFooterHTML();
}

function setActiveNavLink() {
	const current = location.pathname.split('/').pop() || 'index.html';
	const links = document.querySelectorAll('nav a[data-route]');
	links.forEach((a) => {
		const route = a.getAttribute('data-route');
		if (route === current) {
			a.classList.add('text-amber-400');
			a.setAttribute('aria-current', 'page');
		} else {
			a.classList.remove('text-amber-400');
			a.removeAttribute('aria-current');
		}
	});
}

function getHeaderHTML() {
	return `
	<header class="sticky top-0 z-50 border-b border-moss/40 bg-jungle/95 backdrop-blur">
		<div class="mx-auto max-w-6xl px-4">
			<div class="flex h-16 items-center justify-between">
				<a href="index.html" class="flex items-center gap-2 text-amber-300 font-semibold tracking-wide">
					<span aria-hidden="true">🎲</span>
					<span class="font-display">Jumanji</span>
				</a>
				<nav class="flex items-center gap-4 text-sm">
					<a data-route="index.html" href="index.html" class="hover:text-amber-300">Home</a>
					<a data-route="overview.html" href="overview.html" class="hover:text-amber-300">Franchise</a>
					<a data-route="cast.html" href="cast.html" class="hover:text-amber-300">Cast</a>
					<a data-route="merch.html" href="merch.html" class="hover:text-amber-300">Merch</a>
					<a data-route="contact.html" href="contact.html" class="hover:text-amber-300">Contact</a>
				</nav>
			</div>
		</div>
	</header>`;
}

function getFooterHTML() {
	const year = new Date().getFullYear();
	return `
	<footer class="mt-16 border-t border-moss/40 bg-jungle">
		<div class="mx-auto max-w-6xl px-4 py-8 text-xs text-gray-400">
			<div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
				<p>© ${year} Jumanji Fan Site (Academic)</p>
				<ul class="flex gap-4">
					<li><a class="hover:text-amber-300" href="overview.html">Franchise</a></li>
					<li><a class="hover:text-amber-300" href="cast.html">Cast</a></li>
					<li><a class="hover:text-amber-300" href="contact.html">Contact</a></li>
				</ul>
			</div>
			<p class="mt-4">No copyrighted images are used. Content for educational purposes only.</p>
		</div>
	</footer>`;
}

function applyFullHeight() {
	const header = document.querySelector('header.sticky');
	const footer = document.querySelector('footer');
	const main = document.querySelector('main');
	if (!main) return;
	const resize = () => {
		const h = (header?.offsetHeight || 0) + (footer?.offsetHeight || 0);
		main.style.minHeight = `calc(100vh - ${h}px)`;
	};
	resize();
	window.addEventListener('resize', resize);
}


