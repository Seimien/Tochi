/**
 * CustomDropdown class to create an interactive dropdown for dish selection.
 * Supports alphabetical sorting, toggle on arrow click, and selection.
 */
class CustomDropdown {
  constructor(inputId, dropdownId, dishes = []) {
    this.input = document.getElementById(inputId);
    this.dropdown = document.getElementById(dropdownId);
    this.dishes = dishes;
    this.filteredDishes = [...dishes];
    this.isOpen = false;

    this.init();
  }

  init() {
    this.renderDropdown();
    this.attachEvents();
  }

  renderDropdown() {
    // Clear existing items
    this.dropdown.innerHTML = '';

    // Sort dishes alphabetically
    this.filteredDishes.sort((a, b) => a.localeCompare(b));

    // Create list items
    this.filteredDishes.forEach(dish => {
      const item = document.createElement('div');
      item.className = 'dropdown-item';
      item.textContent = dish;
      item.tabIndex = 0;
      item.addEventListener('click', () => {
        this.selectDish(dish);
      });
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.selectDish(dish);
        }
      });
      this.dropdown.appendChild(item);
    });
  }

  attachEvents() {
    // Toggle dropdown on input arrow click
    const arrow = this.input.parentElement.querySelector('.dropdown-icon');
    if (arrow) {
      arrow.addEventListener('click', (e) => {
        e.stopPropagation();
        this.toggleDropdown();
      });
    }

    // Filter dishes on input
    this.input.addEventListener('input', () => {
      const val = this.input.value.toLowerCase();
      this.filteredDishes = this.dishes.filter(dish => dish.toLowerCase().includes(val));
      this.renderDropdown();
      this.openDropdown();
    });

    // Close dropdown on outside click
    document.addEventListener('click', () => {
      this.closeDropdown();
    });

    // Keyboard navigation
    this.input.addEventListener('keydown', (e) => {
      const items = Array.from(this.dropdown.querySelectorAll('.dropdown-item'));
      const focusedIndex = items.findIndex(item => item === document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!this.isOpen) {
          this.openDropdown();
        } else {
          const nextIndex = (focusedIndex + 1) % items.length;
          items[nextIndex].focus();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (this.isOpen) {
          const prevIndex = (focusedIndex - 1 + items.length) % items.length;
          items[prevIndex].focus();
        }
      } else if (e.key === 'Escape') {
        this.closeDropdown();
        this.input.focus();
      }
    });
  }

  selectDish(dish) {
    this.input.value = dish;
    this.closeDropdown();
    this.input.focus();
  }

  toggleDropdown() {
    if (this.isOpen) {
      this.closeDropdown();
    } else {
      this.openDropdown();
    }
  }

  openDropdown() {
    this.dropdown.style.display = 'block';
    this.isOpen = true;
  }

  closeDropdown() {
    this.dropdown.style.display = 'none';
    this.isOpen = false;
  }

  addDish(dish) {
    if (!this.dishes.includes(dish)) {
      this.dishes.push(dish);
      this.filteredDishes = [...this.dishes];
      this.renderDropdown();
    }
  }
}

// Application state
let orderHistory = [];
let customers = new Set();

// DOM elements
const splashScreen = document.getElementById('splashScreen');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notification-text');
const navButtons = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');
const orderForm = document.getElementById('orderForm');
const dishNameInput = document.getElementById('dishName');
const quantityInput = document.getElementById('quantity');
const unitPriceInput = document.getElementById('unitPrice');
const addDishBtn = document.getElementById('addDishBtn');
const addedDishes = document.getElementById('addedDishes');
const addedDishesTable = document.getElementById('addedDishesTable').querySelector('tbody');
const orderTotal = document.getElementById('orderTotal');
const historyTable = document.getElementById('historyTable').querySelector('tbody');
const historyEmpty = document.getElementById('historyEmpty');
const summaryContent = document.getElementById('summaryContent');
const refreshSummaryBtn = document.getElementById('refreshSummary');
const summaryEmpty = document.getElementById('summaryEmpty');


// Load data from localStorage
function loadData() {
    // Load order history
    const savedHistory = localStorage.getItem('orderHistory');
    if (savedHistory) {
        orderHistory = JSON.parse(savedHistory);
    }

    // Load customers
    const savedCustomers = localStorage.getItem('customers');
    if (savedCustomers) {
        customers = new Set(JSON.parse(savedCustomers));
    }

    // Update displays
    updateHistoryDisplay();
    updateSummaryDisplay();
}

document.addEventListener('DOMContentLoaded', function() {
    // Simulate loading time for splash screen
    setTimeout(function() {
        splashScreen.style.opacity = '0';
        setTimeout(function() {
            splashScreen.classList.add('hidden');
            if (typeof loadData === 'function') {
                loadData();
            } else {
                console.error('loadData function is not defined');
            }
        }, 500);
    }, 1500);

    // Navigation
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetPage = this.getAttribute('data-page');
            showPage(targetPage);
            // Update active nav button
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Order form submission
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        addOrder();
    });

    // Add dish item
    addDishBtn.addEventListener('click', addDishToTable);

    // Dropdown icon click to focus input
    const dropdownIcon = document.querySelector('.dropdown-icon');
    if (dropdownIcon) {
        dropdownIcon.addEventListener('click', () => {
            dishNameInput.focus();
        });
    }

    // Input with dropdown click to focus input
    const inputWithDropdown = document.querySelector('.input-with-dropdown');
    if (inputWithDropdown) {
        inputWithDropdown.addEventListener('click', () => {
            dishNameInput.focus();
        });
    }

    // Remove dish item (event delegation)
    addedDishesTable.addEventListener('click', function(e) {
        if (e.target.classList.contains('removeDish')) {
            removeDishFromTable(e.target);
        }
    });

    // Refresh summary data
    refreshSummaryBtn.addEventListener('click', function() {
        updateSummaryDisplay();
    });

    // Add Dish to Dropdown Modal Elements
    const addDishToDropdownBtn = document.getElementById('addDishToDropdownBtn');
    const addDishDropdownModal = document.getElementById('addDishDropdownModal');
    const addDishDropdownClose = document.getElementById('addDishDropdownClose');
    const addDishDropdownForm = document.getElementById('addDishDropdownForm');
    const newDishNameInput = document.getElementById('newDishNameInput');
    const addDishDropdownError = document.getElementById('addDishDropdownError');

    // Show Add Dish to Dropdown Modal
    addDishToDropdownBtn.addEventListener('click', function() {
        addDishDropdownModal.style.display = 'block';
        newDishNameInput.value = '';
        addDishDropdownError.style.display = 'none';
    });

    // Close Add Dish to Dropdown Modal
    addDishDropdownClose.addEventListener('click', () => {
        addDishDropdownModal.style.display = 'none';
        addDishDropdownError.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target === addDishDropdownModal) {
            addDishDropdownModal.style.display = 'none';
            addDishDropdownError.style.display = 'none';
        }
    });

    // Handle Add Dish to Dropdown Form Submission
    addDishDropdownForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newDishName = newDishNameInput.value.trim();
        if (!newDishName) {
            addDishDropdownError.textContent = 'Dish name cannot be empty.';
            addDishDropdownError.style.display = 'block';
            return;
        }
        // Add dish to datalist
        addToDishList(newDishName);
        addDishDropdownModal.style.display = 'none';
        addDishDropdownError.style.display = 'none';
        showNotification(`Dish "${newDishName}" added to dropdown.`);
    });

    // Initialize the custom dropdown
    const dishDropdown = new CustomDropdown('dishName', 'dishDropdown', ['Pizza', 'Burger', 'Pasta', 'Salad', 'Chicken', 'Rice']);

    // Modal close event
    const modal = document.getElementById('orderModal');
    const closeBtn = modal.querySelector('.close');

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });


});

// Show a specific page
function showPage(pageId) {
    pages.forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

// Add dish to table
function addDishToTable() {
    let dishName = dishNameInput.value.trim();
    dishName = dishName.charAt(0).toUpperCase() + dishName.slice(1).toLowerCase();
    const quantity = parseInt(quantityInput.value);
    const unitPrice = parseFloat(unitPriceInput.value);

    if (!dishName || quantity <= 0 || isNaN(unitPrice) || unitPrice <= 0) {
        showNotification('Please fill all required fields correctly', 'error');
        return;
    }

    const total = quantity * unitPrice;

    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${dishName}</td>
        <td>${quantity}</td>
        <td>$${unitPrice.toFixed(2)}</td>
        <td>$${total.toFixed(2)}</td>
        <td><button type="button" class="btn btn-danger removeDish"><i class="fas fa-trash"></i></button></td>
    `;
    addedDishesTable.appendChild(row);

    // Add to dish list if not already present
    addToDishList(dishName);

    // Show the added dishes section
    addedDishes.style.display = 'block';
    addedDishes.scrollIntoView({ behavior: 'smooth' });

    // Clear inputs
    dishNameInput.value = '';
    quantityInput.value = '1';
    unitPriceInput.value = '';

    // Update total
    updateOrderTotal();
}

// Remove dish from table
function removeDishFromTable(button) {
    const row = button.closest('tr');
    addedDishesTable.removeChild(row);

    // Hide if no dishes
    if (addedDishesTable.children.length === 0) {
        addedDishes.style.display = 'none';
    }

    // Update total
    updateOrderTotal();
}

// Update order total
function updateOrderTotal() {
    let total = 0;
    const rows = addedDishesTable.querySelectorAll('tr');
    rows.forEach(row => {
        const totalCell = row.cells[3].textContent;
        total += parseFloat(totalCell.replace('$', ''));
    });
    orderTotal.textContent = total.toFixed(2);
}

function addOrder() {
    // Collect all dish items from the table
    let items = [];
    const rows = addedDishesTable.querySelectorAll('tr');
    for (const row of rows) {
        const cells = row.querySelectorAll('td');
        const dishName = cells[0].textContent.trim();
        const quantity = parseInt(cells[1].textContent);
        const unitPrice = parseFloat(cells[2].textContent.replace('$', ''));
        const total = parseFloat(cells[3].textContent.replace('$', ''));
        items.push({
            dishName,
            quantity,
            unitPrice,
            total
        });
    }

    // If no dishes added in table, check if single dish input is filled
    if (items.length === 0) {
        const dishNameInputVal = dishNameInput.value.trim();
        const quantityInputVal = parseInt(quantityInput.value);
        const unitPriceInputVal = parseFloat(unitPriceInput.value);

        if (dishNameInputVal && quantityInputVal > 0 && unitPriceInputVal > 0) {
            items.push({
                dishName: dishNameInputVal,
                quantity: quantityInputVal,
                unitPrice: unitPriceInputVal,
                total: quantityInputVal * unitPriceInputVal
            });
        } else {
            showNotification('Add at least one dish', 'error');
            return;
        }
    }

    const order = {
        id: Date.now(),
        items,
        timestamp: new Date().toISOString()
    };
    orderHistory.push(order);
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));
    updateHistoryDisplay();
    updateSummaryDisplay();
    // Reset form: clear table and hide section
    addedDishesTable.innerHTML = '';
    addedDishes.style.display = 'none';
    orderTotal.textContent = '0.00';
    dishNameInput.value = '';
    quantityInput.value = '1';
    unitPriceInput.value = '';
    showNotification('Order added successfully!');
}





function generateOrderId(order) {
    const totalQty = order.items.reduce((sum, item) => sum + item.quantity, 0);
    if (order.items.length === 1) {
        const dishName = order.items[0].dishName;
        const firstLetter = dishName.charAt(0).toUpperCase();
        const lastLetter = dishName.charAt(dishName.length - 1).toUpperCase();
        return `${firstLetter}${lastLetter}${totalQty}`;
    } else {
        return totalQty.toString();
    }
}

// Show order details in modal
function showOrderDetails(order) {
    const modal = document.getElementById('orderModal');
    const orderDetailsDiv = document.getElementById('orderDetails');
    orderDetailsDiv.innerHTML = '';

    const orderDate = new Date(order.timestamp);
    const dateStr = orderDate.toLocaleDateString();
    const timeStr = orderDate.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

    const header = document.createElement('p');
    header.textContent = `Order Date: ${dateStr} ${timeStr}`;
    header.style.fontWeight = 'bold';
    header.style.marginBottom = '1rem';
    orderDetailsDiv.appendChild(header);

    const table = document.createElement('table');
    table.style.width = '100%';
    table.style.borderCollapse = 'collapse';

    const thead = document.createElement('thead');
    thead.innerHTML = `
        <tr>
            <th>Dish</th>
            <th>Quantity</th>
            <th>Unit Price</th>
            <th>Total</th>
        </tr>
    `;
    table.appendChild(thead);

    const tbody = document.createElement('tbody');
    order.items.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${item.dishName}</td>
            <td>${item.quantity}</td>
            <td>RWF ${item.unitPrice.toFixed(2)}</td>
            <td>RWF ${item.total.toFixed(2)}</td>
        `;
        tbody.appendChild(tr);
    });
    table.appendChild(tbody);

    orderDetailsDiv.appendChild(table);

    modal.style.display = 'block';
}

// Close modal
function closeModal() {
    const modal = document.getElementById('orderModal');
    modal.style.display = 'none';
}

// Update history display with filters
function updateHistoryDisplay() {
    const dateFilter = document.getElementById('dateFilter').value;

    // Filter orders
    let filteredOrders = [...orderHistory];

    // Apply date filter
    if (dateFilter !== 'all') {
        const now = new Date();
        filteredOrders = filteredOrders.filter(order => {
            const orderDate = new Date(order.timestamp);

            if (dateFilter === 'today') {
                return orderDate.toDateString() === now.toDateString();
            } else if (dateFilter === 'week') {
                const startOfWeek = new Date(now);
                startOfWeek.setDate(now.getDate() - now.getDay());
                startOfWeek.setHours(0, 0, 0, 0);
                return orderDate >= startOfWeek;
            } else if (dateFilter === 'month') {
                return orderDate.getMonth() === now.getMonth() &&
                       orderDate.getFullYear() === now.getFullYear();
            }
            return true;
        });
    }

    // Sort orders by date descending
    filteredOrders.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    // Update table
    historyTable.innerHTML = '';

    if (filteredOrders.length === 0) {
        historyEmpty.style.display = 'block';
        return;
    }

    historyEmpty.style.display = 'none';

    filteredOrders.forEach((order) => {
        const row = document.createElement('tr');
        const orderDate = new Date(order.timestamp);
        const itemsStr = order.items.map(item => item.dishName).join(', ');
        const orderId = generateOrderId(order);

        row.innerHTML = `
            <td>${orderId}</td>
            <td>${orderDate.toLocaleDateString()}</td>
            <td>${itemsStr}</td>
            <td>
                <button class="btn btn-outline btn-sm" data-order-id="${order.id}">View Details</button>
            </td>
        `;
        historyTable.appendChild(row);
    });

    // Add event listeners for view details buttons
    const detailButtons = historyTable.querySelectorAll('button[data-order-id]');
    detailButtons.forEach(button => {
        button.addEventListener('click', () => {
            const orderId = parseInt(button.getAttribute('data-order-id'));
            const order = orderHistory.find(o => o.id === orderId);
            if (order) {
                showOrderDetails(order);
            }
        });
    });
}


function formatCurrency(value) {
    if (value >= 1000000) {
        let millions = value / 1000000;
        let rounded = millions.toFixed(3);
        // Remove trailing zeros
        rounded = rounded.replace(/\.?0+$/, '');
        return `${rounded}M`;
    } else {
        return value.toLocaleString();
    }
}

// Update summary display
function updateSummaryDisplay() {
    const dateFilter = document.getElementById('summaryDateFilter').value;

    // Filter orders based on date range
    let filteredOrders = [...orderHistory];

    if (dateFilter !== 'all') {
        const now = new Date();
        filteredOrders = filteredOrders.filter(order => {
            const orderDate = new Date(order.timestamp);

            if (dateFilter === 'today') {
                return orderDate.toDateString() === now.toDateString();
            } else if (dateFilter === 'week') {
                const startOfWeek = new Date(now);
                startOfWeek.setDate(now.getDate() - now.getDay());
                startOfWeek.setHours(0, 0, 0, 0);
                return orderDate >= startOfWeek;
            } else if (dateFilter === 'month') {
                return orderDate.getMonth() === now.getMonth() &&
                    orderDate.getFullYear() === now.getFullYear();
            }
            return true;
        });
    }

    // Calculate statistics
    const totalDishes = filteredOrders.reduce((sum, order) => sum + order.items.reduce((s, item) => s + item.quantity, 0), 0);
    const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.items.reduce((s, item) => s + item.total, 0), 0);
    const totalOrders = filteredOrders.length;

    // Update statistics
    document.getElementById('totalDishes').textContent = totalDishes;
    document.getElementById('totalRevenue').textContent = `RWF ${formatCurrency(totalRevenue)}`;
    document.getElementById('totalOrders').textContent = totalOrders;

    // Calculate top dishes
    const dishMap = {};
    filteredOrders.forEach(order => {
        order.items.forEach(item => {
            if (dishMap[item.dishName]) {
                dishMap[item.dishName].quantity += item.quantity;
                dishMap[item.dishName].revenue += item.total;
            } else {
                dishMap[item.dishName] = {
                    quantity: item.quantity,
                    revenue: item.total
                };
            }
        });
    });

    // Convert to array and sort by revenue
    const topDishes = Object.entries(dishMap)
        .map(([name, data]) => ({ name, ...data }))
        .sort((a, b) => b.revenue - a.revenue)
        .slice(0, 2); // Only top 2 dishes

    // Update top dishes table
    const topDishesTable = document.getElementById('topDishesTable').querySelector('tbody');
    topDishesTable.innerHTML = '';

    if (topDishes.length === 0) {
        summaryEmpty.style.display = 'block';
        return;
    }

    summaryEmpty.style.display = 'none';

    topDishes.forEach(dish => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${dish.name}</td>
            <td>${dish.quantity}</td>
            <td>RWF ${dish.revenue.toFixed(2)}</td>
        `;
        topDishesTable.appendChild(row);
    });
}

function showNotification(message, type = 'success') {
    notificationText.textContent = message;

    // Change icon based on type
    const icon = notification.querySelector('.notification-icon');
    if (type === 'error') {
        icon.className = 'fas fa-exclamation-circle notification-icon';
        notification.style.borderLeftColor = 'var(--danger)';
    } else {
        icon.className = 'fas fa-check-circle notification-icon';
        notification.style.borderLeftColor = 'var(--primary)';
    }

    notification.classList.add('show');

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}





// Add dish to datalist
function addToDishList(dishName) {
    const datalist = document.getElementById('dishList');
    const options = datalist.querySelectorAll('option');
    const exists = Array.from(options).some(option => option.value.toLowerCase() === dishName.toLowerCase());
    if (!exists) {
        const option = document.createElement('option');
        option.value = dishName;
        datalist.appendChild(option);
    }
}


