// Global Trade Shifts News Aggregator - JavaScript

class NewsAggregator {
    constructor() {
        this.newsData = [
            {
                "id": 1,
                "headline": "Apple Expands Manufacturing Operations in India, Reducing China Dependence",
                "source": "Reuters",
                "category": "India",
                "publishedDate": "2025-08-09",
                "excerpt": "Tech giant Apple continues its diversification strategy by investing $2.5 billion in Indian manufacturing facilities, part of broader supply chain restructuring efforts.",
                "url": "https://reuters.com/sample",
                "featured": true
            },
            {
                "id": 2,
                "headline": "Vietnam Emerges as Top Destination for Chinese Manufacturing Investment",
                "source": "Bloomberg",
                "category": "Vietnam", 
                "publishedDate": "2025-08-08",
                "excerpt": "Foreign direct investment from China to Vietnam reaches record highs as manufacturers seek lower costs and reduced geopolitical risks.",
                "url": "https://bloomberg.com/sample",
                "featured": true
            },
            {
                "id": 3,
                "headline": "Samsung Shifts Smartphone Production to Philippines Amid Trade Tensions",
                "source": "Economic Times",
                "category": "Philippines",
                "publishedDate": "2025-08-07",
                "excerpt": "South Korean electronics giant Samsung announces new production facilities in the Philippines as part of supply chain diversification strategy.",
                "url": "https://economictimes.com/sample"
            },
            {
                "id": 4,
                "headline": "Tesla Considers India as Alternative Hub for Asia-Pacific Operations",
                "source": "Financial Times",
                "category": "India",
                "publishedDate": "2025-08-06",
                "excerpt": "Electric vehicle manufacturer Tesla explores establishing major manufacturing presence in India to serve regional markets.",
                "url": "https://ft.com/sample"
            },
            {
                "id": 5,
                "headline": "Thai Government Launches Incentives to Attract Chinese Manufacturers",
                "source": "Nikkei Asia",
                "category": "Southeast Asia",
                "publishedDate": "2025-08-05",
                "excerpt": "Thailand introduces new tax incentives and infrastructure improvements to position itself as preferred destination for relocating manufacturers.",
                "url": "https://nikkei.com/sample"
            },
            {
                "id": 6,
                "headline": "Intel Expands Semiconductor Manufacturing in Vietnam",
                "source": "Wall Street Journal",
                "category": "Vietnam",
                "publishedDate": "2025-08-04",
                "excerpt": "Chipmaker Intel announces $5 billion investment in Vietnamese semiconductor facilities as part of supply chain resilience strategy.",
                "url": "https://wsj.com/sample"
            },
            {
                "id": 7,
                "headline": "Indian Textile Industry Benefits from China Trade Disruptions",
                "source": "Business Today",
                "category": "India",
                "publishedDate": "2025-08-03",
                "excerpt": "Indian textile manufacturers report significant growth as global brands diversify sourcing away from Chinese suppliers.",
                "url": "https://businesstoday.com/sample"
            },
            {
                "id": 8,
                "headline": "Southeast Asia Sees 40% Increase in Manufacturing FDI",
                "source": "Asian Development Bank",
                "category": "Southeast Asia",
                "publishedDate": "2025-08-02",
                "excerpt": "Regional report shows unprecedented levels of foreign direct investment in manufacturing sector across ASEAN nations.",
                "url": "https://adb.org/sample"
            }
        ];
        
        this.categories = ["All News", "India", "Vietnam", "Philippines", "Southeast Asia"];
        this.sources = [
            "Reuters", "Bloomberg", "Economic Times", "Financial Times", 
            "Nikkei Asia", "Wall Street Journal", "Business Today", "Asian Development Bank"
        ];
        
        this.currentFilter = "All News";
        this.currentSearchTerm = "";
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderNews();
        this.renderSidebar();
        this.setupBackToTop();
        this.loadUserPreferences();
    }

    setupEventListeners() {
        // Mobile menu toggle
        const mobileMenuToggle = document.getElementById('mobileMenuToggle');
        const headerNav = document.getElementById('headerNav');
        
        if (mobileMenuToggle && headerNav) {
            mobileMenuToggle.addEventListener('click', () => {
                headerNav.classList.toggle('active');
            });
        }

        // Navigation filters
        document.querySelectorAll('.nav__item').forEach(item => {
            item.addEventListener('click', (e) => {
                const category = e.target.getAttribute('data-category');
                this.setFilter(category);
                this.updateNavigation(e.target);
                
                // Close mobile menu if open
                if (headerNav) {
                    headerNav.classList.remove('active');
                }
            });
        });

        // Sidebar category tags
        document.querySelectorAll('.category-tag').forEach(tag => {
            tag.addEventListener('click', (e) => {
                const category = e.target.getAttribute('data-category');
                this.setFilter(category);
                this.updateCategoryTags(e.target);
                this.updateNavigation(document.querySelector(`[data-category="${category}"]`));
            });
        });

        // Search functionality
        const searchInput = document.getElementById('searchInput');
        const searchButton = document.getElementById('searchButton');
        
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.currentSearchTerm = e.target.value.toLowerCase();
                this.debounce(() => this.renderNews(), 300);
            });

            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.renderNews();
                }
            });
        }

        if (searchButton) {
            searchButton.addEventListener('click', () => {
                this.renderNews();
            });
        }

        // Reset filters
        const resetButton = document.getElementById('resetFilters');
        if (resetButton) {
            resetButton.addEventListener('click', () => {
                this.resetFilters();
            });
        }

        // Newsletter signup
        const newsletterForm = document.getElementById('newsletterForm');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleNewsletterSignup(e);
            });
        }

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.header') && headerNav && headerNav.classList.contains('active')) {
                headerNav.classList.remove('active');
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // ESC key closes mobile menu
            if (e.key === 'Escape') {
                // Close mobile menu
                if (headerNav && headerNav.classList.contains('active')) {
                    headerNav.classList.remove('active');
                }
            }
            
            // Ctrl/Cmd + K focuses search
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                const searchInput = document.getElementById('searchInput');
                if (searchInput) {
                    searchInput.focus();
                }
            }
        });
    }

    setFilter(category) {
        this.currentFilter = category;
        const activeFilterElement = document.getElementById('activeFilter');
        if (activeFilterElement) {
            activeFilterElement.textContent = category;
        }
        this.renderNews();
        this.saveUserPreferences();
    }

    updateNavigation(activeElement) {
        document.querySelectorAll('.nav__item').forEach(item => {
            item.classList.remove('nav__item--active');
        });
        if (activeElement) {
            activeElement.classList.add('nav__item--active');
        }
    }

    updateCategoryTags(activeElement) {
        document.querySelectorAll('.category-tag').forEach(tag => {
            tag.classList.remove('category-tag--active');
        });
        if (activeElement) {
            activeElement.classList.add('category-tag--active');
        }
    }

    resetFilters() {
        this.currentFilter = "All News";
        this.currentSearchTerm = "";
        
        const searchInput = document.getElementById('searchInput');
        const activeFilter = document.getElementById('activeFilter');
        
        if (searchInput) searchInput.value = "";
        if (activeFilter) activeFilter.textContent = "All News";
        
        // Reset navigation
        document.querySelectorAll('.nav__item').forEach(item => {
            item.classList.remove('nav__item--active');
        });
        const allNewsNavItem = document.querySelector('[data-category="All News"].nav__item');
        if (allNewsNavItem) {
            allNewsNavItem.classList.add('nav__item--active');
        }
        
        // Reset category tags
        document.querySelectorAll('.category-tag').forEach(tag => {
            tag.classList.remove('category-tag--active');
        });
        const allNewsCategoryTag = document.querySelector('[data-category="All News"].category-tag');
        if (allNewsCategoryTag) {
            allNewsCategoryTag.classList.add('category-tag--active');
        }
        
        this.renderNews();
        this.saveUserPreferences();
    }

    getFilteredNews() {
        let filteredNews = this.newsData;
        
        // Filter by category
        if (this.currentFilter !== "All News") {
            filteredNews = filteredNews.filter(article => article.category === this.currentFilter);
        }
        
        // Filter by search term
        if (this.currentSearchTerm) {
            filteredNews = filteredNews.filter(article =>
                article.headline.toLowerCase().includes(this.currentSearchTerm) ||
                article.excerpt.toLowerCase().includes(this.currentSearchTerm) ||
                article.source.toLowerCase().includes(this.currentSearchTerm)
            );
        }
        
        return filteredNews;
    }

    renderNews() {
        this.showLoading();
        
        setTimeout(() => {
            const filteredNews = this.getFilteredNews();
            const featuredNews = filteredNews.filter(article => article.featured);
            const regularNews = filteredNews.filter(article => !article.featured);
            
            this.renderFeaturedNews(featuredNews);
            this.renderRegularNews(regularNews);
            this.hideLoading();
            
            if (filteredNews.length === 0) {
                this.showNoResults();
            } else {
                this.hideNoResults();
            }
        }, 300);
    }

    renderFeaturedNews(featuredNews) {
        const container = document.getElementById('featuredGrid');
        if (!container) return;
        
        if (featuredNews.length === 0) {
            container.innerHTML = '<p class="no-featured">No featured articles match your criteria.</p>';
            return;
        }
        
        container.innerHTML = featuredNews.map(article => `
            <article class="featured-card" onclick="window.open('${article.url}', '_blank')">
                <div class="featured-card__content">
                    <span class="featured-card__category">${article.category}</span>
                    <h3 class="featured-card__headline">${article.headline}</h3>
                    <p class="featured-card__excerpt">${article.excerpt}</p>
                    <div class="featured-card__meta">
                        <span class="card__source">${article.source}</span>
                        <span class="card__date">${this.formatDate(article.publishedDate)}</span>
                    </div>
                </div>
            </article>
        `).join('');
    }

    renderRegularNews(regularNews) {
        const container = document.getElementById('newsContainer');
        if (!container) return;
        
        if (regularNews.length === 0) {
            container.innerHTML = '<p class="no-regular">No regular articles match your criteria.</p>';
            return;
        }
        
        container.innerHTML = regularNews.map(article => `
            <article class="news-card" onclick="window.open('${article.url}', '_blank')">
                <div class="news-card__content">
                    <span class="news-card__category">${article.category}</span>
                    <h3 class="news-card__headline">${article.headline}</h3>
                    <p class="news-card__excerpt">${article.excerpt}</p>
                    <div class="news-card__footer">
                        <div class="news-card__meta">
                            <div class="card__source">${article.source}</div>
                            <div class="card__date">${this.formatDate(article.publishedDate)}</div>
                        </div>
                    </div>
                </div>
            </article>
        `).join('');
    }

    renderSidebar() {
        this.renderLatestUpdates();
        this.renderSources();
    }

    renderLatestUpdates() {
        const container = document.getElementById('latestUpdates');
        if (!container) return;
        
        const recentNews = this.newsData
            .sort((a, b) => new Date(b.publishedDate) - new Date(a.publishedDate))
            .slice(0, 4);
        
        container.innerHTML = recentNews.map(article => `
            <div class="latest-update" onclick="window.open('${article.url}', '_blank')">
                <h4 class="latest-update__headline">${article.headline}</h4>
                <div class="latest-update__meta">
                    <span class="card__source">${article.source}</span> • 
                    <span class="card__date">${this.formatDate(article.publishedDate)}</span>
                </div>
            </div>
        `).join('');
    }

    renderSources() {
        const container = document.getElementById('sourcesList');
        if (!container) return;
        
        container.innerHTML = this.sources.map(source => `
            <div class="source-item">${source}</div>
        `).join('');
    }

    handleNewsletterSignup(e) {
        const email = e.target.querySelector('input[type="email"]').value;
        
        // Simulate API call
        const button = e.target.querySelector('.newsletter__button');
        const originalText = button.textContent;
        
        button.textContent = 'Subscribing...';
        button.disabled = true;
        
        setTimeout(() => {
            button.textContent = 'Subscribed!';
            button.style.backgroundColor = 'var(--color-success)';
            e.target.querySelector('input[type="email"]').value = '';
            
            this.showNotification(`Successfully subscribed ${email} to our newsletter!`);
            
            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
                button.style.backgroundColor = '';
            }, 2000);
        }, 1000);
    }

    setupBackToTop() {
        const backToTopBtn = document.getElementById('backToTop');
        if (!backToTopBtn) return;
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.remove('hidden');
            } else {
                backToTopBtn.classList.add('hidden');
            }
        });
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    showLoading() {
        const loadingState = document.getElementById('loadingState');
        const featuredNews = document.getElementById('featuredNews');
        const newsGrid = document.getElementById('newsGrid');
        
        if (loadingState) loadingState.classList.remove('hidden');
        if (featuredNews) featuredNews.style.opacity = '0.5';
        if (newsGrid) newsGrid.style.opacity = '0.5';
    }

    hideLoading() {
        const loadingState = document.getElementById('loadingState');
        const featuredNews = document.getElementById('featuredNews');
        const newsGrid = document.getElementById('newsGrid');
        
        if (loadingState) loadingState.classList.add('hidden');
        if (featuredNews) featuredNews.style.opacity = '1';
        if (newsGrid) newsGrid.style.opacity = '1';
    }

    showNoResults() {
        const noResults = document.getElementById('noResults');
        if (noResults) noResults.classList.remove('hidden');
    }

    hideNoResults() {
        const noResults = document.getElementById('noResults');
        if (noResults) noResults.classList.add('hidden');
    }

    showNotification(message) {
        // Create a simple notification
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: var(--color-success);
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            z-index: 1001;
            font-weight: 500;
            box-shadow: var(--shadow-lg);
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffTime = Math.abs(now - date);
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 0) {
            return 'Today';
        } else if (diffDays === 1) {
            return 'Yesterday';
        } else if (diffDays < 7) {
            return `${diffDays} days ago`;
        } else {
            return date.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
            });
        }
    }

    debounce(func, wait) {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(func, wait);
    }

    saveUserPreferences() {
        // Note: LocalStorage is not available in the sandbox environment
        // This is just for demonstration of the intended functionality
        try {
            const preferences = {
                filter: this.currentFilter,
                timestamp: new Date().toISOString()
            };
            // localStorage.setItem('newsPreferences', JSON.stringify(preferences));
        } catch (e) {
            // Silently handle localStorage not being available
        }
    }

    loadUserPreferences() {
        try {
            // const saved = localStorage.getItem('newsPreferences');
            // if (saved) {
            //     const preferences = JSON.parse(saved);
            //     this.setFilter(preferences.filter);
            // }
        } catch (e) {
            // Silently handle localStorage not being available
        }
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    window.app = new NewsAggregator();
    
    // Add smooth scrolling to all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Fallback initialization if DOMContentLoaded has already fired
if (document.readyState === 'loading') {
    // DOM is still loading
    document.addEventListener('DOMContentLoaded', function() {
        if (!window.app) {
            window.app = new NewsAggregator();
        }
    });
} else {
    // DOM is already loaded
    if (!window.app) {
        window.app = new NewsAggregator();
    }
}