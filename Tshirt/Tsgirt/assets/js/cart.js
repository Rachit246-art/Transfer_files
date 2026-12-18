// Cart functionality for T-shirt e-commerce website

// Cart data structure
let cart = []

// Products data structure to store all products
let products = [
  // Default products as fallback for when localStorage isn't available
  {
    id: "menthol-e-cigarette-kit",
    name: "Menthol E-Cigarette Kit",
    price: "49.50",
    image: "assets/images/product/product-image1.png",
    backImage: "assets/images/product/product-image3.png",
    description:
      "Premium quality T-shirt with a comfortable fit. Perfect for everyday wear, this classic design features durable stitching and a soft feel against your skin.",
    longDescription:
      "Available in multiple sizes and colors. Machine washable and designed to maintain its shape and color after multiple washes. Made from high-quality cotton blend fabric that's both breathable and durable.",
  },
  {
    id: "disposable-sub-ohm-tank",
    name: "Disposable Sub-Ohm Tank",
    price: "49.50",
    image: "assets/images/product/product-image2.png",
    backImage: "assets/images/product/product-image4.png",
    description:
      "Premium quality T-shirt with a comfortable fit. Perfect for everyday wear, this classic design features durable stitching and a soft feel against your skin.",
    longDescription:
      "Available in multiple sizes and colors. Machine washable and designed to maintain its shape and color after multiple washes. Made from high-quality cotton blend fabric that's both breathable and durable.",
  },
  {
    id: "pop-extra-strawberry",
    name: "POP Extra Strawberry",
    price: "49.50",
    image: "assets/images/product/product-image3.png",
    backImage: "assets/images/product/product-image5.png",
    description:
      "Premium quality T-shirt with a comfortable fit. Perfect for everyday wear, this classic design features durable stitching and a soft feel against your skin.",
    longDescription:
      "Available in multiple sizes and colors. Machine washable and designed to maintain its shape and color after multiple washes. Made from high-quality cotton blend fabric that's both breathable and durable.",
  },
  {
    id: "battery-and-charger-kit",
    name: "Battery And Charger Kit",
    price: "49.50",
    image: "assets/images/product/product-image4.png",
    backImage: "assets/images/product/product-image6.png",
    description:
      "Premium quality T-shirt with a comfortable fit. Perfect for everyday wear, this classic design features durable stitching and a soft feel against your skin.",
    longDescription:
      "Available in multiple sizes and colors. Machine washable and designed to maintain its shape and color after multiple washes. Made from high-quality cotton blend fabric that's both breathable and durable.",
  },
  {
    id: "pods-sold-separately",
    name: "Pods Sold Separately",
    price: "49.50",
    image: "assets/images/product/product-image5.png",
    backImage: "assets/images/product/product-image3.png",
    description:
      "Premium quality T-shirt with a comfortable fit. Perfect for everyday wear, this classic design features durable stitching and a soft feel against your skin.",
    longDescription:
      "Available in multiple sizes and colors. Machine washable and designed to maintain its shape and color after multiple washes. Made from high-quality cotton blend fabric that's both breathable and durable.",
  },
  {
    id: "geekvape-obelisk-pod",
    name: "GeekVape Obelisk Pod",
    price: "49.50",
    image: "assets/images/product/product-image6.png",
    backImage: "assets/images/product/product-image4.png",
    description:
      "Premium quality T-shirt with a comfortable fit. Perfect for everyday wear, this classic design features durable stitching and a soft feel against your skin.",
    longDescription:
      "Available in multiple sizes and colors. Machine washable and designed to maintain its shape and color after multiple washes. Made from high-quality cotton blend fabric that's both breathable and durable.",
  },
  {
    id: "100ml-nic-salt-juice",
    name: "100ml Nic Salt Juice",
    price: "49.50",
    image: "assets/images/product/product-image8.png",
    backImage: "assets/images/product/product-image4.png",
    description:
      "Premium quality T-shirt with a comfortable fit. Perfect for everyday wear, this classic design features durable stitching and a soft feel against your skin.",
    longDescription:
      "Available in multiple sizes and colors. Machine washable and designed to maintain its shape and color after multiple washes. Made from high-quality cotton blend fabric that's both breathable and durable.",
  },
]

// Initialize cart from localStorage
function initCart() {
  try {
    const savedCart = localStorage.getItem("tshirtCart")
    if (savedCart) {
      cart = JSON.parse(savedCart)
      updateCartDisplay()
    }
  } catch (error) {
    console.log("Error initializing cart:", error)
  }
}

// Initialize products from localStorage or create default products
function initProducts() {
  try {
    const savedProducts = localStorage.getItem("tshirtProducts")
    if (savedProducts) {
      const parsedProducts = JSON.parse(savedProducts)
      if (parsedProducts && parsedProducts.length > 0) {
        products = parsedProducts
      }
    }

    // Always collect products from the page to ensure we have the latest data
    collectProductsFromPage()
  } catch (error) {
    console.log("Error initializing products:", error)
    // We already have default products as fallback
  }
}

// Collect products from the current page
function collectProductsFromPage() {
  // Check if we're on the shop page or homepage
  const productItems = document.querySelectorAll(".product__item")

  if (productItems.length > 0) {
    productItems.forEach((item, index) => {
      const nameElement = item.querySelector(".product__content h4 a")
      if (!nameElement) return

      const name = nameElement.textContent.trim()
      const priceElement = item.querySelector(".primary-color")
      const price = priceElement ? priceElement.textContent.replace("$", "") : "0"
      const imageElement = item.querySelector(".font-image")
      const image = imageElement ? imageElement.getAttribute("src") : ""
      const backImageElement = item.querySelector(".back-image")
      const backImage = backImageElement ? backImageElement.getAttribute("src") : ""

      // Create a product object
      const product = {
        id: generateProductId(name),
        name: name,
        price: price,
        image: image,
        backImage: backImage,
        description:
          "Premium quality T-shirt with a comfortable fit. Perfect for everyday wear, this classic design features durable stitching and a soft feel against your skin.",
        longDescription:
          "Available in multiple sizes and colors. Machine washable and designed to maintain its shape and color after multiple washes. Made from high-quality cotton blend fabric that's both breathable and durable.",
      }

      // Check if product already exists
      const existingProductIndex = products.findIndex((p) => p.id === product.id)
      if (existingProductIndex === -1) {
        products.push(product)
      } else {
        // Update existing product with new data
        products[existingProductIndex] = {
          ...products[existingProductIndex],
          ...product,
        }
      }
    })

    // Save products to localStorage
    try {
      localStorage.setItem("tshirtProducts", JSON.stringify(products))
    } catch (error) {
      console.log("Error saving products to localStorage:", error)
    }
  }
}

// Save cart to localStorage
function saveCart() {
  try {
    localStorage.setItem("tshirtCart", JSON.stringify(cart))
    updateCartDisplay()
  } catch (error) {
    console.log("Error saving cart:", error)
  }
}

// Add item to cart
function addToCart(product) {
  // Check if product already exists in cart
  const existingItemIndex = cart.findIndex((item) => item.id === product.id && item.size === product.size)

  if (existingItemIndex !== -1) {
    // Update quantity if product already exists
    cart[existingItemIndex].quantity += product.quantity
  } else {
    // Add new product to cart
    cart.push(product)
  }

  saveCart()
  showCartNotification()
}

// Remove item from cart
function removeFromCart(index) {
  cart.splice(index, 1)
  saveCart()
}

// Update item quantity
function updateQuantity(index, quantity) {
  if (quantity < 1) quantity = 1
  cart[index].quantity = quantity
  saveCart()
}

// Calculate item total
function calculateItemTotal(price, quantity) {
  return (Number.parseFloat(price) * quantity).toFixed(2)
}

// Calculate cart total
function calculateCartTotal() {
  return cart
    .reduce((total, item) => {
      return total + Number.parseFloat(item.price) * item.quantity
    }, 0)
    .toFixed(2)
}

// Update cart display (count and total in header)
function updateCartDisplay() {
  const cartCount = document.querySelector(".cart .one")
  const cartTotal = document.querySelector(".cart .c__one .text-white")

  if (cartCount && cartTotal) {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0)
    const totalPrice = calculateCartTotal()

    cartCount.textContent = totalItems
    cartTotal.textContent = `$${totalPrice}`
  }
}

// Show notification when item is added to cart
function showCartNotification() {
  // Create notification element if it doesn't exist
  if (!document.getElementById("cart-notification")) {
    const notification = document.createElement("div")
    notification.id = "cart-notification"
    notification.style.position = "fixed"
    notification.style.top = "20px"
    notification.style.right = "20px"
    notification.style.backgroundColor = "#4CAF50"
    notification.style.color = "white"
    notification.style.padding = "15px 20px"
    notification.style.borderRadius = "5px"
    notification.style.zIndex = "1000"
    notification.style.display = "none"
    notification.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.2)"
    notification.style.fontSize = "16px"
    document.body.appendChild(notification)
  }

  const notification = document.getElementById("cart-notification")
  notification.textContent = "Item added to cart!"
  notification.style.display = "block"

  // Add animation
  notification.style.animation = "fadeInOut 3s ease-in-out"

  // Hide notification after 3 seconds
  setTimeout(() => {
    notification.style.display = "none"
  }, 3000)
}

// Render cart items on cart page
function renderCartItems() {
  const cartContainer = document.querySelector(".shopping-cart:not(.mobile-view)")
  const mobileCartContainer = document.querySelector(".shopping-cart.mobile-view")

  if (!cartContainer || !mobileCartContainer) return

  // Clear existing items
  const desktopProducts = cartContainer.querySelectorAll(".product")
  const mobileProducts = mobileCartContainer.querySelectorAll(".product")

  desktopProducts.forEach((product) => product.remove())
  mobileProducts.forEach((product) => product.remove())

  // Add cart items
  cart.forEach((item, index) => {
    // Create desktop view item
    const desktopItem = createCartItemElement(item, index, false)
    const columnLabels = cartContainer.querySelector(".column-labels")
    if (columnLabels) {
      columnLabels.insertAdjacentElement("afterend", desktopItem)
    } else {
      cartContainer.prepend(desktopItem)
    }

    // Create mobile view item
    const mobileItem = createCartItemElement(item, index, true)
    mobileCartContainer.prepend(mobileItem)
  })

  // Update cart total
  updateCartTotals()
}

// Create cart item element
function createCartItemElement(item, index, isMobile) {
  const product = document.createElement("div")
  product.className = "product p-4 bor-top bor-bottom d-flex justify-content-between align-items-center"
  if (!isMobile) {
    product.className = "product p-4 bor-top bor-bottom d-flex justify-content-between align-items-center"
  } else {
    product.className = "product p-4 bor-bottom"
  }

  product.innerHTML = `
        <div class="product-details d-flex align-items-center">
            <img src="${item.image}" alt="${item.name}">
            <h4 class="ps-4 text-capitalize">${item.name} ${item.size ? `<small>(${item.size})</small>` : ""}</h4>
        </div>
        <div class="product-price">${item.price}</div>
        <div class="product-quantity">
            <input type="number" value="${item.quantity}" min="1" data-index="${index}">
        </div>
        <div class="product-line-price">${calculateItemTotal(item.price, item.quantity)}</div>
        <div class="product-removal">
            <button class="remove-product" data-index="${index}">
                <i class="fa-solid fa-x heading-color"></i>
            </button>
        </div>
    `

  // Add event listeners
  const quantityInput = product.querySelector(".product-quantity input")
  quantityInput.addEventListener("change", function () {
    const itemIndex = this.getAttribute("data-index")
    updateQuantity(itemIndex, Number.parseInt(this.value))
    updateCartTotals()
  })

  const removeButton = product.querySelector(".remove-product")
  removeButton.addEventListener("click", function () {
    const itemIndex = this.getAttribute("data-index")
    removeFromCart(itemIndex)
    renderCartItems()
  })

  return product
}

// Update cart totals
function updateCartTotals() {
  const cartSubtotal = document.getElementById("cart-subtotal")
  if (cartSubtotal) {
    cartSubtotal.textContent = calculateCartTotal()
  }

  // Update all product line prices
  document.querySelectorAll(".product").forEach((product, index) => {
    if (index < cart.length) {
      const linePrice = product.querySelector(".product-line-price")
      if (linePrice) {
        linePrice.textContent = calculateItemTotal(cart[index].price, cart[index].quantity)
      }
    }
  })
}

// Handle "Add to Cart" button on shop page
function setupShopPageButtons() {
  const addToCartButtons = document.querySelectorAll(".product__cart")

  addToCartButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault()

      const productItem = this.closest(".product__item")
      const productName = productItem.querySelector(".product__content h4 a").textContent.trim()
      const productPrice = productItem.querySelector(".primary-color").textContent.replace("$", "")
      const productImage = productItem.querySelector(".font-image").getAttribute("src")

      const product = {
        id: generateProductId(productName),
        name: productName,
        price: productPrice,
        image: productImage,
        quantity: 1,
        size: "M", // Default size for direct add to cart
      }

      addToCart(product)
    })
  })

  // Update product links to include product ID
  updateProductLinks()
}

// Update product links to include product ID
function updateProductLinks() {
  const productLinks = document.querySelectorAll(
    ".product__item .product__image, .product__item .product__content h4 a",
  )

  productLinks.forEach((link) => {
    const productItem = link.closest(".product__item")
    const productName = productItem.querySelector(".product__content h4 a").textContent.trim()
    const productId = generateProductId(productName)

    // Update the href to include the product ID
    const href = link.getAttribute("href")
    if (href && href.includes("shop-single.html")) {
      link.setAttribute("href", `shop-single.html?product=${productId}`)
    }
  })
}

// Handle "Add to Cart" button on single product page
function setupSingleProductPage() {
  // Load the specific product based on URL parameter
  loadProductDetails()

  const addToCartButton = document.querySelector(".btn-two")
  if (!addToCartButton) return

  // Add size selection options
  const detailsArea = document.querySelector(".details-area")
  if (detailsArea) {
    const sizeSelector = document.createElement("div")
    sizeSelector.className = "size-selector d-flex flex-wrap py-3 bor-bottom"
    sizeSelector.innerHTML = `
            <h4 class="pe-3">Size:</h4>
            <div class="size-options">
                <label class="size-option me-2">
                    <input type="radio" name="size" value="S"> S
                </label>
                <label class="size-option me-2">
                    <input type="radio" name="size" value="M" checked> M
                </label>
                <label class="size-option me-2">
                    <input type="radio" name="size" value="L"> L
                </label>
                <label class="size-option me-2">
                    <input type="radio" name="size" value="XL"> XL
                </label>
            </div>
        `

    // Insert size selector after tags section
    const tagsSection = detailsArea.querySelector(".d-flex.flex-wrap.py-3.bor-bottom:nth-child(2)")
    if (tagsSection) {
      tagsSection.insertAdjacentElement("afterend", sizeSelector)
    } else {
      detailsArea.prepend(sizeSelector)
    }

    // Style size options
    const style = document.createElement("style")
    style.textContent = `
            .size-option {
                display: inline-flex;
                align-items: center;
                cursor: pointer;
            }
            .size-option input {
                margin-right: 5px;
            }
        `
    document.head.appendChild(style)
  }

  // Add event listener to "Add to Cart" button
  addToCartButton.addEventListener("click", (e) => {
    e.preventDefault()

    const productName = document.querySelector(".content h3").textContent.trim()
    const productPrice = document.querySelector(".content h2").textContent.replace("$", "")
    const productImage = document.querySelector(".shop-single-slide .swiper-slide:first-child img").getAttribute("src")
    const quantity = Number.parseInt(document.querySelector(".qty").value) || 1
    const selectedSize = document.querySelector('input[name="size"]:checked').value

    const product = {
      id: generateProductId(productName),
      name: productName,
      price: productPrice,
      image: productImage,
      quantity: quantity,
      size: selectedSize,
    }

    addToCart(product)
  })
}

// Load product details on the shop single page
function loadProductDetails() {
  // Get product ID from URL
  const urlParams = new URLSearchParams(window.location.search)
  const productId = urlParams.get("product")

  console.log("Loading product details for ID:", productId)
  console.log("Available products:", products)

  if (!productId) {
    console.log("No product ID found in URL")
    return
  }

  // Find the product in our products array
  const product = products.find((p) => p.id === productId)

  if (!product) {
    console.log("Product not found with ID:", productId)
    return
  }

  console.log("Found product:", product)

  // Wait for the DOM to be fully loaded and initialized
  setTimeout(() => {
    // Update the page with product details - using more specific selectors
    const nameElement = document.querySelector(".content h3.primary-color")
    const priceElement = document.querySelector(".content h2")
    const descriptionElements = document.querySelectorAll(".content p.text-justify")

    // Use more specific selectors for images to avoid affecting header images
    const mainImageElements = document.querySelectorAll(".shop-single-slide .swiper-slide img")
    const thumbImageElements = document.querySelectorAll(".shop-slider-thumb .swiper-slide img")

    console.log("Name element found:", nameElement)
    console.log("Price element found:", priceElement)
    console.log("Description elements found:", descriptionElements.length)
    console.log("Main image elements found:", mainImageElements.length)
    console.log("Thumb image elements found:", thumbImageElements.length)

    if (nameElement) nameElement.textContent = product.name
    if (priceElement) priceElement.textContent = `$${product.price}`

    if (descriptionElements && descriptionElements.length > 0) {
      descriptionElements[0].textContent =
        product.description ||
        "Premium quality T-shirt with a comfortable fit. Perfect for everyday wear, this classic design features durable stitching and a soft feel against your skin."
      if (descriptionElements.length > 1) {
        descriptionElements[1].textContent =
          product.longDescription ||
          "Available in multiple sizes and colors. Machine washable and designed to maintain its shape and color after multiple washes."
      }
    }

    // Update images only if they exist
    if (mainImageElements && mainImageElements.length > 0) {
      mainImageElements[0].setAttribute("src", product.image)
      if (mainImageElements.length > 1 && product.backImage) {
        mainImageElements[1].setAttribute("src", product.backImage)
      }
    }

    if (thumbImageElements && thumbImageElements.length > 0) {
      thumbImageElements[0].setAttribute("src", product.image)
      if (thumbImageElements.length > 1 && product.backImage) {
        thumbImageElements[1].setAttribute("src", product.backImage)
      }
    }

    console.log("Product details updated successfully")
  }, 1000) // Increased delay to ensure the page is fully loaded
}

// Generate a unique ID for a product
function generateProductId(name) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "-")
}

// Add a new function to handle homepage product buttons
function setupHomepageButtons() {
  // Get all product cart buttons on the homepage
  const homepageAddToCartButtons = document.querySelectorAll(".tab-content .product__cart")

  homepageAddToCartButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault()

      const productItem = this.closest(".product__item")
      const productName = productItem.querySelector(".product__content h4 a").textContent.trim()
      const productPrice = productItem.querySelector(".primary-color").textContent.replace("$", "")
      const productImage = productItem.querySelector(".font-image").getAttribute("src")

      const product = {
        id: generateProductId(productName),
        name: productName,
        price: productPrice,
        image: productImage,
        quantity: 1,
        size: "M", // Default size for direct add to cart
      }

      addToCart(product)
    })
  })

  // Update product links on homepage
  const homepageProductLinks = document.querySelectorAll(
    ".tab-content .product__item .product__image, .tab-content .product__item .product__content h4 a",
  )

  homepageProductLinks.forEach((link) => {
    const productItem = link.closest(".product__item")
    const productName = productItem.querySelector(".product__content h4 a").textContent.trim()
    const productId = generateProductId(productName)

    // Update the href to include the product ID
    const href = link.getAttribute("href")
    if (href && href.includes("shop-single.html")) {
      link.setAttribute("href", `shop-single.html?product=${productId}`)
    }
  })
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  console.log("DOM content loaded")

  // Initialize products first
  initProducts()

  // Then initialize cart
  initCart()

  // Check which page we're on
  const path = window.location.pathname
  console.log("Current path:", path)

  const isCartPage = path.includes("cart.html")
  const isShopPage = path.includes("shop.html") && !path.includes("shop-single.html")
  const isSingleProductPage = path.includes("shop-single.html")
  const isHomePage = path.endsWith("index.html") || path.endsWith("/") || path === ""

  console.log("Page type:", { isCartPage, isShopPage, isSingleProductPage, isHomePage })

  if (isCartPage) {
    renderCartItems()
  } else if (isShopPage) {
    setupShopPageButtons()
  } else if (isSingleProductPage) {
    setupSingleProductPage()
  } else if (isHomePage) {
    setupHomepageButtons()
  }

  // Always update cart display on any page
  updateCartDisplay()
})

// Make all cart elements in the header point to the cart page
document.addEventListener("DOMContentLoaded", () => {
  // Make the cart link in the header point to the cart page
  const cartLinks = document.querySelectorAll(".cart a.c__one")
  cartLinks.forEach((link) => {
    link.setAttribute("href", "cart.html")
  })

  // Make the entire cart element clickable for mobile view
  const cartElements = document.querySelectorAll(".cart")
  cartElements.forEach((cartElement) => {
    cartElement.addEventListener("click", (e) => {
      // Only navigate if the click was directly on the cart element or its icon
      // (not on the existing link which already has its own behavior)
      if (
        e.target.classList.contains("cart") ||
        e.target.classList.contains("cart__icon") ||
        e.target.classList.contains("fa-cart-shopping")
      ) {
        window.location.href = "cart.html"
      }
    })
  })
})

// Add a direct script to update product details for Netlify
document.addEventListener("DOMContentLoaded", () => {
  // This is a special function that runs only on the shop single page
  if (window.location.pathname.includes("shop-single.html")) {
    // Get the product ID from the URL
    const urlParams = new URLSearchParams(window.location.search)
    const productId = urlParams.get("product")

    if (!productId) return

    // Find the matching product in our hardcoded list
    const product = products.find((p) => p.id === productId)

    if (!product) return

    // Directly update the product details without waiting
    setTimeout(() => {
      // Update product name
      const nameElements = document.querySelectorAll(".content h3")
      if (nameElements.length > 0) {
        nameElements.forEach((el) => {
          el.textContent = product.name
        })
      }

      // Update product price
      const priceElements = document.querySelectorAll(".content h2")
      if (priceElements.length > 0) {
        priceElements.forEach((el) => {
          el.textContent = `$${product.price}`
        })
      }

      // Update product description
      const descriptionElements = document.querySelectorAll(".content p.text-justify")
      if (descriptionElements.length > 0) {
        descriptionElements[0].textContent = product.description
        if (descriptionElements.length > 1) {
          descriptionElements[1].textContent = product.longDescription
        }
      }

      // Update product images
      const mainImages = document.querySelectorAll(".shop-single-slide .swiper-slide img")
      if (mainImages.length > 0) {
        mainImages[0].src = product.image
        if (mainImages.length > 1 && product.backImage) {
          mainImages[1].src = product.backImage
        }
      }

      const thumbImages = document.querySelectorAll(".shop-slider-thumb .swiper-slide img")
      if (thumbImages.length > 0) {
        thumbImages[0].src = product.image
        if (thumbImages.length > 1 && product.backImage) {
          thumbImages[1].src = product.backImage
        }
      }

      console.log("Direct product update complete for:", product.name)
    }, 500)
  }
})
