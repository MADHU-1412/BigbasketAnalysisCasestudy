// BigBasket Case Study Landing Page - Interactive Features

document.addEventListener('DOMContentLoaded', function() {
    
    // Image loading functionality
    loadAllImages();
    
    // Smooth scrolling for navigation
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.section-title');
    
    // Add click event to section titles for smooth scrolling
    navItems.forEach((title, index) => {
        title.style.cursor = 'pointer';
        title.addEventListener('click', () => {
            sections[index].scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
        
        // Add hover effect
        title.addEventListener('mouseenter', () => {
            title.style.color = '#333';
            title.style.textDecoration = 'underline';
        });
        
        title.addEventListener('mouseleave', () => {
            title.style.color = '#000000';
            title.style.textDecoration = 'none';
        });
    });
    
    // Add click functionality to tags
    const tags = document.querySelectorAll('.tag');
    tags.forEach(tag => {
        tag.style.cursor = 'pointer';
        tag.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
            
            // Show tooltip or navigate to section
            const tagText = this.textContent;
            showTooltip(tagText, this);
        });
    });
    
    // Add click functionality to chart images
    const chartImages = document.querySelectorAll('.chart-item img');
    chartImages.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', function() {
            // Open image in modal
            openImageModal(this.src, this.alt);
        });
    });
    
    // Add click functionality to dashboard images
    const dashboardImages = document.querySelectorAll('.dashboard-main img, .dashboard-secondary img');
    dashboardImages.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', function() {
            openImageModal(this.src, this.alt);
        });
    });
    
    // Add click functionality to query images
    const queryImages = document.querySelectorAll('.query-item img');
    queryImages.forEach(img => {
        img.style.cursor = 'pointer';
        img.addEventListener('click', function() {
            openImageModal(this.src, this.alt);
        });
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all sections for animation
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
    
    // Add scroll progress indicator
    createScrollProgress();
    
    // Add keyboard navigation
    addKeyboardNavigation();
    
    // Add touch gestures for mobile
    addTouchGestures();
    
    // Fix layout issues
    fixLayoutIssues();
});


// Load all images with proper error handling
function loadAllImages() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Set loading state
        img.style.opacity = '0';
        
        // Handle successful load
        img.addEventListener('load', function() {
            this.style.opacity = '1';
            this.classList.add('loaded');
        });
        
        // Handle load errors
        img.addEventListener('error', function() {
            console.error('Failed to load image:', this.src);
            this.style.opacity = '1';
            this.style.border = '2px solid #ff0000';
            this.style.backgroundColor = '#ffeeee';
            this.alt = 'Image failed to load: ' + this.alt;
        });
        
        // Set timeout for images that take too long
        setTimeout(() => {
            if (img.style.opacity === '0') {
                img.style.opacity = '1';
                img.classList.add('loaded');
            }
        }, 5000);
    });
}

// Fix layout issues
function fixLayoutIssues() {
    // Ensure proper spacing
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        if (index < sections.length - 1) {
            section.style.marginBottom = '91px';
        }
    });
    
    // Fix specific section spacing
    const sqlSection = document.querySelector('.sql-section');
    if (sqlSection) {
        sqlSection.style.marginBottom = '63px';
    }
    
    const sqlQueries = document.querySelector('.sql-queries');
    if (sqlQueries) {
        sqlQueries.style.marginBottom = '89px';
    }
    
    const pythonSection = document.querySelector('.python-section');
    if (pythonSection) {
        pythonSection.style.marginBottom = '51px';
    }
    
    const powerbiSection = document.querySelector('.powerbi-section');
    if (powerbiSection) {
        powerbiSection.style.marginBottom = '79px';
    }
    
    // Ensure tags are properly aligned
    const tags = document.querySelectorAll('.tag');
    tags.forEach(tag => {
        tag.style.display = 'inline-flex';
        tag.style.alignItems = 'center';
        tag.style.justifyContent = 'center';
        tag.style.textAlign = 'center';
        tag.style.verticalAlign = 'middle';
    });
}

// Tooltip function
function showTooltip(text, element) {
    // Remove existing tooltips
    const existingTooltips = document.querySelectorAll('.tooltip');
    existingTooltips.forEach(tooltip => tooltip.remove());
    
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = `Click to learn more about ${text}`;
    tooltip.style.cssText = `
        position: absolute;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 8px 12px;
        border-radius: 6px;
        font-size: 14px;
        pointer-events: none;
        z-index: 1000;
        white-space: nowrap;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    document.body.appendChild(tooltip);
    
    // Position tooltip
    const rect = element.getBoundingClientRect();
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
    
    // Show tooltip
    setTimeout(() => {
        tooltip.style.opacity = '1';
    }, 10);
    
    // Hide tooltip after 3 seconds
    setTimeout(() => {
        tooltip.style.opacity = '0';
        setTimeout(() => {
            if (tooltip.parentNode) {
                tooltip.parentNode.removeChild(tooltip);
            }
        }, 300);
    }, 3000);
}

// Image modal function
function openImageModal(src, alt) {
    // Remove existing modals
    const existingModals = document.querySelectorAll('.image-modal');
    existingModals.forEach(modal => modal.remove());
    
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 2000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        position: relative;
        max-width: 90%;
        max-height: 90%;
    `;
    
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    img.style.cssText = `
        width: 100%;
        height: auto;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    `;
    
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    closeBtn.style.cssText = `
        position: absolute;
        top: -40px;
        right: 0;
        background: none;
        border: none;
        color: white;
        font-size: 30px;
        cursor: pointer;
        padding: 5px;
    `;
    
    closeBtn.addEventListener('click', () => {
        modal.style.opacity = '0';
        setTimeout(() => {
            if (modal.parentNode) {
                modal.parentNode.removeChild(modal);
            }
        }, 300);
    });
    
    modalContent.appendChild(img);
    modalContent.appendChild(closeBtn);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
    
    // Show modal
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);
    
    // Close modal on background click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.opacity = '0';
            setTimeout(() => {
                if (modal.parentNode) {
                    modal.parentNode.removeChild(modal);
                }
            }, 300);
        }
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', function closeOnEscape(e) {
        if (e.key === 'Escape') {
            modal.style.opacity = '0';
            setTimeout(() => {
                if (modal.parentNode) {
                    modal.parentNode.removeChild(modal);
                }
            }, 300);
            document.removeEventListener('keydown', closeOnEscape);
        }
    });
}

// Scroll progress indicator
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #1C1C1C, #333);
        z-index: 1000;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// Keyboard navigation
function addKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        const sections = document.querySelectorAll('section');
        const currentSection = getCurrentSection();
        
        switch(e.key) {
            case 'ArrowDown':
            case 'PageDown':
                e.preventDefault();
                navigateToSection(currentSection + 1, sections);
                break;
            case 'ArrowUp':
            case 'PageUp':
                e.preventDefault();
                navigateToSection(currentSection - 1, sections);
                break;
            case 'Home':
                e.preventDefault();
                sections[0].scrollIntoView({ behavior: 'smooth' });
                break;
            case 'End':
                e.preventDefault();
                sections[sections.length - 1].scrollIntoView({ behavior: 'smooth' });
                break;
        }
    });
}

// Get current section
function getCurrentSection() {
    const sections = document.querySelectorAll('section');
    const scrollPosition = window.pageYOffset + window.innerHeight / 2;
    
    for (let i = 0; i < sections.length; i++) {
        const sectionTop = sections[i].offsetTop;
        const sectionBottom = sectionTop + sections[i].offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition <= sectionBottom) {
            return i;
        }
    }
    return 0;
}

// Navigate to section
function navigateToSection(index, sections) {
    if (index >= 0 && index < sections.length) {
        sections[index].scrollIntoView({ behavior: 'smooth' });
    }
}

// Touch gestures for mobile
function addTouchGestures() {
    let startY = 0;
    let startX = 0;
    
    document.addEventListener('touchstart', (e) => {
        startY = e.touches[0].clientY;
        startX = e.touches[0].clientX;
    });
    
    document.addEventListener('touchend', (e) => {
        const endY = e.changedTouches[0].clientY;
        const endX = e.changedTouches[0].clientX;
        const deltaY = startY - endY;
        const deltaX = startX - endX;
        
        // Minimum swipe distance
        const minSwipeDistance = 50;
        
        if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > minSwipeDistance) {
            const sections = document.querySelectorAll('section');
            const currentSection = getCurrentSection();
            
            if (deltaY > 0) {
                // Swipe up - next section
                navigateToSection(currentSection + 1, sections);
            } else {
                // Swipe down - previous section
                navigateToSection(currentSection - 1, sections);
            }
        }
    });
}

// Add loading animation
window.addEventListener('load', () => {
    const loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #FFFFFF;
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 3000;
        transition: opacity 0.5s ease;
    `;
    
    loader.innerHTML = `
        <div style="text-align: center;">
            <div style="width: 50px; height: 50px; border: 3px solid #f3f3f3; border-top: 3px solid #1C1C1C; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 20px;"></div>
            <p style="font-family: 'Lato', sans-serif; font-size: 18px; color: #1C1C1C;">Loading BigBasket Case Study...</p>
        </div>
    `;
    
    document.body.appendChild(loader);
    
    // Add CSS animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);
    
    // Hide loader after content is loaded
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            if (loader.parentNode) {
                loader.parentNode.removeChild(loader);
            }
        }, 500);
    }, 1000);
});

// Performance optimization - lazy load images
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading when DOM is ready
document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Window resize handler to fix layout issues
window.addEventListener('resize', () => {
    fixLayoutIssues();
});
// Back to Top Button
const backToTop = document.getElementById("backToTop");

// Show button after scrolling down 200px
window.addEventListener("scroll", () => {
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
});

// Scroll smoothly to top when clicked
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

