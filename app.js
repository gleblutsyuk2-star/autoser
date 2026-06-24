/* ==========================================================================
   DrivePro Premium JavaScript Logics
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Sticky Header & Active Link Tracking
    // ==========================================
    const header = document.getElementById('mainHeader');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        let currentSection = "";
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // ==========================================
    // 2. Mobile Burger Menu
    // ==========================================
    const burgerBtn = document.getElementById('burgerBtn');
    const navMenu = document.getElementById('navMenu');

    if (burgerBtn && navMenu) {
        burgerBtn.addEventListener('click', () => {
            burgerBtn.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                burgerBtn.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // ==========================================
    // 3. CountUp Statistics Animation
    // ==========================================
    const statsSection = document.getElementById('about');
    let animatedStats = false;

    const animateStats = () => {
        if (!statsSection || animatedStats) return;

        const rect = statsSection.getBoundingClientRect();
        const isInView = (rect.top <= window.innerHeight - 100 && rect.bottom >= 0);

        if (isInView) {
            animatedStats = true;
            const nums = document.querySelectorAll('.stat-num');
            
            nums.forEach(num => {
                const target = parseInt(num.getAttribute('data-val'), 10);
                const duration = 2000;
                const startTime = performance.now();

                const updateCount = (currentTime) => {
                    const elapsedTime = currentTime - startTime;
                    const progress = Math.min(elapsedTime / duration, 1);
                    const easeProgress = progress * (2 - progress); // Ease-out
                    const currentVal = Math.floor(easeProgress * target);
                    
                    if (target >= 1000) {
                        num.textContent = currentVal.toLocaleString('ru-RU') + '+';
                    } else {
                        num.textContent = currentVal;
                    }

                    if (progress < 1) {
                        requestAnimationFrame(updateCount);
                    } else {
                        if (target >= 1000) {
                            num.textContent = target.toLocaleString('ru-RU') + '+';
                        } else if (target === 8) {
                            num.textContent = target + ' лет';
                        } else {
                            num.textContent = target;
                        }
                    }
                };

                requestAnimationFrame(updateCount);
            });
        }
    };

    window.addEventListener('scroll', animateStats);
    animateStats(); // Run once in case already visible

    // ==========================================
    // 4. Interactive Services Redesign (Tesla/Porsche Style)
    // ==========================================
    const serviceItems = document.querySelectorAll('.service-menu-item');
    const previewPanels = document.querySelectorAll('.service-preview-panel');

    const activateService = (index) => {
        serviceItems.forEach(item => {
            if (item.getAttribute('data-service') === index) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        previewPanels.forEach(panel => {
            if (panel.getAttribute('data-panel') === index) {
                panel.classList.add('active');
            } else {
                panel.classList.remove('active');
            }
        });
    };

    serviceItems.forEach(item => {
        const index = item.getAttribute('data-service');
        
        // Hover trigger for desktop
        item.addEventListener('mouseenter', () => {
            activateService(index);
        });

        // Click/Touch trigger for mobile
        item.addEventListener('click', (e) => {
            e.preventDefault();
            activateService(index);
        });
    });

    // ==========================================
    // 5. Campaign Timer Countdown
    // ==========================================
    const getNextSunday = () => {
        const now = new Date();
        const nextSunday = new Date(now);
        nextSunday.setDate(now.getDate() + (7 - now.getDay()) % 7);
        nextSunday.setHours(23, 59, 59, 999);
        
        if (now.getDay() === 0 && now.getHours() >= 23) {
            nextSunday.setDate(nextSunday.getDate() + 7);
        }
        return nextSunday;
    };

    const targetDate = getNextSunday();

    const updateTimer = () => {
        const now = new Date().getTime();
        const difference = targetDate.getTime() - now;

        if (difference < 0) {
            clearInterval(timerInterval);
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        const padZero = (num) => String(num).padStart(2, '0');

        const dElem = document.getElementById('days');
        const hElem = document.getElementById('hours');
        const mElem = document.getElementById('minutes');
        const sElem = document.getElementById('seconds');

        if (dElem) dElem.textContent = padZero(days);
        if (hElem) hElem.textContent = padZero(hours);
        if (mElem) mElem.textContent = padZero(minutes);
        if (sElem) sElem.textContent = padZero(seconds);
    };

    const timerInterval = setInterval(updateTimer, 1000);
    updateTimer();

    // ==========================================
    // 6. Interactive Quiz Calculator
    // ==========================================
    const quizContainer = document.getElementById('quizContainer');
    const quizSteps = document.querySelectorAll('.quiz-step');
    const quizProgressBar = document.getElementById('quizProgressBar');
    const currentStepText = document.getElementById('currentStepNum');
    const progressDesc = document.querySelector('.quiz-progress-text');
    const prevBtn = document.getElementById('quizPrevBtn');
    const nextBtn = document.getElementById('quizNextBtn');

    let currentStepIndex = 0;

    const quizProgressStepsData = [
        { progress: 25, title: "Выберите марку автомобиля" },
        { progress: 50, title: "Укажите год выпуска" },
        { progress: 75, title: "Выберите неисправность или тип услуг" },
        { progress: 100, title: "Выберите ваш бонус и оставьте контакты" }
    ];

    const validateStep = (index) => {
        const step = quizSteps[index];
        if (index === 0) {
            const checkedBrand = step.querySelector('input[name="carBrand"]:checked');
            return checkedBrand !== null;
        } else if (index === 1) {
            const checkedYear = step.querySelector('input[name="carYear"]:checked');
            return checkedYear !== null;
        } else if (index === 2) {
            const checkedIssues = step.querySelectorAll('input[name="carIssue"]:checked');
            return checkedIssues.length > 0;
        }
        return true;
    };

    const showQuizStep = (index) => {
        quizSteps.forEach((step, idx) => {
            step.classList.toggle('active', idx === index);
        });

        const stepData = quizProgressStepsData[index];
        if (quizProgressBar) quizProgressBar.style.width = `${stepData.progress}%`;
        if (currentStepText) currentStepText.textContent = index + 1;
        if (progressDesc) {
            progressDesc.innerHTML = `Шаг <span id="currentStepNum">${index + 1}</span> из 4: ${stepData.title}`;
        }

        if (prevBtn) prevBtn.style.display = index === 0 ? 'none' : 'block';
        if (nextBtn) {
            nextBtn.textContent = index === quizSteps.length - 1 ? 'Получить расчет' : 'Далее';
        }
    };

    if (quizContainer && nextBtn) {
        // Auto-advance listeners for Step 1 (Brand) and Step 2 (Year)
        const brandRadios = quizContainer.querySelectorAll('input[name="carBrand"]');
        brandRadios.forEach(radio => {
            radio.addEventListener('change', () => {
                if (radio.checked && currentStepIndex === 0) {
                    setTimeout(() => {
                        if (currentStepIndex === 0) {
                            currentStepIndex++;
                            showQuizStep(currentStepIndex);
                        }
                    }, 350);
                }
            });
        });

        const yearRadios = quizContainer.querySelectorAll('input[name="carYear"]');
        yearRadios.forEach(radio => {
            radio.addEventListener('change', () => {
                if (radio.checked && currentStepIndex === 1) {
                    setTimeout(() => {
                        if (currentStepIndex === 1) {
                            currentStepIndex++;
                            showQuizStep(currentStepIndex);
                        }
                    }, 350);
                }
            });
        });

        nextBtn.addEventListener('click', () => {
            if (currentStepIndex < quizSteps.length - 1) {
                if (validateStep(currentStepIndex)) {
                    currentStepIndex++;
                    showQuizStep(currentStepIndex);
                } else {
                    alert('Пожалуйста, выберите хотя бы один вариант перед продолжением.');
                }
            } else {
                const nameInput = document.getElementById('quizName');
                const phoneInput = document.getElementById('quizPhone');
                const selectedGift = document.querySelector('input[name="userGift"]:checked');

                if (!nameInput.value.trim() || phoneInput.value.trim().length < 10) {
                    alert('Пожалуйста, заполните корректно имя и номер телефона.');
                    return;
                }

                nextBtn.disabled = true;
                nextBtn.textContent = 'Обработка...';
                
                setTimeout(() => {
                    const giftText = selectedGift ? selectedGift.parentNode.querySelector('.gift-title').textContent : 'бонус';
                    showSuccessModal(`Мы подготовили расчет стоимости! Наш менеджер свяжется с вами по телефону в течение 5 минут. Ваш бонус: ${giftText} — закреплен за вашим номером!`);
                    
                    nextBtn.disabled = false;
                    currentStepIndex = 0;
                    quizContainer.querySelector('form')?.reset();
                    showQuizStep(0);
                }, 1000);
            }
        });

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (currentStepIndex > 0) {
                    currentStepIndex--;
                    showQuizStep(currentStepIndex);
                }
            });
        }
    }

    // ==========================================
    // 7. Fixed Before-After Sliders (Handles 3 Cases)
    // ==========================================
    const comparisonContainers = document.querySelectorAll('.case-comparison-container');

    comparisonContainers.forEach(container => {
        const afterImg = container.querySelector('.img-after');
        const handle = container.querySelector('.slider-handle');
        let isDragging = false;

        if (afterImg && handle) {
            const moveSlider = (clientX) => {
                const rect = container.getBoundingClientRect();
                const positionX = clientX - rect.left;
                let percent = (positionX / rect.width) * 100;
                
                if (percent < 0) percent = 0;
                if (percent > 100) percent = 100;
                
                // Using clip-path solves distortion (squeezing) completely!
                afterImg.style.clipPath = `inset(0 0 0 ${percent}%)`;
                handle.style.left = `${percent}%`;
            };

            // Mouse Events
            handle.addEventListener('mousedown', (e) => {
                isDragging = true;
                e.preventDefault();
            });

            window.addEventListener('mouseup', () => {
                isDragging = false;
            });

            window.addEventListener('mousemove', (e) => {
                if (!isDragging) return;
                moveSlider(e.clientX);
            });

            // Touch Events (Mobile)
            handle.addEventListener('touchstart', (e) => {
                isDragging = true;
            });

            window.addEventListener('touchend', () => {
                isDragging = false;
            });

            window.addEventListener('touchmove', (e) => {
                if (!isDragging || !e.touches[0]) return;
                moveSlider(e.touches[0].clientX);
            });

            // Click anywhere on slider
            container.addEventListener('click', (e) => {
                if (e.target !== handle && !handle.contains(e.target)) {
                    moveSlider(e.clientX);
                }
            });
        }
    });

    // ==========================================
    // 7b. Completed Cases Horizontal Slider (Carousel) & Filters
    // ==========================================
    const casesTrack = document.getElementById('casesTrack');
    const caseCards = document.querySelectorAll('#casesTrack .case-card');
    const prevCaseBtn = document.getElementById('prevCaseBtn');
    const nextCaseBtn = document.getElementById('nextCaseBtn');
    const casesCounter = document.getElementById('casesCounter');
    const caseTabs = document.querySelectorAll('.case-tab-btn');
    let currentCaseIndex = 0;

    if (casesTrack && caseCards.length > 0 && prevCaseBtn && nextCaseBtn) {
        const updateCaseSlider = () => {
            const cardWidth = caseCards[0].getBoundingClientRect().width;
            const gap = 30; // matches CSS gap
            const offset = currentCaseIndex * (cardWidth + gap);
            casesTrack.style.transform = `translateX(-${offset}px)`;

            // Update Counter (01 / 06)
            if (casesCounter) {
                const currentStr = String(currentCaseIndex + 1).padStart(2, '0');
                const totalStr = String(caseCards.length).padStart(2, '0');
                casesCounter.innerHTML = `<span class="current-num">${currentStr}</span> / ${totalStr}`;
            }

            // Sync Active Tab
            caseTabs.forEach((tab, idx) => {
                if (idx === currentCaseIndex) {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });

            // Enable/disable arrows
            prevCaseBtn.disabled = currentCaseIndex === 0;
            nextCaseBtn.disabled = currentCaseIndex === caseCards.length - 1;

            prevCaseBtn.style.opacity = currentCaseIndex === 0 ? '0.4' : '1';
            prevCaseBtn.style.pointerEvents = currentCaseIndex === 0 ? 'none' : 'auto';

            nextCaseBtn.style.opacity = currentCaseIndex === caseCards.length - 1 ? '0.4' : '1';
            nextCaseBtn.style.pointerEvents = currentCaseIndex === caseCards.length - 1 ? 'none' : 'auto';
        };

        prevCaseBtn.addEventListener('click', () => {
            if (currentCaseIndex > 0) {
                currentCaseIndex--;
                updateCaseSlider();
            }
        });

        nextCaseBtn.addEventListener('click', () => {
            if (currentCaseIndex < caseCards.length - 1) {
                currentCaseIndex++;
                updateCaseSlider();
            }
        });

        // Tab buttons switch case card
        caseTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const index = parseInt(tab.getAttribute('data-index'), 10);
                if (!isNaN(index) && index >= 0 && index < caseCards.length) {
                    currentCaseIndex = index;
                    updateCaseSlider();
                }
            });
        });

        window.addEventListener('resize', updateCaseSlider);
        updateCaseSlider(); // Init
    }

    // ==========================================
    // 8. Testimonials Horizontal Slider (Carousel)
    // ==========================================
    const track = document.getElementById('reviewsTrack');
    const cards = document.querySelectorAll('.review-carousel-card');
    const prevReviewBtn = document.getElementById('prevReviewBtn');
    const nextReviewBtn = document.getElementById('nextReviewBtn');
    let currentReviewIndex = 0;

    if (track && cards.length > 0 && prevReviewBtn && nextReviewBtn) {
        const updateSlider = () => {
            const viewportWidth = track.parentElement.getBoundingClientRect().width;
            const cardWidth = cards[0].getBoundingClientRect().width;
            const gap = 30; // matches CSS gap
            
            const totalWidth = track.scrollWidth;
            const maxOffset = Math.max(0, totalWidth - viewportWidth);
            const maxUsefulIndex = Math.min(cards.length - 1, Math.ceil(maxOffset / (cardWidth + gap)));
            
            // Adjust current index if it exceeds the maximum useful index (e.g. on window resize)
            if (currentReviewIndex > maxUsefulIndex) {
                currentReviewIndex = maxUsefulIndex;
            }
            
            let offset = currentReviewIndex * (cardWidth + gap);
            if (offset > maxOffset) {
                offset = maxOffset;
            }
            
            track.style.transform = `translateX(-${offset}px)`;

            // Enable/disable arrows based on current position and bounds
            const isAtStart = currentReviewIndex === 0;
            const isAtEnd = currentReviewIndex >= maxUsefulIndex;
            
            prevReviewBtn.disabled = isAtStart;
            nextReviewBtn.disabled = isAtEnd;
            
            prevReviewBtn.style.opacity = isAtStart ? '0.4' : '1';
            prevReviewBtn.style.pointerEvents = isAtStart ? 'none' : 'auto';
            
            nextReviewBtn.style.opacity = isAtEnd ? '0.4' : '1';
            nextReviewBtn.style.pointerEvents = isAtEnd ? 'none' : 'auto';
        };

        prevReviewBtn.addEventListener('click', () => {
            if (currentReviewIndex > 0) {
                currentReviewIndex--;
                updateSlider();
            }
        });

        nextReviewBtn.addEventListener('click', () => {
            const viewportWidth = track.parentElement.getBoundingClientRect().width;
            const cardWidth = cards[0].getBoundingClientRect().width;
            const gap = 30;
            const maxOffset = Math.max(0, track.scrollWidth - viewportWidth);
            const maxUsefulIndex = Math.min(cards.length - 1, Math.ceil(maxOffset / (cardWidth + gap)));

            if (currentReviewIndex < maxUsefulIndex) {
                currentReviewIndex++;
                updateSlider();
            }
        });

        window.addEventListener('resize', updateSlider);
        updateSlider(); // Init
    }

    // ==========================================
    // 9. Process Step Accordion
    // ==========================================
    const processSteps = document.querySelectorAll('.process-step-card');
    processSteps.forEach(step => {
        step.addEventListener('click', () => {
            const isActive = step.classList.contains('active');
            
            // Remove active state from all steps
            processSteps.forEach(el => {
                el.classList.remove('active');
                const arrow = el.querySelector('.step-card-arrow');
                if (arrow) arrow.textContent = '↗';
            });

            // Set active state if it wasn't active
            if (!isActive) {
                step.classList.add('active');
                const arrow = step.querySelector('.step-card-arrow');
                if (arrow) arrow.textContent = '↙';
            }
        });
    });

    // ==========================================
    // 9b. FAQ Accordion (Support both old and Veluxe styles)
    // ==========================================
    const faqQuestions = document.querySelectorAll('.faq-question, .faq-question-veluxe');

    faqQuestions.forEach(q => {
        q.addEventListener('click', () => {
            const item = q.parentNode;
            const isActive = item.classList.contains('active');
            
            document.querySelectorAll('.faq-item, .faq-item-veluxe').forEach(el => {
                el.classList.remove('active');
            });

            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ==========================================
    // 10. Phone Mask
    // ==========================================
    const phoneInputs = document.querySelectorAll('.phone-mask');

    phoneInputs.forEach(input => {
        input.addEventListener('input', () => {
            let val = input.value.replace(/\D/g, '');
            if (val.startsWith('7') || val.startsWith('8')) {
                val = val.substring(1);
            }
            let formatted = '+7 ';
            if (val.length > 0) {
                formatted += '(' + val.substring(0, 3);
            }
            if (val.length >= 4) {
                formatted += ') ' + val.substring(3, 6);
            }
            if (val.length >= 7) {
                formatted += '-' + val.substring(6, 8);
            }
            if (val.length >= 9) {
                formatted += '-' + val.substring(8, 10);
            }
            input.value = val.length === 0 ? '' : formatted;
        });

        input.addEventListener('focus', () => {
            if (input.value === '') {
                input.value = '+7 (';
            }
        });

        input.addEventListener('blur', () => {
            if (input.value === '+7 (' || input.value === '+7 ') {
                input.value = '';
            }
        });
    });

    // ==========================================
    // 11. Modal System & Form Submission Handlers
    // ==========================================
    const modal = document.getElementById('successModal');
    const modalText = document.getElementById('successModalText');
    const modalClose = document.getElementById('modalCloseBtn');
    const modalOk = document.getElementById('modalOkBtn');

    const showSuccessModal = (messageText) => {
        if (modal && modalText) {
            modalText.textContent = messageText;
            modal.classList.add('active');
        }
    };

    const hideSuccessModal = () => {
        if (modal) {
            modal.classList.remove('active');
        }
    };

    if (modalClose) modalClose.addEventListener('click', hideSuccessModal);
    if (modalOk) modalOk.addEventListener('click', hideSuccessModal);
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            hideSuccessModal();
        }
    });

    // Promo Section Form Submit
    const heroLeadForm = document.getElementById('heroLeadForm');
    if (heroLeadForm) {
        heroLeadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('heroLeadSubmit');
            const phone = document.getElementById('heroLeadPhone').value;

            if (phone.length < 10) {
                alert('Пожалуйста, введите корректный номер телефона.');
                return;
            }

            submitBtn.disabled = true;
            submitBtn.textContent = 'Отправка...';

            setTimeout(() => {
                showSuccessModal('Купон со скидкой 20% на первое ТО и сертификат на бесплатную 3D-диагностику успешно отправлены в СМС на ваш номер телефона! Наш менеджер перезвонит вам в течение 5 минут.');
                heroLeadForm.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = 'Получить скидку 20%';
            }, 1000);
        });
    }

    // Main Booking Form Submit
    const mainBookingForm = document.getElementById('mainBookingForm');
    if (mainBookingForm) {
        mainBookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = document.getElementById('bookSubmitBtn');
            const name = document.getElementById('bookName').value;
            const phone = document.getElementById('bookPhone').value;

            if (phone.length < 10) {
                alert('Пожалуйста, введите корректный номер телефона.');
                return;
            }

            submitBtn.disabled = true;
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Оформление записи...</span>';

            setTimeout(() => {
                showSuccessModal(`Уважаемый ${name}, ваша заявка на диагностику успешно принята! Наш менеджер свяжется с вами по телефону ${phone} в течение 5 минут для согласования удобного времени визита.`);
                mainBookingForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }, 1200);
        });
    }

    // ==========================================
    // 12. Floating Live Chat Widget
    // ==========================================
    const chatWidgetBtn = document.getElementById('chatWidgetBtn');
    const chatWidgetMenu = document.getElementById('chatWidgetMenu');

    if (chatWidgetBtn && chatWidgetMenu) {
        chatWidgetBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            chatWidgetMenu.classList.toggle('active');
        });

        // Close menu clicking anywhere else
        window.addEventListener('click', () => {
            chatWidgetMenu.classList.remove('active');
        });
    }
});
