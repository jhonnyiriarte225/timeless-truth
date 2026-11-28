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
    document.getElementById('themeBtn').textContent = '☀️';
  }
}

function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  document.getElementById('themeBtn').textContent = isDark ? '☀️' : '🌙';
}

// Load devotionals from localStorage
function loadDevotionals() {
  const saved = localStorage.getItem('devotionals');
  if (saved) {
    devotionals = JSON.parse(saved);
    devotionals.sort((a, b) => a.day - b.day);
  } else {
    // Default sample devotional
    devotionals = [
      {
        day: 4,
        title: "The Father Who Welcomed His Wandering Son",
        quote: "God's grace does not merely forgive the sinner who returns; it restores the sinner who comes home. — Luke 15:11–24 (NKJV)",
        content: "The story of the prodigal son is not only about a young man who wandered away—it is about a Father whose love was greater than the son's failure. The far country reveals the emptiness of sin, but the Father's house reveals the richness of grace.\n\nJesus tells this parable to Pharisees and tax collectors who grumbled that He \"receives sinners and eats with them\" (Luke 15:1-2). It is the third of three parables—the lost sheep, the lost coin, the lost son—each answering that charge with the same truth: heaven rejoices when the lost are found.\n\n1. THE REBELLION THAT BROKE THE HEART OF THE FATHER\n\n\"Father, give me the portion of goods that falls to me... And not many days after, the younger son gathered all together, journeyed to a far country, and there wasted his possessions with prodigal living.\" — Luke 15:12–13"
      }
    ];
    saveDevotionals();
  }
  updateDaySelect();
}

// Save devotionals to localStorage
function saveDevotionals() {
  localStorage.setItem('devotionals', JSON.stringify(devotionals));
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
    const screen = document.createElement('div');
    screen.className = 'devotional-screen devotional-card';
    screen.innerHTML = `
      <div class="max-w-lg mx-4 w-full">
        <div class="bg-white dark:bg-gray-900 rounded-lg shadow-2xl p-8 backdrop-blur-sm bg-opacity-95">
          <div class="text-center mb-6">
            <span class="text-sm font-bold text-blue-600 dark:text-blue-400">Day ${devotional.day}</span>
            <h2 class="text-2xl md:text-3xl font-bold text-blue-900 dark:text-blue-300 mt-2">${devotional.title}</h2>
          </div>
          
          <blockquote class="text-red-600 dark:text-red-400 italic border-l-4 border-blue-600 pl-4 my-6 text-base leading-relaxed">
            "${devotional.quote}"
          </blockquote>
          
          <div class="text-gray-700 dark:text-gray-300 leading-relaxed space-y-4 max-h-64 overflow-y-auto">
            ${devotional.content.split('\n').map(p => p.trim() ? `<p class="text-justify">${p}</p>` : '').join('')}
          </div>
          
          <div class="mt-6 text-center text-xs text-gray-500 dark:text-gray-400">
            Scroll down for next devotional
          </div>
        </div>
      </div>
    `;
    scrollContainer.appendChild(screen);
  });
}

// Event listeners setup
function setupEventListeners() {
  document.getElementById('themeBtn').addEventListener('click', toggleTheme);
  document.getElementById('addBtn').addEventListener('click', openAddModal);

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
