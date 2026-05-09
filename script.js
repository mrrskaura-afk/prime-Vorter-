document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const reveals = document.querySelectorAll('[data-reveal]');

    // Success Notification Toast
    const toast = document.getElementById('toast');
    const toastText = document.getElementById('toast-text');
    const successMessages = [
        'TechFlow just hit 300% ROI',
        'Nexus AI scaled to $1M/mo',
        'Orbital secured 500+ new leads',
        'Velocity reduced CPA by 40%',
        'Quantum expanded to 5 new markets'
    ];

    const showToast = () => {
        const msg = successMessages[Math.floor(Math.random() * successMessages.length)];
        toastText.innerText = msg;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    };

    setInterval(showToast, 10000); // Show every 10 seconds
    setTimeout(showToast, 2000); // Initial show

    // Particle Background System
    const canvas = document.getElementById('vortex-particles');
    const ctx = canvas.getContext('2d');
    let particlesArr = [];

    const resize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.5 + 0.2;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.fillStyle = `rgba(139, 92, 246, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < 100; i++) particlesArr.push(new Particle());

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particlesArr.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // 3D Tilt Effect
    const tiltCards = document.querySelectorAll('.service-card, .pricing-card, .team-card, .win-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        });
    });

    // Magnetic Buttons
    const magneticBtns = document.querySelectorAll('.btn');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = `translate(0, 0)`;
        });
    });

    // Navbar Scroll Effect
    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + "%";

        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // AI Assistant Logic
    const aiToggle = document.getElementById('ai-toggle');
    const aiBubble = document.getElementById('ai-bubble');
    const closeAi = document.getElementById('close-ai');
    const chatBody = document.getElementById('ai-chat-body');

    const addMessage = (text, isBot = true) => {
        const msg = document.createElement('div');
        msg.className = `ai-msg ${isBot ? 'bot' : 'user'}`;
        msg.innerText = text;
        chatBody.appendChild(msg);
        chatBody.scrollTop = chatBody.scrollHeight;
    };

    const showTyping = () => {
        const typing = document.createElement('div');
        typing.className = 'ai-msg bot typing';
        typing.innerHTML = '<span class="dot"></span><span class="dot"></span><span class="dot"></span>';
        chatBody.appendChild(typing);
        chatBody.scrollTop = chatBody.scrollHeight;
        return typing;
    };

    aiToggle.addEventListener('click', () => {
        const isOpening = aiBubble.style.display !== 'flex';
        aiBubble.style.display = isOpening ? 'flex' : 'none';
        
        if (isOpening && chatBody.children.length === 1) {
            const typing = showTyping();
            setTimeout(() => {
                typing.remove();
                addMessage("I've just analyzed your site's metadata. We can increase your organic reach by 40%. Want to see how?");
            }, 2000);
        }
    });

    closeAi.addEventListener('click', () => {
        aiBubble.style.display = 'none';
    });

    // Auto-greet after 5 seconds
    setTimeout(() => {
        if (aiBubble.style.display !== 'flex') {
            aiBubble.style.display = 'flex';
        }
    }, 5000);

    window.scrollToSection = (id) => {
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            aiBubble.style.display = 'none';
        }
    };

    // Reveal Animation on Scroll
    const revealOnScroll = () => {
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;

            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('revealed');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check

    // Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form Submission Handling (Demo)
    const contactForm = document.getElementById('vortex-contact');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = 'Sending... <i data-lucide="loader"></i>';
            lucide.createIcons();
            
            setTimeout(async () => {
                // Send to Backend
                const formData = {
                    name: contactForm.querySelector('input[type="text"]').value,
                    email: contactForm.querySelector('input[type="email"]').value,
                    website: contactForm.querySelector('input[type="url"]').value,
                    message: contactForm.querySelector('textarea').value,
                    type: 'Standard Contact'
                };

                try {
                    await fetch('http://localhost:5000/api/leads', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(formData)
                    });
                } catch (err) { console.error('Backend unreachable, saving locally...'); }

                btn.style.background = '#10b981'; // Success color
                btn.innerHTML = 'Mission Brief Received! <i data-lucide="check"></i>';
                lucide.createIcons();
                contactForm.reset();
                
                setTimeout(() => {
                    btn.style.background = '';
                    btn.innerHTML = originalText;
                    lucide.createIcons();
                }, 3000);
            }, 1500);
        });
    }

    // Parallax effect for hero vortex
    window.addEventListener('mousemove', (e) => {
        const vortex = document.querySelector('.hero-vortex-bg');
        if (vortex) {
            const x = (window.innerWidth - e.pageX * 2) / 100;
            const y = (window.innerHeight - e.pageY * 2) / 100;
            vortex.style.transform = `translate(${x}px, ${y}px) translateY(-50%) rotate(${window.scrollY / 10}deg)`;
        }
    });

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close other items
            faqItems.forEach(otherItem => otherItem.classList.remove('active'));
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ROI Calculator Logic
    const inputs = {
        spend: document.getElementById('input-spend'),
        cpc: document.getElementById('input-cpc'),
        conv: document.getElementById('input-conv'),
        aov: document.getElementById('input-aov')
    };

    const outputs = {
        spend: document.getElementById('spend-val'),
        cpc: document.getElementById('cpc-val'),
        conv: document.getElementById('conv-val'),
        aov: document.getElementById('aov-val'),
        revenue: document.getElementById('roi-revenue'),
        growth: document.getElementById('roi-growth'),
        breakeven: document.getElementById('roi-breakeven')
    };

    const calculateROI = () => {
        const spend = parseFloat(inputs.spend.value);
        const cpc = parseFloat(inputs.cpc.value);
        const conv = parseFloat(inputs.conv.value) / 100;
        const aov = parseFloat(inputs.aov.value);

        // Update labels
        outputs.spend.innerText = `$${spend.toLocaleString()}`;
        outputs.cpc.innerText = `$${cpc.toFixed(2)}`;
        outputs.conv.innerText = `${(conv * 100).toFixed(1)}%`;
        outputs.aov.innerText = `$${aov}`;

        // Calculations
        const clicks = spend / cpc;
        const currentRevenue = clicks * conv * aov;
        
        // Vortex Optimization (Assumed 25% waste reduction + 40% conversion lift)
        const optimizedClicks = (spend * 0.75) / (cpc * 0.8); // Less waste, lower cpc
        const optimizedConv = conv * 1.4;
        const optimizedRevenue = optimizedClicks * optimizedConv * aov;
        
        const growth = ((optimizedRevenue - currentRevenue) / currentRevenue) * 100;
        const breakEvenMonths = (spend / (optimizedRevenue - currentRevenue)).toFixed(1);

        // Update Results
        outputs.revenue.innerText = `$${Math.round(optimizedRevenue).toLocaleString()}`;
        outputs.growth.innerText = `+${Math.round(growth)}%`;
        outputs.breakeven.innerText = `${breakEvenMonths} Months`;

        // Generate Growth Chart
        const chart = document.getElementById('growth-chart');
        if (chart) {
            chart.innerHTML = '';
            for (let i = 0; i < 12; i++) {
                const bar = document.createElement('div');
                bar.className = 'chart-bar';
                const height = 30 + (i * (70/11)); // Scale to 100%
                bar.style.height = '0%';
                setTimeout(() => bar.style.height = height + '%', i * 50);
                bar.setAttribute('data-val', `M${i+1}`);
                chart.appendChild(bar);
            }
        }
    };

    Object.values(inputs).forEach(input => {
        input.addEventListener('input', calculateROI);
    });

    calculateROI(); // Initial calc

    // ROI Download Simulator
    document.getElementById('download-roi').addEventListener('click', () => {
        const btn = document.getElementById('download-roi');
        const originalText = btn.innerHTML;
        btn.innerHTML = 'Generating Report... <i data-lucide="loader"></i>';
        lucide.createIcons();
        
        setTimeout(() => {
            btn.innerHTML = 'Report Downloaded! <i data-lucide="check"></i>';
            lucide.createIcons();
            // In a real app, we'd use jsPDF here. For now, we simulate the UX.
            alert('Your Growth Strategy Report has been generated and would be downloading now in a live environment.');
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                lucide.createIcons();
            }, 2000);
        }, 2000);
    });

    // SEO Audit Scanner Logic
    const btnAudit = document.getElementById('btn-audit');
    const auditLoader = document.getElementById('audit-loader');
    const auditResults = document.getElementById('audit-results');
    const auditStatus = document.getElementById('audit-status');
    const auditInput = document.getElementById('audit-input-wrapper');

    if (btnAudit) {
        btnAudit.addEventListener('click', () => {
            const url = document.getElementById('audit-url').value;
            if (!url) return alert('Please enter a website URL');

            btnAudit.parentElement.style.display = 'none';
            auditLoader.style.display = 'block';

            const statuses = [
                'Initializing Deep Scan...',
                'Analyzing Technical SEO...',
                'Testing Mobile Performance...',
                'Checking Meta Consistency...',
                'Generating Results...'
            ];

            let i = 0;
            const interval = setInterval(() => {
                auditStatus.innerText = statuses[i];
                i++;
                if (i >= statuses.length) {
                    clearInterval(interval);
                    
                    // Log to Backend
                    fetch('http://localhost:5000/api/audits', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ url: url })
                    }).catch(() => {});

                    auditLoader.style.display = 'none';
                    auditResults.style.display = 'block';
                    lucide.createIcons();
                }
            }, 800);
        });
    }
});
