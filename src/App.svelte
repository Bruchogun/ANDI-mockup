<script>
  import { onMount } from 'svelte';
  import Header from './lib/components/Header.svelte';
  import Footer from './lib/components/Footer.svelte';
  import CartDrawer from './lib/components/CartDrawer.svelte';
  import HomePage from './lib/pages/HomePage.svelte';
  import ShopPage from './lib/pages/ShopPage.svelte';
  import LearnPage from './lib/pages/LearnPage.svelte';
  import ContactPage from './lib/pages/ContactPage.svelte';
  import CheckoutPage from './lib/pages/CheckoutPage.svelte';
  import {
    routes,
    metrics,
    personas,
    homeBenefits,
    products,
    shopBenefits,
    tutorials,
    faqItems,
    contactChannels
  } from './lib/data.js';

  const validPaths = new Set(routes.map((route) => route.path));

  const getInitialPath = () => {
    if (typeof window === 'undefined') return '/';
    return validPaths.has(window.location.pathname) ? window.location.pathname : '/';
  };

  const cartStorageKey = 'mdm-tec-cart';

  let currentPath = getInitialPath();
  let highContrast = false;
  let largeText = false;
  let cartOpen = false;
  let cart = [];
  let cartReady = false;

  const navigate = (path) => {
    if (path === currentPath || !validPaths.has(path)) return;

    cartOpen = false;
    window.history.pushState({}, '', path);
    currentPath = path;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCart = () => {
    cartOpen = true;
  };

  const closeCart = () => {
    cartOpen = false;
  };

  const toggleCart = () => {
    cartOpen = !cartOpen;
  };

  const addToCart = (productId) => {
    const existing = cart.find((item) => item.productId === productId);

    if (existing) {
      cart = cart.map((item) =>
        item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      cart = [...cart, { productId, quantity: 1 }];
    }

    cartOpen = true;
  };

  const buyNow = (productId) => {
    addToCart(productId);
    navigate('/checkout');
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    cart = cart.map((item) => (item.productId === productId ? { ...item, quantity } : item));
  };

  const removeFromCart = (productId) => {
    cart = cart.filter((item) => item.productId !== productId);
  };

  const clearCart = () => {
    cart = [];
  };

  const handlePopState = () => {
    currentPath = getInitialPath();
  };

  onMount(() => {
    const rawCart = window.localStorage.getItem(cartStorageKey);

    if (rawCart) {
      try {
        const parsed = JSON.parse(rawCart);

        if (Array.isArray(parsed)) {
          cart = parsed.filter(
            (item) =>
              item &&
              typeof item.productId === 'string' &&
              typeof item.quantity === 'number' &&
              item.quantity > 0
          );
        }
      } catch {
        cart = [];
      }
    }

    cartReady = true;
  });

  $: if (cartReady && typeof window !== 'undefined') {
    window.localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  }

  $: cartItems = cart
    .map((item) => {
      const product = products.find((entry) => entry.id === item.productId);

      if (!product) return null;

      return {
        ...product,
        quantity: item.quantity,
        lineTotal: product.price * item.quantity
      };
    })
    .filter(Boolean);

  $: cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  $: subtotal = cartItems.reduce((sum, item) => sum + item.lineTotal, 0);
  $: supportFee = subtotal > 0 ? 18000 : 0;
  $: total = subtotal + supportFee;
  $: pageClass = highContrast ? 'theme-high-contrast' : '';
  $: scaleClass = largeText ? 'scale-large' : '';
</script>

<svelte:head>
  <title>MDM Tec | Tienda accesible y acompañamiento digital</title>
</svelte:head>

<svelte:window on:popstate={handlePopState} />

<div class={`page-shell ${pageClass} ${scaleClass}`}>
  <Header
    {routes}
    {currentPath}
    {navigate}
    {cartCount}
    {toggleCart}
    bind:highContrast
    bind:largeText
  />

  <main>
    {#if currentPath === '/'}
      <HomePage
        {metrics}
        {personas}
        {homeBenefits}
        products={products.slice(0, 3)}
        {navigate}
        {addToCart}
      />
    {:else if currentPath === '/tienda'}
      <ShopPage
        {products}
        {shopBenefits}
        {cartCount}
        {subtotal}
        {navigate}
        {addToCart}
        {buyNow}
        {openCart}
      />
    {:else if currentPath === '/aprende'}
      <LearnPage {tutorials} {faqItems} {navigate} />
    {:else if currentPath === '/contacto'}
      <ContactPage {contactChannels} {navigate} />
    {:else if currentPath === '/checkout'}
      <CheckoutPage
        {cartItems}
        {cartCount}
        {subtotal}
        {supportFee}
        {total}
        {navigate}
        {updateQuantity}
        {removeFromCart}
        {clearCart}
      />
    {/if}
  </main>

  <Footer {routes} {navigate} />

  <CartDrawer
    open={cartOpen}
    {cartItems}
    {cartCount}
    {subtotal}
    {supportFee}
    {total}
    {closeCart}
    {navigate}
    {updateQuantity}
    {removeFromCart}
    {clearCart}
  />
</div>
