(function(global){
    // Small DOM/animation helpers for pie menus and other UI widgets.
    // Intentionally lightweight and safe to include on any page.

    const _cache = Object.create(null);

    function getCached(id) {
        if (!_cache[id]) {
            if (typeof docById === 'function') _cache[id] = docById(id);
            else _cache[id] = document.getElementById(id);
        }
        return _cache[id] || null;
    }

    function debounce(fn, wait) {
        let t;
        return function() {
            const args = arguments;
            clearTimeout(t);
            t = setTimeout(function(){ fn.apply(null, args); }, wait || 150);
        };
    }

    function rafSetStyle(el, props) {
        if (!el) return;
        window.requestAnimationFrame(function(){
            for (const k in props) {
                try { el.style[k] = props[k]; } catch (e) { /* ignore */ }
            }
        });
    }

    function showWheelDiv(size) {
        const wheelDiv = getCached('wheelDiv');
        if (!wheelDiv) return;
        rafSetStyle(wheelDiv, {
            display: '',
            width: (size || 300) + 'px',
            height: (size || 300) + 'px',
            opacity: '0',
            position: 'absolute',
            zIndex: '20000'
        });
        window.requestAnimationFrame(function(){
            wheelDiv.style.transition = 'opacity 0.15s ease-in';
            wheelDiv.style.opacity = '1';
        });
    }

    function hideWheelDiv() {
        const wheelDiv = getCached('wheelDiv');
        if (!wheelDiv) return;
        rafSetStyle(wheelDiv, { opacity: '0' });
        setTimeout(function(){ rafSetStyle(wheelDiv, { display: 'none' }); }, 160);
    }

    // Expose helpers on a single global to avoid polluting namespace.
    global.wheelHelpers = {
        getCached: getCached,
        debounce: debounce,
        rafSetStyle: rafSetStyle,
        showWheelDiv: showWheelDiv,
        hideWheelDiv: hideWheelDiv
    };

    // Also provide convenient direct globals for existing callsites
    // that already reference these helpers as top-level functions.
    try {
        global.getCached = getCached;
        global.debounce = debounce;
        global.rafSetStyle = rafSetStyle;
        global.showWheelDiv = showWheelDiv;
        global.hideWheelDiv = hideWheelDiv;
    } catch (e) {
        // ignore in very restricted environments
    }

})(window);
