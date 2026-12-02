// Application state
let devotionals = [];
let currentDayIndex = 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  loadDevotionals();
  setupServiceWorker();
  setupTheme();
  setupEventListeners();
  renderDevotionals();
});

// Setup Service Worker
function setupServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log('Service Worker registered'))
      .catch(err => console.log('Service Worker registration failed:', err));
  }
}

// Theme management
function setupTheme() {
  const isDark = localStorage.getItem('theme') === 'dark';
  if (isDark) {
    document.body.classList.add('dark-mode');
  }
}

function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Load chapter content from the API, falling back to the local JSON file
function loadDevotionals() {
  fetch('http://localhost:5000/api/devotionals')
    .then(res => {
      if (!res.ok) {
        throw new Error(`Devotional API request failed with status ${res.status}`);
      }
      return res.json();
    })
    .catch(err => {
      console.error('Error loading devotionals from API:', err);
      return fetch('devotionals.json').then(res => {
        if (!res.ok) {
          throw new Error(`Local chapter data request failed with status ${res.status}`);
        }
        return res.json();
      });
    })
    .then(data => {
      devotionals = data;
      devotionals.sort((a, b) => a.day - b.day);
      renderDevotionals();
    })
    .catch(err => {
      console.error('Error loading chapter data:', err);
      devotionals = [];
      renderDevotionals();
    });
}

// Save is handled by API, no need for localStorage
function saveDevotionals() {
  // No longer needed - API handles saving
}

// Update the day selector dropdown
function updateDaySelect() {
  const select = document.getElementById('daySelect');
  if (!select) return;
  select.innerHTML = '';
  devotionals.forEach((dev, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = `Day ${dev.day}`;
    select.appendChild(option);
  });
  if (devotionals.length > 0) {
    select.value = currentDayIndex;
  }
}

// Render all devotionals as infinite scroll screens
function renderDevotionals() {
  const scrollContainer = document.getElementById('scrollContainer');
  scrollContainer.innerHTML = '';
  
  if (devotionals.length === 0) {
    scrollContainer.innerHTML = `
      <div class="devotional-screen">
        <div class="bg-white dark:bg-gray-900 rounded-lg shadow-2xl p-8 max-w-lg mx-4 backdrop-blur-sm bg-opacity-95 text-center">
          <h2 class="text-3xl font-bold text-blue-900 dark:text-blue-300 mb-4">No devotionals yet</h2>
          <p class="text-gray-600 dark:text-gray-400">Click the + button to add your first devotional</p>
        </div>
      </div>
    `;
    return;
  }

  devotionals.forEach((devotional, index) => {
    // Screen 1: Day number
    const dayScreen = document.createElement('div');
    dayScreen.className = 'devotional-screen devotional-card';
    dayScreen.innerHTML = `
      <div class="max-w-2xl mx-auto px-6 py-12 text-center">
        <p class="text-5xl md:text-6xl font-bold text-blue-600 dark:text-blue-400">Day ${devotional.day}</p>
      </div>
    `;
    scrollContainer.appendChild(dayScreen);

    // Screen 2: Title
    const titleScreen = document.createElement('div');
    titleScreen.className = 'devotional-screen devotional-card';
    titleScreen.innerHTML = `
      <div class="max-w-2xl mx-auto px-6 py-12 text-center">
        <h2 class="text-3xl md:text-4xl font-bold leading-relaxed text-blue-900 dark:text-blue-300">
          ${devotional.title}
        </h2>
      </div>
    `;
    scrollContainer.appendChild(titleScreen);

    // Screen 3: Quote
    const quoteScreen = document.createElement('div');
    quoteScreen.className = 'devotional-screen devotional-card';
    quoteScreen.innerHTML = `
      <div class="max-w-2xl mx-auto px-6 py-12 text-center">
        <blockquote class="text-xl md:text-2xl italic text-red-600 dark:text-red-400 leading-relaxed">
          "${devotional.quote}"
        </blockquote>
      </div>
    `;
    scrollContainer.appendChild(quoteScreen);

    // Screens 4+: Content paragraphs
    const paragraphs = devotional.content.split('\n').filter(p => p.trim());
    paragraphs.forEach(paragraph => {
      const contentScreen = document.createElement('div');
      contentScreen.className = 'devotional-screen devotional-card';
      contentScreen.innerHTML = `
        <div class="max-w-2xl mx-auto px-6 py-12">
          <div class="text-center">
            <p class="text-lg md:text-2xl leading-relaxed text-gray-700 dark:text-gray-300">
              ${paragraph}
            </p>
          </div>
        </div>
      `;
      scrollContainer.appendChild(contentScreen);
    });
  });
}

// Event listeners setup
function setupEventListeners() {
  // Modal
  const modal = document.getElementById('modal');
  document.querySelector('.close').addEventListener('click', closeModal);
  document.querySelector('.btn-cancel').addEventListener('click', closeModal);
  document.getElementById('devotionalForm').addEventListener('submit', saveDevotional);

  document.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}

// Navigation
function previousDay() {
  if (currentDayIndex > 0) {
    currentDayIndex--;
    renderDevotionals();
  }
}

function nextDay() {
  if (currentDayIndex < devotionals.length - 1) {
    currentDayIndex++;
    renderDevotionals();
  }
}

function jumpToDay(e) {
  currentDayIndex = parseInt(e.target.value);
  renderDevotionals();
}

// Modal management
function openAddModal() {
  document.getElementById('modalTitle').textContent = 'Add Devotional';
  document.getElementById('devotionalForm').reset();
  document.getElementById('dayInput').value = devotionals.length > 0 ? Math.max(...devotionals.map(d => d.day)) + 1 : 1;
  document.getElementById('modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('modal').classList.add('hidden');
}

function saveDevotional(e) {
  e.preventDefault();
  
  const day = parseInt(document.getElementById('dayInput').value);
  const title = document.getElementById('titleInput').value;
  const quote = document.getElementById('quoteInput').value;
  const content = document.getElementById('contentInput').value;

  const existingIndex = devotionals.findIndex(d => d.day === day);
  
  const newDev = { day, title, quote, content };
  
  if (existingIndex !== -1) {
    devotionals[existingIndex] = newDev;
    showToast('Devotional updated!');
  } else {
    devotionals.push(newDev);
    devotionals.sort((a, b) => a.day - b.day);
    showToast('Devotional added!');
  }

  saveDevotionals();
  renderDevotionals();
  closeModal();
}

// Toast notification
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 2000);
}

// Handle online/offline
window.addEventListener('online', () => {
  console.log('Back online');
  showToast('Back online!');
});

window.addEventListener('offline', () => {
  console.log('Went offline');
  showToast('You are offline (data saved locally)');
});
