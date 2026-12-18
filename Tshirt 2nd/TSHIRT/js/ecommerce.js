/**
 * Xuper eCommerce Functionality
 * Handles product navigation, cart management, and UI synchronization
 */

// Product data structure
const products = [
    {
      id: 1,
      name: "PARKER BACKPACK",
      price: 200,
      originalPrice: 450.89,
      image: "images/product/fashion-1.png",
      badge: "sale",
      badgeText: "-40%",
      description:
        "Caramels tootsie roll carrot cake sugar plum. Sweet roll jelly bear claw liquorice. Gingerbread lollipop dragée cake.",
    },
    {
      id: 2,
      name: "LEATHER WEEKENDER",
      price: 350,
      image: "images/product/fashion-2.png",
      description:
        "Sweet roll soufflé oat cake apple pie croissant. Pie gummi bears jujubes cake lemon drops gummi bears croissant macaroon pie.",
    },
    {
      id: 3,
      name: "CANVAS DUFFLE",
      price: 350,
      image: "images/product/fashion-3.png",
      description: "Fruitcake tootsie roll chocolate cake Carrot cake cake bear claw jujubes topping cake apple pie.",
    },
    {
      id: 4,
      name: "TRAVEL TOTE",
      price: 350,
      image: "images/product/fashion-4.jpg",
      badge: "new",
      badgeText: "New",
      description:
        "Jujubes gummi bears soufflé candy canes topping gummi bears cake soufflé cake. Cotton candy soufflé sugar plum pastry sweet roll.",
    },
    {
      id: 5,
      name: "MESSENGER BAG",
      price: 350,
      image: "images/product/fashion-5.png",
      description: "Sweet roll jelly bear claw liquorice. Gingerbread lollipop dragée cake. Pie topping jelly-o.",
    },
    {
      id: 6,
      name: "LEATHER SATCHEL",
      price: 200,
      originalPrice: 450.89,
      image: "images/product/fashion-6.png",
      badge: "sale",
      badgeText: "-40%",
      description: "Fruitcake dragée candy canes tootsie roll. Pastry jelly-o cupcake. Bonbon brownie soufflé muffin.",
    },
    {
      id: 7,
      name: "CROSSBODY BAG",
      price: 350,
      image: "images/product/fashion-7.png",
      description: "Pie gummi bears jujubes cake lemon drops gummi bears croissant macaroon pie.",
    },
    {
      id: 8,
      name: "LAPTOP BACKPACK",
      price: 350,
      image: "images/product/fashion-8.png",
      description: "Cotton candy soufflé sugar plum pastry sweet roll.",
    },
  ]
  
  // Cart management
  class CartManager {
    constructor() {
      this.cart = this.loadCart()
      this.initEventListeners()
      this.updateCartUI()
    }
  
    // Load cart from localStorage
    loadCart() {
      const savedCart = localStorage.getItem("xuperCart")
      return savedCart ? JSON.parse(savedCart) : []
    }
  
    // Save cart to localStorage
    saveCart() {
      localStorage.setItem("xuperCart", JSON.stringify(this.cart))
      this.updateCartUI()
    }
  
    // Add product to cart
    addToCart(productId, quantity = 1) {
      const product = products.find((p) => p.id === productId)
      if (!product) return
  
      const existingItem = this.cart.find((item) => item.id === productId)
  
      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        this.cart.push({
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.image,
          quantity: quantity,
        })
      }
  
      this.saveCart()
      this.showAddedToCartNotification(product.name)
    }
  
    // Remove product from cart
    removeFromCart(productId) {
      this.cart = this.cart.filter((item) => item.id !== productId)
      this.saveCart()
    }
  
    // Update product quantity
    updateQuantity(productId, quantity) {
      const item = this.cart.find((item) => item.id === productId)
      if (item) {
        item.quantity = quantity
        if (item.quantity <= 0) {
          this.removeFromCart(productId)
        } else {
          this.saveCart()
        }
      }
    }
  
    // Calculate cart totals
    getCartTotals() {
      const itemCount = this.cart.reduce((total, item) => total + item.quantity, 0)
      const subtotal = this.cart.reduce((total, item) => total + item.price * item.quantity, 0)
  
      return {
        itemCount,
        subtotal: subtotal.toFixed(2),
      }
    }
  
    // Show notification when product is added to cart
    showAddedToCartNotification(productName) {
      // Create notification element if it doesn't exist
      if (!document.getElementById("cart-notification")) {
        const notification = document.createElement("div")
        notification.id = "cart-notification"
        notification.className = "cart-notification"
        notification.innerHTML = `
          <div class="cart-notification-content">
            <i class="ps-icon-check"></i>
            <p>Product added to cart</p>
          </div>
        `
        document.body.appendChild(notification)
  
        // Add styles
        const style = document.createElement("style")
        style.textContent = `
          .cart-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: #4CAF50;
            color: white;
            padding: 15px 20px;
            border-radius: 4px;
            z-index: 9999;
            display: none;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            transition: all 0.3s ease;
          }
          .cart-notification-content {
            display: flex;
            align-items: center;
          }
          .cart-notification i {
            margin-right: 10px;
          }
          .cart-notification.show {
            display: block;
            animation: fadeInOut 2.5s ease;
          }
          @keyframes fadeInOut {
            0% { opacity: 0; transform: translateY(-20px); }
            15% { opacity: 1; transform: translateY(0); }
            85% { opacity: 1; transform: translateY(0); }
            100% { opacity: 0; transform: translateY(-20px); }
          }
        `
        document.head.appendChild(style)
      }
  
      const notification = document.getElementById("cart-notification")
      notification.querySelector("p").textContent = `${productName} added to cart`
      notification.classList.add("show")
  
      setTimeout(() => {
        notification.classList.remove("show")
      }, 2500)
    }
  
    // Update cart UI elements
    updateCartUI() {
      const { itemCount, subtotal } = this.getCartTotals()
  
      // Update cart count in header
      const cartCountElements = document.querySelectorAll(".ps-cart__toggle span i")
      cartCountElements.forEach((el) => {
        el.textContent = itemCount.toString()
      })
  
      // Update cart dropdown content
      this.updateCartDropdown()
  
      // Update cart page if we're on it
      if (window.location.pathname.includes("cart.html")) {
        this.updateCartPage()
      }
    }
  
    // Update cart dropdown in header
    updateCartDropdown() {
      const cartContent = document.querySelector(".ps-cart__content")
      if (!cartContent) return
  
      // Clear existing items
      cartContent.innerHTML = ""
  
      if (this.cart.length === 0) {
        cartContent.innerHTML = '<div class="ps-cart-item">Your cart is empty</div>'
      } else {
        // Add cart items
        this.cart.forEach((item) => {
          const itemElement = document.createElement("div")
          itemElement.className = "ps-cart-item"
          itemElement.innerHTML = `
            <a class="ps-cart-item__close" href="#" data-id="${item.id}"></a>
            <div class="ps-cart-item__thumbnail">
              <a href="product-detail.html?id=${item.id}"></a>
              <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="ps-cart-item__content">
              <a class="ps-cart-item__title" href="product-detail.html?id=${item.id}">${item.name}</a>
              <p>
                <span>Quantity:<i>${item.quantity}</i></span>
                <span>Total:<i>£${(item.price * item.quantity).toFixed(2)}</i></span>
              </p>
            </div>
          `
          cartContent.appendChild(itemElement)
        })
      }
  
      // Update cart totals
      const { itemCount, subtotal } = this.getCartTotals()
      const cartTotal = document.querySelector(".ps-cart__total")
      if (cartTotal) {
        cartTotal.innerHTML = `
          <p>Number of items:<span>${itemCount}</span></p>
          <p>Item Total:<span>£${subtotal}</span></p>
        `
      }
    }
  
    // Update cart page
    updateCartPage() {
      const cartTable = document.querySelector(".ps-cart__table tbody")
      if (!cartTable) return
  
      // Clear existing items
      cartTable.innerHTML = ""
  
      if (this.cart.length === 0) {
        cartTable.innerHTML = `
          <tr>
            <td colspan="5" style="text-align: center;">Your cart is empty</td>
          </tr>
        `
  
        // Update total
        const totalElement = document.querySelector(".ps-cart__total h3 span")
        if (totalElement) {
          totalElement.textContent = "0.00 $"
        }
  
        return
      }
  
      // Add cart items
      this.cart.forEach((item) => {
        const row = document.createElement("tr")
        row.setAttribute("data-id", item.id)
        row.innerHTML = `
          <td>
            <a class="ps-product--compare" href="product-detail.html?id=${item.id}">
              <img class="mr-15" src="${item.image}" alt="${item.name}"> ${item.name}
            </a>
          </td>
          <td>$${item.price.toFixed(2)}</td>
          <td>
            <div class="form-group--number">
              <button class="minus" data-id="${item.id}"><span>-</span></button>
              <input class="form-control" type="text" value="${item.quantity}" data-id="${item.id}">
              <button class="plus" data-id="${item.id}"><span>+</span></button>
            </div>
          </td>
          <td>$${(item.price * item.quantity).toFixed(2)}</td>
          <td>
            <div class="ps-remove" data-id="${item.id}"></div>
          </td>
        `
        cartTable.appendChild(row)
      })
  
      // Update total
      const { subtotal } = this.getCartTotals()
      const totalElement = document.querySelector(".ps-cart__total h3 span")
      if (totalElement) {
        totalElement.textContent = ` ${subtotal} $`
      }
  
      // Reinitialize event listeners for cart page
      this.initCartPageEvents()
    }
  
    // Initialize cart sidebar
    initCartSidebar() {
      // Create cart sidebar if it doesn't exist
      if (!document.getElementById("cart-sidebar")) {
        const sidebar = document.createElement("div")
        sidebar.id = "cart-sidebar"
        sidebar.className = "cart-sidebar"
        sidebar.innerHTML = `
          <div class="cart-sidebar-header">
            <h3>Shopping Cart</h3>
            <button class="close-cart-sidebar">&times;</button>
          </div>
          <div class="cart-sidebar-content"></div>
          <div class="cart-sidebar-footer">
            <div class="cart-sidebar-totals">
              <p>Subtotal: <span class="cart-sidebar-subtotal">$0.00</span></p>
            </div>
            <a href="cart.html" class="ps-btn">View Cart</a>
            <a href="checkout.html" class="ps-btn">Checkout</a>
          </div>
        `
        document.body.appendChild(sidebar)
  
        // Add overlay
        const overlay = document.createElement("div")
        overlay.id = "cart-sidebar-overlay"
        overlay.className = "cart-sidebar-overlay"
        document.body.appendChild(overlay)
  
        // Add styles
        const style = document.createElement("style")
        style.textContent = `
          .cart-sidebar {
            position: fixed;
            top: 0;
            left: -400px;
            width: 400px;
            height: 100%;
            background-color: white;
            z-index: 10000;
            box-shadow: 0 0 15px rgba(0,0,0,0.2);
            transition: left 0.3s ease;
            display: flex;
            flex-direction: column;
          }
          .cart-sidebar.open {
            left: 0;
          }
          .cart-sidebar-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.5);
            z-index: 9999;
            display: none;
          }
          .cart-sidebar-overlay.open {
            display: block;
          }
          .cart-sidebar-header {
            padding: 20px;
            border-bottom: 1px solid #eee;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          .cart-sidebar-header h3 {
            margin: 0;
          }
          .close-cart-sidebar {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
          }
          .cart-sidebar-content {
            flex: 1;
            overflow-y: auto;
            padding: 20px;
          }
          .cart-sidebar-item {
            display: flex;
            margin-bottom: 20px;
            padding-bottom: 20px;
            border-bottom: 1px solid #eee;
          }
          .cart-sidebar-item-image {
            width: 80px;
            margin-right: 15px;
          }
          .cart-sidebar-item-image img {
            width: 100%;
            height: auto;
          }
          .cart-sidebar-item-details {
            flex: 1;
          }
          .cart-sidebar-item-title {
            font-weight: bold;
            margin-bottom: 5px;
            display: block;
          }
          .cart-sidebar-item-price {
            color: #2AC37D;
          }
          .cart-sidebar-item-quantity {
            display: flex;
            align-items: center;
            margin-top: 10px;
          }
          .cart-sidebar-item-quantity button {
            width: 25px;
            height: 25px;
            background-color: #f5f5f5;
            border: none;
            cursor: pointer;
          }
          .cart-sidebar-item-quantity input {
            width: 40px;
            height: 25px;
            text-align: center;
            border: 1px solid #eee;
            margin: 0 5px;
          }
          .cart-sidebar-item-remove {
            color: #999;
            cursor: pointer;
            margin-left: auto;
            align-self: flex-start;
          }
          .cart-sidebar-footer {
            padding: 20px;
            border-top: 1px solid #eee;
          }
          .cart-sidebar-totals {
            margin-bottom: 15px;
          }
          .cart-sidebar-footer .ps-btn {
            display: block;
            text-align: center;
            margin-bottom: 10px;
          }
          @media (max-width: 480px) {
            .cart-sidebar {
              width: 300px;
              left: -300px;
            }
          }
        `
        document.head.appendChild(style)
  
        // Add event listeners
        document.querySelector(".close-cart-sidebar").addEventListener("click", () => {
          this.closeCartSidebar()
        })
  
        document.getElementById("cart-sidebar-overlay").addEventListener("click", () => {
          this.closeCartSidebar()
        })
      }
    }
  
    // Open cart sidebar
    openCartSidebar() {
      this.initCartSidebar()
      this.updateCartSidebar()
  
      document.getElementById("cart-sidebar").classList.add("open")
      document.getElementById("cart-sidebar-overlay").classList.add("open")
      document.body.style.overflow = "hidden"
    }
  
    // Close cart sidebar
    closeCartSidebar() {
      document.getElementById("cart-sidebar").classList.remove("open")
      document.getElementById("cart-sidebar-overlay").classList.remove("open")
      document.body.style.overflow = ""
    }
  
    // Update cart sidebar content
    updateCartSidebar() {
      const sidebarContent = document.querySelector(".cart-sidebar-content")
      if (!sidebarContent) return
  
      // Clear existing items
      sidebarContent.innerHTML = ""
  
      if (this.cart.length === 0) {
        sidebarContent.innerHTML = "<p>Your cart is empty</p>"
      } else {
        // Add cart items
        this.cart.forEach((item) => {
          const itemElement = document.createElement("div")
          itemElement.className = "cart-sidebar-item"
          itemElement.innerHTML = `
            <div class="cart-sidebar-item-image">
              <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-sidebar-item-details">
              <a href="product-detail.html?id=${item.id}" class="cart-sidebar-item-title">${item.name}</a>
              <div class="cart-sidebar-item-price">$${item.price.toFixed(2)}</div>
              <div class="cart-sidebar-item-quantity">
                <button class="cart-sidebar-item-minus" data-id="${item.id}">-</button>
                <input type="text" value="${item.quantity}" data-id="${item.id}">
                <button class="cart-sidebar-item-plus" data-id="${item.id}">+</button>
              </div>
            </div>
            <div class="cart-sidebar-item-remove" data-id="${item.id}">&times;</div>
          `
          sidebarContent.appendChild(itemElement)
        })
  
        // Add event listeners
        sidebarContent.querySelectorAll(".cart-sidebar-item-minus").forEach((button) => {
          button.addEventListener("click", (e) => {
            const id = Number.parseInt(e.target.getAttribute("data-id"))
            const item = this.cart.find((item) => item.id === id)
            if (item && item.quantity > 1) {
              this.updateQuantity(id, item.quantity - 1)
            }
          })
        })
  
        sidebarContent.querySelectorAll(".cart-sidebar-item-plus").forEach((button) => {
          button.addEventListener("click", (e) => {
            const id = Number.parseInt(e.target.getAttribute("data-id"))
            const item = this.cart.find((item) => item.id === id)
            if (item) {
              this.updateQuantity(id, item.quantity + 1)
            }
          })
        })
  
        sidebarContent.querySelectorAll(".cart-sidebar-item-quantity input").forEach((input) => {
          input.addEventListener("change", (e) => {
            const id = Number.parseInt(e.target.getAttribute("data-id"))
            const quantity = Number.parseInt(e.target.value)
            if (!isNaN(quantity) && quantity > 0) {
              this.updateQuantity(id, quantity)
            } else {
              e.target.value = 1
              this.updateQuantity(id, 1)
            }
          })
        })
  
        sidebarContent.querySelectorAll(".cart-sidebar-item-remove").forEach((button) => {
          button.addEventListener("click", (e) => {
            const id = Number.parseInt(e.target.getAttribute("data-id"))
            this.removeFromCart(id)
          })
        })
      }
  
      // Update subtotal
      const { subtotal } = this.getCartTotals()
      const subtotalElement = document.querySelector(".cart-sidebar-subtotal")
      if (subtotalElement) {
        subtotalElement.textContent = `$${subtotal}`
      }
    }
  
    // Initialize event listeners
    initEventListeners() {
      // Add to cart buttons on product grid
      document.querySelectorAll(".ps-product__cart").forEach((button) => {
        button.addEventListener("click", (e) => {
          e.preventDefault()
  
          // Find the product ID
          const productElement = e.target.closest(".ps-product--fashion")
          if (!productElement) return
  
          const productImage = productElement.querySelector(".ps-product__thumbnail img")
          if (!productImage) return
  
          const productSrc = productImage.getAttribute("src")
          const product = products.find((p) => p.image === productSrc)
  
          if (product) {
            this.addToCart(product.id)
          }
        })
      })
  
      // Cart icon in header
      document.querySelectorAll(".ps-cart__toggle").forEach((toggle) => {
        toggle.addEventListener("click", (e) => {
          e.preventDefault()
          this.openCartSidebar()
        })
      })
  
      // Remove items from cart dropdown
      document.addEventListener("click", (e) => {
        if (e.target.classList.contains("ps-cart-item__close")) {
          e.preventDefault()
          const id = Number.parseInt(e.target.getAttribute("data-id"))
          this.removeFromCart(id)
        }
      })
  
      // Product detail page add to cart
      const addToCartBtn = document.querySelector(".ps-product__shopping .ps-btn")
      if (addToCartBtn && window.location.pathname.includes("product-detail.html")) {
        addToCartBtn.addEventListener("click", (e) => {
          e.preventDefault()
  
          // Get product ID from URL
          const urlParams = new URLSearchParams(window.location.search)
          const productId = Number.parseInt(urlParams.get("id"))
  
          // Get quantity
          const quantityInput = document.querySelector(".ps-number input")
          const quantity = quantityInput ? Number.parseInt(quantityInput.value) : 1
  
          if (productId) {
            this.addToCart(productId, quantity)
          }
        })
      }
  
      // Update the initEventListeners method to also handle homepage products
      // Add this code inside the initEventListeners method, right after the existing event listeners
  
      // Handle quick view modal
      document.querySelectorAll(".ps-modal-open").forEach((button) => {
        button.addEventListener("click", (e) => {
          e.preventDefault()
  
          // Find the product
          const productElement = e.target.closest(".ps-product--fashion")
          if (!productElement) return
  
          const productImage = productElement.querySelector(".ps-product__thumbnail img")
          if (!productImage) return
  
          const productSrc = productImage.getAttribute("src")
          const product = products.find((p) => p.image === productSrc)
  
          if (product) {
            // Update quick view modal with product details
            const modal = document.getElementById("quickview")
            if (modal) {
              const modalTitle = modal.querySelector(".ps-product__info h1")
              const modalPrice = modal.querySelector(".ps-product__price")
              const modalDesc = modal.querySelector(".ps-product__short-desc p")
              const modalOrderBtn = modal.querySelector(".ps-product__shopping .ps-btn")
  
              if (modalTitle) modalTitle.textContent = product.name
  
              if (modalPrice) {
                if (product.originalPrice) {
                  modalPrice.innerHTML = `<span>£</span> ${product.price} <del><span>£</span> ${product.originalPrice}</del>`
                } else {
                  modalPrice.innerHTML = `<span>£</span> ${product.price}`
                }
              }
  
              if (modalDesc && product.description) {
                modalDesc.textContent = product.description
              }
  
              if (modalOrderBtn) {
                modalOrderBtn.addEventListener("click", (e) => {
                  e.preventDefault()
  
                  // Get quantity
                  const quantityInput = modal.querySelector(".ps-number input")
                  const quantity = quantityInput ? Number.parseInt(quantityInput.value) : 1
  
                  this.addToCart(product.id, quantity)
  
                  // Close modal
                  modal.classList.remove("active")
                })
              }
            }
          }
        })
      })
  
      // Handle "Order Now" button in the offer section
      const offerOrderBtn = document.querySelector(".ps-block--offer-fashion .ps-btn--outline")
      if (offerOrderBtn) {
        offerOrderBtn.addEventListener("click", (e) => {
          e.preventDefault()
  
          // Add the featured product to cart (using ID 1 as default for the featured product)
          this.addToCart(1, 1)
  
          // Optionally redirect to cart page
          // window.location.href = "cart.html";
        })
      }
  
      // Initialize product detail page if we're on it
      if (window.location.pathname.includes("product-detail.html")) {
        this.initProductDetailPage()
      }
    }
  
    // Initialize cart page events
    initCartPageEvents() {
      // Quantity buttons
      document.querySelectorAll(".form-group--number .minus").forEach((button) => {
        button.addEventListener("click", (e) => {
          const id = Number.parseInt(e.target.closest(".minus").getAttribute("data-id"))
          const item = this.cart.find((item) => item.id === id)
          if (item && item.quantity > 1) {
            this.updateQuantity(id, item.quantity - 1)
          }
        })
      })
  
      document.querySelectorAll(".form-group--number .plus").forEach((button) => {
        button.addEventListener("click", (e) => {
          const id = Number.parseInt(e.target.closest(".plus").getAttribute("data-id"))
          const item = this.cart.find((item) => item.id === id)
          if (item) {
            this.updateQuantity(id, item.quantity + 1)
          }
        })
      })
  
      document.querySelectorAll(".form-group--number input").forEach((input) => {
        input.addEventListener("change", (e) => {
          const id = Number.parseInt(e.target.getAttribute("data-id"))
          const quantity = Number.parseInt(e.target.value)
          if (!isNaN(quantity) && quantity > 0) {
            this.updateQuantity(id, quantity)
          } else {
            e.target.value = 1
            this.updateQuantity(id, 1)
          }
        })
      })
  
      // Remove buttons
      document.querySelectorAll(".ps-remove").forEach((button) => {
        button.addEventListener("click", (e) => {
          const id = Number.parseInt(e.target.getAttribute("data-id"))
          this.removeFromCart(id)
        })
      })
    }
  
    // Initialize product detail page
    initProductDetailPage() {
      // Get product ID from URL
      const urlParams = new URLSearchParams(window.location.search)
      const productId = Number.parseInt(urlParams.get("id"))
  
      if (!productId) return
  
      // Find product
      const product = products.find((p) => p.id === productId)
      if (!product) return
  
      // Update page content
      document.querySelector(".ps-hero h3").textContent = product.name
      document.querySelector(".ps-product__info h1").textContent = product.name
  
      // Update price
      const priceElement = document.querySelector(".ps-product__price")
      if (priceElement) {
        if (product.originalPrice) {
          priceElement.innerHTML = `<span>£</span> ${product.price} <del><span>£</span> ${product.originalPrice}</del>`
        } else {
          priceElement.innerHTML = `<span>£</span> ${product.price}`
        }
      }
  
      // Update description
      const descElement = document.querySelector("#tab_01 p:first-child")
      if (descElement && product.description) {
        descElement.textContent = product.description
      }
  
      // Update images if they exist
      const mainImage = document.querySelector(".ps-product__image .item:first-child img")
      if (mainImage) {
        mainImage.src = product.image
  
        // Also update the link
        const mainImageLink = mainImage.closest("a")
        if (mainImageLink) {
          mainImageLink.href = product.image
        }
      }
  
      // Update thumbnail
      const thumbnail = document.querySelector(".ps-product__variants .item:first-child img")
      if (thumbnail) {
        thumbnail.src = product.image
      }
    }
  }
  
  // Initialize when DOM is ready
  document.addEventListener("DOMContentLoaded", () => {
    // Initialize cart manager
    window.cartManager = new CartManager()
  
    // Handle product grid links
    document.querySelectorAll(".ps-product__overlay").forEach((link) => {
      link.addEventListener("click", (e) => {
        // Find the product
        const productElement = e.target.closest(".ps-product--fashion")
        if (!productElement) return
  
        const productImage = productElement.querySelector(".ps-product__thumbnail img")
        if (!productImage) return
  
        const productSrc = productImage.getAttribute("src")
        const product = products.find((p) => p.image === productSrc)
  
        if (product) {
          // Update the href to include the product ID
          link.href = `product-detail.html?id=${product.id}`
        }
      })
    })
  })
  