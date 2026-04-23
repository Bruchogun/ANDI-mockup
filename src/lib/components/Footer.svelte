<script>
  export let routes = [];
  export let navigate;

  const footerRoutes = routes.filter((route) => route.path !== '/checkout');
</script>

<footer class="site-footer">
  <div class="footer-callout">
    <p class="eyebrow">Siguiente iteración</p>
    <h2>Este mockup ya simula descubrimiento, compra y checkout en una sola experiencia frontend.</h2>
    <p class="footer-copy">
      El siguiente paso lógico sería conectar inventario, formularios y eventos analíticos reales.
    </p>
  </div>

  <div class="footer-links">
    <div>
      <p class="footer-title">Explorar</p>
      <div class="footer-route-list">
        {#each footerRoutes as route}
          <a href={route.path} on:click|preventDefault={() => navigate(route.path)}>{route.label}</a>
        {/each}
      </div>
    </div>

    <div class="footer-contact">
      <p class="footer-title">Contacto sugerido</p>
      <strong>asesoria@mdmtec.co</strong>
      <span>WhatsApp de soporte, llamadas guiadas y comunidad en Facebook.</span>
    </div>
  </div>
</footer>
