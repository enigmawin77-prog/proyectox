/**
 * Chatbot - Asistente Saidex 4.0
 */

(function () {
    'use strict';

    const WHATSAPP_URL = 'https://wa.me/51906681667';
    const WHATSAPP_MSG = 'Hola%20Saidex%204.0,%20necesito%20información.';

    const respuestasBot = {
        'vocinas alexa': 'Ofrecemos instalación y configuración de Echo Dot, Echo Show y dispositivos compatibles con Alexa. Incluye rutinas, música y control por voz. ¿Quieres que te enviemos una cotización por WhatsApp?',
        'interruptores': 'Instalamos interruptores inteligentes con y sin neutro, compatibles con Alexa y Google Home. Control de luces desde el móvil o por voz. ¿Te gustaría más información o una visita técnica?',
        'cotización': 'Para una cotización personalizada puedes escribirnos por WhatsApp al +51 906 681 667 o hacer clic en "Hablar por WhatsApp" aquí en el chat. Te respondemos en minutos.',
        'whatsapp': 'Redirigiendo a WhatsApp para atención directa con nuestro equipo.'
    };

    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotPanel = document.getElementById('chatbotPanel');
    const chatMessages = document.getElementById('chatMessages');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');

    if (!chatbotToggle || !chatbotPanel || !chatMessages || !chatInput || !chatSend) return;

    function abrirPanel() {
        chatbotPanel.classList.add('abierto');
        chatbotToggle.setAttribute('aria-label', 'Cerrar chat');
        chatbotToggle.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    }

    function cerrarPanel() {
        chatbotPanel.classList.remove('abierto');
        chatbotToggle.setAttribute('aria-label', 'Abrir chat');
        chatbotToggle.innerHTML = '<i class="fa-solid fa-comments"></i>';
    }

    function escapeHtml(s) {
        const div = document.createElement('div');
        div.textContent = s;
        return div.innerHTML;
    }

    function agregarMensajeUsuario(texto) {
        const div = document.createElement('div');
        div.className = 'chat-msg user';
        div.innerHTML = '<div class="chat-bubble">' + escapeHtml(texto) + '</div>';
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function agregarMensajeBot(texto) {
        const div = document.createElement('div');
        div.className = 'chat-msg bot';
        div.innerHTML = '<div class="chat-avatar"><i class="fa-solid fa-robot"></i></div><div class="chat-bubble">' + escapeHtml(texto) + '</div>';
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function obtenerRespuesta(texto) {
        const t = (texto || '').toLowerCase().trim();
        if (t.includes('alexa') || t.includes('vocina') || t.includes('echo')) return respuestasBot['vocinas alexa'];
        if (t.includes('interruptor') || t.includes('luz') || t.includes('luzes')) return respuestasBot['interruptores'];
        if (t.includes('cotiz') || t.includes('precio') || t.includes('costo')) return respuestasBot['cotización'];
        if (t.includes('whatsapp') || t.includes('contacto') || t.includes('hablar')) return respuestasBot['whatsapp'];
        return 'Puedo ayudarte con vocinas Alexa, interruptores inteligentes, cotizaciones o conectarte por WhatsApp. Escribe una de esas opciones o "Hablar por WhatsApp" para contacto directo.';
    }

    function enviarMensaje() {
        const texto = (chatInput.value || '').trim();
        if (!texto) return;
        chatInput.value = '';
        agregarMensajeUsuario(texto);

        if ((texto.toLowerCase().includes('whatsapp') || texto.toLowerCase().includes('hablar')) && texto.length < 30) {
            window.open(WHATSAPP_URL + '?text=Hola%20Saidex%204.0,%20necesito%20información%20desde%20el%20chat.', '_blank');
            agregarMensajeBot('Te abrí WhatsApp. Nuestro equipo te atenderá en breve.');
        } else {
            setTimeout(function () {
                agregarMensajeBot(obtenerRespuesta(texto));
            }, 600);
        }
    }

    chatbotToggle.addEventListener('click', function () {
        if (chatbotPanel.classList.contains('abierto')) cerrarPanel();
        else abrirPanel();
    });

    chatSend.addEventListener('click', enviarMensaje);
    chatInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') enviarMensaje();
    });

    document.querySelectorAll('.chat-quick-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            const msg = this.getAttribute('data-msg') || '';
            if (msg === 'WhatsApp') {
                window.open(WHATSAPP_URL + '?text=' + WHATSAPP_MSG, '_blank');
                agregarMensajeBot('Te redirigí a WhatsApp. ¡Te esperamos!');
            } else {
                chatInput.value = msg;
                enviarMensaje();
            }
        });
    });
})();
