const detailRoot = document.querySelector("#product-detail");
const selectedId = new URLSearchParams(location.search).get("id");
const currentProduct = productCatalog.find(item => item.id === selectedId);
document.querySelector("#year").textContent = new Date().getFullYear();

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

if (!currentProduct) {
  const canonical = document.createElement("link");
  canonical.rel = "canonical";
  canonical.href = "https://livmedic.in/";
  document.head.append(canonical);
  detailRoot.innerHTML = `<section class="detail-not-found"><span class="eyebrow"><span class="eyebrow-mark">&#10035;</span> LIVMEDIC PRODUCT GUIDE</span><h1>Let's find your<br><span>care essential.</span></h1><p>That product link may have changed. Browse the LivMedic range to find what you need.</p><a class="button button-primary" href="index.html#products">Browse all products <span>&#8594;</span></a></section>`;
} else {
  document.title = `${currentProduct.name} | LivMedic`;
  const detailDescription = `${currentProduct.name} by LivMedic. Explore product information, comfort notes, general use guidance and what to check before ordering. Contact our team for availability and delivery.`;
  const canonical = document.createElement("link");
  canonical.rel = "canonical";
  canonical.href = `https://livmedic.in/product.html?id=${encodeURIComponent(currentProduct.id)}`;
  document.head.append(canonical);
  document.querySelector('meta[name="description"]').content = detailDescription;
  document.querySelector('meta[property="og:title"]').content = `${currentProduct.name} | LivMedic - Healthcare`;
  document.querySelector('meta[property="og:description"]').content = detailDescription;
  document.querySelector('meta[property="og:url"]').content = canonical.href;
  document.querySelector('meta[property="og:image"]').content = `https://livmedic.in/assets/product-images/${currentProduct.id}.jpg`;
  document.querySelector('meta[name="twitter:title"]').content = `${currentProduct.name} | LivMedic - Healthcare`;
  document.querySelector('meta[name="twitter:description"]').content = detailDescription;
  document.querySelector('meta[name="twitter:image"]').content = `https://livmedic.in/assets/product-images/${currentProduct.id}.jpg`;
  const subject = encodeURIComponent(`Product enquiry: ${currentProduct.name}`);
  const related = productCatalog.filter(item => item.id !== currentProduct.id && item.category === currentProduct.category).slice(0,3);
  detailRoot.innerHTML = `
    <div class="breadcrumb"><a href="index.html#home">Home</a><span>&#8250;</span><a href="index.html#products">Products</a><span>&#8250;</span><span>${currentProduct.name}</span></div>
    <section class="detail-hero">
      <div class="detail-copy"><span class="eyebrow"><span class="eyebrow-mark">&#10035;</span> ${currentProduct.category.toUpperCase()} &#183; LIVMEDIC ESSENTIAL</span><h1>${currentProduct.name}</h1><p class="detail-summary">${currentProduct.summary}</p><div class="detail-actions"><a class="button button-primary" href="mailto:Services@livmedic.in?subject=${subject}">Ask about availability <span>&#8599;</span></a><a class="button button-quiet" href="tel:+919628976128"><span class="call-symbol">&#8981;</span> Call our team</a></div><div class="detail-availability"><span class="live-dot"></span> Availability and delivery confirmed by our team</div></div>
      <div class="detail-art-wrap">${productImage(currentProduct,true)}<div class="art-badge"><span>${currentProduct.symbol}</span><strong>Everyday care<br>starts here</strong></div></div>
    </section>
    <section class="detail-sections"><article class="info-panel"><span class="panel-number">01 / THE ESSENTIAL</span><h2>What it is</h2><p>${currentProduct.use}</p></article><article class="info-panel"><span class="panel-number">02 / COMFORT &amp; PRACTICALITY</span><h2>Why people choose it</h2><ul>${currentProduct.comfort.map(point=>`<li><span>&#10003;</span>${point}</li>`).join("")}</ul></article></section>
    <section class="product-check"><div class="product-check-heading"><span class="eyebrow"><span class="eyebrow-mark">&#10035;</span> CHECK THE DETAILS BEFORE ORDERING</span><h2>Find the right <span>fit and format.</span></h2><p>Brands and models differ. These are the details worth confirming with our team before you choose.</p></div><div class="product-check-list">${currentProduct.checks.map((check,index)=>`<div class="check-item"><span>0${index+1}</span><strong>${check}</strong></div>`).join("")}</div><div class="research-links"><span>CARE GUIDANCE</span>${currentProduct.sources.length?currentProduct.sources.map(source=>`<a href="${source.url}" target="_blank" rel="noopener noreferrer">${source.title} &#8599;</a>`).join(""):`<p>For this clinical-use item, follow the product label and the instructions of the supervising healthcare professional.</p>`}</div></section>
    <section class="usage-section"><div class="usage-intro"><span class="eyebrow"><span class="eyebrow-mark">&#10035;</span> A SIMPLE CARE ROUTINE</span><h2>Using it with<br><span>care and comfort.</span></h2><p>Read the specific product label first. Directions and fit can vary by manufacturer and model.</p><div class="usage-art">${productImage(currentProduct)}</div></div><div class="usage-steps">${currentProduct.steps.map((step,index)=>`<article class="usage-step"><span class="step-number">0${index+1}</span><div><h3>${["Check the product","Use as directed","Check comfort"][index]}</h3><p>${step}</p></div><span class="step-line"></span></article>`).join("")}</div></section>
    <aside class="care-note"><span class="care-note-icon">i</span><div><strong>A note on safe use</strong><p>${currentProduct.care} For model-specific directions, product availability or help choosing an item, contact the LivMedic team.</p></div><a href="mailto:Services@livmedic.in?subject=${subject}">Ask us &#8599;</a></aside>
    ${related.length?`<section class="related-products"><div class="related-heading"><div><span class="eyebrow"><span class="eyebrow-mark">&#10035;</span> EXPLORE THE RANGE</span><h2>More in ${currentProduct.category.toLowerCase()}.</h2></div><a href="index.html#products">View all products <span>&#8594;</span></a></div><div class="related-grid">${related.map(item=>`<a class="related-card" href="product.html?id=${item.id}"><div class="related-art">${productImage(item)}</div><span>${item.category}</span><strong>${item.name}</strong><i>Explore &#8599;</i></a>`).join("")}</div></section>`:""}
    <section class="detail-contact"><div><span class="eyebrow"><span class="eyebrow-mark">&#10035;</span> QUESTIONS ABOUT THIS PRODUCT?</span><h2>We&#8217;re here to help.</h2><p>Confirm availability, delivery to your area and product details with our local team.</p></div><div class="detail-contact-actions"><a class="button button-light" href="tel:+919628976128">Call +91 96289 76128 <span>&#8599;</span></a><a class="detail-email" href="mailto:Services@livmedic.in?subject=${subject}">Email Services@livmedic.in &#8599;</a></div></section>
  `;
}
