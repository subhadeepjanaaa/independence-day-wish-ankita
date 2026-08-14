/* -------------------------------------------------------------
   SUBHADEEP ADMIN DASHBOARD LOGIC (FIREBASE)
   Reads Mistu's submitted wishes from Firestore
   PIN: 15082026 (Independence date & year: 15/08/2026)
   ------------------------------------------------------------- */

// --- FIREBASE CONFIGURATION ---
const firebaseConfig = {
  apiKey: "AIzaSyBdaDnEceHaIWtwHbI711Euby6ew1mgSrU",
  authDomain: "mistu-special-wish.firebaseapp.com",
  projectId: "mistu-special-wish",
  storageBucket: "mistu-special-wish.firebasestorage.app",
  messagingSenderId: "398921833263",
  appId: "1:398921833263:web:c0f47bbaa6f090a9cddfda"
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
const db = firebase.firestore();
// ------------------------------

document.addEventListener('DOMContentLoaded', () => {
  const pinInput = document.getElementById('pin-input');
  const pinBtn = document.getElementById('pin-btn');
  const pinScreen = document.getElementById('pin-screen');
  const dashboardContent = document.getElementById('dashboard-content');
  const wishesListContainer = document.getElementById('wishes-list');

  // Admin PIN: 15082026 (15/08/2026)
  function unlockAdmin() {
    const pin = pinInput.value.trim();
    if (pin === '15082026' || pin === '150826' || pin === '1508' || pin === '2026') {
      pinScreen.style.display = 'none';
      dashboardContent.classList.add('active');
      initFirebaseListener();
    } else {
      alert('Incorrect PIN! Enter the independence date & year: 15082026');
    }
  }

  if (pinBtn) pinBtn.addEventListener('click', unlockAdmin);
  if (pinInput) {
    pinInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') unlockAdmin();
    });
  }

  function initFirebaseListener() {
    // Listen for real-time changes
    db.collection('wishes').doc('mistu_wish').onSnapshot((doc) => {
      if (!doc.exists) {
        wishesListContainer.innerHTML = `
          <div style="text-align:center; padding: 50px 20px; color: #d1b3c4; background: var(--glass-bg); border-radius: 24px; border: 1px solid var(--glass-border);">
            <p style="font-size: 1.3rem; color: var(--accent-gold);">💌 No Active Wishes</p>
            <p style="margin-top: 10px; font-size: 0.98rem; color: var(--text-muted);">
              Mistu has cleared or not submitted her wishlist yet. When she writes her wishes on the main site, they will appear here live!
            </p>
          </div>
        `;
        return;
      }

      const data = doc.data();
      
      // Check if all fields are empty
      if (!data.gift && !data.location && !data.food) {
        wishesListContainer.innerHTML = `
          <div style="text-align:center; padding: 50px 20px; color: #d1b3c4; background: var(--glass-bg); border-radius: 24px; border: 1px solid var(--glass-border);">
            <p style="font-size: 1.3rem; color: var(--accent-gold);">🗑️ Wishlist Cleared by Mistu</p>
            <p style="margin-top: 10px; font-size: 0.98rem; color: var(--text-muted);">
              All wish input fields were cleared and submitted.
            </p>
          </div>
        `;
        return;
      }

      const giftText = data.gift ? escapeHtml(data.gift) : `<em style="color: rgba(209,179,196,0.5);">Cleared / Removed by Mistu</em>`;
      const locationText = data.location ? escapeHtml(data.location) : `<em style="color: rgba(209,179,196,0.5);">Cleared / Removed by Mistu</em>`;
      const foodText = data.food ? escapeHtml(data.food) : `<em style="color: rgba(209,179,196,0.5);">Cleared / Removed by Mistu</em>`;

      const statusGift = data.status_gift || false;
      const statusLocation = data.status_location || false;
      const statusFood = data.status_food || false;

      wishesListContainer.innerHTML = `
        <div class="wishes-card">
          <div style="margin-bottom: 25px; font-size: 0.92rem; color: var(--accent-gold); display: flex; justify-content: space-between; align-items: center;">
            <span>📅 Last Updated: ${data.timestamp || 'Recently'}</span>
            <button onclick="clearAllAdminWishes()" style="background: rgba(255,117,140,0.15); color: #ff758c; border: 1px solid #ff758c; padding: 6px 14px; border-radius: 20px; font-size: 0.8rem; cursor: pointer;">Clear Admin List 🗑️</button>
          </div>

          <!-- Wish 1: Gift -->
          <div class="wish-item-row">
            <div class="wish-icon">🎁</div>
            <div class="wish-details">
              <div class="wish-label">Desired Gift</div>
              <div class="wish-value">${giftText}</div>
              ${data.gift ? `
                <span class="wish-status-badge ${statusGift ? 'status-granted' : 'status-pending'}" onclick="toggleStatus('status_gift', ${statusGift})">
                  ${statusGift ? '✅ Gift Purchased / Granted' : '⏳ Pending Purchase'}
                </span>
              ` : ''}
            </div>
          </div>

          <!-- Wish 2: Location / Date -->
          <div class="wish-item-row">
            <div class="wish-icon">🏖️</div>
            <div class="wish-details">
              <div class="wish-label">Desired Date / Travel Location</div>
              <div class="wish-value">${locationText}</div>
              ${data.location ? `
                <span class="wish-status-badge ${statusLocation ? 'status-granted' : 'status-pending'}" onclick="toggleStatus('status_location', ${statusLocation})">
                  ${statusLocation ? '✅ Date Booked / Granted' : '⏳ Pending Planning'}
                </span>
              ` : ''}
            </div>
          </div>

          <!-- Wish 3: Food Craving -->
          <div class="wish-item-row">
            <div class="wish-icon">🍕</div>
            <div class="wish-details">
              <div class="wish-label">Favorite Food Craving</div>
              <div class="wish-value">${foodText}</div>
              ${data.food ? `
                <span class="wish-status-badge ${statusFood ? 'status-granted' : 'status-pending'}" onclick="toggleStatus('status_food', ${statusFood})">
                  ${statusFood ? '✅ Treat Reserved / Granted' : '⏳ Pending Treat'}
                </span>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    });
  }

  window.toggleStatus = function(field, currentValue) {
    db.collection('wishes').doc('mistu_wish').update({
      [field]: !currentValue
    });
  };

  window.clearAllAdminWishes = function() {
    if (confirm('Are you sure you want to completely clear Mistu\'s wishlist from the database?')) {
      db.collection('wishes').doc('mistu_wish').delete();
    }
  };

  function escapeHtml(str) {
    if (!str) return "";
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
});
