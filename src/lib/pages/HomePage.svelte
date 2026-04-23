<script>
  import ProductCard from '../components/ProductCard.svelte';

  export let metrics = [];
  export let personas = [];
  export let homeBenefits = [];
  export let products = [];
  export let navigate;
  export let addToCart;
</script>

<section class="hero home-hero">
  <div class="hero-copy panel">
    <p class="eyebrow">Inicio</p>
    <h1>Tecnología accesible que también se puede comprar con confianza.</h1>
    <p class="lead">
      MDM Tec traduce inclusión digital en una tienda clara, acompañada y pensada para adultos
      mayores y comunidades rurales.
    </p>

    <div class="hero-actions">
      <button class="button primary" type="button" on:click={() => navigate('/tienda')}>
        Comprar productos
      </button>
      <button class="button secondary" type="button" on:click={() => navigate('/contacto')}>
        Hablar con un asesor
      </button>
    </div>

    <ul class="trust-strip" aria-label="Propuesta de valor">
      <li>Compra guiada</li>
      <li>Checkout simple</li>
      <li>Soporte posterior</li>
    </ul>
  </div>

  <div class="hero-side">
    <article class="spotlight-card panel">
      <p class="eyebrow">Compra destacada</p>
      <strong>Celulares, tablets y servicios listos para sumar al carrito.</strong>
      <p>
        La experiencia prioriza lectura cómoda, selección breve y pasos cortos desde el catálogo
        hasta la compra.
      </p>
    </article>

    <div class="metric-grid">
      {#each metrics as metric}
        <article class="metric-card panel">
          <strong>{metric.value}</strong>
          <p>{metric.label}</p>
        </article>
      {/each}
    </div>
  </div>
</section>

<section class="page-section">
  <div class="section-heading">
    <p class="eyebrow">Ventajas</p>
    <h2>El sitio vende, orienta y acompaña sin saturar a la persona usuaria.</h2>
  </div>

  <div class="card-grid three">
    {#each homeBenefits as item}
      <article class="feature-card panel">
        <span>{item.eyebrow}</span>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
      </article>
    {/each}
  </div>
</section>

<section class="page-section warm-section">
  <div class="section-heading">
    <p class="eyebrow">Personas clave</p>
    <h2>El mockup responde a barreras reales de uso y compra.</h2>
  </div>

  <div class="card-grid two">
    {#each personas as persona}
      <article class="persona-card panel">
        <p class="persona-title">{persona.title}</p>
        <h3>{persona.name}</h3>
        <p>{persona.summary}</p>
        <ul>
          {#each persona.needs as need}
            <li>{need}</li>
          {/each}
        </ul>
      </article>
    {/each}
  </div>
</section>

<section class="page-section">
  <div class="section-heading split-head">
    <div>
      <p class="eyebrow">Compra rápida</p>
      <h2>Tres productos destacados para empezar a probar el flujo comercial.</h2>
    </div>

    <button class="button tertiary" type="button" on:click={() => navigate('/tienda')}>
      Ver toda la tienda
    </button>
  </div>

  <div class="card-grid three">
    {#each products as product}
      <ProductCard {product} {addToCart} compact={true} />
    {/each}
  </div>
</section>
