// Application Data
const AppData = {
  sampleDocuments: [
    {
      "id": "DOC001",
      "title": "KMRL Safety Circular SC-2024-15",
      "type": "Safety Report",
      "language": "English",
      "uploadDate": "2024-12-20",
      "summary": "New safety protocols for metro operations during monsoon season. Includes updated emergency procedures, staff training requirements, and equipment maintenance schedules.",
      "keyPoints": [
        "Enhanced drainage system maintenance required",
        "Staff training on flood emergency procedures",
        "Updated signaling system protocols",
        "Passenger safety communication guidelines"
      ],
      "sourceFile": "safety_circular_sc2024_15.pdf",
      "compressedSize": "245KB",
      "originalSize": "1.2MB",
      "category": "Safety"
    },
    {
      "id": "DOC002", 
      "title": "റോളിംഗ് സ്റ്റോക്ക് മെയിന്റനൻസ് റിപ്പോർട്ട്",
      "type": "Maintenance Report",
      "language": "Malayalam",
      "uploadDate": "2024-12-18",
      "summary": "Rolling stock maintenance report covering weekly inspections, part replacements, and performance metrics for December 2024.",
      "keyPoints": [
        "Brake system inspections completed",
        "Door mechanism maintenance due",
        "Air conditioning system performance review",
        "Scheduled component replacements"
      ],
      "sourceFile": "maintenance_report_dec2024.pdf",
      "compressedSize": "180KB",
      "originalSize": "850KB",
      "category": "Maintenance"
    },
    {
      "id": "DOC003",
      "title": "Environmental Impact Assessment - Expansion Phase 2",
      "type": "Environmental Report",
      "language": "English", 
      "uploadDate": "2024-12-15",
      "summary": "Comprehensive environmental impact assessment for KMRL Phase 2 expansion covering noise levels, air quality, and ecological considerations.",
      "keyPoints": [
        "Noise mitigation strategies for residential areas",
        "Air quality monitoring requirements",
        "Tree plantation compensation plan", 
        "Water body protection measures"
      ],
      "sourceFile": "eia_phase2_expansion.pdf",
      "compressedSize": "1.8MB",
      "originalSize": "12.5MB",
      "category": "Environmental"
    },
    {
      "id": "DOC004",
      "title": "HR Policy Update - Remote Work Guidelines",
      "type": "HR Policy",
      "language": "English",
      "uploadDate": "2024-12-12",
      "summary": "Updated human resources policy addressing remote work arrangements, flexible timing, and digital collaboration tools for administrative staff.",
      "keyPoints": [
        "Remote work eligibility criteria",
        "Performance evaluation methods",
        "Digital security requirements",
        "Communication protocols"
      ],
      "sourceFile": "hr_remote_work_policy.pdf",
      "compressedSize": "95KB",
      "originalSize": "420KB", 
      "category": "HR"
    },
    {
      "id": "DOC005",
      "title": "वित्तीय रिपोर्ट Q3 2024",
      "type": "Financial Report",
      "language": "Hindi",
      "uploadDate": "2024-12-10",
      "summary": "Quarterly financial report showing revenue, operational costs, passenger statistics, and budget allocation for Q3 2024.",
      "keyPoints": [
        "Revenue increased by 15% compared to Q2",
        "Operational efficiency improvements",
        "Passenger footfall statistics",
        "Infrastructure investment updates"
      ],
      "sourceFile": "financial_report_q3_2024.pdf",
      "compressedSize": "320KB",
      "originalSize": "1.1MB",
      "category": "Finance"
    }
  ],
  users: [
    {"username": "admin", "password": "admin123", "role": "admin", "name": "Admin User"},
    {"username": "user", "password": "user123", "role": "user", "name": "Regular User"},
    {"username": "manager", "password": "manager123", "role": "user", "name": "Department Manager"}
  ],
  translations: {
    "en": {
      "login": "Login",
      "username": "Username", 
      "password": "Password",
      "dashboard": "Dashboard",
      "search": "Search Documents",
      "upload": "Upload Documents",
      "logout": "Logout",
      "summary": "Summary",
      "keyPoints": "Key Points",
      "sourceFile": "Source File",
      "language": "Language",
      "category": "Category",
      "welcome": "Welcome to KMRL Document Management System",
      "totalDocuments": "Total Documents",
      "compressedStorage": "Compressed Storage",
      "activeUsers": "Active Users",
      "languagesSupported": "Languages Supported",
      "searchPlaceholder": "Search documents...",
      "allCategories": "All Categories",
      "allLanguages": "All Languages",
      "processing": "Processing...",
      "dropFiles": "Drop files here or click to browse",
      "supportsFiles": "Supports PDF, DOC, DOCX, TXT files",
      "recentUploads": "Recent Uploads",
      "userManagement": "User Management",
      "manageUsers": "Manage system users and permissions"
    },
    "ml": {
      "login": "ലോഗിൻ",
      "username": "ഉപയോക്തൃനാമം",
      "password": "പാസ്‌വേഡ്",
      "dashboard": "ഡാഷ്‌ബോർഡ്",
      "search": "ഡോക്യുമെന്റുകൾ തിരയുക",
      "upload": "ഡോക്യുമെന്റുകൾ അപ്‌ലോഡ് ചെയ്യുക",
      "logout": "ലോഗൗട്ട്",
      "summary": "സംഗ്രഹം",
      "keyPoints": "പ്രധാന പോയിന്റുകൾ",
      "sourceFile": "സോഴ്‌സ് ഫയൽ", 
      "language": "ഭാഷ",
      "category": "വിഭാഗം",
      "welcome": "KMRL ഡോക്യുമെന്റ് മാനേജ്മെന്റ് സിസ്റ്റത്തിലേക്ക് സ്വാഗതം",
      "totalDocuments": "മൊത്തം ഡോക്യുമെന്റുകൾ",
      "compressedStorage": "കംപ്രസ്സ് ചെയ്ത സ്റ്റോറേജ്",
      "activeUsers": "സജീവ ഉപയോക്താക്കൾ",
      "languagesSupported": "പിന്തുണയ്ക്കുന്ന ഭാഷകൾ",
      "searchPlaceholder": "ഡോക്യുമെന്റുകൾ തിരയുക...",
      "allCategories": "എല്ലാ വിഭാഗങ്ങളും",
      "allLanguages": "എല്ലാ ഭാഷകളും",
      "processing": "പ്രോസസ്സിംഗ്...",
      "dropFiles": "ഫയലുകൾ ഇവിടെ ഇടുക അല്ലെങ്കിൽ ബ്രൗസ് ചെയ്യാൻ ക്ലിക്ക് ചെയ്യുക",
      "supportsFiles": "PDF, DOC, DOCX, TXT ഫയലുകൾ പിന്തുണയ്ക്കുന്നു",
      "recentUploads": "സമീപകാല അപ്‌ലോഡുകൾ",
      "userManagement": "ഉപയോക്തൃ മാനേജ്മെന്റ്",
      "manageUsers": "സിസ്റ്റം ഉപയോക്താക്കളെയും അനുമതികളെയും കൈകാര്യം ചെയ്യുക"
    },
    "hi": {
      "login": "लॉगिन",
      "username": "उपयोगकर्ता नाम",
      "password": "पासवर्ड", 
      "dashboard": "डैशबोर्ड",
      "search": "दस्तावेज़ खोजें",
      "upload": "दस्तावेज़ अपलोड करें",
      "logout": "लॉगआउट",
      "summary": "सारांश",
      "keyPoints": "मुख्य बिंदु",
      "sourceFile": "स्रोत फ़ाइल",
      "language": "भाषा", 
      "category": "श्रेणी",
      "welcome": "KMRL दस्तावेज़ प्रबंधन प्रणाली में आपका स्वागत है",
      "totalDocuments": "कुल दस्तावेज़",
      "compressedStorage": "संपीड़ित भंडारण",
      "activeUsers": "सक्रिय उपयोगकर्ता",
      "languagesSupported": "समर्थित भाषाएं",
      "searchPlaceholder": "दस्तावेज़ खोजें...",
      "allCategories": "सभी श्रेणियां",
      "allLanguages": "सभी भाषाएं",
      "processing": "प्रसंस्करण...",
      "dropFiles": "फ़ाइलें यहाँ छोड़ें या ब्राउज़ करने के लिए क्लिक करें",
      "supportsFiles": "PDF, DOC, DOCX, TXT फ़ाइलों का समर्थन करता है",
      "recentUploads": "हाल की अपलोड",
      "userManagement": "उपयोगकर्ता प्रबंधन",
      "manageUsers": "सिस्टम उपयोगकर्ताओं और अनुमतियों का प्रबंधन करें"
    },
    "ta": {
      "login": "உள்நுழைவு",
      "username": "பயனர் பெயர்",
      "password": "கடவுச்சொல்",
      "dashboard": "டாஷ்போர்டு", 
      "search": "ஆவணங்களைத் தேடு",
      "upload": "ஆவணங்களை பதிவேற்று",
      "logout": "வெளியேறு",
      "summary": "சுருக்கம்",
      "keyPoints": "முக்கிய புள்ளிகள்",
      "sourceFile": "மூல கோப்பு",
      "language": "மொழி",
      "category": "வகை",
      "welcome": "KMRL ஆவண மேலாண்மை அமைப்புக்கு வரவேற்கிறோம்",
      "totalDocuments": "மொத்த ஆவணங்கள்",
      "compressedStorage": "அழுத்தப்பட்ட சேமிப்பு",
      "activeUsers": "செயலில் உள்ள பயனர்கள்",
      "languagesSupported": "ஆதரிக்கப்படும் மொழிகள்",
      "searchPlaceholder": "ஆவணங்களைத் தேடுங்கள்...",
      "allCategories": "அனைத்து வகைகளும்",
      "allLanguages": "அனைத்து மொழிகளும்",
      "processing": "செயலாக்கம்...",
      "dropFiles": "கோப்புகளை இங்கே இடுங்கள் அல்லது உலாவ கிளிக் செய்யுங்கள்",
      "supportsFiles": "PDF, DOC, DOCX, TXT கோப்புகளை ஆதரிக்கிறது",
      "recentUploads": "சமீபத்திய பதிவேற்றங்கள்",
      "userManagement": "பயனர் மேலாண்மை",
      "manageUsers": "அமைப்பு பயனர்கள் மற்றும் அனுமதிகளை நிர்வகிக்கவும்"
    }
  }
};

// Global Application State
window.KMRLApp = {
  currentUser: null,
  currentLanguage: 'en',
  currentSection: 'dashboard'
};

// Wait for DOM to be completely loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApplication);
} else {
  initializeApplication();
}

function initializeApplication() {
  console.log('🚀 Initializing KMRL Application...');
  
  // Wait a bit more to ensure all elements are rendered
  setTimeout(() => {
    try {
      // Verify critical elements exist
      const loginForm = document.getElementById('loginForm');
      const loginButton = document.getElementById('loginButton');
      
      if (!loginForm) {
        console.error('❌ Login form not found');
        return;
      }
      
      if (!loginButton) {
        console.error('❌ Login button not found');
        return;
      }
      
      console.log('✅ Critical elements found, setting up application...');
      
      // Check for existing session
      checkExistingSession();
      
      // Setup all event listeners
      setupAllEventListeners();
      
      // Initialize UI
      initializeUI();
      
      console.log('✅ Application initialized successfully');
      
    } catch (error) {
      console.error('❌ Error initializing application:', error);
    }
  }, 100);
}

function checkExistingSession() {
  try {
    const savedUser = localStorage.getItem('kmrl_current_user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      console.log('👤 Found existing session for:', user.name);
      window.KMRLApp.currentUser = user;
      showMainApplication();
      return true;
    }
  } catch (error) {
    console.log('🔄 No valid existing session found');
    localStorage.removeItem('kmrl_current_user');
  }
  return false;
}

function setupAllEventListeners() {
  console.log('🔗 Setting up event listeners...');
  
  // Login Form - Multiple event bindings for reliability
  const loginForm = document.getElementById('loginForm');
  const loginButton = document.getElementById('loginButton');
  
  if (loginForm) {
    // Form submission
    loginForm.addEventListener('submit', handleLoginSubmit);
    
    // Enter key on input fields
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    
    if (usernameInput) {
      usernameInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          processLogin();
        }
      });
    }
    
    if (passwordInput) {
      passwordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          processLogin();
        }
      });
    }
  }
  
  // Direct button click
  if (loginButton) {
    loginButton.addEventListener('click', function(e) {
      e.preventDefault();
      processLogin();
    });
  }
  
  // Navigation buttons - with existence checks
  const navButtons = [
    { id: 'dashboardBtn', section: 'dashboard' },
    { id: 'searchBtn', section: 'search' },
    { id: 'uploadBtn', section: 'upload' },
    { id: 'manageBtn', section: 'manage' }
  ];
  
  navButtons.forEach(button => {
    const element = document.getElementById(button.id);
    if (element) {
      element.addEventListener('click', () => {
        console.log('📍 Navigation to:', button.section);
        showSection(button.section);
      });
    }
  });
  
  // Logout button
  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', performLogout);
  }
  
  // Language selector
  const languageSelect = document.getElementById('languageSelect');
  if (languageSelect) {
    languageSelect.addEventListener('change', function() {
      const newLang = this.value;
      console.log('🌍 Language changed to:', newLang);
      changeLanguage(newLang);
    });
  }
  
  // Search functionality
  const searchButton = document.getElementById('searchSubmit');
  const searchInput = document.getElementById('searchInput');
  
  if (searchButton) {
    searchButton.addEventListener('click', performSearch);
  }
  
  if (searchInput) {
    searchInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        performSearch();
      }
    });
  }
  
  console.log('✅ Event listeners setup complete');
}

function handleLoginSubmit(event) {
  event.preventDefault();
  console.log('📝 Form submitted');
  processLogin();
}

function processLogin() {
  console.log('🔐 Processing login...');
  
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const loginButton = document.getElementById('loginButton');
  
  if (!usernameInput || !passwordInput) {
    console.error('❌ Username or password input not found');
    alert('Login form error. Please refresh the page.');
    return;
  }
  
  const username = usernameInput.value.trim();
  const password = passwordInput.value.trim();
  
  console.log('👤 Login attempt for username:', username);
  
  // Basic validation
  if (!username) {
    alert('Please enter your username.');
    usernameInput.focus();
    return;
  }
  
  if (!password) {
    alert('Please enter your password.');
    passwordInput.focus();
    return;
  }
  
  // Disable login button during processing
  if (loginButton) {
    loginButton.disabled = true;
    loginButton.textContent = 'Logging in...';
  }
  
  // Simulate a brief delay for better UX
  setTimeout(() => {
    // Find matching user
    const user = AppData.users.find(u => u.username === username && u.password === password);
    
    // Re-enable login button
    if (loginButton) {
      loginButton.disabled = false;
      loginButton.textContent = 'Login';
    }
    
    if (user) {
      console.log('✅ Login successful for:', user.name, '(Role:', user.role + ')');
      
      // Store user session
      window.KMRLApp.currentUser = user;
      try {
        localStorage.setItem('kmrl_current_user', JSON.stringify(user));
      } catch (error) {
        console.warn('⚠️ Could not save session to localStorage:', error);
      }
      
      // Show main application
      showMainApplication();
      
    } else {
      console.log('❌ Login failed for username:', username);
      alert('Invalid username or password.\n\nDemo Credentials:\n• Admin: admin / admin123\n• User: user / user123');
      
      // Clear password field
      passwordInput.value = '';
      passwordInput.focus();
    }
  }, 500);
}

function showMainApplication() {
  console.log('🏠 Showing main application...');
  
  const loginPage = document.getElementById('loginPage');
  const mainApp = document.getElementById('mainApp');
  
  if (!loginPage || !mainApp) {
    console.error('❌ Cannot find login page or main app elements');
    return;
  }
  
  // Hide login, show main app
  loginPage.classList.add('hidden');
  mainApp.classList.remove('hidden');
  
  // Update user information
  updateUserInterface();
  
  // Show default section
  showSection('dashboard');
  
  console.log('✅ Main application displayed');
}

function updateUserInterface() {
  const user = window.KMRLApp.currentUser;
  if (!user) return;
  
  console.log('🔄 Updating UI for user:', user.name);
  
  // Update user role display
  const userRole = document.getElementById('userRole');
  if (userRole) {
    userRole.textContent = user.role === 'admin' ? 'Admin' : 'User';
    userRole.className = `status ${user.role === 'admin' ? 'status--success' : 'status--info'}`;
  }
  
  // Show/hide admin features
  const uploadBtn = document.getElementById('uploadBtn');
  const manageBtn = document.getElementById('manageBtn');
  
  if (user.role === 'admin') {
    if (uploadBtn) uploadBtn.classList.remove('hidden');
    if (manageBtn) manageBtn.classList.remove('hidden');
    console.log('👑 Admin features enabled');
  } else {
    if (uploadBtn) uploadBtn.classList.add('hidden');
    if (manageBtn) manageBtn.classList.add('hidden');
    console.log('👤 Regular user features enabled');
  }
  
  // Setup upload functionality for admins
  if (user.role === 'admin') {
    setupUploadFeatures();
  }
}

function showSection(sectionName) {
  console.log('📄 Showing section:', sectionName);
  
  // Hide all sections
  const sections = ['dashboardSection', 'searchSection', 'uploadSection', 'manageSection'];
  sections.forEach(sectionId => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.classList.add('hidden');
    }
  });
  
  // Remove active class from all nav buttons
  const navButtons = document.querySelectorAll('.nav-menu .btn');
  navButtons.forEach(btn => {
    btn.classList.remove('btn--primary');
    btn.classList.add('btn--secondary');
  });
  
  // Show selected section and update nav
  const targetSection = document.getElementById(sectionName + 'Section');
  const targetButton = document.getElementById(sectionName + 'Btn');
  
  if (targetSection) {
    targetSection.classList.remove('hidden');
    window.KMRLApp.currentSection = sectionName;
  }
  
  if (targetButton) {
    targetButton.classList.add('btn--primary');
    targetButton.classList.remove('btn--secondary');
  }
  
  // Initialize section-specific content
  switch(sectionName) {
    case 'dashboard':
      updateDashboardStats();
      break;
    case 'search':
      // Search section is ready by default
      break;
    case 'upload':
      loadUploadHistory();
      break;
    case 'manage':
      loadUserManagement();
      break;
  }
  
  console.log('✅ Section displayed:', sectionName);
}

function updateDashboardStats() {
  console.log('📊 Updating dashboard statistics...');
  
  // Update document count
  const totalDocsElement = document.getElementById('totalDocuments');
  if (totalDocsElement) {
    totalDocsElement.textContent = AppData.sampleDocuments.length;
  }
  
  // Calculate and update compressed storage
  const compressedSizeElement = document.getElementById('compressedSize');
  if (compressedSizeElement) {
    const totalCompressed = AppData.sampleDocuments.reduce((total, doc) => {
      const sizeStr = doc.compressedSize.replace(/[^0-9.]/g, '');
      const size = parseFloat(sizeStr);
      return total + (doc.compressedSize.includes('MB') ? size : size / 1024);
    }, 0);
    
    compressedSizeElement.textContent = `${totalCompressed.toFixed(2)} MB`;
  }
  
  // Update active users count
  const activeUsersElement = document.getElementById('activeUsers');
  if (activeUsersElement) {
    activeUsersElement.textContent = AppData.users.length;
  }
  
  console.log('✅ Dashboard statistics updated');
}

function performLogout() {
  console.log('🚪 Performing logout...');
  
  // Clear session
  window.KMRLApp.currentUser = null;
  window.KMRLApp.currentSection = 'dashboard';
  
  try {
    localStorage.removeItem('kmrl_current_user');
  } catch (error) {
    console.warn('⚠️ Could not clear localStorage:', error);
  }
  
  // Show login page
  const loginPage = document.getElementById('loginPage');
  const mainApp = document.getElementById('mainApp');
  
  if (loginPage && mainApp) {
    mainApp.classList.add('hidden');
    loginPage.classList.remove('hidden');
  }
  
  // Clear login form
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  
  if (usernameInput) usernameInput.value = '';
  if (passwordInput) passwordInput.value = '';
  
  console.log('✅ Logout completed');
}

function changeLanguage(languageCode) {
  console.log('🌍 Changing language to:', languageCode);
  
  window.KMRLApp.currentLanguage = languageCode;
  const translations = AppData.translations[languageCode];
  
  if (!translations) {
    console.error('❌ Translations not found for:', languageCode);
    return;
  }
  
  // Update UI text elements
  const textElements = {
    'loginButton': 'login',
    'usernameLabel': 'username',
    'passwordLabel': 'password',
    'dashboardBtn': 'dashboard',
    'searchBtn': 'search',
    'uploadBtn': 'upload',
    'logoutBtn': 'logout',
    'dashboardTitle': 'dashboard',
    'welcomeMessage': 'welcome',
    'totalDocsLabel': 'totalDocuments',
    'compressedLabel': 'compressedStorage',
    'activeUsersLabel': 'activeUsers',
    'languagesLabel': 'languagesSupported',
    'searchTitle': 'search',
    'searchButtonText': 'search',
    'uploadTitle': 'upload',
    'uploadAreaTitle': 'dropFiles',
    'uploadAreaSubtitle': 'supportsFiles',
    'uploadHistoryTitle': 'recentUploads',
    'manageTitle': 'userManagement',
    'manageSubtitle': 'manageUsers'
  };
  
  Object.keys(textElements).forEach(elementId => {
    const element = document.getElementById(elementId);
    const translationKey = textElements[elementId];
    
    if (element && translations[translationKey]) {
      element.textContent = translations[translationKey];
    }
  });
  
  // Update placeholders
  const searchInput = document.getElementById('searchInput');
  if (searchInput && translations.searchPlaceholder) {
    searchInput.placeholder = translations.searchPlaceholder;
  }
  
  // Update select options
  updateSelectOptionsTranslations(translations);
  
  console.log('✅ Language updated to:', languageCode);
}

function updateSelectOptionsTranslations(translations) {
  const categoryFilter = document.getElementById('categoryFilter');
  const languageFilter = document.getElementById('languageFilter');
  
  if (categoryFilter && categoryFilter.options.length > 0) {
    categoryFilter.options[0].text = translations.allCategories || 'All Categories';
  }
  
  if (languageFilter && languageFilter.options.length > 0) {
    languageFilter.options[0].text = translations.allLanguages || 'All Languages';
  }
}

function performSearch() {
  console.log('🔍 Performing search...');
  
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');
  const languageFilter = document.getElementById('languageFilter');
  
  if (!searchInput) {
    console.error('❌ Search input not found');
    return;
  }
  
  const query = searchInput.value.toLowerCase().trim();
  const categoryValue = categoryFilter ? categoryFilter.value : '';
  const languageValue = languageFilter ? languageFilter.value : '';
  
  console.log('🔍 Search query:', query, 'Category:', categoryValue, 'Language:', languageValue);
  
  if (!query && !categoryValue && !languageValue) {
    const resultsContainer = document.getElementById('searchResults');
    if (resultsContainer) {
      resultsContainer.innerHTML = '';
    }
    return;
  }
  
  // Show processing animation
  const processingIndicator = document.getElementById('processingIndicator');
  if (processingIndicator) {
    processingIndicator.classList.remove('hidden');
  }
  
  // Simulate AI processing with realistic delay
  setTimeout(() => {
    if (processingIndicator) {
      processingIndicator.classList.add('hidden');
    }
    
    // Filter documents
    const filteredDocs = AppData.sampleDocuments.filter(doc => {
      const matchesQuery = !query || 
        doc.title.toLowerCase().includes(query) ||
        doc.summary.toLowerCase().includes(query) ||
        doc.keyPoints.some(point => point.toLowerCase().includes(query));
      
      const matchesCategory = !categoryValue || doc.category === categoryValue;
      const matchesLanguage = !languageValue || doc.language === languageValue;
      
      return matchesQuery && matchesCategory && matchesLanguage;
    });
    
    displaySearchResults(filteredDocs);
    console.log('✅ Search completed, found', filteredDocs.length, 'documents');
    
  }, 2000); // 2 second processing simulation
}

function displaySearchResults(documents) {
  const resultsContainer = document.getElementById('searchResults');
  if (!resultsContainer) {
    console.error('❌ Search results container not found');
    return;
  }
  
  if (documents.length === 0) {
    resultsContainer.innerHTML = `
      <div class="card">
        <div class="card__body">
          <p>No documents found matching your search criteria.</p>
        </div>
      </div>
    `;
    return;
  }
  
  const translations = AppData.translations[window.KMRLApp.currentLanguage];
  
  resultsContainer.innerHTML = documents.map(doc => `
    <div class="result-card">
      <div class="result-header">
        <div>
          <h3 class="result-title">${doc.title}</h3>
          <div class="result-meta">
            <span class="status status--info">${doc.type}</span>
            <span class="status status--success">${doc.language}</span>
            <span class="status status--warning">${doc.category}</span>
          </div>
        </div>
      </div>
      
      <div class="result-summary">
        <strong>${translations.summary}:</strong> ${doc.summary}
      </div>
      
      <div class="result-keypoints">
        <h4>${translations.keyPoints}:</h4>
        <ul class="keypoint-list">
          ${doc.keyPoints.map(point => `<li>${point}</li>`).join('')}
        </ul>
      </div>
      
      <div class="result-footer">
        <div class="source-info">
          <div><strong>${translations.sourceFile}:</strong> ${doc.sourceFile}</div>
          <div><strong>Upload Date:</strong> ${doc.uploadDate}</div>
        </div>
        <div class="compression-info">
          <span class="status status--success">${doc.compressedSize}</span>
          <span>→</span>
          <span class="status status--warning">${doc.originalSize}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function setupUploadFeatures() {
  console.log('📤 Setting up upload features...');
  
  const uploadArea = document.getElementById('uploadArea');
  const fileInput = document.getElementById('fileInput');
  
  if (!uploadArea || !fileInput) {
    console.warn('⚠️ Upload elements not found');
    return;
  }
  
  // Click to browse
  uploadArea.addEventListener('click', () => {
    fileInput.click();
  });
  
  // Drag and drop
  uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
  });
  
  uploadArea.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
  });
  
  uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    const files = Array.from(e.dataTransfer.files);
    handleFileUpload(files);
  });
  
  // File input change
  fileInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    handleFileUpload(files);
  });
  
  console.log('✅ Upload features setup complete');
}

function handleFileUpload(files) {
  if (!files || files.length === 0) return;
  
  console.log('📤 Uploading', files.length, 'files...');
  
  const uploadProgress = document.getElementById('uploadProgress');
  const uploadProgressBar = document.getElementById('uploadProgressBar');
  const compressProgressBar = document.getElementById('compressProgressBar');
  const storeProgressBar = document.getElementById('storeProgressBar');
  
  if (!uploadProgress) {
    console.error('❌ Upload progress elements not found');
    return;
  }
  
  uploadProgress.classList.remove('hidden');
  
  // Simulate upload process with progress animation
  animateProgressBar(uploadProgressBar, 0, 100, 1000, () => {
    console.log('📦 Compressing files...');
    animateProgressBar(compressProgressBar, 0, 100, 1500, () => {
      console.log('💾 Storing in database...');
      animateProgressBar(storeProgressBar, 0, 100, 800, () => {
        uploadProgress.classList.add('hidden');
        
        // Add to upload history
        files.forEach(file => {
          addToUploadHistory({
            name: file.name,
            size: formatFileSize(file.size),
            date: new Date().toLocaleDateString(),
            status: 'Complete'
          });
        });
        
        alert(`Successfully uploaded ${files.length} file(s)!`);
        console.log('✅ Upload completed');
      });
    });
  });
}

function animateProgressBar(progressBar, start, end, duration, callback) {
  if (!progressBar) {
    if (callback) callback();
    return;
  }
  
  const startTime = Date.now();
  
  function updateProgress() {
    const elapsed = Date.now() - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const value = start + (end - start) * progress;
    
    progressBar.style.width = `${value}%`;
    
    if (progress < 1) {
      requestAnimationFrame(updateProgress);
    } else if (callback) {
      setTimeout(callback, 100);
    }
  }
  
  updateProgress();
}

function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function addToUploadHistory(item) {
  const historyList = document.getElementById('uploadHistoryList');
  if (!historyList) return;

  const itemElement = document.createElement('div');
  itemElement.className = 'upload-item';
  itemElement.innerHTML = `
    <div class="upload-item-info">
      <div class="upload-item-name">${item.name}</div>
      <div class="upload-item-details">${item.size} • ${item.date}</div>
    </div>
    <span class="status status--success">${item.status}</span>
  `;
  
  historyList.insertBefore(itemElement, historyList.firstChild);
}

function loadUploadHistory() {
  const historyList = document.getElementById('uploadHistoryList');
  if (!historyList) return;

  historyList.innerHTML = `
    <div class="upload-item">
      <div class="upload-item-info">
        <div class="upload-item-name">safety_manual_2024.pdf</div>
        <div class="upload-item-details">2.3 MB • ${new Date().toLocaleDateString()}</div>
      </div>
      <span class="status status--success">Complete</span>
    </div>
    <div class="upload-item">
      <div class="upload-item-info">
        <div class="upload-item-name">maintenance_schedule.xlsx</div>
        <div class="upload-item-details">1.1 MB • ${new Date().toLocaleDateString()}</div>
      </div>
      <span class="status status--success">Complete</span>
    </div>
  `;
}

function loadUserManagement() {
  const userList = document.getElementById('userList');
  if (!userList) return;

  userList.innerHTML = AppData.users.map(user => `
    <div class="user-item">
      <div class="user-info">
        <div class="user-name">${user.name}</div>
        <div class="user-details">Username: ${user.username} • Role: ${user.role}</div>
      </div>
      <div class="user-actions">
        <button class="btn btn--sm btn--secondary">Edit</button>
        ${user.username !== 'admin' ? '<button class="btn btn--sm btn--outline">Delete</button>' : ''}
      </div>
    </div>
  `).join('');
}

function initializeUI() {
  // Initialize language
  changeLanguage('en');
  
  console.log('✅ UI initialized');
}

// Export functions for debugging
window.KMRLApp.debug = {
  processLogin,
  showMainApplication,
  showSection,
  performSearch,
  changeLanguage
};