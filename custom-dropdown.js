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
    const arrow = this.input.parentElement.querySelector('.dropdown-arrow');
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

export default CustomDropdown;
