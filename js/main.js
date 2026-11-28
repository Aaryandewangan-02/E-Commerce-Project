const API = "https://dummyjson.com/products?limit=0"
const CATEGORY_API = "https://dummyjson.com/products/categories"

const productsContainer = document.querySelector("#products-container")
const categoryFilters = document.querySelector("#category-filters")
const searchInput = document.querySelector("#search-input")

let allCategories = []

function formatCategory(category) {
  return category.replace("-", " ")
}

async function fetchProduct(url) {
  productsContainer.innerHTML = `Loading....`

  try {
    const response = await fetch(url);
    const data = await response.json()
    renderProducts(data.products)
  } catch (error) {

  }
}

function renderProducts(products) {

  productsContainer.innerHTML = ``
  if (products.length > 0) {
    products.forEach(p => {

      let article = document.createElement("article")
      article.className = "bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between hover:border-slate-300 hover:shadow-sm transition"


      let card = `<div class="h-48 w-full flex items-center justify-center p-3 mb-4 bg-white">
            <img src="${p.thumbnail}"
              alt="${p.title}" class="max-h-full max-w-full object-contain" loading="lazy">
          </div>
          <div class="flex-grow flex flex-col">
            <span class="text-xs font-semibold text-teal-700 uppercase tracking-wider mb-1">
             ${formatCategory(p.category)}
            </span>
            <h2 class="font-semibold text-slate-900 text-sm mb-2 line-clamp-2" title="${p.title}">
              ${p.title}
            </h2>
            <div class="mt-auto pt-2">
              <span class="text-lg font-bold text-slate-900">
                ₹${(p.price * 96.29).toFixed(2)}
              </span>
            </div>
            <a href="product-details.html?id=${p.id}"
              class="mt-4 block w-full text-center bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium py-2 px-4 rounded transition">
              View Details
            </a>
          </div>`

      article.innerHTML = card
      productsContainer.append(article)
    });
  } else (
    productsContainer.innerHTML = `Not Found !! `
  )



}

async function fetchCategories() {

  const response = await fetch(CATEGORY_API);
  const data = await response.json()
  allCategories = [{ name: "all", slug: "all", url: API }, ...data]
  renderCatorgries()


}


function renderCatorgries(defaultCategory = "all") {
  console.log(defaultCategory);
  categoryFilters.innerHTML = ``
  allCategories.forEach(({ name, slug, url }) => {

    let button = document.createElement("button")
    if (defaultCategory === slug) {
      button.className = "px-4 py-1.5 rounded-md text-sm font-medium bg-teal-700 text-white capitalize transition";
    } else {
      button.className = "px-4 py-1.5 rounded-md text-sm font-medium bg-white text-slate-700 border border-slate-300 hover:bg-slate-100 capitalize transition";
    }

    button.type = "button";
    button.textContent = name;
    button.dataset.category = slug;
    button.dataset.url = url;
    categoryFilters.append(button)
  });


}

if (categoryFilters) {
  categoryFilters.addEventListener("click", (e) => {
    e.stopPropagation();

    const elemet = e.target

    if (elemet.type) {
      const category = elemet.dataset.category;
      const url = elemet.dataset.url;
      renderCatorgries(category)
      fetchProduct(url)

    }


  })
}

if (searchInput) {
  searchInput.addEventListener("input", (e) => {
    e.stopPropagation();
    let value = searchInput.value.trim()
    fetchProduct(`https://dummyjson.com/products/search?q=${value}`)

    console.log();
  })
}

async function loadProduct() {
  const productDetailContainer = document.querySelector("#product-detail-container")

  if (!productDetailContainer) {
    return
  }

  const params = new URLSearchParams(window.location.search)
  const id = params.get("id")
  const url = `https://dummyjson.com/products/${id}`

  productDetailContainer.innerHTML = `Loading....`
  const response = await fetch(url);
  const data = await response.json()
  renderProducts(data.products)

  console.log(url);

}

loadProduct()

if (productsContainer) {

  fetchProduct(API)
  fetchCategories()

}


// function init() {

// }

// init()

