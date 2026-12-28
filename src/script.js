const toggle = document.getElementById('menu-toggle');
        const menu = document.getElementById('mobile-menu');
        toggle.addEventListener('click', () => {
            const open = menu.classList.toggle('hidden') === false;
            toggle.setAttribute('aria-expanded', open);
        });

        // Only one mobile submenu open at a time
        document.querySelectorAll('.mobile-accordion').forEach(d => {
            d.addEventListener('toggle', () => {
                if (d.open) document.querySelectorAll('.mobile-accordion').forEach(o => { if (o !== d) o.open = false; });
            });
        });