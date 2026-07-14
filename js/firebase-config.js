import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getFirestore, collection, onSnapshot, query, orderBy, where, limit } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB_-QM-ptJfHobereqGusQrmTtRh93fbAI",
  authDomain: "muzwalla-b5f98.firebaseapp.com",
  projectId: "muzwalla-b5f98",
  storageBucket: "muzwalla-b5f98.firebasestorage.app",
  messagingSenderId: "401080950737",
  appId: "1:401080950737:web:cc82a1b317dedf54c48af0",
  measurementId: "G-5KYPLJ420H"
};

// Initialize Firebase
let app;
let db;

try {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
} catch (e) {
    console.error("Firebase initialization failed. Please add your credentials.", e);
}

// --- LATEST OFFERS REAL-TIME LISTENER ---
const loadOffers = () => {
    const container = document.getElementById('offers-container');
    if (!container || !db) return;

    try {
        const postsRef = collection(db, 'posts');
        // Fetch latest 20 posts and filter in JS to avoid requiring a manual Firestore Composite Index
        const q = query(
            postsRef,
            orderBy("createdAt", "desc"),
            limit(20)
        );

        onSnapshot(q, (snapshot) => {
            let html = '';
            let displayedCount = 0;
            
            snapshot.forEach((doc) => {
                const post = doc.data();
                
                // Client-side filter for published posts and scheduled dates
                if (!post.published) return;
                
                if (post.scheduleDate) {
                    const sDate = new Date(post.scheduleDate);
                    if (sDate > new Date()) return; // Post is scheduled for the future
                }
                
                if (displayedCount >= 6) return;
                displayedCount++;
                
                // Determine badge class
                let badgeClass = 'bg-cyan'; // default
                if (post.category === 'Offer') badgeClass = 'bg-gold';
                else if (post.category === 'Event') badgeClass = 'bg-ember';
                else if (post.category === 'Announcement') badgeClass = 'bg-gold';

                // Format date (assuming createdAt is a Firestore Timestamp)
                let dateStr = '';
                if (post.createdAt) {
                    const date = post.createdAt.toDate();
                    dateStr = date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
                }

                html += `
                    <div class="offer-card">
                        <div class="offer-img">
                            <img src="${post.imageURL || 'https://via.placeholder.com/400x300?text=Veloura'}" alt="${post.title}" loading="lazy" style="width:100%; height:100%; object-fit:contain; background-color:#060D1F;">
                            <div class="offer-badges">
                                <span class="offer-badge ${badgeClass}">${post.category}</span>
                                ${post.branch ? `<span class="offer-badge bg-cyan">${post.branch}</span>` : ''}
                            </div>
                        </div>
                        <div class="offer-body">
                            <h3 class="offer-title font-display">${post.title}</h3>
                            <p class="offer-desc">${post.description}</p>
                            <span class="offer-date">${dateStr}</span>
                        </div>
                    </div>
                `;
            });
            
            if (displayedCount === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-lantern" id="empty-lantern"></div>
                        <p>Loading the latest updates... ✦</p>
                    </div>
                `;
                if (window.SVGS) {
                    document.getElementById('empty-lantern').innerHTML = window.SVGS.lantern;
                }
            } else {
                container.innerHTML = html;
            }
        }, (error) => {
            console.error("Error fetching offers:", error);
            // Ignore index error initially as it might require creating an index in Firestore console.
        });
    } catch (e) {
        console.error("Error setting up snapshot:", e);
    }
};

// Start listening when DOM is ready
document.addEventListener('DOMContentLoaded', loadOffers);

// Export db for admin dashboard if needed
export { db };
