/**
 * Aura Haven Resort & Spa - Main JavaScript File
 * Handles: Sticky Navbar, Swipers, Filtering, Lightbox, Form Validation, Back to Top
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- STICKY NAVBAR BACKGROUND & HEIGHT TRANSITION ---
    const navbar = document.querySelector('.navbar-luxury');
    const handleScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    
    if (navbar) {
        window.addEventListener('scroll', handleScroll);
        // Call immediately in case of page refresh mid-scroll
        handleScroll();
    }

    // --- SMOOTH SCROLLING FOR HASH LINKS ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                const offset = 80; // height of sticky navbar approx
                const targetPosition = targetEl.getBoundingClientRect().top + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- SWIPER INITIALIZATIONS ---
    // Hero Slider (Home Page)
    if (document.querySelector('.swiper-hero')) {
        new Swiper('.swiper-hero', {
            loop: true,
            effect: 'fade',
            fadeEffect: {
                crossFade: true
            },
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            speed: 1000
        });
    }

    // Testimonials Slider (Home & About Pages)
    if (document.querySelector('.swiper-testimonials')) {
        new Swiper('.swiper-testimonials', {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 30,
            autoplay: {
                delay: 4500,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                },
                992: {
                    slidesPerView: 3,
                }
            }
        });
    }

    // --- BACK TO TOP BUTTON ---
    const backToTopBtn = document.querySelector('.back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('active');
            } else {
                backToTopBtn.classList.remove('active');
            }
        });
        
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // --- CLIENT-SIDE FILTERS (Rooms & Gallery Pages) ---
    const filterTabs = document.querySelector('.filter-tabs');
    if (filterTabs) {
        const filterButtons = filterTabs.querySelectorAll('.filter-btn');
        const filterItems = document.querySelectorAll('.filter-item');
        
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Toggle active button class
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filterValue = btn.getAttribute('data-filter');
                
                filterItems.forEach(item => {
                    if (filterValue === 'all' || item.classList.contains(filterValue)) {
                        item.style.display = 'block';
                        // Trigger simple fade-in transition
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 50);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // --- CUSTOM LIGHTBOX GALLERY ---
    const galleryItems = document.querySelectorAll('.gallery-item-trigger');
    const lightbox = document.querySelector('.lightbox-modal');
    
    if (lightbox && galleryItems.length > 0) {
        const lightboxImg = lightbox.querySelector('.lightbox-img');
        const lightboxCaption = lightbox.querySelector('.lightbox-caption');
        const lightboxClose = lightbox.querySelector('.lightbox-close');
        const lightboxNext = lightbox.querySelector('.lightbox-next');
        const lightboxPrev = lightbox.querySelector('.lightbox-prev');
        
        let currentIndex = 0;
        let activeImages = [];
        
        // Helper to update active gallery array based on current visibility (filters)
        const updateActiveImages = () => {
            activeImages = [];
            document.querySelectorAll('.filter-item').forEach(item => {
                if (item.style.display !== 'none') {
                    const imgEl = item.querySelector('.gallery-item img');
                    const triggerEl = item.querySelector('.gallery-item-trigger');
                    if (imgEl && triggerEl) {
                        activeImages.push({
                            src: imgEl.getAttribute('src'),
                            caption: triggerEl.getAttribute('data-caption') || 'Aura Haven Resort'
                        });
                    }
                }
            });
            // If not utilizing filters (e.g. Home page grid)
            if (activeImages.length === 0) {
                document.querySelectorAll('.gallery-item-trigger').forEach(trigger => {
                    const imgEl = trigger.closest('.gallery-item').querySelector('img');
                    if (imgEl) {
                        activeImages.push({
                            src: imgEl.getAttribute('src'),
                            caption: trigger.getAttribute('data-caption') || 'Aura Haven Resort'
                        });
                    }
                });
            }
        };
        
        const openLightbox = (index) => {
            updateActiveImages();
            currentIndex = index;
            if (activeImages.length === 0) return;
            
            // Safety bound check
            if (currentIndex >= activeImages.length) currentIndex = 0;
            if (currentIndex < 0) currentIndex = activeImages.length - 1;
            
            lightboxImg.setAttribute('src', activeImages[currentIndex].src);
            lightboxCaption.textContent = activeImages[currentIndex].caption;
            lightbox.style.display = 'flex';
            document.body.style.overflow = 'hidden'; // Lock page scroll
        };
        
        const closeLightbox = () => {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto'; // Release page scroll
        };
        
        // Add click events to items
        galleryItems.forEach((item, index) => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                // Find matching index in currently active images
                updateActiveImages();
                const clickedSrc = item.closest('.gallery-item').querySelector('img').getAttribute('src');
                const activeIndex = activeImages.findIndex(img => img.src === clickedSrc);
                openLightbox(activeIndex !== -1 ? activeIndex : 0);
            });
        });
        
        lightboxClose.addEventListener('click', closeLightbox);
        
        // Click outside image closes lightbox
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
                closeLightbox();
            }
        });
        
        // Next/Prev buttons
        lightboxNext.addEventListener('click', (e) => {
            e.stopPropagation();
            openLightbox(currentIndex + 1);
        });
        lightboxPrev.addEventListener('click', (e) => {
            e.stopPropagation();
            openLightbox(currentIndex - 1);
        });
        
        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            if (lightbox.style.display === 'flex') {
                if (e.key === 'Escape') closeLightbox();
                if (e.key === 'ArrowRight') openLightbox(currentIndex + 1);
                if (e.key === 'ArrowLeft') openLightbox(currentIndex - 1);
            }
        });
    }

    // --- MODAL ROOM BOOKING AUTO-SELECT ---
    const bookingInquiryModal = document.getElementById('bookingInquiryModal');
    if (bookingInquiryModal) {
        bookingInquiryModal.addEventListener('show.bs.modal', (event) => {
            const button = event.relatedTarget; // Button that triggered modal
            const roomName = button.getAttribute('data-room-name'); // Extract info from data-room-name attribute
            
            if (roomName) {
                const roomSelect = bookingInquiryModal.querySelector('#modalRoomSelect');
                if (roomSelect) {
                    // Match roomSelect option value or text
                    for (let option of roomSelect.options) {
                        if (option.value.toLowerCase() === roomName.toLowerCase() || 
                            option.text.toLowerCase().includes(roomName.toLowerCase())) {
                            roomSelect.value = option.value;
                            break;
                        }
                    }
                }
            }
        });
    }

    // --- CUSTOM LUXURY TOAST NOTIFICATIONS ---
    const showToast = (title, message, isSuccess = true) => {
        // Create dynamic toast structure
        const toastContainer = document.querySelector('.toast-container') || (() => {
            const container = document.createElement('div');
            container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
            container.style.zIndex = '1055';
            document.body.appendChild(container);
            return container;
        })();
        
        const toastId = 'toast_' + Date.now();
        const toastHtml = `
            <div id="${toastId}" class="toast align-items-center text-white bg-${isSuccess ? 'success' : 'danger'} border-0" role="alert" aria-live="assertive" aria-atomic="true" data-bs-delay="4000">
                <div class="d-flex">
                    <div class="toast-body">
                        <strong>${title}</strong>: ${message}
                    </div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
            </div>
        `;
        
        toastContainer.insertAdjacentHTML('beforeend', toastHtml);
        const toastEl = document.getElementById(toastId);
        const bsToast = new bootstrap.Toast(toastEl);
        bsToast.show();
        
        // Remove from DOM after hidden
        toastEl.addEventListener('hidden.bs.toast', () => {
            toastEl.remove();
        });
    };

    // --- FORM SUBMISSION VALIDATION ---
    const validateForm = (form) => {
        let isValid = true;
        const requiredInputs = form.querySelectorAll('[required]');
        
        requiredInputs.forEach(input => {
            // Trim values
            input.value = input.value.trim();
            
            // Standard validation
            if (!input.value) {
                isValid = false;
                input.classList.add('is-invalid');
            } else {
                input.classList.remove('is-invalid');
            }
            
            // Email pattern validation
            if (input.getAttribute('type') === 'email' && input.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    isValid = false;
                    input.classList.add('is-invalid');
                } else {
                    input.classList.remove('is-invalid');
                }
            }

            // Phone validation (optional simple check)
            if (input.getAttribute('type') === 'tel' && input.value) {
                const phoneRegex = /^[+]?[0-9\s-]{7,15}$/;
                if (!phoneRegex.test(input.value)) {
                    isValid = false;
                    input.classList.add('is-invalid');
                } else {
                    input.classList.remove('is-invalid');
                }
            }
        });
        
        return isValid;
    };

    // Initialize all forms with class '.form-luxury'
    document.querySelectorAll('.form-luxury').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (validateForm(form)) {
                // Success Handling
                const formType = form.getAttribute('data-form-type') || 'Inquiry';
                
                // Show luxury visual notification
                showToast(
                    'Success', 
                    `Your ${formType} has been sent successfully. Our team will contact you shortly!`, 
                    true
                );
                
                // Reset form
                form.reset();
                
                // If the form is inside a modal, close the modal
                const modalEl = form.closest('.modal');
                if (modalEl) {
                    const bsModal = bootstrap.Modal.getInstance(modalEl);
                    if (bsModal) {
                        setTimeout(() => {
                            bsModal.hide();
                        }, 1000);
                    }
                }
            } else {
                showToast(
                    'Form Error', 
                    'Please fill in all required fields correctly.', 
                    false
                );
            }
        });
    });

    // Also support quick booking bar form
    const bookingBarForm = document.getElementById('bookingBarForm');
    if (bookingBarForm) {
        bookingBarForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const checkIn = document.getElementById('checkIn').value;
            const checkOut = document.getElementById('checkOut').value;
            const guests = document.getElementById('guests').value;
            
            if (!checkIn || !checkOut || !guests) {
                showToast('Fields Required', 'Please complete all details to check availability.', false);
                return;
            }
            
            // Check-out date must be after check-in date
            if (new Date(checkIn) >= new Date(checkOut)) {
                showToast('Invalid Dates', 'Check-out date must be after Check-in date.', false);
                return;
            }
            
            // Auto open the booking modal and pre-fill details
            const modalEl = document.getElementById('bookingInquiryModal');
            if (modalEl) {
                const bsModal = new bootstrap.Modal(modalEl);
                
                // Pre-fill values
                modalEl.querySelector('#modalCheckIn').value = checkIn;
                modalEl.querySelector('#modalCheckOut').value = checkOut;
                modalEl.querySelector('#modalGuestsSelect').value = guests;
                
                bsModal.show();
            }
        });
    }

});
