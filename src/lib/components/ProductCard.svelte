<script>
  import { formatPrice } from '../data.js';

  export let product;
  export let addToCart;
  export let buyNow;
  export let compact = false;
</script>

<article class={`product-card panel ${compact ? 'compact' : ''}`}>
  <div class="product-head">
    <div class={`product-art ${product.tone}`}>
      <span>{product.icon}</span>
    </div>

    <div class="product-meta">
      <p class="badge">{product.badge}</p>
      <span class="product-category">{product.category}</span>
    </div>
  </div>

  <div class="product-body">
    <h3>{product.name}</h3>
    <p>{product.description}</p>
  </div>

  <div class="product-price">
    <strong>{formatPrice(product.price)}</strong>
    <span>{product.installment}</span>
  </div>

  <ul class="product-details">
    {#each product.details as detail}
      <li>{detail}</li>
    {/each}
  </ul>

  <div class="product-actions">
    <button class="button primary" type="button" on:click={() => addToCart(product.id)}>
      Añadir al carrito
    </button>

    {#if buyNow}
      <button class="button secondary" type="button" on:click={() => buyNow(product.id)}>
        Comprar ahora
      </button>
    {/if}
  </div>
</article>
