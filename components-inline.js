(function() {
  'use strict';
  
  // ==================== HTML TEMPLATES ====================
  const templates = {
    header: `
      <header class="admin-header">
        <button class="mobile-menu-btn" id="mobileMenuBtn">
          <i class="fas fa-bars"></i>
        </button>
        <div class="header-logo">
          <i class="fas fa-hospital-user"></i>
          <span id="pageTitle">ড্যাশবোর্ড</span>
        </div>
        <div class="header-right">
          <button type="button" class="header-notif-btn" id="headerNotifBellBtn" title="পেন্ডিং সিরিয়াল রিকোয়েস্ট" aria-label="পেন্ডিং সিরিয়াল রিকোয়েস্ট">
            <i class="fas fa-bell"></i>
            <span class="header-notif-badge" id="headerPendingBadge">0</span>
          </button>
        </div>
      </header>
      
      <style>
        .admin-header {
          background: linear-gradient(135deg, #1e293b, #0f172a);
          color: white;
          padding: 12px 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 2px 20px rgba(0,0,0,0.3);
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          height: 64px;
          border-bottom: 2px solid rgba(59,130,246,0.3);
        }
        
        .admin-header .header-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 20px;
          font-weight: 700;
        }
        
        .admin-header .header-logo i {
          color: #3b82f6;
          font-size: 24px;
        }
        
        .admin-header .header-right {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .header-notif-btn {
          position: relative;
          background: rgba(59,130,246,0.16);
          border: 1px solid rgba(59,130,246,0.35);
          color: #e2e8f0;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 17px;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .header-notif-btn:hover {
          background: rgba(59,130,246,0.3);
          color: #ffffff;
          transform: translateY(-1px);
        }

        .header-notif-badge {
          position: absolute;
          top: -4px;
          right: -4px;
          background: #ef4444;
          color: #ffffff;
          font-size: 11px;
          font-weight: 700;
          min-width: 19px;
          height: 19px;
          padding: 0 5px;
          border-radius: 999px;
          display: none;
          align-items: center;
          justify-content: center;
          line-height: 1;
          box-shadow: 0 2px 6px rgba(239,68,68,0.45);
        }

        .header-notif-badge.has-items {
          display: inline-flex;
        }
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: white;
          font-size: 22px;
          cursor: pointer;
          padding: 8px;
          transition: transform 0.3s;
        }
        
        .mobile-menu-btn:hover {
          transform: scale(1.1);
        }
        
        @media (max-width: 768px) {
          .admin-header { padding: 10px 16px; height: 56px; }
          .admin-header .header-logo { font-size: 16px; }
          .admin-header .header-logo i { font-size: 20px; }
          .mobile-menu-btn { display: flex; align-items: center; }
          .header-notif-btn { width: 36px; height: 36px; font-size: 15px; }
        }
      </style>
    `,
    
     sidebar: `
      <nav class="admin-sidebar" id="sidebar">
        <div class="sidebar-profile-wrapper">
          <div class="sidebar-profile">
            <div class="avatar" id="sidebarAvatar">
              <i class="fas fa-user-circle"></i>
              <span class="edit-badge" id="editProfileBtn" title="প্রোফাইল এডিট">
                <i class="fas fa-pen"></i>
              </span>
            </div>
            <h3 id="sidebarName">লোড হচ্ছে...</h3>
            <p id="sidebarPhone"><i class="fas fa-phone-alt"></i> 01XXXXXXXXX</p>
            <span class="badge" id="sidebarBadge">
              <i class="fas fa-user-check"></i> সক্রিয়
            </span>
            
            <div class="stats">
              <div class="stat-item">
                <div class="label">📋 মোট সিরিয়াল</div>
                <div class="value" id="sideTotal">0</div>
              </div>
              <div class="stat-item">
                <div class="label">⏳ পেন্ডিং</div>
                <div class="value" id="sidePending">0</div>
              </div>
            </div>
          </div>
        </div>
        
        <div class="sidebar-menu-wrapper">
          <ul class="sidebar-menu" id="sidebarMenu"></ul>
        </div>
        
        <div class="sidebar-footer">
          <button class="logout-btn" id="sidebarLogoutBtn">
            <i class="fas fa-sign-out-alt"></i> লগআউট
          </button>
          <div class="version">
            <i class="far fa-calendar-alt"></i> <span id="sideDate"></span>
          </div>
        </div>
      </nav>
      
      <style>
        .admin-sidebar {
          width: 280px;
          background: linear-gradient(180deg, #ffffff, #f8fafc);
          border-right: 1px solid #e2e8f0;
          height: calc(100dvh - 64px);
          position: sticky;
          top: 64px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          z-index: 100;
          box-shadow: 2px 0 12px rgba(0,0,0,0.04);
        }
        
        .sidebar-profile-wrapper {
          flex-shrink: 0;
          background: linear-gradient(135deg, #f8fafc, #f1f5f9);
          border-bottom: 1px solid #e2e8f0;
          position: relative;
          z-index: 2;
        }
        
        .sidebar-profile {
          padding: 20px 20px 16px;
          text-align: center;
          position: relative;
          overflow: hidden;
        }
        
        .sidebar-profile .avatar {
          width: 72px;
          height: 72px;
          margin: 0 auto 10px;
          background: linear-gradient(135deg, #3b82f6, #4f46e5);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 36px;
          border: 3px solid white;
          box-shadow: 0 4px 20px rgba(59,130,246,0.35);
          position: relative;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .sidebar-profile .avatar:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 30px rgba(59,130,246,0.5);
        }

        .sidebar-profile .avatar img.avatar-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
          display: block;
        }
        
        .sidebar-profile .avatar .edit-badge {
          position: absolute;
          bottom: -2px;
          right: -2px;
          background: white;
          border-radius: 50%;
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 12px rgba(0,0,0,0.15);
          cursor: pointer;
          font-size: 11px;
          color: #64748b;
          border: 2px solid white;
          transition: all 0.3s ease;
        }
        
        .sidebar-profile .avatar .edit-badge:hover {
          transform: scale(1.2) rotate(45deg);
          background: linear-gradient(135deg, #3b82f6, #4f46e5);
          color: white;
        }
        
        .sidebar-profile h3 {
          font-size: 16px;
          font-weight: 700;
          color: #0f172a;
          margin: 0;
          cursor: pointer;
        }
        
        .sidebar-profile p {
          font-size: 12px;
          color: #64748b;
          margin: 3px 0 0;
        }
        
        .sidebar-profile .badge {
          display: inline-block;
          margin-top: 6px;
          background: linear-gradient(135deg, #dcfce7, #bbf7d0);
          color: #15803d;
          padding: 3px 14px;
          border-radius: 20px;
          font-size: 10px;
          font-weight: 600;
          border: 1px solid rgba(22,163,74,0.2);
        }
        
        .sidebar-profile .stats {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          margin-top: 12px;
        }
        
        .sidebar-profile .stats .stat-item {
          background: white;
          padding: 8px 6px;
          border-radius: 10px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          border: 1px solid #f1f5f9;
        }
        
        .sidebar-profile .stats .stat-item .label {
          font-size: 9px;
          color: #94a3b8;
        }
        
        .sidebar-profile .stats .stat-item .value {
          font-size: 16px;
          font-weight: 800;
          color: #4f46e5;
          margin-top: 2px;
        }
        
        .sidebar-menu-wrapper {
          flex: 1;
          overflow-y: auto;
          overflow-x: hidden;
        }
        
        .sidebar-menu {
          list-style: none;
          padding: 8px 12px 12px;
          margin: 0;
        }
        
        .sidebar-menu li { margin-bottom: 2px; }
        
        .sidebar-menu a {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 10px 14px;
          border-radius: 10px;
          color: #475569;
          text-decoration: none;
          font-size: 13px;
          font-weight: 500;
        }
        
        .sidebar-menu a:hover, .sidebar-menu a.active {
          background: #eff6ff;
          color: #2563eb;
        }
        
        .nav-dropdown .dropdown-toggle {
          display: flex !important;
          align-items: center;
          gap: 14px;
          padding: 10px 14px;
          border-radius: 10px;
          color: #475569;
          text-decoration: none;
          font-size: 13px;
        }
        
        .dropdown-toggle .fa-chevron-down {
          margin-left: auto;
          font-size: 11px;
        }
        
        .dropdown-menu {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease, opacity 0.3s ease;
          opacity: 0;
          padding-left: 12px;
          list-style: none;
        }
        
        .dropdown-menu.open {
          max-height: 250px;
          opacity: 1;
        }
        
        .dropdown-menu .dropdown-item {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 8px 14px 8px 36px;
          border-radius: 8px;
          color: #64748b;
          text-decoration: none;
          font-size: 12px;
        }
        
        .sidebar-footer {
          flex-shrink: 0;
          padding: 12px 20px 14px;
          border-top: 1px solid #e2e8f0;
          background: #f8fafc;
        }
        
        .sidebar-footer .logout-btn {
          width: 100%;
          padding: 10px;
          border: none;
          border-radius: 10px;
          background: #fee2e2;
          color: #dc2626;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }
        
        .sidebar-footer .version {
          text-align: center;
          font-size: 10px;
          color: #94a3b8;
          margin-top: 10px;
        }
        
        @media (max-width: 768px) {
          .admin-sidebar {
            position: fixed;
            top: 56px;
            left: -100%;
            height: calc(100dvh - 56px);
            width: 290px;
            transition: left 0.35s ease;
          }
          .admin-sidebar.mobile-open { left: 0; }
          .mobile-menu-overlay {
            display: none;
            position: fixed;
            top: 56px;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0,0,0,0.5);
            z-index: 99;
          }
          .mobile-menu-overlay.active { display: block; }
        }
      </style>
    `,
    
    footer: `
      <footer class="admin-footer">
        <p class="footer-copy">© ${new Date().toLocaleDateString('bn-BD', { year: 'numeric', timeZone: 'Asia/Dhaka' })} ডাঃ মোঃ ওয়াহিদুজ্জামান মাসুম • সর্বস্বত্ব সংরক্ষিত</p>
      </footer>
      <style>
        .admin-footer {
          background: linear-gradient(135deg, #0f172a, #1e293b);
          color: #94a3b8;
          text-align: center;
          padding: 16px;
          font-size: 13px;
        }
        .admin-footer .footer-copy { margin: 0; font-size: 12px; color: #cbd5e1; }
      </style>
    `
  };
  
  const MENU_CONFIG = {
    user: [
      { id: 'userdashboard', icon: 'fa-tachometer-alt', label: 'ড্যাশবোর্ড', page: 'userdashboard' },
      { id: 'my-serials', icon: 'fa-list-alt', label: 'সিরিয়াল তালিকা', page: 'my-serials' },
      { id: 'book-serial', icon: 'fa-calendar-plus', label: 'সিরিয়াল বুক', page: 'book-serial' },
      { id: 'profile', icon: 'fa-user-edit', label: 'প্রোফাইল', page: 'profile', isDropdown: true },
    ],
    admin: [
      { id: 'dashboard', icon: 'fa-tachometer-alt', label: 'ড্যাশবোর্ড', page: 'dashboard' },
      { id: 'my-serials', icon: 'fa-list-alt', label: 'সিরিয়াল তালিকা', page: 'my-serials' },
      { id: 'book-serial', icon: 'fa-calendar-plus', label: 'সিরিয়াল বুক', page: 'book-serial' },
      { id: 'request-token', icon: 'fa-paper-plane', label: 'টোকেন রিকোয়েস্ট', page: 'request-token' },
      { id: 'pending-requests', icon: 'fa-inbox', label: 'সিরিয়াল রিকোয়েস্ট', page: 'appointment-pending' },
      { id: 'tokenmanagement', icon: 'fa-ticket-alt', label: 'টোকেন ম্যানেজমেন্ট', page: 'tokenmanagement' },
      { id: 'admin-chat', icon: 'fa-comment-dots', label: 'লাইভ চ্যাট', page: 'admin-chat' },
      {
        id: 'settings',
        icon: 'fa-cog',
        label: 'সেটিংস',
        isDropdown: true,
        subItems: [
          { icon: 'fa-sliders-h', label: 'মারকিউ স্লাইডার', page: 'marquee' },
          { icon: 'fa-stream', label: 'লাইভ কিউ', page: 'queue' },
          { icon: 'fa-bullhorn', label: 'নোটিস', page: 'notice' }
        ]
      },
      { id: 'profile', icon: 'fa-user-edit', label: 'প্রোফাইল', page: 'profile', isDropdown: true },
    ],
    owner: [
      { id: 'dashboard', icon: 'fa-tachometer-alt', label: 'ড্যাশবোর্ড', page: 'dashboard' },
      { id: 'my-serials', icon: 'fa-list-alt', label: 'সিরিয়াল তালিকা', page: 'my-serials' },
      { id: 'book-serial', icon: 'fa-calendar-plus', label: 'সিরিয়াল বুক', page: 'book-serial' },
      { id: 'request-token', icon: 'fa-paper-plane', label: 'টোকেন রিকোয়েস্ট', page: 'request-token' },
      { id: 'pending-requests', icon: 'fa-inbox', label: 'সিরিয়াল রিকোয়েস্ট', page: 'appointment-pending' },
      { id: 'tokenmanagement', icon: 'fa-ticket-alt', label: 'টোকেন ম্যানেজমেন্ট', page: 'tokenmanagement' },
      { id: 'allserial', icon: 'fa-calendar-check', label: 'অ্যাপয়েন্টমেন্ট সমুহ', page: 'allserial' },
      { id: 'management', icon: 'fa-tasks', label: 'সিরিয়াল ম্যানেজমেন্ট', page: 'management' },
      { id: 'admincontrol', icon: 'fa-user-shield', label: 'অ্যাডমিন কন্ট্রোল', page: 'admincontrol' },
      { id: 'admin-chat', icon: 'fa-comment-dots', label: 'লাইভ চ্যাট', page: 'admin-chat' },
      {
        id: 'settings',
        icon: 'fa-cog',
        label: 'সেটিংস',
        isDropdown: true,
        subItems: [
          { icon: 'fa-sliders-h', label: 'মারকিউ স্লাইডার', page: 'marquee' }, 
          { icon: 'fa-stream', label: 'লাইভ কিউ', page: 'queue' },
          { icon: 'fa-bullhorn', label: 'নোটিস', page: 'notice' }
        ]
      },
      { id: 'reports', icon: 'fa-chart-line', label: 'রিপোর্ট', page: 'reports' },
      { id: 'profile', icon: 'fa-user-edit', label: 'প্রোফাইল', page: 'profile', isDropdown: true },
    ]
  };
  
  const ComponentLoader = {
    render(componentName, containerId, options = {}) {
      const container = document.getElementById(containerId);
      if (!container || !templates[componentName]) return false;
      container.innerHTML = templates[componentName];
      if (options.title && componentName === 'header') {
        const titleEl = document.getElementById('pageTitle');
        if (titleEl) titleEl.textContent = options.title;
      }
      this.initialize(componentName);
      return true;
    },
    
    initialize(componentName) {
      switch(componentName) {
        case 'header':
          this.initHeader();
          break;
        case 'sidebar':
          this.initSidebar();
          this.initProfile();
          this.initDropdown();
          this.initLogout();
          this.loadUserRole();
          break;
      }
    },
    
    initHeader() {
      const mobileBtn = document.getElementById('mobileMenuBtn');
      if (mobileBtn) mobileBtn.addEventListener('click', () => this.toggleSidebar());
      const bellBtn = document.getElementById('headerNotifBellBtn');
      if (bellBtn) bellBtn.addEventListener('click', () => this.navigateTo('appointment-pending'));
      this.createMobileOverlay();
      this.initPendingRequestsBadge();
    },
    
    initSidebar() {
      const currentPage = this.getCurrentPage();
      document.querySelectorAll('.sidebar-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('data-page') === currentPage);
        link.addEventListener('click', (e) => {
          e.preventDefault();
          const page = link.getAttribute('data-page');
          if (page) window.location.href = page;
          if (window.innerWidth <= 768) ComponentLoader.toggleSidebar(false);
        });
      });
    },

    // ===== অ্যাভাটার রেন্ডার হেল্পার =====
    renderSidebarAvatar(base64) {
      const avatarEl = document.getElementById('sidebarAvatar');
      if (!avatarEl) return;

      const editBadgeHtml = `
        <span class="edit-badge" id="editProfileBtn" title="প্রোফাইল এডিট">
          <i class="fas fa-pen"></i>
        </span>
      `;

      if (base64) {
        avatarEl.innerHTML = `<img src="${base64}" alt="Avatar" class="avatar-img">${editBadgeHtml}`;
      } else {
        avatarEl.innerHTML = `<i class="fas fa-user-circle"></i>${editBadgeHtml}`;
      }

      const editBtn = document.getElementById('editProfileBtn');
      if (editBtn) {
        editBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.navigateTo('profile');
        });
      }
    },
    
    initProfile() {
      const phone = sessionStorage.getItem('userPhone') || sessionStorage.getItem('loggedInUser') || '01XXXXXXXXX';
      const role = sessionStorage.getItem('userRole') || 'user';
      let name = sessionStorage.getItem('userName');
      
      if (!name && phone && phone !== '01XXXXXXXXX') {
        this.loadNameFromFirebase(phone);
        name = 'লোড হচ্ছে...';
      } else if (phone && phone !== '01XXXXXXXXX') {
        this.loadNameFromFirebase(phone);
      }
      if (!name) name = 'রোগী';
      
      document.getElementById('sidebarPhone').innerHTML = `<i class="fas fa-phone-alt"></i> ${phone}`;
      document.getElementById('sidebarName').textContent = name;
      
      const badge = document.getElementById('sidebarBadge');
      const roleColors = {
        user: { bg: '#dcfce7', color: '#15803d', label: '👤 ইউজার' },
        admin: { bg: '#dbeafe', color: '#2563eb', label: '🛡️ অ্যাডমিন' },
        owner: { bg: '#fef3c7', color: '#d97706', label: '👑 ওনার' }
      };
      const r = roleColors[role] || roleColors.user;
      badge.style.background = r.bg;
      badge.style.color = r.color;
      badge.innerHTML = `<i class="fas fa-user-check"></i> ${r.label}`;
      
      window.updateSidebarStats = function(total, pending) {
        document.getElementById('sideTotal').textContent = total || 0;
        document.getElementById('sidePending').textContent = pending || 0;
      };
      
      document.getElementById('sideDate').textContent = new Date().toLocaleDateString('bn-BD', {
        year: 'numeric', month: 'long', day: 'numeric'
      });

      const cachedAvatar = sessionStorage.getItem('userAvatarBase64') || '';
      this.renderSidebarAvatar(cachedAvatar);
      
      const avatar = document.getElementById('sidebarAvatar');
      if (avatar) avatar.addEventListener('click', () => this.navigateTo('profile'));
      document.getElementById('sidebarName').addEventListener('click', () => this.navigateTo('profile'));
    },
    
    async loadNameFromFirebase(phone) {
      try {
        if (typeof db === 'undefined' || !db) return;
        const doc = await db.collection('users').doc(phone).get();
        if (doc.exists) {
          const data = doc.data();
          const name = data.name || 'ইউজার';
          sessionStorage.setItem('userName', name);
          const nameEl = document.getElementById('sidebarName');
          if (nameEl) nameEl.textContent = name;

          const avatarBase64 = data.avatarBase64 || '';
          if (avatarBase64) {
            sessionStorage.setItem('userAvatarBase64', avatarBase64);
          } else {
            sessionStorage.removeItem('userAvatarBase64');
          }
          this.renderSidebarAvatar(avatarBase64);
        }
      } catch (error) {
        console.error('Firebase profile load error:', error);
      }
    },
    
    loadUserRole() {
      const role = sessionStorage.getItem('userRole') || 'user';
      const menuContainer = document.getElementById('sidebarMenu');
      if (!menuContainer) return;
      const menus = MENU_CONFIG[role] || MENU_CONFIG.user;
      let html = '';
      menus.forEach(item => {
        if (item.isDropdown) {
          const subItems = item.subItems || [
            { icon: 'fa-id-card', label: 'প্রোফাইল আপডেট', page: 'profile' },
            { icon: 'fa-key', label: 'পাসওয়ার্ড পরিবর্তন', page: 'change-password' }
          ];
          const subHtml = subItems.map(sub => `
            <li><a href="#" data-page="${sub.page}" class="dropdown-item"><i class="fas ${sub.icon}"></i> ${sub.label}</a></li>
          `).join('');
          html += `
            <li class="nav-dropdown">
              <a href="#" class="dropdown-toggle" data-dropdown="${item.id}">
                <i class="fas ${item.icon}"></i> ${item.label} <i class="fas fa-chevron-down"></i>
              </a>
              <ul class="dropdown-menu">${subHtml}</ul>
            </li>
          `;
        } else {
          html += `<li><a href="#" class="sidebar-link" data-page="${item.page}"><i class="fas ${item.icon}"></i> ${item.label}</a></li>`;
        }
      });
      menuContainer.innerHTML = html;
      this.initDropdown();
      this.initSidebar();
    },
    
    initDropdown() {
      document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
        const toggle = dropdown.querySelector('.dropdown-toggle');
        const menu = dropdown.querySelector('.dropdown-menu');
        if (!toggle || !menu) return;
        const newToggle = toggle.cloneNode(true);
        toggle.parentNode.replaceChild(newToggle, toggle);
        newToggle.addEventListener('click', function(e) {
          e.preventDefault();
          this.classList.toggle('open');
          menu.classList.toggle('open');
        });
        menu.querySelectorAll('.dropdown-item').forEach(item => {
          item.addEventListener('click', function(e) {
            e.preventDefault();
            const page = item.getAttribute('data-page');
            if (window.innerWidth <= 768) ComponentLoader.toggleSidebar(false);
            if (page) window.location.href = page;
          });
        });
      });
    },
    
    initLogout() {
      const logoutBtn = document.getElementById('sidebarLogoutBtn');
      if (logoutBtn) logoutBtn.addEventListener('click', this.handleLogout);
    },
    
    handleLogout() {
      if (typeof Swal !== 'undefined') {
        Swal.fire({
          title: 'লগআউট!',
          text: 'আপনি কি নিশ্চিত যে লগআউট করতে চান?',
          icon: 'question',
          showCancelButton: true,
          confirmButtonText: '✅ হ্যাঁ, লগআউট',
          cancelButtonText: '❌ বাতিল'
        }).then((result) => {
          if (result.isConfirmed) {
            sessionStorage.clear();
            window.location.href = 'login.html';
          }
        });
      }
    },
    
// ===== প্রোফাইল আপডেট (নম্বর পরিবর্তনযোগ্য + DOB + age + address + Base64 Avatar) =====
    updateProfile(nameOrPayload, phoneIgnored, ageIgnored, genderIgnored) {
      return new Promise((resolve, reject) => {
        const normalizePhone = (raw) => {
          if (!raw) return '';
          const bn = {'০':'0','১':'1','২':'2','৩':'3','৪':'4','৫':'5','৬':'6','৭':'7','৮':'8','৯':'9'};
          let digits = String(raw).trim().replace(/[০-৯]/g, (c) => bn[c]).replace(/\D/g, '');
          if (digits.startsWith('880')) digits = digits.slice(3);
          if (digits.length === 10) digits = '0' + digits;
          return /^01[3-9]\d{8}$/.test(digits) ? digits : String(raw).trim();
        };

        const sessionPhone = normalizePhone(
          sessionStorage.getItem('userPhone') || sessionStorage.getItem('loggedInUser') || ''
        );

        const isObj = typeof nameOrPayload === 'object' && nameOrPayload !== null;
        const rawPhone = isObj && nameOrPayload.phone
          ? nameOrPayload.phone
          : (phoneIgnored || sessionPhone);
        const phone = normalizePhone(rawPhone);

        if (!phone) {
          reject(new Error('ইউজার খুঁজে পাওয়া যায়নি'));
          return;
        }

        const name = isObj ? String(nameOrPayload.name || '').trim() : String(nameOrPayload || '').trim();
        const dob = isObj ? String(nameOrPayload.dob || '').trim() : '';
        const gender = isObj ? (nameOrPayload.gender || 'Male') : (genderIgnored || 'Male');
        const address = isObj ? String(nameOrPayload.address || '').trim() : '';
        const avatarBase64 = isObj
          ? (nameOrPayload.avatarBase64 || '')
          : (sessionStorage.getItem('userAvatarBase64') || '');

        const updatePayload = {
          name: name,
          phone: phone,
          dob: dob,
          gender: gender,
          address: address,
          avatarBase64: avatarBase64,
          updatedAt: new Date()
        };

        // পুরনো DB-এর মতো age ফিল্ডে সংখ্যা (অথবা পজিশনাল fallback) নিরাপদে বসানো
        const rawAge = isObj ? nameOrPayload.age : ageIgnored;
        if (typeof rawAge === 'number' && !Number.isNaN(rawAge)) {
          updatePayload.age = rawAge;
        } else if (typeof rawAge === 'string' && rawAge.trim() !== '' && !Number.isNaN(Number(rawAge))) {
          updatePayload.age = Number(rawAge);
        }

        if (isObj) {
          if (typeof nameOrPayload.ageDetail !== 'undefined') {
            updatePayload.ageDetail = nameOrPayload.ageDetail;
          }
          if (typeof nameOrPayload.ageText !== 'undefined') {
            updatePayload.ageText = nameOrPayload.ageText;
          }
        }

        const applyLocalState = () => {
          sessionStorage.setItem('userName', name);
          sessionStorage.setItem('userPhone', phone);
          sessionStorage.setItem('loggedInUser', phone);

          if (avatarBase64) sessionStorage.setItem('userAvatarBase64', avatarBase64);
          else sessionStorage.removeItem('userAvatarBase64');

          const nameEl = document.getElementById('sidebarName');
          if (nameEl) nameEl.textContent = name;

          const phoneEl = document.getElementById('sidebarPhone');
          if (phoneEl) phoneEl.innerHTML = `<i class="fas fa-phone-alt"></i> ${phone}`;

          this.renderSidebarAvatar(avatarBase64);
        };

        const firestoreDb = (typeof db !== 'undefined' && db)
          ? db
          : ((typeof firebase !== 'undefined' && firebase.apps && firebase.apps.length)
              ? firebase.firestore()
              : null);

        if (firestoreDb) {
          firestoreDb.collection('users').doc(phone).set(updatePayload, { merge: true })
            .then(() => {
              applyLocalState();
              resolve({ success: true, message: 'প্রোফাইল আপডেট করা হয়েছে!' });
            })
            .catch(reject);
        } else {
          localStorage.setItem('userProfile', JSON.stringify({ phone: phone, ...updatePayload }));
          applyLocalState();
          resolve({ success: true, message: 'প্রোফাইল আপডেট করা হয়েছে!' });
        }
      });
    },
    
    toggleSidebar(show = null) {
      const sidebar = document.getElementById('sidebar');
      const overlay = document.querySelector('.mobile-menu-overlay');
      if (!sidebar || window.innerWidth > 768) return;
      const shouldOpen = show === null ? !sidebar.classList.contains('mobile-open') : show;
      sidebar.classList.toggle('mobile-open', shouldOpen);
      if (overlay) overlay.classList.toggle('active', shouldOpen);
      document.body.style.overflow = shouldOpen ? 'hidden' : '';
    },
    
    createMobileOverlay() {
      if (document.querySelector('.mobile-menu-overlay')) return;
      const overlay = document.createElement('div');
      overlay.className = 'mobile-menu-overlay';
      overlay.addEventListener('click', () => this.toggleSidebar(false));
      document.body.appendChild(overlay);
    },
    
    navigateTo(page) {
      if (window.innerWidth <= 768) this.toggleSidebar(false);
      window.location.href = page;
    },
    
    getCurrentPage() {
      const path = window.location.pathname.toLowerCase().replace('.html', '').replace(/\/$/, '');
      return path.split('/').pop() || 'dashboard';
    },
    
    loadAllComponents(pageTitle = 'ড্যাশবোর্ড') {
      this.render('header', 'header-container', { title: pageTitle });
      this.render('sidebar', 'sidebar-container');
      this.render('footer', 'footer-container');
      setTimeout(() => {
        this.initProfile();
        this.loadUserRole();
        this.initDropdown();
        this.initLogout();
        this.initPendingRequestsBadge();
      }, 100);
    }
  };

  ComponentLoader.initPendingRequestsBadge = function() {
    const role = sessionStorage.getItem('userRole') || 'user';
    if (role !== 'admin' && role !== 'owner') return;
    if (typeof firebase === 'undefined' || !firebase.apps || !firebase.apps.length) return;
    const db = firebase.firestore();
    if (typeof this._unsubscribePendingBell === 'function') this._unsubscribePendingBell();
    this._unsubscribePendingBell = db.collection('pendingRequests')
      .where('status', '==', 'pending')
      .onSnapshot((snap) => {
        const badgeEl = document.getElementById('headerPendingBadge');
        if (!badgeEl) return;
        const count = snap.size || 0;
        badgeEl.textContent = count;
        badgeEl.classList.toggle('has-items', count > 0);
      });
  };
  
  window.ComponentLoader = ComponentLoader;
  
  document.addEventListener('DOMContentLoaded', function() {
    if (document.body.hasAttribute('data-auto-load-components')) {
      ComponentLoader.loadAllComponents(document.title || 'ড্যাশবোর্ড');
    }
  });
})();
