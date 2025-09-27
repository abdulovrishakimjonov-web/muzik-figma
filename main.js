        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
        const mobileMenu = document.getElementById('mobileMenu');
        const closeMobileMenu = document.getElementById('closeMobileMenu');

        function openMobileMenu() {
            mobileMenuOverlay.classList.remove('hidden');
            setTimeout(() => {
                mobileMenu.classList.remove('translate-x-full');
            }, 10);
        }

        function closeMobileMenuFunc() {
            mobileMenu.classList.add('translate-x-full');
            setTimeout(() => {
                mobileMenuOverlay.classList.add('hidden');
            }, 300);
        }

        mobileMenuBtn.addEventListener('click', openMobileMenu);
        closeMobileMenu.addEventListener('click', closeMobileMenuFunc);
        mobileMenuOverlay.addEventListener('click', (e) => {
            if (e.target === mobileMenuOverlay) {
                closeMobileMenuFunc();
            }
        });

        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });

        const searchBtn = document.querySelector('p[href=""]');
        if (searchBtn) {
            searchBtn.addEventListener('click', function() {
                const searchTerm = prompt('Введите поисковый запрос:');
                if (searchTerm) {
                    console.log('Поиск:', searchTerm);
                    alert(`Поиск по запросу: ${searchTerm}`);
                }
            });
        }

        function handleResize() {
            if (window.innerWidth >= 1024) { 
                closeMobileMenuFunc();
            }
        }

        window.addEventListener('resize', handleResize);

        document.addEventListener('DOMContentLoaded', function() {
            const elements = document.querySelectorAll('img, a, p');
            elements.forEach((el, index) => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(20px)';
                el.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                
                setTimeout(() => {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                }, index * 50);
            });
        });

        const phoneElement = document.querySelector('p[class*="text-zinc-400"]:has(img[alt=""])');
        if (phoneElement) {
            phoneElement.addEventListener('click', function() {
                window.location.href = 'tel:88001002680';
            });
        }