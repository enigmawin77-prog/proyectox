// Inicializar AOS
        AOS.init({
            once: true,
            offset: 100
        });

        // Configuración de Particles.js para un look tecnológico sutil
        if (document.getElementById('particles-js')) {
            particlesJS('particles-js', {
                "particles": {
                    "number": { "value": 70, "density": { "enable": true, "value_area": 800 } },
                    "color": { "value": "#00c3ff" },
                    "shape": { "type": "circle" },
                    "opacity": { "value": 0.7, "random": true }, /* Brighter */
                    "size": { "value": 4.5, "random": true }, /* Larger */
                    "line_linked": {
                        "enable": true,
                        "distance": 150,
                        "color": "#00c3ff",
                        "opacity": 0.4, /* Brighter lines */
                        "width": 1.5
                    },
                    "move": {
                        "enable": true,
                        "speed": 1.5,
                        "direction": "none",
                        "random": true,
                        "straight": false,
                        "out_mode": "out",
                        "bounce": false
                    }
                },
                "interactivity": {
                    "detect_on": "canvas",
                    "events": {
                        "onhover": { "enable": true, "mode": "grab" },
                        "onclick": { "enable": true, "mode": "push" },
                        "resize": true
                    },
                    "modes": {
                        "grab": { "distance": 140, "line_linked": { "opacity": 0.5 } },
                        "push": { "particles_nb": 4 }
                    }
                },
                "retina_detect": true
            });
        }

        // Toggle Script del Nav (Menú Hamburguesa)
        // Add a menu-toggle button to the HTML dynamically if it doesn't exist to not break existing structure drastically. Let's do it right:
        // Actually, the HTML is missing the hamburger button. I'll add the logic assuming it will be there, and I'll add the button in the HTML above.
        const menuToggle = document.getElementById('menu-toggle');
        const navMenu = document.getElementById('nav-menu');

        if (menuToggle && navMenu) {
            menuToggle.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });

            // Cierra el menú al hacer click en un enlace
            document.querySelectorAll('#nav-menu a').forEach(link => {
                link.addEventListener('click', () => {
                    if(navMenu.classList.contains('active')) {
                        navMenu.classList.remove('active');
                    }
                });
            });
        }

        // Navbar Scroll Effect
        window.addEventListener('scroll', () => {
            const header = document.querySelector('header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Contadores Animados (Stats)
        const counters = document.querySelectorAll('.stat-numb');
        let animated = false;

        window.addEventListener('scroll', () => {
            const statsSection = document.querySelector('.stats-section');
            if (!statsSection) return;
            
            const sectionPos = statsSection.getBoundingClientRect().top;
            const screenPos = window.innerHeight;

            if (sectionPos < screenPos && !animated) {
                counters.forEach(counter => {
                    const updateCount = () => {
                        const target = +counter.getAttribute('data-target');
                        const count = +counter.innerText;
                        const speed = 200; // menor es más rápido
                        const inc = target / speed;

                        if (count < target) {
                            counter.innerText = Math.ceil(count + inc);
                            setTimeout(updateCount, 15);
                        } else {
                            counter.innerText = target;
                        }
                    };
                    updateCount();
                });
                animated = true;
            }
        });

        // Simple smooth scroll para enlaces nav locales
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Chatbot Logic Inteligente (Replaced with simpler logic as per instruction)
        function toggleChat() {
            const chatbot = document.getElementById('chatbot-container');
            const toggleIcon = document.getElementById('chat-toggle-icon');
            
            if (!chatbot) return; // Prevent crash if chatbot doesn't exist on this page
            
            chatbot.classList.toggle('active');
            
            if (toggleIcon) {
                if (chatbot.classList.contains('active')) {
                    toggleIcon.classList.replace('fa-chevron-down', 'fa-minus');
                    setTimeout(() => {
                        const input = document.getElementById('chat-input');
                        if (input) input.focus();
                    }, 400);
                } else {
                    toggleIcon.classList.replace('fa-minus', 'fa-chevron-down');
                }
            }
        }

        function handleChatEnter(event) {
            if (event.key === 'Enter') {
                sendMessage();
            }
        }

        function sendMessage() {
            const inputField = document.getElementById('chat-input');
            if (!inputField) return;
            const message = inputField.value.trim();
            if (message === '') return;

            // Limpiar input
            inputField.value = '';

            // Renderizar mensaje del usuario
            addChatMessage(message, 'user');

            // Mostrar "Escribiendo..."
            const messagesContainer = document.getElementById('chatbot-messages');
            if (!messagesContainer) return;
            const typingDiv = document.createElement('div');
            typingDiv.className = 'chat-message bot typing-indicator';
            typingDiv.innerHTML = `
                <div class="msg-content">
                    <div class="bot-typing">
                        <span></span><span></span><span></span>
                    </div>
                </div>
            `;
            messagesContainer.appendChild(typingDiv);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;

            const botDelay = Math.random() * 1000 + 1000;

            setTimeout(() => {
                // Remover indicador de escritura
                messagesContainer.removeChild(typingDiv);

                // Lógica Conversacional "Smart" (Recreando IA)
                const text = message.toLowerCase();
                let botResponse = "";

                if (text.includes('precio') || text.includes('costo') || text.includes('cuanto') || text.includes('cotizar')) {
                    botResponse = "Los costos de un ecosistema inteligente varían según el tamaño de tu hogar y tus necesidades específicas. Te recomendamos agendar un diagnóstico gratuito con nuestros ingenieros.";
                } else if (text.includes('tienda') || text.includes('comprar') || text.includes('catalogo') || text.includes('producto')) {
                    botResponse = "¡Excelente! Puedes adquirir dispositivos individuales y kits listos para instalar en la Tienda Smart Home: tienda.html";
                } else if (text.includes('instalacion') || text.includes('obra') || text.includes('cable') || text.includes('romper')) {
                    botResponse = "Nuestros sistemas son 100% inalámbricos y modulares (Z-Wave / Zigbee). No necesitamos romper paredes ni hacer obras complejas para instalar tu domótica.";
                } else if (text.includes('seguridad') || text.includes('camara') || text.includes('alarma') || text.includes('cerradura')) {
                    botResponse = "La seguridad preventiva es nuestra especialidad. Integramos cerraduras biométricas, cámaras con IA y sensores de intrusión que controlas desde una sola app.";
                } else if (text.includes('luz') || text.includes('luces') || text.includes('iluminacion') || text.includes('foco')) {
                    botResponse = "Podemos automatizar toda la iluminación de tu casa para crear escenas (ej. 'Modo Cine') o para que se enciendan solas según la luz natural y tu presencia.";
                } else if (text.includes('hola') || text.includes('buen') || text.includes('saludo')) {
                    botResponse = "¡Hola! Bienvenido a Saidex 4.0. ¿En qué podemos asesorarte hoy? Pregúntame sobre nuestros sistemas, precios o instalación.";
                } else if (text.includes('contacto') || text.includes('hablar') || text.includes('asesor') || text.includes('whatsapp')) {
                    botResponse = "Claro. Puedes escribirnos por WhatsApp aquí: https://wa.me/51906681667";
                } else {
                    // Respuestas fallback variadas (aleatorias si no entiende)
                    const fallbacks = [
                        "Interesante. Cada hogar es único, por eso en Saidex diseñamos sistemas a la medida de tu familia. ¿Te gustaría agendar un análisis técnico?",
                        "Entendido. Nuestro ecosistema inteligente puede integrarse perfectamente para solucionar ese requerimiento. ¿Deseas contactar a ventas?",
                        "Es una consulta frecuente. Con nuestra tecnología Future-Proof, podemos adaptar cualquier infraestructura residencial a tus estándares.",
                        "¿Podrías darme más detalles? O si lo prefieres, un ingeniero de Saidex puede evaluar tu caso puntualmente de forma gratuita."
                    ];
                    botResponse = fallbacks[Math.floor(Math.random() * fallbacks.length)];
                }

                addChatMessage(botResponse, 'bot');
            }, botDelay);
        }

        function addChatMessage(text, sender) {
            const messagesContainer = document.getElementById('chatbot-messages');
            if (!messagesContainer) return;
            const messageDiv = document.createElement('div');
            messageDiv.className = `chat-message ${sender}`;
            const msgContent = document.createElement('div');
            msgContent.className = 'msg-content';
            // Seguridad: texto del usuario/bot con textContent evita XSS.
            msgContent.textContent = text;
            messageDiv.appendChild(msgContent);
            messagesContainer.appendChild(messageDiv);
            
            // Auto scroll al último mensaje
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }
        // Logica para FAQ Accordion
        const faqQuestions = document.querySelectorAll('.faq-question');
        
        faqQuestions.forEach(question => {
            question.addEventListener('click', () => {
                const answer = question.nextElementSibling;
                const isActive = question.classList.contains('active');

                // Cerrar todos los items
                document.querySelectorAll('.faq-question').forEach(q => q.classList.remove('active'));
                document.querySelectorAll('.faq-answer').forEach(a => a.style.maxHeight = null);

                // Si el item clickeado no estaba activo, lo abrimos
                if (!isActive) {
                    question.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + "px";
                }
            });
        });

        // ==========================
        // Logica de Tienda y Carrito (E-commerce UI)
        // ==========================
        
        // --- Product Filtering ---
        const filterBtns = document.querySelectorAll('.filter-btn');
        const productCards = document.querySelectorAll('.product-card');

        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Quitar active de todos
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filterValue = btn.getAttribute('data-filter');
                
                productCards.forEach(card => {
                    if (filterValue === 'all' || card.classList.contains('category-' + filterValue)) {
                        card.style.display = 'block';
                        // Pequeña animacion para reactivar el layout
                        card.style.animation = 'fadeInUp 0.5s ease backwards';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });

        // --- Cart System (LocalStorage) ---
        let cart = JSON.parse(localStorage.getItem('saidexCart')) || [];
        
        const cartBtn = document.getElementById('cart-btn');
        const cartModal = document.getElementById('cart-modal');
        const closeCartBtn = document.getElementById('close-cart');
        const cartCountBadge = document.getElementById('cart-count');
        const cartItemsContainer = document.getElementById('cart-items-container');
        const cartTotalPrice = document.getElementById('cart-total-price');
        const checkoutBtn = document.getElementById('checkout-btn');
        const cartReady = !!(cartBtn && cartModal && closeCartBtn && cartCountBadge && cartItemsContainer && cartTotalPrice && checkoutBtn);

        // Toggle Modal
        if (cartReady) {
            cartBtn.addEventListener('click', () => {
                cartModal.classList.add('active');
            });

            closeCartBtn.addEventListener('click', () => {
                cartModal.classList.remove('active');
            });

            // Ocultar modal al hacer click fuera
            cartModal.addEventListener('click', (e) => {
                if (e.target === cartModal) cartModal.classList.remove('active');
            });
        }

        function escapeHtml(unsafe) {
            return String(unsafe)
                .replaceAll('&', '&amp;')
                .replaceAll('<', '&lt;')
                .replaceAll('>', '&gt;')
                .replaceAll('"', '&quot;')
                .replaceAll("'", '&#039;');
        }

        // Función para actualizar UI del Carrito
        function updateCartUI() {
            if (!cartReady) return;
            // Guardar en LS
            localStorage.setItem('saidexCart', JSON.stringify(cart));
            
            // Actualizar Badge
            const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
            cartCountBadge.innerText = totalItems;
            
            if(totalItems > 0) {
                cartBtn.style.transform = 'scale(1.1)';
                setTimeout(() => cartBtn.style.transform = 'scale(1)', 200);
            }

            // Actualizar HTML de Items
            cartItemsContainer.innerHTML = '';
            let totalCost = 0;

            if (cart.length === 0) {
                cartItemsContainer.innerHTML = '<p style="text-align:center; color:var(--texto-secundario); padding-top:40px;">Tu carrito está vacío.</p>';
            } else {
                cart.forEach((item, index) => {
                    const itemTotal = item.price * item.quantity;
                    totalCost += itemTotal;
                    
                    cartItemsContainer.innerHTML += `
                        <div class="cart-item">
                            <div class="cart-item-details">
                                <h5>${escapeHtml(item.name)}</h5>
                                <div class="cart-item-qty">
                                    <button onclick="changeQty(${index}, -1)">-</button>
                                    <span>${item.quantity}</span>
                                    <button onclick="changeQty(${index}, 1)">+</button>
                                </div>
                            </div>
                            <div class="cart-item-price">
                                $${itemTotal.toFixed(2)}
                                <button class="cart-item-remove" onclick="removeItem(${index})"><i class="fa-solid fa-trash"></i></button>
                            </div>
                        </div>
                    `;
                });
            }

            // Actualizar precio total
            cartTotalPrice.innerText = `$${totalCost.toFixed(2)}`;
        }

        // Agregar al carrito
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                const id = button.getAttribute('data-id');
                const name = button.getAttribute('data-name');
                const price = parseFloat(button.getAttribute('data-price'));

                const existingItem = cart.find(item => item.id === id);

                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({ id, name, price, quantity: 1 });
                }

                updateCartUI();
                
                // Feedback visual en el botón
                const originalText = button.innerText;
                button.innerText = "¡Añadido!";
                button.style.backgroundColor = "#25D366";
                button.style.color = "#000";
                setTimeout(() => {
                    button.innerText = originalText;
                    button.style.backgroundColor = "";
                    button.style.color = "";
                }, 1500);
            });
        });

        // Funciones Globales para los inline onclick buttons del carrito
        window.changeQty = function(index, delta) {
            if (cart[index]) {
                cart[index].quantity += delta;
                if (cart[index].quantity <= 0) {
                    cart.splice(index, 1);
                }
                updateCartUI();
            }
        };

        window.removeItem = function(index) {
            cart.splice(index, 1);
            updateCartUI();
        };

        // Checkout por WhatsApp
        if (cartReady) checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert("Tu carrito está vacío.");
                return;
            }

            let wtspMessage = "🚀 *Nueva Cotización de Tienda Saidex 4.0* 🚀\n\n";
            wtspMessage += "*Productos seleccionados:*\n";
            
            let finalTotal = 0;
            cart.forEach(item => {
                const subtotal = item.price * item.quantity;
                finalTotal += subtotal;
                wtspMessage += `- ${item.quantity}x ${item.name} ($${subtotal.toFixed(2)})\n`;
            });

            wtspMessage += `\n*Total estimado:* $${finalTotal.toFixed(2)}\n\n`;
            wtspMessage += "Me gustaría coordinar la compra/instalación de estos equipos.";

            const phone = "51906681667"; // Número brindado por el user
            window.open(`https://wa.me/${phone}?text=${encodeURIComponent(wtspMessage)}`, '_blank');
        });

        // Init UI on load
        if (cartReady) updateCartUI();

        // ==========================
        // Simulador Smart Home Logic
        // ==========================
        window.toggleSim = function(moduleName) {
            const btn = document.getElementById('btn-' + moduleName);
            const bodyDisplay = document.getElementById('sim-display');
            if(!btn || !bodyDisplay) return;
            
            // Toggle Button Active State
            btn.classList.toggle('active');
            const isActive = btn.classList.contains('active');
            
            // Specific Module Logic
            if (moduleName === 'lights') {
                if (isActive) {
                    bodyDisplay.classList.remove('sim-dark-active');
                } else {
                    bodyDisplay.classList.add('sim-dark-active');
                }
            } 
            else if (moduleName === 'music') {
                const musicMod = document.getElementById('sim-music');
                if (isActive) {
                    musicMod.classList.add('active');
                } else {
                    musicMod.classList.remove('active');
                }
            }
            else if (moduleName === 'temp') {
                const tempMod = document.getElementById('sim-temp');
                const tempDisp = document.getElementById('sim-temp-display');
                if (isActive) {
                    tempMod.classList.add('active');
                    let temp = 22;
                    const interval = setInterval(() => {
                        temp++;
                        tempDisp.innerText = temp + '°C';
                        if(temp >= 24) clearInterval(interval);
                    }, 300);
                } else {
                    tempMod.classList.remove('active');
                    tempDisp.innerText = '22°C'; // Reset
                }
            }
            else if (moduleName === 'security') {
                const secMod = document.getElementById('sim-security');
                if (isActive) {
                    secMod.classList.add('active');
                    bodyDisplay.classList.add('security-alert-active');
                } else {
                    secMod.classList.remove('active');
                    bodyDisplay.classList.remove('security-alert-active');
                }
            }
        };

        // Initialize Simulator Buttons (Turn Lights on by default)
        const btnLights = document.getElementById('btn-lights');
        if (btnLights) {
            btnLights.classList.add('active'); // Luces encendidas por defecto
        }