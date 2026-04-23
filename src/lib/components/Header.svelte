<script>
  export let routes = [];
  export let currentPath = '/';
  export let navigate;
  export let cartCount = 0;
  export let toggleCart;
  export let highContrast = false;
  export let largeText = false;

  let menuOpen = false;

  const navRoutes = routes.filter((route) => route.showInNav);

  const handleNavigate = (path) => {
    menuOpen = false;
    navigate(path);
  };
</script>

<header class="topbar">
  <button class="brand" type="button" on:click={() => handleNavigate('/')} aria-label="Ir al inicio">
    <div class="brand-mark">MDM</div>
    <div class="brand-copy">
      <p>MDM Tec</p>
      <span>Compra accesible y acompañamiento digital</span>
    </div>
  </button>

  <div class="header-actions">
    <button
      class="menu-toggle"
      type="button"
      aria-expanded={menuOpen}
      aria-label="Abrir navegación"
      on:click={() => (menuOpen = !menuOpen)}
    >
      Menú
    </button>

    <button class="cart-button" type="button" on:click={toggleCart} aria-label="Abrir carrito">
      Carrito
      <span>{cartCount}</span>
    </button>
  </div>

  <div class:mobile-open={menuOpen} class="nav-shell">
    <nav>
      {#each navRoutes as route}
        <a
          href={route.path}
          class:active={currentPath === route.path}
          on:click|preventDefault={() => handleNavigate(route.path)}
        >
          {route.label}
        </a>
      {/each}
    </nav>

    <div class="access-tools" aria-label="Controles de accesibilidad">
      <button type="button" class:active={largeText} on:click={() => (largeText = !largeText)}>
        Texto grande
      </button>
      <button type="button" class:active={highContrast} on:click={() => (highContrast = !highContrast)}>
        Alto contraste
      </button>
    </div>
  </div>
</header>
