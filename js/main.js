document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // Intersection Observer for Scroll Animations
    // ==========================================
    const animationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Triggers when 15% of the element is visible
    });

    document.querySelectorAll('.animate-hidden').forEach(el => {
        animationObserver.observe(el);
    });

    // ==========================================
    // Navbar Scroll Effect & Mobile Menu
    // ==========================================
    const navbar = document.querySelector('.navbar');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(17, 17, 17, 1)';
            navbar.style.borderBottom = '1px solid var(--gold)';
        } else {
            navbar.style.backgroundColor = 'rgba(17, 17, 17, 0.95)';
            navbar.style.borderBottom = '1px solid rgba(255,255,255,0.05)';
        }
    });

    mobileBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        const icon = mobileBtn.querySelector('i');
        if (mobileMenu.classList.contains('active')) {
            icon.classList.remove('ph-list');
            icon.classList.add('ph-x');
        } else {
            icon.classList.remove('ph-x');
            icon.classList.add('ph-list');
        }
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            mobileBtn.querySelector('i').classList.replace('ph-x', 'ph-list');
        });
    });

    // ==========================================
    // Currency Formatter
    // ==========================================
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('pt-MZ', {
            style: 'currency',
            currency: 'MZN',
            minimumFractionDigits: 2
        }).format(value).replace('MZN', 'Mt');
    };

    // ==========================================
    // Integração WhatsApp Padrão
    // ==========================================
    const WA_NUMBER = "258846542510"; // Número oficial

    const sendToWhatsApp = (text) => {
        const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    // ==========================================
    // 1. Phone Simulator Logic (Mini)
    // ==========================================
    const simMiniAmount = document.getElementById('sim-mini-amount');
    const simMiniMonths = document.getElementById('sim-mini-months');
    const simMiniType = document.getElementById('sim-mini-type');
    const simMiniResultValue = document.getElementById('sim-mini-result-value');
    const simMiniBtn = document.getElementById('sim-mini-btn');

    let miniTotalToPay = 0;

    const calculateMiniLoan = () => {
        if(!simMiniAmount) return;
        const principal = parseFloat(simMiniAmount.value);
        const rate = simMiniType.value === 'empresa' ? 0.25 : 0.20;
        const totalInterest = principal * rate;
        miniTotalToPay = principal + totalInterest;

        simMiniResultValue.textContent = formatCurrency(miniTotalToPay);
    };

    if(simMiniAmount) {
        simMiniAmount.addEventListener('input', calculateMiniLoan);
        simMiniMonths.addEventListener('input', calculateMiniLoan);
        simMiniType.addEventListener('change', calculateMiniLoan);
        calculateMiniLoan();
    }

    if(simMiniBtn) {
        simMiniBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const montante = simMiniAmount.value;
            const prazo = simMiniMonths.value;
            const perfil = simMiniType.options[simMiniType.selectedIndex].text;
            
            const msg = `Olá! Gostaria de solicitar um crédito na Givecash.\n\n*Dados da Simulação Rápida:*\n- Perfil: ${perfil}\n- Valor Desejado: ${formatCurrency(montante)}\n- Prazo: ${prazo} meses\n- Total Estimado a Pagar: ${formatCurrency(miniTotalToPay)}\n\nComo posso prosseguir com a aprovação?`;
            
            sendToWhatsApp(msg);
        });
    }

    // ==========================================
    // 2. Full Simulator Logic (Section)
    // ==========================================
    const amountSlider = document.getElementById('amount-slider');
    const monthsSlider = document.getElementById('months-slider');
    const typeToggle = document.getElementById('client-type-toggle');
    const frequencySelect = document.getElementById('frequency-select');
    
    const amountDisplay = document.getElementById('amount-display');
    const monthsDisplay = document.getElementById('months-display');
    const installmentDisplay = document.getElementById('installment-display');
    const totalDisplay = document.getElementById('total-display');
    const frequencyLabel = document.getElementById('installment-frequency-label');
    const simFullBtn = document.getElementById('sim-full-btn');

    let fullInstallmentValue = 0;
    let fullTotalToPay = 0;

    const calculateFullLoan = () => {
        if(!amountSlider) return;
        const principal = parseFloat(amountSlider.value);
        const months = parseInt(monthsSlider.value);
        const isBusiness = typeToggle.checked;
        const frequency = frequencySelect.value;

        const rate = isBusiness ? 0.25 : 0.20;
        
        const totalInterest = principal * rate;
        fullTotalToPay = principal + totalInterest;

        let divisions = 1;
        let freqText = 'Mensal';
        
        if (frequency === 'mensal') {
            divisions = months;
            freqText = 'Mensal';
        } else if (frequency === 'diaria') {
            divisions = months * 22; 
            freqText = 'Diária';
        } else if (frequency === 'semanal') {
            divisions = months * 4;  
            freqText = 'Semanal';
        } else if (frequency === 'trimestral') {
            divisions = Math.max(1, Math.floor(months / 3));
            freqText = 'Trimestral';
        }

        fullInstallmentValue = fullTotalToPay / divisions;

        amountDisplay.textContent = formatCurrency(principal);
        monthsDisplay.textContent = `${months} ${months === 1 ? 'mês' : 'meses'}`;
        frequencyLabel.textContent = freqText;
        
        installmentDisplay.textContent = formatCurrency(fullInstallmentValue);
        totalDisplay.textContent = formatCurrency(fullTotalToPay);
    };

    if(amountSlider) {
        amountSlider.addEventListener('input', calculateFullLoan);
        monthsSlider.addEventListener('input', calculateFullLoan);
        typeToggle.addEventListener('change', calculateFullLoan);
        frequencySelect.addEventListener('change', calculateFullLoan);
        calculateFullLoan();
    }

    if(simFullBtn) {
        simFullBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const montante = amountSlider.value;
            const prazo = monthsSlider.value;
            const perfil = typeToggle.checked ? "Empresa (25%)" : "Pessoal (20%)";
            const freq = frequencySelect.options[frequencySelect.selectedIndex].text;
            
            const msg = `Olá! Gostaria de solicitar um crédito na Givecash.\n\n*Dados da Simulação Completa:*\n- Perfil: ${perfil}\n- Valor Desejado: ${formatCurrency(montante)}\n- Prazo: ${prazo} meses\n- Frequência de Pagamento: ${freq}\n- Parcela Estimada: ${formatCurrency(fullInstallmentValue)}\n- Total a Pagar: ${formatCurrency(fullTotalToPay)}\n\nAguardo as instruções para aprovação.`;
            
            sendToWhatsApp(msg);
        });
    }

    // ==========================================
    // Formulário de Contato WhatsApp
    // ==========================================
    const contactForm = document.getElementById('wa-contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nome = document.getElementById('c-nome').value;
            const apelido = document.getElementById('c-apelido').value;
            const telefone = document.getElementById('c-telefone').value;
            const email = document.getElementById('c-email').value;
            const mensagem = document.getElementById('c-mensagem').value;
            
            const msg = `*Nova Mensagem de Contato pelo Site*\n\n*Nome:* ${nome} ${apelido}\n*Telefone:* ${telefone}\n*E-mail:* ${email}\n\n*Mensagem:*\n${mensagem}`;
            
            sendToWhatsApp(msg);
        });
    }

    // ==========================================
    // Tabs Logic (Taxas e Requisitos)
    // ==========================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));

            btn.classList.add('active');
            const targetPane = document.getElementById(`tab-${btn.dataset.tab}`);
            if(targetPane) targetPane.classList.add('active');
        });
    });

    // ==========================================
    // Smooth Scroll for Anchor Links
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const offset = 90;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});
