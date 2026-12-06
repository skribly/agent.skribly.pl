var e = window.matchMedia(`(hover: hover) and (pointer: fine)`);
for (let t of document.querySelectorAll(`[data-site-support]`)) {
	let n = t.querySelector(`[data-site-support-toggle]`), r = t.querySelector(`[data-site-support-panel]`);
	if (!n || !r) continue;
	let i = 0, a = !1, o = !1, s = (e) => {
		window.clearTimeout(i), r.hidden = !e, n.setAttribute(`aria-expanded`, String(e)), e || (a = !1);
	};
	n.addEventListener(`click`, () => {
		!r.hidden && a ? a = !1 : s(r.hidden);
	}), n.addEventListener(`focus`, () => {
		!o && n.matches(`:focus-visible`) && s(!0);
	}), t.addEventListener(`pointerenter`, (t) => {
		t.pointerType === `mouse` && e.matches && r.hidden && (window.clearTimeout(i), i = window.setTimeout(() => {
			s(!0), a = !0;
		}, 150));
	}), t.addEventListener(`pointerleave`, (e) => {
		e.pointerType === `mouse` && (window.clearTimeout(i), a && (i = window.setTimeout(() => s(!1), 250)));
	}), t.addEventListener(`focusout`, (e) => {
		t.contains(e.relatedTarget) || s(!1);
	}), document.addEventListener(`keydown`, (e) => {
		e.key !== `Escape` || r.hidden || (s(!1), o = !0, n.focus(), o = !1);
	}), document.addEventListener(`click`, (e) => {
		!r.hidden && !t.contains(e.target) && s(!1);
	});
}
