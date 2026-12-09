var e = document.querySelector(`.agent-hero`);
if (e) {
	let t = !0, n = () => e.toggleAttribute(`data-paused`, !t || document.hidden);
	`IntersectionObserver` in window && new IntersectionObserver((e) => {
		t = e[e.length - 1]?.isIntersecting ?? !0, n();
	}).observe(e), document.addEventListener(`visibilitychange`, n);
	let r = window.matchMedia(`(pointer: fine) and (prefers-reduced-motion: no-preference)`), i = () => !r.matches || e.hasAttribute(`data-paused`) || document.documentElement.classList.contains(`a11y-reduce-motion`) || document.documentElement.dataset.skMotion === `paused`, a = 0, o = 0, s = 0, c = () => {
		a = 0, e.style.setProperty(`--ah-tilt-x`, `${(-s * 3).toFixed(2)}deg`), e.style.setProperty(`--ah-tilt-y`, `${(o * 5).toFixed(2)}deg`);
	};
	e.addEventListener(`pointermove`, (t) => {
		if (i()) return;
		let n = e.getBoundingClientRect();
		o = Math.max(-1, Math.min(1, (t.clientX - n.left) / n.width * 2 - 1)), s = Math.max(-1, Math.min(1, (t.clientY - n.top) / n.height * 2 - 1)), a === 0 && (a = requestAnimationFrame(c));
	}), e.addEventListener(`pointerleave`, () => {
		o = 0, s = 0, a === 0 && (a = requestAnimationFrame(c));
	});
}
