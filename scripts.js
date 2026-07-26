        // Envio do Formulário
        document.getElementById('contatoForm').addEventListener('submit', function(e) {
            e.preventDefault();            
            window.location.href = './index.html'           
            alert('Sua mensagem foi enviada com sucesso.');
            this.reset();
        });
        
        // destaca a seção na aba de navegação 
        const sections = document.querySelectorAll('section');
        const navItems = document.querySelectorAll('.nav-link');

        function updateActiveNav() {
            const scrollPosition = window.pageYOffset + 100;

            sections.forEach((section, index) => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navItems.forEach(item => item.classList.remove('active'));
                    const currentNav = document.querySelector(`.nav-link[href="#${section.id}"]`);
                    if (currentNav) currentNav.classList.add('active');
                }
            });
        }

        // Navbar efeito de deslocamento
        window.addEventListener('scroll', function() {
            const navbar = document.getElementById('navbar');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            updateActiveNav();
        });

        // activação inicical nav update
        updateActiveNav();

        // rolagem suave para links de navegação 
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

        // abas de funcionalidade
        const tabs = document.querySelectorAll('.aba-item');
        const panels = document.querySelectorAll('.conteudo-painel');

        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabId = tab.getAttribute('data-tab');
                
                // Remove classe ativa 
                tabs.forEach(t => t.classList.remove('active'));
                panels.forEach(p => p.classList.remove('active'));
                
                // Adiciona classe ativa
                tab.classList.add('active');
                document.getElementById(tabId).classList.add('active');
            });
        });

       // menu responsivo
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');

        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // fechar menu móvel quando clicar em um link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });

        // função transição do texto seção inicial
        function createParticles() {
            const particlesContainer = document.getElementById('particles');
            const particleCount = 30;

            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.animationDelay = Math.random() * 15 + 's';
                particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
                
                // efeito 
                if (Math.random() > 0.5) {
                    particle.style.setProperty('--particle-color', '#00B2FF');
                    const before = particle.style.getPropertyValue('--particle-color');
                    particle.style.background = '#00B2FF';
                }
                
                particlesContainer.appendChild(particle);
            }
        }
        // Inicializa particles
        createParticles();

        // rotatção de texto com animação de caracter
        const textSets = document.querySelectorAll('.texto-conjunto');
        let currentIndex = 0;
        let isAnimating = false;

        function wrapTextInSpans(element) {
            const text = element.textContent;
            element.innerHTML = text.split('').map((char, i) => 
                `<span class="char" style="animation-delay: ${i * 0.05}s">${char === ' ' ? '&nbsp;' : char}</span>`
            ).join('');
        }

        function animateTextIn(textSet) {
            const glitchText = textSet.querySelector('.glitch-texto');
            const subtitle = textSet.querySelector('.subtitulo');
            
            // agrupar texto em spans para animação
            wrapTextInSpans(glitchText);
            
            // atualizar atributo de dados para o efeito glitch
            glitchText.setAttribute('data-text', glitchText.textContent);
            
            // apresentar subtítulo após texto principal
            setTimeout(() => {
                subtitle.classList.add('visivel');
            }, 800);
        }

        function animateTextOut(textSet) {
            const chars = textSet.querySelectorAll('.char');
            const subtitle = textSet.querySelector('.subtitulo');
            
            // saída de caracteres animados
            chars.forEach((char, i) => {
                char.style.animationDelay = `${i * 0.02}s`;
                char.classList.add('out');
            });
            
            // ocultar subtítulo 
            subtitle.classList.remove('visivel');
        }

        function rotateText() {
            if (isAnimating) return;
            isAnimating = true;

            const currentSet = textSets[currentIndex];
            const nextIndex = (currentIndex + 1) % textSets.length;
            const nextSet = textSets[nextIndex];

            // saída animação texto corrente
            animateTextOut(currentSet);

            // após saída da animação, comutando sets
            setTimeout(() => {
                currentSet.classList.remove('active');
                nextSet.classList.add('active');
                animateTextIn(nextSet);
                
                currentIndex = nextIndex;
                isAnimating = false;
            }, 600);
        }

        // inicializa primeiro - text set
        textSets[0].classList.add('active');
        animateTextIn(textSets[0]);

        // rotaciona apos o display inicial
        setTimeout(() => {
            setInterval(rotateText, 5000); // intervalo 5 segundos
        }, 4000);

        // adiciona efeito randomico glitch
        setInterval(() => {
            const glitchTexts = document.querySelectorAll('.glitch-texto');
            glitchTexts.forEach(text => {
                if (Math.random() > 0.95) {
                    text.style.animation = 'none';
                    setTimeout(() => {
                        text.style.animation = '';
                    }, 200);
                }
            });
        }, 3000);