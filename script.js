/* =========================================================
   Portefølje VG1 IM — JavaScript
   Daniella Dvorachuk
   ========================================================= */

/* ---- 1. Lyst / mørkt tema, hugsa mellom besøk ---- */

function settTema(morkt) {
    document.body.classList.toggle("morkt", morkt);

    const knapp = document.getElementById("tema-knapp");
    if (knapp) {
        knapp.textContent = morkt ? "☀ Lyst" : "☾ Mørkt";
    }

    try {
        localStorage.setItem("tema", morkt ? "morkt" : "lyst");
    } catch (e) {
        /* nettlesaren tillèt ikkje lagring — temaet gjeld berre no */
    }
}

function startTema() {
    let lagra = null;

    try {
        lagra = localStorage.getItem("tema");
    } catch (e) {
        lagra = null;
    }

    settTema(lagra === "morkt");

    const knapp = document.getElementById("tema-knapp");
    if (knapp) {
        knapp.addEventListener("click", function () {
            settTema(!document.body.classList.contains("morkt"));
        });
    }
}

/* ---- 2. Marker kva side du er på i menyen ---- */

function merkAktivSide() {
    let side = window.location.pathname.split("/").pop();

    if (side === "") {
        side = "index.html";
    }

    for (const lenke of document.querySelectorAll("nav a")) {
        if (lenke.getAttribute("href") === side) {
            lenke.classList.add("aktiv");
        }
    }
}

/* ---- 3. Filtrer arbeida på fagsidene ---- */

function startFilter() {
    const knappar = document.querySelectorAll(".filter button");
    const kort = document.querySelectorAll(".kort[data-fag]");
    const overskrifter = document.querySelectorAll("h3[data-fag]");

    for (const knapp of knappar) {
        knapp.addEventListener("click", function () {
            const val = knapp.dataset.fag;

            for (const k of knappar) {
                k.classList.toggle("valt", k === knapp);
            }

            for (const k of kort) {
                k.style.display = (val === "alle" || k.dataset.fag === val) ? "" : "none";
            }

            for (const h of overskrifter) {
                h.style.display = (val === "alle" || h.dataset.fag === val) ? "" : "none";
            }
        });
    }
}

/* ---- 4. Korta glir inn når dei kjem til syne ---- */

function startInnglidning() {
    const kort = document.querySelectorAll(".kort");

    if (!("IntersectionObserver" in window)) {
        return; /* gamal nettlesar: korta blir berre ståande synlege */
    }

    const observator = new IntersectionObserver(function (oppføringar) {
        for (const o of oppføringar) {
            if (o.isIntersecting) {
                o.target.classList.add("synleg");
                observator.unobserve(o.target);
            }
        }
    }, { threshold: 0.12 });

    kort.forEach(function (k, i) {
        k.classList.add("vent");
        k.style.transitionDelay = (i % 4) * 0.08 + "s";
        observator.observe(k);
    });
}

/* ---- start ---- */

startTema();
merkAktivSide();
startFilter();
startInnglidning();
