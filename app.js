const $ = id => document.getElementById(id);
const wa = text => 'https://wa.me/27677410965?text=' + encodeURIComponent(text);
const money = () => 'Price on WhatsApp';
const vehicleCategories = new Set(['Motorcycles', 'Scooters', 'Quad bikes']);
const productPriceForMessage = () => 'Price on WhatsApp';
const vehicles = PRODUCTS.filter(product => vehicleCategories.has(product.category));
const spares = PRODUCTS.filter(product => !vehicleCategories.has(product.category));
const key = product => product.bike + ' ' + product.name;
const productByKey = new Map(PRODUCTS.map(product => [key(product), product]));
const searchIndex = spares.map(product => ({
  product,
  text: `${key(product)} ${product.bikes.join(' ')} ${product.category} ${product.description}`.toLowerCase()
}));

function productPhotoLink(product) {
  const imageUrl = new URL(product.image, document.baseURI);
  const localHost = /^(localhost|127(?:\.\d{1,3}){3}|\[::1\])$/i.test(imageUrl.hostname);
  return /^https?:$/.test(imageUrl.protocol) && !localHost ? imageUrl.href : product.image;
}

function productInquiryMessage(product, opening) {
  return `${opening}\n\nProduct: ${product.name}\nPrice: ${productPriceForMessage(product)}\nImage: ${productPhotoLink(product)}`;
}

const pageSize = 12;
let bike = 'All bikes';
let category = 'All parts';
let shown = 0;
let matches = [];
let cart = {};

try {
  const saved = JSON.parse(localStorage.getItem('zain-cart'));
  if (saved && typeof saved === 'object' && !Array.isArray(saved)) {
    cart = Object.fromEntries(Object.entries(saved).filter(([productKey, quantity]) =>
      productByKey.has(productKey) && Number.isSafeInteger(quantity) && quantity > 0
    ));
  }
} catch (error) {
  cart = {};
}

function createChips(element, values, selected) {
  const fragment = document.createDocumentFragment();
  values.forEach(value => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-chip';
    button.textContent = value;
    button.dataset.value = value;
    button.setAttribute('aria-pressed', value === selected);
    fragment.append(button);
  });
  element.append(fragment);
}

function updateChipSelection(element, selected) {
  element.querySelectorAll('.filter-chip').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.value === selected);
  });
}

function addToCart(productKey) {
  cart[productKey] = (cart[productKey] || 0) + 1;
  basket();
  openCart();
}

function openProductDetails(product) {
  const productKey = key(product);
  $('details-image').src = product.image;
  $('details-image').alt = `${product.name} for ${product.bike}`;
  $('details-category').textContent = product.category;
  $('details-title').textContent = product.name;
  $('details-description').textContent = product.description;
  $('details-fitment').textContent = product.bikes.join(', ');
  $('details-price').textContent = money();
  $('details-ask').href = wa(productInquiryMessage(product, `Hi Zain Bikes, I want to ask about ${productKey}.`));
  $('details-add').dataset.productKey = productKey;
  $('product-details').showModal();
}

function createProductCard(product) {
  const productKey = key(product);
  const article = document.createElement('article');
  article.className = 'product-card';

  const imageWrap = document.createElement('div');
  imageWrap.className = 'product-image-wrap';
  const imageButton = document.createElement('button');
  imageButton.type = 'button';
  imageButton.className = 'product-image-button';
  imageButton.setAttribute('aria-label', `View details for ${product.name}`);
  const image = document.createElement('img');
  image.src = product.image;
  image.alt = `${product.name} for ${product.bike}`;
  image.loading = 'lazy';
  image.decoding = 'async';
  imageButton.append(image);
  imageButton.addEventListener('click', () => openProductDetails(product));
  imageWrap.append(imageButton);

  const info = document.createElement('div');
  info.className = 'product-info';

  const categoryLabel = document.createElement('p');
  categoryLabel.className = 'product-category';
  categoryLabel.textContent = product.category;

  const title = document.createElement('h3');
  const titleButton = document.createElement('button');
  titleButton.type = 'button';
  titleButton.className = 'product-title-button';
  titleButton.textContent = product.name;
  titleButton.addEventListener('click', () => openProductDetails(product));
  title.append(titleButton);

  const description = document.createElement('p');
  description.className = 'product-description';
  description.textContent = product.description;

  const detailsLink = document.createElement('button');
  detailsLink.type = 'button';
  detailsLink.className = 'details-trigger';
  detailsLink.textContent = 'View part details';
  detailsLink.addEventListener('click', () => openProductDetails(product));

  const fitment = document.createElement('p');
  fitment.className = 'product-fitment';
  fitment.textContent = `For ${product.bikes.join(', ')}`;

  const price = document.createElement('p');
  price.className = 'product-price';
  price.textContent = money();

  const actions = document.createElement('div');
  actions.className = 'product-actions';
  const addButton = document.createElement('button');
  addButton.type = 'button';
  addButton.className = 'add-button';
  addButton.textContent = 'Add to order';
  addButton.addEventListener('click', () => addToCart(productKey));

  const askLink = document.createElement('a');
  askLink.className = 'ask-link';
  askLink.href = wa(productInquiryMessage(product, `Hi Zain Bikes, I want to ask about fit for ${productKey}.`));
  askLink.target = '_blank';
  askLink.rel = 'noopener noreferrer';
  askLink.textContent = 'Enquire on WhatsApp ↗';

  actions.append(addButton, askLink);
  info.append(categoryLabel, title, description, detailsLink, fitment, price, actions);
  article.append(imageWrap, info);
  return article;
}

function createVehicleCard(product) {
  const article = document.createElement('article');
  article.className = 'vehicle-card';

  const imageWrap = document.createElement('div');
  imageWrap.className = 'vehicle-image-wrap';
  const imageButton = document.createElement('button');
  imageButton.type = 'button';
  imageButton.className = 'vehicle-image-button';
  imageButton.setAttribute('aria-label', `Open photos and details for ${product.name}`);
  const image = document.createElement('img');
  image.src = product.image;
  image.alt = `${product.name}, supplied product view`;
  image.loading = 'lazy';
  image.decoding = 'async';
  imageButton.append(image);
  imageButton.addEventListener('click', () => openVehicleDetails(product));
  imageWrap.append(imageButton);

  const info = document.createElement('div');
  info.className = 'vehicle-info';
  const category = document.createElement('p');
  category.className = 'product-category';
  category.textContent = product.category === 'Quad bikes' ? 'Quad bike' : product.category;

  const title = document.createElement('h3');
  const titleButton = document.createElement('button');
  titleButton.type = 'button';
  titleButton.className = 'vehicle-title-button';
  titleButton.textContent = product.name;
  titleButton.addEventListener('click', () => openVehicleDetails(product));
  title.append(titleButton);

  const description = document.createElement('p');
  description.className = 'vehicle-description';
  description.textContent = product.description;

  info.append(category, title, description);

  const askLink = document.createElement('a');
  askLink.className = 'vehicle-ask-link';
  askLink.href = wa(productInquiryMessage(product, `Hi Zain Bikes, can you tell me about the ${product.name}?`));
  askLink.target = '_blank';
  askLink.rel = 'noopener noreferrer';
  askLink.textContent = 'Ask about price & availability';
  const detailsButton = document.createElement('button');
  detailsButton.type = 'button';
  detailsButton.className = 'vehicle-details-trigger';
  detailsButton.textContent = product.category === 'Quad bikes' ? 'View all 4 quad photos' : 'View bike details';
  detailsButton.addEventListener('click', () => openVehicleDetails(product));
  info.append(detailsButton, askLink);

  article.append(imageWrap, info);
  return article;
}

function getVehicleViews(product) {
  const imageName = product.image.split('/').pop();
  const views = QUAD_GALLERIES[imageName];
  return views
    ? views.map(([label, src]) => ({ label, src }))
    : [{ label: 'Product photo', src: product.image }];
}

let activeVehicle = null;
let activeVehicleViews = [];
let currentVehicleView = 0;

function showVehicleView(index) {
  currentVehicleView = (index + activeVehicleViews.length) % activeVehicleViews.length;
  const view = activeVehicleViews[currentVehicleView];
  $('vehicle-gallery-image').src = view.src;
  $('vehicle-gallery-image').alt = `${activeVehicle.name} - ${view.label}`;
  $('vehicle-view-label').textContent = `${view.label} - ${currentVehicleView + 1} of ${activeVehicleViews.length}`;
  $('vehicle-thumbnails').querySelectorAll('.vehicle-thumbnail').forEach((button, buttonIndex) => {
    button.setAttribute('aria-pressed', buttonIndex === currentVehicleView);
  });
}

function openVehicleDetails(product) {
  activeVehicle = product;
  activeVehicleViews = getVehicleViews(product);
  currentVehicleView = 0;
  $('vehicle-detail-title').textContent = product.name;
  $('vehicle-detail-category').textContent = product.category === 'Quad bikes' ? 'Quad bike' : product.category;
  $('vehicle-detail-description').textContent = product.description;
  $('vehicle-detail-note').textContent = product.category === 'Quad bikes'
    ? 'These are the supplied product photos. View labels describe the angle available for this model; ask us to confirm details and availability.'
    : 'Ask us to confirm the exact model and availability.';
  $('vehicle-detail-ask').href = wa(productInquiryMessage(product, `Hi Zain Bikes, can you tell me about the ${product.name}?`));

  const thumbnails = $('vehicle-thumbnails');
  thumbnails.replaceChildren();
  activeVehicleViews.forEach((view, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'vehicle-thumbnail';
    button.setAttribute('aria-label', `Show ${view.label.toLowerCase()}`);
    button.setAttribute('aria-pressed', index === 0);
    const image = document.createElement('img');
    image.src = view.src;
    image.alt = '';
    const label = document.createElement('span');
    label.textContent = view.label;
    button.append(image, label);
    button.addEventListener('click', () => showVehicleView(index));
    thumbnails.append(button);
  });

  const hasMultipleViews = activeVehicleViews.length > 1;
  $('vehicle-previous').hidden = !hasMultipleViews;
  $('vehicle-next').hidden = !hasMultipleViews;
  showVehicleView(0);
  $('vehicle-details').showModal();
}

function renderVehicleCatalogue() {
  const fragment = document.createDocumentFragment();
  vehicles.forEach(product => fragment.append(createVehicleCard(product)));
  $('vehicle-grid').append(fragment);
}

function appendProducts() {
  const next = matches.slice(shown, shown + pageSize);
  const fragment = document.createDocumentFragment();
  next.forEach(item => fragment.append(createProductCard(item.product)));
  $('grid').append(fragment);
  shown += next.length;
  $('more').hidden = shown >= matches.length;
  $('result-count').textContent = matches.length === spares.length
    ? `${matches.length} parts in the catalogue`
    : `${matches.length} ${matches.length === 1 ? 'part' : 'parts'} found`;
}

function renderCatalogue() {
  const words = $('q').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  matches = searchIndex.filter(({ product, text }) =>
    (bike === 'All bikes' || product.bikes.includes(bike)) &&
    (category === 'All parts' || product.category === category) &&
    words.every(word => text.includes(word))
  );

  shown = 0;
  $('grid').replaceChildren();
  if (matches.length) {
    appendProducts();
    return;
  }

  $('result-count').textContent = 'No matching parts';
  $('more').hidden = true;
  const empty = document.createElement('div');
  empty.className = 'empty-state';
  const title = document.createElement('strong');
  title.textContent = 'No parts found for that search.';
  const message = document.createElement('span');
  message.textContent = 'Try another name or ask us to check for you.';
  empty.append(title, message);
  $('grid').append(empty);
}

function openCart() {
  const dialog = $('cart');
  if (!dialog.open) dialog.showModal();
  $('open').setAttribute('aria-expanded', 'true');
}

function basket() {
  let quantityTotal = 0;
  const lines = [];
  const items = $('items');
  items.replaceChildren();

  for (const [productKey, quantity] of Object.entries(cart)) {
    const product = productByKey.get(productKey);
    if (!product) continue;

    quantityTotal += quantity;
    lines.push(`${quantity} x ${productKey}\nUnit price: ${productPriceForMessage(product)}\nImage: ${productPhotoLink(product)}`);

    const item = document.createElement('li');
    const label = document.createElement('span');
    label.textContent = `${quantity} x ${productKey}, ${money()}`;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Remove one';
    remove.addEventListener('click', () => {
      if (--cart[productKey] === 0) delete cart[productKey];
      basket();
    });
    item.append(label, remove);
    items.append(item);
  }

  const totalText = quantityTotal
    ? 'Prices and delivery costs will be confirmed with the shop.'
    : 'Your order list is empty.';
  $('total').textContent = totalText;
  $('count').textContent = quantityTotal;
  $('count').setAttribute('aria-label', `${quantityTotal} ${quantityTotal === 1 ? 'item' : 'items'}`);
  $('send').hidden = quantityTotal === 0;
  $('send').href = wa(`Hi Zain Bikes, my order:\n${lines.join('\n')}\n${totalText}`);

  try {
    localStorage.setItem('zain-cart', JSON.stringify(cart));
  } catch (error) {
    // The order remains usable for this visit when browser storage is unavailable.
  }
}

const bikeFilters = $('bikes');
const categoryFilters = $('cats');
createChips(bikeFilters, ['All bikes', ...new Set(spares.flatMap(product => product.bikes))], bike);
createChips(categoryFilters, ['All parts', ...new Set(spares.map(product => product.category))], category);

bikeFilters.addEventListener('click', event => {
  const button = event.target.closest('.filter-chip');
  if (!button) return;
  bike = button.dataset.value;
  updateChipSelection(bikeFilters, bike);
  renderCatalogue();
});

categoryFilters.addEventListener('click', event => {
  const button = event.target.closest('.filter-chip');
  if (!button) return;
  category = button.dataset.value;
  updateChipSelection(categoryFilters, category);
  renderCatalogue();
});

$('q').addEventListener('input', renderCatalogue);
$('more').addEventListener('click', appendProducts);
$('open').addEventListener('click', openCart);
$('close').addEventListener('click', () => $('cart').close());
$('vehicle-details-close').addEventListener('click', () => $('vehicle-details').close());
$('vehicle-previous').addEventListener('click', () => showVehicleView(currentVehicleView - 1));
$('vehicle-next').addEventListener('click', () => showVehicleView(currentVehicleView + 1));
$('vehicle-details').addEventListener('click', event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});
$('details-close').addEventListener('click', () => $('product-details').close());
$('details-add').addEventListener('click', event => {
  const productKey = event.currentTarget.dataset.productKey;
  if (!productKey || !productByKey.has(productKey)) return;
  $('product-details').close();
  addToCart(productKey);
});
$('cart').addEventListener('close', () => {
  $('open').setAttribute('aria-expanded', 'false');
});
$('ask').href = wa('Hi Zain Bikes, I am interested in a bike, quad or spare part.');
$('ask-bottom').href = wa('Hi Zain Bikes, I am looking for a part or vehicle. Can I send you a photo?');

renderVehicleCatalogue();
renderCatalogue();
basket();
