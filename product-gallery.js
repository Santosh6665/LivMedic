// Captions for the four illustrated views on each product page.
const productViewNotes = {
  "baby-diapers": [
    ["Folded diaper", "The folded view shows the outer shape. Choose a size using the pack's weight and fit chart."],
    ["Opened liner", "The inner surface and fastening tabs are easier to identify when the diaper is opened."],
    ["Waist and edges", "Check that the waistband and leg edges sit comfortably without tight marks."],
    ["Changing preparation", "Have a clean diaper and wipes ready on a safe, flat surface. Keep a hand on the baby while changing."]
  ],
  "maternity-pads": [
    ["Unwrapped pad", "The long pad shape helps you compare coverage. Check the pack for the intended absorbency."],
    ["Surface detail", "The surface and any wings help identify the side that faces the body and the fastening areas."],
    ["Side profile", "Compare the pad's shape and thickness with your comfort needs."],
    ["Opening the wrapper", "Open the wrapper and follow the pack directions for placing the pad in underwear. Change it regularly."]
  ],
  "disposable-underpads": [
    ["Flat sheet", "The flat view helps you check whether the sheet covers the intended bed or chair area."],
    ["Surface and backing", "Identify the absorbent face and the backing before positioning the pad."],
    ["Edge profile", "Keep the sheet flat and free of folds when preparing a care surface."],
    ["Bed preparation", "Place the pad on the suitable surface as directed. Replace a wet or soiled pad and dispose of it hygienically."]
  ],
  "adult-diaper-pants": [
    ["Folded pants", "The pull-up format resembles underwear. Use the waist chart on the pack to select a size."],
    ["Waist and leg openings", "Check the elastic openings for a comfortable fit without tightness."],
    ["Garment profile", "The side view helps identify the shape and orientation before putting the pants on."],
    ["Handling clean pants", "Follow the pack instructions for putting them on and removing them. Change promptly when wet or soiled."]
  ],
  "bed-bath-wipes": [
    ["Individual wipe", "The unfolded wipe shows the surface available for the cleansing tasks listed on the pack."],
    ["Texture and pack", "Check the ingredient list and intended body areas, especially for sensitive skin."],
    ["Folded wipe", "Keep the remaining wipes sealed so they stay clean and do not dry out."],
    ["Taking a wipe", "Use a fresh wipe for each directed task. Dispose of it as the packaging instructs."]
  ],
  "cotton-balls": [
    ["Cotton balls", "The rounded pieces are convenient for small tasks specified on the package."],
    ["Fiber detail", "The soft fiber texture is visible up close. Check the label before assuming the cotton is sterile."],
    ["Side view", "Keep unused cotton in its clean, dry packaging."],
    ["Selecting a piece", "Wash your hands and take one clean piece for the intended task. Discard it after use."]
  ],
  "cotton-rolls": [
    ["Dental rolls", "The cylindrical format is used for the dental or clinical tasks stated on the pack."],
    ["Rolled fibers", "The close view shows the cotton construction. Check the label for dimensions and sterility."],
    ["Roll profile", "Choose a size appropriate to the task with guidance from the dental or care team."],
    ["Tray preparation", "A professional can arrange clean rolls for the intended procedure. Follow local clinical instructions."]
  ],
  "cotton-buds": [
    ["Cotton tips", "The small tips are suited to selected external personal care tasks listed on the pack."],
    ["Tip detail", "Check the tip and stem before use. Do not use a damaged bud."],
    ["Stem profile", "Keep the buds clean and stored away from children."],
    ["External handling", "Use gently only for label-approved external tasks. Never insert a bud into the ear canal."]
  ],
  "non-sterile-gauze-sheets": [
    ["Sheet format", "The square sheet format makes it easy to compare dimensions and layers."],
    ["Woven mesh", "The mesh texture is visible up close. This product is labelled non-sterile."],
    ["Sheet edges", "Store sheets clean and dry and check the intended application on the package."],
    ["Handling a sheet", "Use only where non-sterile material is appropriate. Ask a care professional about wound care."]
  ],
  "crepe-bandages": [
    ["Rolled bandage", "The roll format allows a length of bandage to be prepared for the advised task."],
    ["Woven texture", "The stretch weave can provide flexible support when correctly selected and applied."],
    ["Loose end", "Check width, length and fastening guidance before use."],
    ["Practice demonstration", "Ask a clinician to demonstrate the wrap. Avoid excessive tightness and check comfort and circulation."]
  ],
  "elastic-adhesive-bandages": [
    ["Adhesive roll", "The roll can be cut or used only as directed for the intended application."],
    ["Backing detail", "The backing protects the adhesive before application. Check material and sensitivity information."],
    ["Fabric profile", "Choose the width and stretch specified for the task."],
    ["Backing removal", "Follow the pack's application and removal directions. Stop if the skin becomes irritated."]
  ],
  "abdominal-binders": [
    ["Opened binder", "The wrap and closure layout help identify how the garment is designed to fasten."],
    ["Closure detail", "Check the size chart, fabric and closure range before choosing a binder."],
    ["Wrap profile", "The width and shape vary by model. Confirm the intended use with your care team."],
    ["Fitting example", "Use the binder as demonstrated by a clinician. It should allow comfortable breathing and movement."]
  ],
  "knee-caps": [
    ["Knee sleeve", "A pull-on sleeve is one format of knee support. Check the model's support level and size chart."],
    ["Knit detail", "The knit and cuff design help you compare the feel of available sleeves."],
    ["Sleeve profile", "Check the orientation and smooth out folds when following the fitting instructions."],
    ["Fit check", "A correctly sized sleeve should feel comfortable. Remove it if it causes numbness or irritation."]
  ],
  "knee-braces": [
    ["Structured brace", "A brace may include straps or hinges. The correct model depends on the care plan."],
    ["Hinge and straps", "Check the side, size and adjustment instructions for the specific brace."],
    ["Brace profile", "Hinge position and strap placement should follow the fitting demonstration."],
    ["Professional fitting", "Have a clinician or orthotist confirm the fit. Check skin and circulation during use."]
  ],
  "elbow-supports": [
    ["Elbow sleeve", "A sleeve is a close-fitting support for the elbow area. Check the size guide."],
    ["Cuff detail", "The fabric and cuff construction vary across models."],
    ["Sleeve profile", "Confirm the orientation and keep the fabric smooth when wearing it as directed."],
    ["Comfort check", "Remove the support if it causes tingling, irritation or restricted movement."]
  ],
  "shoulder-immobilizers": [
    ["Shoulder support", "The sling and straps are designed to support the arm in a selected position."],
    ["Strap detail", "Check side compatibility, strap range and the model's fitting directions."],
    ["Pouch profile", "The arm pouch and waist fastening can differ by design."],
    ["Fitting example", "Follow a clinician's demonstration and wearing schedule. Check the hand, skin and strap comfort."]
  ],
  "finger-splints": [
    ["Padded splint", "The splint shape should match the finger and the position advised by a professional."],
    ["Padding detail", "Check the padding and fastening style of the model before fitting."],
    ["Splint profile", "Different splints support fingers in different positions."],
    ["Practice fitting", "Have a qualified professional demonstrate placement. Check the fingertip and skin for discomfort."]
  ],
  "arm-slings": [
    ["Fabric sling", "The pouch supports the arm in the position advised for the wearer."],
    ["Strap detail", "Check the strap adjustment and size guidance for the specific sling."],
    ["Sling profile", "The pouch and strap shape vary between models."],
    ["Wearing example", "Follow the care team's fitting and wearing instructions. Check neck and hand comfort."]
  ],
  "cervical-pillows": [
    ["Contoured pillow", "A shaped pillow offers a different resting surface. Compare dimensions before choosing."],
    ["Contour detail", "The height and curve may suit different sleeping preferences."],
    ["Pillow profile", "Check the cover and care instructions for the specific pillow."],
    ["Resting example", "Position the pillow as directed and assess comfort. Stop if it increases discomfort."]
  ],
  "pressure-relief-cushions": [
    ["Seating cushion", "Check the cushion dimensions against the seat and the user's care plan."],
    ["Cover and contour", "The cover and internal construction vary by model. Review the care instructions."],
    ["Cushion profile", "Thickness and shape affect how the cushion fits on a compatible seat."],
    ["Seated example", "Follow the care plan for positioning, skin checks and repositioning. A cushion alone does not replace these measures."]
  ]
};

function getProductViews(product) {
  const notes = productViewNotes[product.id] || [];
  return [
    {title: "Catalogue view", description: product.summary, src: `assets/product-images/${product.id}.jpg`},
    ...notes.map(([title, description], index) => ({
      title, description, src: `assets/product-gallery/${product.id}-0${index + 1}.jpg`
    }))
  ];
}

function productGallery(product) {
  const views = getProductViews(product);
  return `<div class="detail-gallery" data-product-gallery>
    <button class="gallery-stage" type="button" data-gallery-expand aria-label="Enlarge product image">
      <img class="gallery-main" src="${views[0].src}" alt="${product.name} catalogue view" decoding="async" fetchpriority="high">
      <span class="gallery-zoom" aria-hidden="true">↗</span>
    </button>
    <div class="gallery-caption"><span class="gallery-count">01 / 0${views.length}</span><strong class="gallery-title">${views[0].title}</strong></div>
    <p class="gallery-description">${views[0].description}</p>
    <div class="gallery-thumbs" role="group" aria-label="Product image views">
      ${views.map((view, index) => `<button type="button" class="gallery-thumb" data-gallery-index="${index}" aria-label="${view.title}" aria-pressed="${index === 0}"><img src="${view.src}" alt="" loading="lazy" decoding="async"></button>`).join("")}
    </div>
    <dialog class="gallery-dialog" aria-label="${product.name} image viewer">
      <div class="gallery-dialog-inner">
        <button type="button" class="gallery-close" aria-label="Close image viewer">×</button>
        <img class="gallery-dialog-image" src="${views[0].src}" alt="">
        <div class="gallery-dialog-bar"><button type="button" data-gallery-prev aria-label="Previous image">←</button><strong class="gallery-dialog-title"></strong><button type="button" data-gallery-next aria-label="Next image">→</button></div>
      </div>
    </dialog>
  </div>`;
}

function productVisualGuide(product) {
  const views = getProductViews(product).slice(1);
  return `<section class="visual-guide">
    <div class="visual-guide-heading"><span class="eyebrow"><span class="eyebrow-mark">&#10035;</span> PRODUCT VIEWS</span><h2>Explore the details.</h2><p>View the product from different angles and see the care routine in context.</p></div>
    <div class="visual-guide-grid">${views.map((view, index) => `<button type="button" class="visual-guide-card" data-gallery-open="${index + 1}">
      <img src="${view.src}" alt="${product.name}: ${view.title}" loading="lazy" decoding="async">
      <span class="visual-guide-body"><small>VIEW 0${index + 1}</small><strong>${view.title}</strong><span>${view.description}</span><i>Enlarge view ↗</i></span>
    </button>`).join("")}</div>
  </section>`;
}

function initProductGallery(product) {
  const root = document.querySelector("[data-product-gallery]");
  if (!root) return;
  const views = getProductViews(product);
  const main = root.querySelector(".gallery-main");
  const dialog = root.querySelector(".gallery-dialog");
  const dialogImage = root.querySelector(".gallery-dialog-image");
  const thumbs = [...root.querySelectorAll(".gallery-thumb")];
  let selected = 0;
  function select(index) {
    selected = (index + views.length) % views.length;
    const view = views[selected];
    main.src = view.src;
    main.alt = `${product.name}: ${view.title}`;
    root.querySelector(".gallery-title").textContent = view.title;
    root.querySelector(".gallery-description").textContent = view.description;
    root.querySelector(".gallery-count").textContent = `${String(selected + 1).padStart(2, "0")} / ${String(views.length).padStart(2, "0")}`;
    thumbs.forEach((thumb, i) => thumb.setAttribute("aria-pressed", String(i === selected)));
    dialogImage.src = view.src;
    dialogImage.alt = main.alt;
    root.querySelector(".gallery-dialog-title").textContent = view.title;
  }
  function open(index) {
    select(index);
    if (typeof dialog.showModal === "function") dialog.showModal();
    else window.open(views[selected].src, "_blank", "noopener");
  }
  thumbs.forEach((thumb, index) => thumb.addEventListener("click", () => select(index)));
  root.querySelector("[data-gallery-expand]").addEventListener("click", () => open(selected));
  root.querySelector(".gallery-close").addEventListener("click", () => dialog.close());
  root.querySelector("[data-gallery-prev]").addEventListener("click", () => select(selected - 1));
  root.querySelector("[data-gallery-next]").addEventListener("click", () => select(selected + 1));
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") { event.preventDefault(); select(selected - 1); }
    if (event.key === "ArrowRight") { event.preventDefault(); select(selected + 1); }
  });
  root.querySelector(".gallery-thumbs").addEventListener("keydown", event => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    select(selected + (event.key === "ArrowRight" ? 1 : -1));
    thumbs[selected].focus();
  });
  document.querySelectorAll("[data-gallery-open]").forEach(button => {
    button.addEventListener("click", () => open(Number(button.dataset.galleryOpen)));
  });
  select(0);
}
