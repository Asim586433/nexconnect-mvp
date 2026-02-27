/**
 * NexConnect MVP Logic
 * Handles View Routing, Mock Data generation, and UX Interactions.
 */

const mockData = {
    users: [
        { id: 1, name: "Elena Rostova", type: "provider", role: "UX/UI Designer", skill: "Design", price: "$45/hr", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80", rating: 4.9, reviews: 124, about: "Senior Product Designer with 5+ years of experience crafting premium digital experiences. I specialize in SaaS platforms and mobile application logic.", portfolio: ["https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=300&q=80", "https://images.unsplash.com/photo-1512314889357-e157c22f938d?auto=format&fit=crop&w=300&q=80"] },
        { id: 2, name: "Marcus Chen", type: "provider", role: "Fullstack Developer", skill: "Development", price: "$65/hr", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80", rating: 4.8, reviews: 89, about: "React & Node.js expert. I build scalable, robust web applications from scratch. Passionate about clean code and modern architectures.", portfolio: ["https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=300&q=80"] },
        { id: 3, name: "Sarah Jenkins", type: "provider", role: "Marketing Strategist", skill: "Marketing", price: "$50/hr", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80", rating: 5.0, reviews: 204, about: "Helping startups grow their user base through data-driven performance marketing and SEO.", portfolio: ["https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=300&q=80"] },
        { id: 4, name: "David Kim", type: "provider", role: "Business Consultant", skill: "Consulting", price: "$80/hr", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80", rating: 4.7, reviews: 45, about: "Ex-MBB consultant guiding small to medium businesses on operations and scaling strategies.", portfolio: ["https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=300&q=80"] },
        { id: 5, name: "Leo Vance", type: "provider", role: "Brand Identity Expert", skill: "Design", price: "$55/hr", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80", rating: 4.9, reviews: 76, about: "Specialized in creating memorable brand identities, logos, and typography systems.", portfolio: ["https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=300&q=80"] },
        { id: 6, name: "Anita Patel", type: "provider", role: "Frontend Mobile Dev", skill: "Development", price: "$75/hr", img: "https://images.unsplash.com/photo-1531123897727-8f129e1eb0ce?auto=format&fit=crop&w=150&q=80", rating: 4.8, reviews: 112, about: "React Native specialist building high-performance iOS and Android applications.", portfolio: ["https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=300&q=80"] },
        { id: 7, name: "Omar Farooq", type: "provider", role: "Financial Advisor", skill: "Consulting", price: "$90/hr", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80", rating: 4.6, reviews: 34, about: "Guiding modern startups and freelancers in financial modeling, forecasting, and investment.", portfolio: ["https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=300&q=80"] },
        { id: 8, name: "Maria Garcia", type: "provider", role: "Social Media Manager", skill: "Marketing", price: "$40/hr", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80", rating: 4.9, reviews: 156, about: "Creative social media manager focused on organic growth across Instagram, TikTok, and Twitter.", portfolio: ["https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=300&q=80"] },
        { id: 9, name: "Jackson Wei", type: "provider", role: "Backend Engineer", skill: "Development", price: "$85/hr", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80", rating: 5.0, reviews: 62, about: "Python and Go developer. I design high-throughput APIs and microservice architectures.", portfolio: ["https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=300&q=80"] },
        { id: 10, name: "Chloe O'Brian", type: "provider", role: "Copywriter", skill: "Marketing", price: "$35/hr", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80", rating: 4.7, reviews: 92, about: "Conversion-focused copywriter for landing pages, email campaigns, and product descriptions.", portfolio: ["https://images.unsplash.com/photo-1455390582262-044cdead2708?auto=format&fit=crop&w=300&q=80"] },
        { id: 11, name: "Rajat Singh", type: "provider", role: "Motion Designer", skill: "Design", price: "$60/hr", img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80", rating: 4.9, reviews: 41, about: "Bringing your UI to life with elegant motion graphics, Lottie animations, and micro-interactions.", portfolio: ["https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=300&q=80"] },
        { id: 12, name: "Nadia Vulvokov", type: "provider", role: "Agile Coach", skill: "Consulting", price: "$100/hr", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=150&q=80", rating: 4.8, reviews: 55, about: "Certified Scrum Master helping dev teams improve their velocity and cross-functional communication.", portfolio: ["https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=300&q=80"] }
    ],
    notifications: [
        { id: 1, type: 'match', text: 'Elena Rostova accepted your booking request!', time: '10m ago', unread: true },
        { id: 2, type: 'system', text: 'Welcome to NexConnect. Complete your profile.', time: '1h ago', unread: true },
        { id: 3, type: 'message', text: 'New message from Marcus.', time: '1d ago', unread: false }
    ],
    currentUser: null
};

class AppLogic {
    constructor() {
        this.cacheDOM();
        this.bindEvents();
        this.init();
    }

    cacheDOM() {
        // App Layout
        this.mainNav = document.getElementById('mainNav');
        this.bottomNav = document.getElementById('bottomNav');
        this.views = document.querySelectorAll('.view');

        // Auth Config
        this.loginForm = document.getElementById('loginForm');
        this.registerForm = document.getElementById('registerForm');
        this.authTabs = document.querySelectorAll('.auth-tabs .tab');
        this.typeCards = document.querySelectorAll('.type-card');

        // Dashboard
        this.listingsContainer = document.getElementById('listingsContainer');
        this.searchInput = document.getElementById('searchInput');
        this.capsules = document.querySelectorAll('.capsule');

        // Profile
        this.profileHeaderWrapper = document.getElementById('profileHeaderWrapper');
        this.profileAbout = document.getElementById('profileAbout');
        this.profilePortfolio = document.getElementById('profilePortfolio');

        // Booking
        this.bookingModal = document.getElementById('bookingModal');
        this.closeBookingBtn = document.getElementById('closeBookingBtn');
        this.cancelBookingBtn = document.getElementById('cancelBookingBtn');
        this.confirmBookingBtn = document.getElementById('confirmBookingBtn');
        this.bookingProviderInfo = document.getElementById('bookingProviderInfo');

        // Notifications
        this.notifBtn = document.getElementById('navNotifBtn');
        this.mobileNotifBtn = document.getElementById('mobileNotifBtn');
        this.notifDropdown = document.getElementById('notifDropdown');
        this.notifList = document.getElementById('notifList');
        this.notifBadge = document.getElementById('notifBadge');
        this.mobileNotifBadge = document.querySelector('.bottom-navbar .badge');

        this.toastContainer = document.getElementById('toastContainer');
    }

    bindEvents() {
        // Auth Tabs Toggle
        this.authTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.authTabs.forEach(t => t.classList.remove('active'));
                e.target.classList.add('active');

                const targetFormId = e.target.getAttribute('data-target');
                document.querySelectorAll('.auth-form').forEach(f => {
                    f.classList.remove('active-form');
                    f.classList.add('hidden-form');
                });
                document.getElementById(targetFormId).classList.remove('hidden-form');
                document.getElementById(targetFormId).classList.add('active-form');
            });
        });

        // User Type Selector in Auth
        this.typeCards.forEach(card => {
            card.addEventListener('click', () => {
                this.typeCards.forEach(c => c.classList.remove('selected'));
                card.classList.add('selected');
                card.querySelector('input').checked = true;
            });
        });

        // Forms Submit (Mock Login/Demo)
        this.loginForm.addEventListener('submit', (e) => { e.preventDefault(); this.handleLogin(); });
        this.registerForm.addEventListener('submit', (e) => { e.preventDefault(); this.handleLogin(true); });

        // Search and Filters
        this.searchInput.addEventListener('input', (e) => this.filterListings(e.target.value));
        this.capsules.forEach(cap => {
            cap.addEventListener('click', (e) => {
                this.capsules.forEach(c => c.classList.remove('active'));
                e.target.classList.add('active');
                this.filterListings(this.searchInput.value, e.target.innerText);
            });
        });

        // Notification Toggles
        this.notifBtn.addEventListener('click', () => {
            this.notifDropdown.classList.toggle('hidden');
            this.markNotificationsRead();
        });
        this.mobileNotifBtn.addEventListener('click', () => {
            this.notifDropdown.classList.toggle('hidden');
            // Adjust position for mobile
            this.notifDropdown.style.top = 'auto';
            this.notifDropdown.style.bottom = '80px';
            this.notifDropdown.style.right = '10px';
            this.markNotificationsRead();
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.notifDropdown.contains(e.target) && !this.notifBtn.contains(e.target) && !this.mobileNotifBtn.contains(e.target)) {
                this.notifDropdown.classList.add('hidden');
            }
        });

        // Booking Modal Actions
        this.closeBookingBtn.addEventListener('click', () => this.toggleModal(false));
        this.cancelBookingBtn.addEventListener('click', () => this.toggleModal(false));
        this.confirmBookingBtn.addEventListener('click', () => this.handleBookingConfirm());

        // Chat Input Action
        const chatInput = document.getElementById('mockChatInput');
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMockMessage();
                }
            });
        }
    }

    init() {
        // Start on Auth View
        this.navigate('auth');
        this.renderNotifications();
    }

    // --- Navigation ---
    navigate(viewName, param = null) {
        // Hide all views
        this.views.forEach(v => {
            v.classList.remove('active-view');
            v.classList.add('hidden');
        });

        // Show target view
        const targetView = document.getElementById(`view${viewName.charAt(0).toUpperCase() + viewName.slice(1)}`);
        if (targetView) {
            targetView.classList.remove('hidden');
            targetView.classList.add('active-view');
        }

        // Handle Layout Shell Shell
        if (viewName === 'auth') {
            this.mainNav.classList.add('hidden');
            this.bottomNav.classList.add('hidden');
        } else {
            // Unhide UI shells based on media query via CSS, just toggle classes here
            this.mainNav.classList.remove('hidden');
            this.bottomNav.classList.remove('hidden');

            // Sync bottom nav active state
            document.querySelectorAll('.bottom-navbar .nav-item').forEach(i => i.classList.remove('active'));
            if (viewName === 'dashboard') document.querySelectorAll('.bottom-navbar .nav-item')[0].classList.add('active');
            if (viewName === 'messages') document.querySelectorAll('.bottom-navbar .nav-item')[2].classList.add('active');
            if (viewName === 'profile') document.querySelectorAll('.bottom-navbar .nav-item')[4].classList.add('active');
        }

        // Specific View logic
        if (viewName === 'dashboard') {
            this.renderListings(mockData.users);
        } else if (viewName === 'profile') {
            this.renderProfile(param);
        } else if (viewName === 'messages') {
            setTimeout(() => {
                const chatContainer = document.querySelector('.chat-messages');
                if (chatContainer) chatContainer.scrollTop = chatContainer.scrollHeight;
            }, 50);
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // --- Auth Logic ---
    handleLogin(isRegister = false) {
        // Mock set current user
        mockData.currentUser = {
            name: isRegister ? this.registerForm.querySelector('input[type="text"]').value : "Demo User",
            type: isRegister ? this.registerForm.querySelector('input[name="userType"]:checked').value : "client"
        };

        document.getElementById('currentUserAvatar').src = `https://ui-avatars.com/api/?name=${mockData.currentUser.name}&background=6366f1&color=fff`;

        this.showToast(`Welcome back, ${mockData.currentUser.name}!`, 'success', 'ri-checkbox-circle-line');
        this.navigate('dashboard');
    }

    // --- Dashboard Logic ---
    renderListings(users) {
        this.listingsContainer.innerHTML = '';
        if (users.length === 0) {
            this.listingsContainer.innerHTML = `<p class="text-muted">No providers found matching this criteria.</p>`;
            return;
        }

        users.forEach(user => {
            const card = document.createElement('div');
            card.className = 'listing-card interactive-hover';
            card.innerHTML = `
                <div class="l-header">
                    <img src="${user.img}" alt="${user.name}" class="l-avatar">
                    <div class="l-info">
                        <h4>${user.name}</h4>
                        <p>${user.role}</p>
                    </div>
                </div>
                <div class="l-body">
                    <span class="tag">${user.skill}</span>
                    <p class="text-muted">${user.about.substring(0, 60)}...</p>
                </div>
                <div class="l-footer">
                    <div class="price">${user.price}</div>
                    <div class="actions">
                        <span class="text-xs text-muted" style="margin-right:8px"><i class="ri-star-fill" style="color:#f59e0b"></i> ${user.rating}</span>
                        <button class="btn btn-primary" onclick="app.navigate('profile', ${user.id})">View</button>
                    </div>
                </div>
            `;
            this.listingsContainer.appendChild(card);
        });
    }

    filterListings(searchTerm, category = 'All') {
        const term = searchTerm.toLowerCase();
        const filtered = mockData.users.filter(user => {
            const matchTerm = user.name.toLowerCase().includes(term) || user.role.toLowerCase().includes(term) || user.skill.toLowerCase().includes(term);
            const matchCat = category === 'All' ? true : user.skill === category;
            return matchTerm && matchCat;
        });
        this.renderListings(filtered);
    }

    // --- Profile Logic ---
    renderProfile(userId) {
        let user;
        if (userId === 'current') {
            user = { ...mockData.users[0], name: mockData.currentUser.name || "My Profile", role: mockData.currentUser.type, about: "This is your mock profile." };
        } else {
            user = mockData.users.find(u => u.id === userId);
        }

        if (!user) return;

        this.profileHeaderWrapper.innerHTML = `
            <img src="${user.img || `https://ui-avatars.com/api/?name=${user.name}`}" alt="${user.name}" class="p-avatar">
            <h2>${user.name}</h2>
            <p class="p-role">${user.role}</p>
            <div class="profile-metrics">
                <div class="metric"><div class="val">${user.rating || '-'}</div><div class="lbl">Rating</div></div>
                <div class="metric"><div class="val">${user.reviews || '0'}</div><div class="lbl">Reviews</div></div>
                <div class="metric"><div class="val">${user.price || '-'}</div><div class="lbl">Rate</div></div>
            </div>
            ${userId !== 'current' ? `
            <div class="p-actions">
                <button class="btn btn-primary" onclick="app.openBooking(${user.id})"><i class="ri-calendar-event-line"></i> Book Now</button>
                <button class="btn btn-secondary"><i class="ri-message-3-line"></i> Message</button>
            </div>
            ` : ''}
        `;

        this.profileAbout.innerText = user.about;

        this.profilePortfolio.innerHTML = '';
        if (user.portfolio && user.portfolio.length > 0) {
            user.portfolio.forEach(imgUrl => {
                this.profilePortfolio.innerHTML += `
                    <div class="port-item">
                        <img src="${imgUrl}" alt="Portfolio piece">
                    </div>
                `;
            });
        } else {
            this.profilePortfolio.innerHTML = '<p class="text-muted">No portfolio items added yet.</p>';
        }
    }

    // --- Booking Logic ---
    openBooking(userId) {
        const user = mockData.users.find(u => u.id === userId);
        if (!user) return;

        this.currentBookingTarget = user;
        this.bookingProviderInfo.innerHTML = `
            <img src="${user.img}" alt="${user.name}">
            <div>
                <h4 style="margin-bottom:2px">${user.name}</h4>
                <p class="text-muted text-xs">${user.role} • ${user.price}</p>
            </div>
        `;

        this.toggleModal(true);
    }

    handleBookingConfirm() {
        this.toggleModal(false);
        this.showToast(`Booking request sent to ${this.currentBookingTarget.name}!`, 'success', 'ri-check-double-line');

        // Mock add notification
        mockData.notifications.unshift({
            id: Date.now(),
            type: 'system',
            text: `Booking request sent to ${this.currentBookingTarget.name} successfully.`,
            time: 'Just now',
            unread: true
        });
        this.renderNotifications();

        setTimeout(() => {
            this.navigate('dashboard');
        }, 1500);
    }

    toggleModal(show) {
        if (show) {
            this.bookingModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden'; // prevent bg scroll
        } else {
            this.bookingModal.classList.add('hidden');
            document.body.style.overflow = '';
        }
    }

    // --- Notifications logic ---
    renderNotifications() {
        this.notifList.innerHTML = '';
        let unreadCount = mockData.notifications.filter(n => n.unread).length;

        this.notifBadge.innerText = unreadCount;
        this.mobileNotifBadge.innerText = unreadCount;

        if (unreadCount === 0) {
            this.notifBadge.style.display = 'none';
            this.mobileNotifBadge.style.display = 'none';
        } else {
            this.notifBadge.style.display = 'flex';
            this.mobileNotifBadge.style.display = 'flex';
        }

        if (mockData.notifications.length === 0) {
            this.notifList.innerHTML = `<div class="notif-item"><p class="text-muted">No new notifications</p></div>`;
            return;
        }

        mockData.notifications.forEach(n => {
            let icon = 'ri-notification-line';
            if (n.type === 'match') icon = 'ri-user-heart-line';
            if (n.type === 'message') icon = 'ri-message-3-line';

            this.notifList.innerHTML += `
                <div class="notif-item ${n.unread ? 'unread' : ''}">
                    <div class="n-icon"><i class="${icon}"></i></div>
                    <div class="n-content" style="flex:1">
                        <p style="font-size:0.9rem; margin-bottom:4px">${n.text}</p>
                        <p class="text-xs text-muted">${n.time}</p>
                    </div>
                </div>
            `;
        });
    }

    markNotificationsRead() {
        mockData.notifications.forEach(n => n.unread = false);
        // We don't re-render immediately so user sees what was unread, but reset badge
        this.notifBadge.style.display = 'none';
        this.mobileNotifBadge.style.display = 'none';
    }

    sendMockMessage() {
        const input = document.getElementById('mockChatInput');
        const text = input.value.trim();
        if (!text) return;

        const chatMessages = document.querySelector('.chat-messages');
        const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const msgHtml = `
            <div class="msg sent" style="align-self: flex-end; max-width: 80%; animation: slideUpFade 0.3s ease;">
                <div style="background: var(--accent-primary); color: white; padding: 0.75rem 1rem; border-radius: 12px 12px 0 12px;">
                    <p style="font-size: 0.9rem;">${text}</p>
                </div>
                <span style="font-size: 0.7rem; color: var(--text-muted); margin-top: 4px; display: block; text-align: right;">${timeNow} <i class="ri-check-line" style="color: var(--text-muted);"></i></span>
            </div>
        `;

        chatMessages.insertAdjacentHTML('beforeend', msgHtml);
        input.value = '';
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Simulate reply after 2 seconds
        setTimeout(() => {
            const replyHtml = `
                <div class="msg received" style="align-self: flex-start; max-width: 80%; animation: slideUpFade 0.3s ease;">
                    <div style="background: var(--bg-surface-elevated); padding: 0.75rem 1rem; border-radius: 12px 12px 12px 0;">
                        <p style="font-size: 0.9rem;">That sounds great! I'll review and get back to you.</p>
                    </div>
                    <span style="font-size: 0.7rem; color: var(--text-muted); margin-top: 4px; display: block;">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
            `;
            chatMessages.insertAdjacentHTML('beforeend', replyHtml);
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Show toast if not on messages view
            if (!document.getElementById('viewMessages').classList.contains('active-view')) {
                this.showToast('New message from Elena Rostova', 'default', 'ri-message-3-line');
            }
        }, 2000);
    }

    // --- Utils ---
    showToast(message, type = 'default', iconClass = 'ri-information-line') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `<i class="${iconClass}"></i> <span>${message}</span>`;

        this.toastContainer.appendChild(toast);

        // Remove after animation
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
}

// Initialize App
const app = new AppLogic();
