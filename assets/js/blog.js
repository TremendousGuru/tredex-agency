/**
 * TREDEX Blog System - assets/js/blog.js
 * Fully upgraded: Safe routing, WebP images, pagination, filtering, mobile-optimized
 */

(function() {
    'use strict';

    // Safe base path resolution - prevents broken links across environments
    const BLOG_BASE_PATH = "./blog/";
    const IMAGE_BASE_PATH = "./assets/images/blog/";
    const ARTICLES_PER_PAGE = 6;

    // Blog Articles Data - 16 posts with WebP images and SEO metadata
    const blogArticles = [
        {
            id: 1,
            title: "Is Shopify Worth It in 2026? A Data-Driven Analysis",
            slug: "is-shopify-worth-it-2026",
            url: "is-shopify-worth-it-2026.html",
            category: "shopify",
            categoryLabel: "Shopify",
            excerpt: "We break down Shopify's pricing, features, and ROI to help you decide if it's the right platform for your e-commerce goals in 2026.",
            date: "May 2026",
            readTime: "8 min read",
            image: IMAGE_BASE_PATH + "is-shopify-worth-it-2026.webp"
        },
        {
            id: 2,
            title: "7 Costly Shopify Mistakes New Store Owners Make",
            slug: "shopify-mistakes-to-avoid",
            url: "shopify-mistakes-to-avoid.html",
            category: "shopify",
            categoryLabel: "Shopify",
            excerpt: "Avoid these common pitfalls that kill conversions and waste ad spend. Learn what to fix before you launch your Shopify store.",
            date: "May 2026",
            readTime: "6 min read",
            image: IMAGE_BASE_PATH + "shopify-mistakes-to-avoid.webp"
        },
        {
            id: 3,
            title: "What NOT to Sell on Shopify (And What to Sell Instead)",
            slug: "what-not-to-sell-on-shopify",
            url: "what-not-to-sell-on-shopify.html",
            category: "strategy",
            categoryLabel: "E-commerce Strategy",
            excerpt: "Not all products are created equal. Discover which niches struggle on Shopify and which ones thrive with the right strategy.",
            date: "April 2026",
            readTime: "7 min read",
            image: IMAGE_BASE_PATH + "what-not-to-sell-on-shopify.webp"
        },
        {
            id: 4,
            title: "The Hidden Downsides of Shopify Nobody Talks About",
            slug: "shopify-downsides",
            url: "shopify-downsides.html",
            category: "shopify",
            categoryLabel: "Shopify",
            excerpt: "Shopify is powerful, but it's not perfect. We reveal the platform limitations you should know before committing.",
            date: "April 2026",
            readTime: "9 min read",
            image: IMAGE_BASE_PATH + "shopify-downsides.webp"
        },
        {
            id: 5,
            title: "Why 90% of Shopify Stores Fail (And How to Be in the 10%)",
            slug: "why-shopify-stores-fail",
            url: "why-shopify-stores-fail.html",
            category: "strategy",
            categoryLabel: "E-commerce Strategy",
            excerpt: "Most Shopify stores shut down within 6 months. Learn the real reasons why and the exact framework to beat the odds.",
            date: "March 2026",
            readTime: "10 min read",
            image: IMAGE_BASE_PATH + "why-shopify-stores-fail.webp"
        },
        {
            id: 6,
            title: "How to Get 1,000 Daily Visitors to Your Store (Without Ads)",
            slug: "1000-daily-shopify-visitors",
            url: "1000-daily-shopify-visitors.html",
            category: "growth",
            categoryLabel: "Growth & Marketing",
            excerpt: "Organic traffic strategies that actually work. Build a sustainable visitor pipeline without burning cash on ads.",
            date: "March 2026",
            readTime: "11 min read",
            image: IMAGE_BASE_PATH + "1000-daily-shopify-visitors.webp"
        },
        {
            id: 7,
            title: "The Real Disadvantages of E-commerce (And How to Overcome Them)",
            slug: "ecommerce-disadvantages",
            url: "ecommerce-disadvantages.html",
            category: "strategy",
            categoryLabel: "E-commerce Strategy",
            excerpt: "E-commerce isn't easy money. We address the hard truths and give you actionable solutions to thrive anyway.",
            date: "February 2026",
            readTime: "8 min read",
            image: IMAGE_BASE_PATH + "ecommerce-disadvantages.webp"
        },
        {
            id: 8,
            title: "The Complete E-commerce Success Guide for 2026",
            slug: "ecommerce-success-guide",
            url: "ecommerce-success-guide.html",
            category: "strategy",
            categoryLabel: "E-commerce Strategy",
            excerpt: "Your roadmap from zero to profitable store. Step-by-step strategies for launch, growth, and scaling.",
            date: "February 2026",
            readTime: "15 min read",
            image: IMAGE_BASE_PATH + "ecommerce-success-guide.webp"
        },
        {
            id: 9,
            title: "The 4 Types of E-commerce Models (And Which One Fits You)",
            slug: "types-of-ecommerce-models",
            url: "types-of-ecommerce-models.html",
            category: "strategy",
            categoryLabel: "E-commerce Strategy",
            excerpt: "B2C, B2B, C2C, D2C—understand each model's pros, cons, and which aligns with your business goals.",
            date: "January 2026",
            readTime: "7 min read",
            image: IMAGE_BASE_PATH + "types-of-ecommerce-models.webp"
        },
        {
            id: 10,
            title: "The 7 Pillars of a Profitable E-commerce Business",
            slug: "pillars-of-ecommerce-success",
            url: "pillars-of-ecommerce-success.html",
            category: "strategy",
            categoryLabel: "E-commerce Strategy",
            excerpt: "Master these seven fundamentals to build a store that generates consistent, scalable revenue.",
            date: "January 2026",
            readTime: "9 min read",
            image: IMAGE_BASE_PATH + "pillars-of-ecommerce-success.webp"
        },
        {
            id: 11,
            title: "The 5 C's and 3 C's Framework for E-commerce Growth",
            slug: "c-and-rules-ecommerce-guide",
            url: "c-and-rules-ecommerce-guide.html",
            category: "strategy",
            categoryLabel: "E-commerce Strategy",
            excerpt: "A simple but powerful mental model to evaluate opportunities, prioritize tasks, and accelerate growth.",
            date: "December 2025",
            readTime: "6 min read",
            image: IMAGE_BASE_PATH + "c-and-rules-ecommerce-guide.webp"
        },
        {
            id: 12,
            title: "Most Profitable Online Businesses to Start in 2026",
            slug: "most-profitable-online-businesses-2026",
            url: "most-profitable-online-businesses-2026.html",
            category: "strategy",
            categoryLabel: "E-commerce Strategy",
            excerpt: "Data-backed analysis of high-margin, low-competition niches ready for new entrants this year.",
            date: "December 2025",
            readTime: "10 min read",
            image: IMAGE_BASE_PATH + "most-profitable-online-businesses-2026.webp"
        },
        {
            id: 13,
            title: "Will AI Replace E-commerce? The Truth About Automation",
            slug: "will-ai-replace-ecommerce",
            url: "will-ai-replace-ecommerce.html",
            category: "ai",
            categoryLabel: "AI & Future Trends",
            excerpt: "AI is transforming e-commerce—but not how you think. Learn what to automate and what to keep human.",
            date: "November 2025",
            readTime: "8 min read",
            image: IMAGE_BASE_PATH + "will-ai-replace-ecommerce.webp"
        },
        {
            id: 14,
            title: "The 5 Biggest Problems in E-commerce Today (And Solutions)",
            slug: "biggest-ecommerce-problems",
            url: "biggest-ecommerce-problems.html",
            category: "strategy",
            categoryLabel: "E-commerce Strategy",
            excerpt: "From cart abandonment to ad fatigue, we tackle the industry's toughest challenges with proven fixes.",
            date: "November 2025",
            readTime: "9 min read",
            image: IMAGE_BASE_PATH + "biggest-ecommerce-problems.webp"
        },
        {
            id: 15,
            title: "The 80/20 Rule in E-commerce: Focus on What Actually Moves the Needle",
            slug: "80-20-rule-ecommerce-sales",
            url: "80-20-rule-ecommerce-sales.html",
            category: "strategy",
            categoryLabel: "E-commerce Strategy",
            excerpt: "Apply the Pareto Principle to your store: identify the 20% of efforts that drive 80% of your results.",
            date: "October 2025",
            readTime: "7 min read",
            image: IMAGE_BASE_PATH + "80-20-rule-ecommerce-sales.webp"
        },
        {
            id: 16,
            title: "The 60-30-10 Sales Rule: A Simple Framework for Predictable Revenue",
            slug: "60-30-10-sales-rule",
            url: "60-30-10-sales-rule.html",
            category: "growth",
            categoryLabel: "Growth & Marketing",
            excerpt: "Allocate your efforts using this time-tested ratio to build a balanced, scalable sales engine.",
            date: "October 2025",
            readTime: "6 min read",
            image: IMAGE_BASE_PATH + "60-30-10-sales-rule.webp"
        }
    ];

    // State management
    let currentPage = 1;
    let currentCategory = 'all';
    let filteredArticles = [...blogArticles];

    // DOM Elements cache
    let blogGrid = null;
    let blogPagination = null;
    let filterButtons = null;

    // Safe URL builder - prevents broken links across all environments
    function getBlogUrl(article) {
        return BLOG_BASE_PATH + article.url;
    }

    // Safe image path builder
    function getImagePath(slug) {
        return IMAGE_BASE_PATH + slug + ".webp";
    }

    // Get icon based on category
    function getIconForCategory(category) {
        const icons = {
            shopify: 'store',
            strategy: 'chart-line',
            growth: 'rocket',
            ai: 'brain'
        };
        return icons[category] || 'newspaper';
    }

    // Generate blog card HTML with WebP image support
    function generateCardHTML(article) {
        return `
            <article class="blog-card" data-category="${article.category}">
                <div class="blog-card__image">
                    <img src="${article.image}" alt="${article.title}" loading="lazy" onerror="this.parentElement.innerHTML='<i class=\\'fas fa-${getIconForCategory(article.category)}\\' aria-hidden=\\'true\\'></i>'">
                </div>
                <div class="blog-card__content">
                    <span class="blog-card__category">${article.categoryLabel}</span>
                    <h3 class="blog-card__title">${article.title}</h3>
                    <p class="blog-card__excerpt">${article.excerpt}</p>
                    <a href="${getBlogUrl(article)}" class="blog-card__link" data-slug="${article.slug}">
                        Read Article <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </article>
        `;
    }

    // Render article cards to grid
    function renderArticles() {
        if (!blogGrid) return;
        
        const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;
        const endIndex = startIndex + ARTICLES_PER_PAGE;
        const pageArticles = filteredArticles.slice(startIndex, endIndex);
        
        if (pageArticles.length === 0) {
            blogGrid.innerHTML = `
                <div style="grid-column:1/-1;text-align:center;padding:60px 24px;color:var(--color-subtext)">
                    <i class="fas fa-search" style="font-size:32px;margin-bottom:16px;display:block"></i>
                    <p>No articles found in this category.</p>
                    <button class="btn btn-secondary" onclick="resetFilters()" style="margin-top:16px">View All Articles</button>
                </div>
            `;
            return;
        }
        
        blogGrid.innerHTML = pageArticles.map(generateCardHTML).join('');
    }

    // Render pagination controls with proper state
    function renderPagination() {
        if (!blogPagination) return;
        
        const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE);
        
        if (totalPages <= 1) {
            blogPagination.innerHTML = '';
            return;
        }
        
        let html = '';
        
        // Previous button
        html += `<button class="pagination-btn" data-action="prev" ${currentPage === 1 ? 'disabled' : ''} aria-label="Previous page">
            <i class="fas fa-chevron-left"></i>
        </button>`;
        
        // Page numbers with ellipsis for many pages
        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) {
                html += `<button class="pagination-btn ${i === currentPage ? 'active' : ''}" data-page="${i}" aria-label="Page ${i}" ${i === currentPage ? 'aria-current="page"' : ''}>${i}</button>`;
            }
        } else {
            // Always show first, last, current, and neighbors
            const pages = new Set([1, totalPages, currentPage]);
            if (currentPage > 1) pages.add(currentPage - 1);
            if (currentPage < totalPages) pages.add(currentPage + 1);
            
            let last = 0;
            [...pages].sort((a, b) => a - b).forEach(page => {
                if (page - last > 1) {
                    html += `<span class="pagination-btn" disabled>...</span>`;
                }
                html += `<button class="pagination-btn ${page === currentPage ? 'active' : ''}" data-page="${page}" aria-label="Page ${page}" ${page === currentPage ? 'aria-current="page"' : ''}>${page}</button>`;
                last = page;
            });
        }
        
        // Next button
        html += `<button class="pagination-btn" data-action="next" ${currentPage === totalPages ? 'disabled' : ''} aria-label="Next page">
            <i class="fas fa-chevron-right"></i>
        </button>`;
        
        blogPagination.innerHTML = html;
    }

    // Filter articles by category
    function filterArticles(category) {
        currentCategory = category;
        currentPage = 1;
        
        filteredArticles = category === 'all' 
            ? [...blogArticles] 
            : blogArticles.filter(article => article.category === category);
        
        renderArticles();
        renderPagination();
        scrollToTop();
        updateFilterButtons();
    }

    // Reset to all articles
    window.resetFilters = function() {
        filterArticles('all');
    };

    // Update filter button active states
    function updateFilterButtons() {
        if (!filterButtons) return;
        filterButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.category === currentCategory);
        });
    }

    // Change page with validation
    function changePage(page) {
        const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE);
        if (page < 1 || page > totalPages || page === currentPage) return;
        
        currentPage = page;
        renderArticles();
        renderPagination();
        scrollToTop();
    }

    // Smooth scroll to top
    function scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Handle pagination clicks
    function handlePaginationClick(e) {
        const btn = e.target.closest('.pagination-btn');
        if (!btn || btn.disabled) return;
        
        const action = btn.dataset.action;
        const page = btn.dataset.page;
        
        if (action === 'prev') {
            changePage(currentPage - 1);
        } else if (action === 'next') {
            changePage(currentPage + 1);
        } else if (page) {
            changePage(parseInt(page, 10));
        }
    }

    // Handle filter button clicks
    function handleFilterClick(e) {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        
        const category = btn.dataset.category;
        if (category && category !== currentCategory) {
            filterArticles(category);
        }
    }

    // Handle article link clicks (enhanced tracking ready)
    function handleArticleClick(e) {
        const link = e.target.closest('.blog-card__link');
        if (!link) return;
        
        // Analytics hook - can be extended for tracking
        const slug = link.dataset.slug;
        if (slug && window.gtag) {
            gtag('event', 'blog_click', {
                'event_category': 'engagement',
                'event_label': slug
            });
        }
    }

    // Setup all event listeners
    function setupEventListeners() {
        // Filter buttons
        if (filterButtons) {
            filterButtons.forEach(btn => {
                btn.addEventListener('click', handleFilterClick);
            });
        }
        
        // Pagination
        if (blogPagination) {
            blogPagination.addEventListener('click', handlePaginationClick);
        }
        
        // Article links (delegated)
        if (blogGrid) {
            blogGrid.addEventListener('click', handleArticleClick);
        }
        
        // Keyboard navigation for accessibility
        document.addEventListener('keydown', (e) => {
            if (!blogPagination) return;
            const activeBtn = document.activeElement;
            if (activeBtn && activeBtn.classList.contains('pagination-btn')) {
                if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    changePage(currentPage - 1);
                } else if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    changePage(currentPage + 1);
                }
            }
        });
    }

    // Initialize blog system
    function initBlog() {
        // Cache DOM elements
        blogGrid = document.getElementById('blogGrid');
        blogPagination = document.getElementById('blogPagination');
        filterButtons = document.querySelectorAll('.filter-btn');
        
        // Validate required elements
        if (!blogGrid) {
            console.warn('Blog grid element not found. Blog system may not be on blog.html');
            return;
        }
        
        // Initial render
        renderArticles();
        renderPagination();
        updateFilterButtons();
        
        // Setup interactions
        setupEventListeners();
        
        // Preload images for better UX (progressive enhancement)
        if ('connection' in navigator && navigator.connection.saveData !== true) {
            const images = blogGrid.querySelectorAll('img[loading="lazy"]');
            images.forEach((img, index) => {
                if (index < 6) { // Preload first 6 images
                    const temp = new Image();
                    temp.src = img.src;
                }
            });
        }
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initBlog);
    } else {
        initBlog();
    }

    // Expose public API for external use if needed
    window.TREDEXBlog = {
        getArticle: (slug) => blogArticles.find(a => a.slug === slug),
        getAllArticles: () => [...blogArticles],
        getCurrentState: () => ({ page: currentPage, category: currentCategory, total: filteredArticles.length })
    };

})();