// admin.js - Admin Dashboard Logic

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, doc, updateDoc, deleteDoc, onSnapshot, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
// Storage removed to avoid premium requirements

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

let app, auth, db;

try {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    // Storage disabled
} catch (e) {
    console.error("Firebase init failed in admin.", e);
}

document.addEventListener('DOMContentLoaded', () => {
    
    // --- UI ELEMENTS ---
    const loginSection = document.getElementById('login-section');
    const dashboardWrapper = document.getElementById('dashboard-wrapper');
    const loginForm = document.getElementById('login-form');
    const loginError = document.getElementById('login-error');
    const loginBtnText = document.querySelector('#login-btn .btn-text');
    const loginBtnSpinner = document.querySelector('#login-btn .spinner');
    
    const navTabs = document.querySelectorAll('.nav-tab, .mobile-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    // --- AUTH LOGIC ---
    if (auth) {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                // User is signed in
                loginSection.style.display = 'none';
                dashboardWrapper.style.display = 'flex';
                loadDashboardData();
            } else {
                // User is signed out
                loginSection.style.display = 'flex';
                dashboardWrapper.style.display = 'none';
            }
        });

        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            loginError.textContent = '';
            loginBtnText.style.display = 'none';
            loginBtnSpinner.style.display = 'inline-block';
            
            try {
                await signInWithEmailAndPassword(auth, email, password);
                // onAuthStateChanged will handle UI switch
            } catch (error) {
                loginError.textContent = "Invalid email or password.";
                console.error(error);
            } finally {
                loginBtnText.style.display = 'inline-block';
                loginBtnSpinner.style.display = 'none';
            }
        });

        document.getElementById('logout-btn').addEventListener('click', () => {
            signOut(auth);
        });
    }

    // Toggle Password Visibility
    const togglePassword = document.getElementById('toggle-password');
    if (togglePassword) {
        togglePassword.addEventListener('click', () => {
            const pwdInput = document.getElementById('password');
            if (pwdInput.type === 'password') {
                pwdInput.type = 'text';
                togglePassword.textContent = '🙈';
            } else {
                pwdInput.type = 'password';
                togglePassword.textContent = '👁';
            }
        });
    }

    // --- TAB NAVIGATION ---
    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Remove active from all
            navTabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active to clicked and corresponding content
            const targetId = tab.getAttribute('data-target');
            document.querySelectorAll(`[data-target="${targetId}"]`).forEach(t => t.classList.add('active'));
            document.getElementById(targetId).classList.add('active');
        });
    });

    // --- LIVE PREVIEW LOGIC (New Post) ---
    const titleInput = document.getElementById('post-title');
    const descInput = document.getElementById('post-desc');
    const catInput = document.getElementById('post-category');
    const branchInput = document.getElementById('post-branch');
    const imageInput = document.getElementById('post-image');
    
    const prevTitle = document.getElementById('preview-title');
    const prevDesc = document.getElementById('preview-desc');
    const prevCat = document.getElementById('preview-category');
    const prevBranch = document.getElementById('preview-branch');
    const prevImg = document.getElementById('preview-img');

    if (titleInput) {
        const updatePreview = () => {
            prevTitle.textContent = titleInput.value || 'Post Title';
            prevDesc.textContent = descInput.value || 'Post description will appear here...';
            
            const cat = catInput.value;
            prevCat.textContent = cat.toUpperCase();
            prevCat.className = 'offer-badge';
            if (cat === 'Offer') prevCat.classList.add('bg-gold');
            else if (cat === 'Event') prevCat.classList.add('bg-ember');
            else prevCat.classList.add('bg-cyan');

            prevBranch.textContent = branchInput.value.toUpperCase();
        };

        titleInput.addEventListener('input', updatePreview);
        descInput.addEventListener('input', updatePreview);
        catInput.addEventListener('change', updatePreview);
        branchInput.addEventListener('change', updatePreview);

        imageInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                document.getElementById('file-name').textContent = file.name;
                const reader = new FileReader();
                reader.onload = (e) => {
                    prevImg.src = e.target.result;
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // --- SUBMIT NEW POST ---
    const newPostForm = document.getElementById('new-post-form');
    if (newPostForm && db) {
        newPostForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const btn = document.getElementById('submit-post-btn');
            btn.textContent = 'Uploading...';
            btn.disabled = true;

            try {
                let imageURL = '';
                
                // Get Base64 image string from the preview image directly
                // This bypasses Firebase Storage completely!
                if (prevImg.src && prevImg.src.startsWith('data:image')) {
                    imageURL = prevImg.src;
                }

                const scheduleInput = document.getElementById('post-schedule').value;
                const scheduleDate = scheduleInput ? new Date(scheduleInput).toISOString() : null;

                // Add to Firestore
                await addDoc(collection(db, 'posts'), {
                    title: titleInput.value,
                    description: descInput.value,
                    category: catInput.value,
                    branch: branchInput.value,
                    imageURL: imageURL,
                    published: document.getElementById('post-publish').checked,
                    scheduleDate: scheduleDate,
                    createdAt: serverTimestamp()
                });

                alert('Post published successfully!');
                newPostForm.reset();
                prevImg.src = 'https://via.placeholder.com/400x300?text=Preview+Image';
                document.getElementById('file-name').textContent = '';
                // Tab back to dashboard
                document.querySelector('[data-target="tab-dashboard"]').click();
                
            } catch (error) {
                console.error("Error adding post:", error);
                alert("Failed to publish post.");
            } finally {
                btn.textContent = 'Publish Post';
                btn.disabled = false;
            }
        });
    }

    // --- LOAD DASHBOARD DATA ---
    function loadDashboardData() {
        if (!db) return;

        const postsRef = collection(db, 'posts');
        const q = query(postsRef, orderBy('createdAt', 'desc'));

        onSnapshot(q, (snapshot) => {
            let totalPosts = snapshot.size;
            let activeOffers = 0;
            
            const tbodyRecent = document.querySelector('#recent-posts-table tbody');
            const tbodyManage = document.querySelector('#manage-posts-table tbody');
            
            let htmlRecent = '';
            let htmlManage = '';
            
            let count = 0;

            snapshot.forEach((docSnap) => {
                const post = docSnap.data();
                const id = docSnap.id;
                if (post.published) activeOffers++;

                const dateStr = post.createdAt ? post.createdAt.toDate().toLocaleDateString() : 'Just now';
                
                let scheduleHtml = '';
                if (post.scheduleDate) {
                    const sDate = new Date(post.scheduleDate);
                    if (sDate > new Date()) {
                        scheduleHtml = `<br><small style="color:var(--gold-primary)">Scheduled: ${sDate.toLocaleString()}</small>`;
                    }
                }

                const statusHtml = post.published 
                    ? `<span class="status-badge status-active">Visible</span>`
                    : `<span class="status-badge status-draft">Hidden</span>`;

                // Build Manage Table Row
                htmlManage += `
                    <tr>
                        <td><img src="${post.imageURL || 'https://via.placeholder.com/60'}" class="thumb-img" alt="thumb" style="object-fit:contain; background-color:#060D1F;"></td>
                        <td><strong>${post.title}</strong><br><small>${post.branch}</small></td>
                        <td>${post.category}</td>
                        <td>${statusHtml}${scheduleHtml}</td>
                        <td>
                            <button class="action-btn toggle-pub" data-id="${id}" data-pub="${post.published}" style="width:70px;">${post.published ? 'Hide' : 'Publish'}</button>
                            <button class="action-btn delete" data-id="${id}" style="width:70px; color:#ff4444;">Delete</button>
                        </td>
                    </tr>
                `;

                // Build Recent Table Row (only top 5)
                if (count < 5) {
                    htmlRecent += `
                        <tr>
                            <td>${post.title}</td>
                            <td>${post.category}</td>
                            <td>${statusHtml}</td>
                            <td>${dateStr}</td>
                        </tr>
                    `;
                }
                count++;
            });

            // Update DOM
            document.getElementById('stat-total-posts').textContent = totalPosts;
            document.getElementById('stat-active-offers').textContent = activeOffers;
            
            if (tbodyRecent) tbodyRecent.innerHTML = htmlRecent || '<tr><td colspan="4">No posts found</td></tr>';
            if (tbodyManage) tbodyManage.innerHTML = htmlManage || '<tr><td colspan="5">No posts found</td></tr>';

            // Attach event listeners to new buttons
            document.querySelectorAll('.action-btn.delete').forEach(btn => {
                btn.addEventListener('click', async (e) => {
                    if (confirm('Are you sure you want to delete this post?')) {
                        const id = e.target.getAttribute('data-id');
                        await deleteDoc(doc(db, 'posts', id));
                    }
                });
            });

            document.querySelectorAll('.action-btn.toggle-pub').forEach(btn => {
                btn.addEventListener('click', async (e) => {
                    const id = e.target.getAttribute('data-id');
                    const currentPub = e.target.getAttribute('data-pub') === 'true';
                    await updateDoc(doc(db, 'posts', id), {
                        published: !currentPub
                    });
                });
            });
        });
    }
});
