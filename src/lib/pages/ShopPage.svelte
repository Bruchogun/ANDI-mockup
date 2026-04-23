<script>
  import ProductCard from '../components/ProductCard.svelte';
  import { formatPrice } from '../data.js';

  export let products = [];
  export let shopBenefits = [];
  export let cartCount = 0;
  export let subtotal = 0;
  export let navigate;
  export let addToCart;
  export let buyNow;
  export let openCart;

  const categories = ['Todos', ...new Set(products.map((product) => product.category))];
  let selectedCategory = 'Todos';

  $: visibleProducts =
    selectedCategory === 'Todos'
      ? products
      : products.filter((product) => product.category === selectedCategory);
</script>

<section class="page-hero shop-hero panel">
  <div class="section-heading">
    <p class="eyebrow">Tienda</p>
    <h1>Compra productos y servicios sin perder la claridad del recorrido.</h1>
  </div>

  <p class="lead">
    Esta vista concentra el catálogo, el acceso al carrito y un resumen de compra para simular una
    tienda lista para iteraciones posteriores.
  </p>

  <div class="shop-hero-actions">
    <button class="button primary" type="button" on:click={openCart}>
      Ver carrito
    </button>
    <button class="button secondary" type="button" on:click={() => navigate('/checkout')}>
      Ir a compra
    </button>
  </div>
</section>

<section class="page-section">
  <div class="shop-shell">
    <div class="shop-main">
      <div class="filter-row">
        {#each categories as category}
          <button
            class:selected={selectedCategory === category}
            class="filter-pill"
            type="button"
            on:click={() => (selectedCategory = category)}
          >
            {category}
          </button>
        {/each}
      </div>

      <div class="card-grid three">
        {#each visibleProducts as product}
          <ProductCard {product} {addToCart} {buyNow} />
        {/each}
      </div>
    </div>

    <aside class="shop-summary panel">
      <p class="eyebrow">Resumen</p>
      <h2>Compra actual</h2>

      <div class="summary-metric">
        <span>Productos en carrito</span>
        <strong>{cartCount}</strong>
      </div>

      <div class="summary-metric">
        <span>Subtotal estimado</span>
        <strong>{formatPrice(subtotal)}</strong>
      </div>

      <div class="benefit-list">
        {#each shopBenefits as benefit}
          <div>{benefit}</div>
        {/each}
      </div>

      <div class="summary-actions">
        <button class="button primary" type="button" on:click={() => navigate('/checkout')}>
          Continuar compra
        </button>
        <button class="button secondary" type="button" on:click={openCart}>
          Abrir carrito
        </button>
      </div>
    </aside>
  </div>
</section>
