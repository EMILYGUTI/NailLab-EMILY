// ========================================
// GESTIÓN DE COMENTARIOS CON LOCALSTORAGE
// ========================================

// Comentarios iniciales por defecto
const defaultComments = [
    {
        id: 1,
        name: "María García",
        text: "¡Excelente servicio! Las uñas me quedaron hermosas y duraderas. Recomiendo 100%",
        rating: 5
    },
    {
        id: 2,
        name: "Ana López",
        text: "Muy profesionales y atentos. El ambiente del salón es muy acogedor.",
        rating: 5
    },
    {
        id: 3,
        name: "Sofía Martínez",
        text: "Me encantó mi manicura. Las chicas son muy talentosas en los diseños.",
        rating: 4
    }
];

// Inicializar comentarios al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    loadComments();
    initializeCommentForm();
    initializeContactForm();
    initializeRatingStars();
});

// ========================================
// FUNCIÓN: CARGAR COMENTARIOS
// ========================================
function loadComments() {
    // Obtener comentarios del localStorage
    const comments = JSON.parse(localStorage.getItem('comments')) || defaultComments;
    
    // Si es la primera vez, guardar los comentarios por defecto
    if (!localStorage.getItem('comments')) {
        localStorage.setItem('comments', JSON.stringify(defaultComments));
    }
    
    const commentsContainer = document.getElementById('commentsContainer');
    commentsContainer.innerHTML = '';
    
    if (comments.length === 0) {
        commentsContainer.innerHTML = '<p class="text-center col-12">No hay comentarios aún. ¡Sé el primero en comentar!</p>';
        return;
    }
    
    // Mostrar comentarios en orden inverso (más recientes primero)
    comments.reverse().forEach(comment => {
        const commentCard = createCommentCard(comment);
        commentsContainer.appendChild(commentCard);
    });
}

// ========================================
// FUNCIÓN: CREAR TARJETA DE COMENTARIO
// ========================================
function createCommentCard(comment) {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-4 fade-in';
    
    const stars = '⭐'.repeat(comment.rating);
    
    col.innerHTML = `
        <div class="comment-card">
            <div class="comment-header">
                <span class="comment-name">${comment.name}</span>
                <span class="comment-stars">${stars}</span>
            </div>
            <p class="comment-text">"${comment.text}"</p>
        </div>
    `;
    
    return col;
}

// ========================================
// FUNCIÓN: INICIALIZAR FORMULARIO DE COMENTARIOS
// ========================================
function initializeCommentForm() {
    const form = document.getElementById('commentForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('commentName').value.trim();
        const text = document.getElementById('commentText').value.trim();
        const rating = parseInt(document.getElementById('commentRating').value);
        
        if (name === '' || text === '') {
            alert('Por favor, completa todos los campos');
            return;
        }
        
        // Crear nuevo comentario
        const newComment = {
            id: Date.now(),
            name: name,
            text: text,
            rating: rating
        };
        
        // Obtener comentarios existentes
        let comments = JSON.parse(localStorage.getItem('comments')) || defaultComments;
        
        // Agregar nuevo comentario
        comments.push(newComment);
        
        // Guardar en localStorage
        localStorage.setItem('comments', JSON.stringify(comments));
        
        // Limpiar formulario
        form.reset();
        document.getElementById('commentRating').value = 5;
        
        // Actualizar estrellas
        document.querySelectorAll('#ratingStars .star').forEach(star => {
            star.classList.remove('active');
        });
        document.querySelectorAll('#ratingStars .star').forEach((star, index) => {
            if (index < 5) {
                star.classList.add('active');
            }
        });
        
        // Cerrar modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('commentModal'));
        modal.hide();
        
        // Recargar comentarios
        loadComments();
        
        // Mostrar notificación
        showNotification('¡Comentario agregado exitosamente!');
    });
}

// ========================================
// FUNCIÓN: INICIALIZAR ESTRELLAS DE CALIFICACIÓN
// ========================================
function initializeRatingStars() {
    const stars = document.querySelectorAll('#ratingStars .star');
    
    stars.forEach(star => {
        star.addEventListener('click', function() {
            const value = this.getAttribute('data-value');
            document.getElementById('commentRating').value = value;
            
            // Actualizar visualización de estrellas
            stars.forEach(s => {
                if (s.getAttribute('data-value') <= value) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });
        
        star.addEventListener('mouseover', function() {
            const value = this.getAttribute('data-value');
            stars.forEach(s => {
                if (s.getAttribute('data-value') <= value) {
                    s.style.opacity = '1';
                } else {
                    s.style.opacity = '0.3';
                }
            });
        });
    });
    
    // Establecer las primeras 5 estrellas como activas por defecto
    stars.forEach((star, index) => {
        if (index < 5) {
            star.classList.add('active');
        }
    });
}

// ========================================
// FUNCIÓN: INICIALIZAR FORMULARIO DE CONTACTO
// ========================================
function initializeContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('contactName').value.trim();
        const email = document.getElementById('contactEmail').value.trim();
        const phone = document.getElementById('contactPhone').value.trim();
        const subject = document.getElementById('contactSubject').value.trim();
        const message = document.getElementById('contactMessage').value.trim();
        
        // Validar email
        if (!isValidEmail(email)) {
            alert('Por favor, ingresa un email válido');
            return;
        }
        
        if (name === '' || subject === '' || message === '') {
            alert('Por favor, completa todos los campos requeridos');
            return;
        }
        
        // Crear objeto de contacto
        const contact = {
            id: Date.now(),
            name: name,
            email: email,
            phone: phone,
            subject: subject,
            message: message,
            date: new Date().toLocaleDateString('es-ES')
        };
        
        // Obtener contactos existentes
        let contacts = JSON.parse(localStorage.getItem('contacts')) || [];
        
        // Agregar nuevo contacto
        contacts.push(contact);
        
        // Guardar en localStorage
        localStorage.setItem('contacts', JSON.stringify(contacts));
        
        // Limpiar formulario
        form.reset();
        
        // Mostrar notificación
        showNotification('¡Mensaje enviado exitosamente! Nos contactaremos pronto.');
        
        console.log('Contacto guardado:', contact);
    });
}

// ========================================
// FUNCIÓN: VALIDAR EMAIL
// ========================================
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ========================================
// FUNCIÓN: MOSTRAR NOTIFICACIÓN
// ========================================
function showNotification(message) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'alert alert-success';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        animation: slideInRight 0.5s ease-out;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(notification);
    
    // Remover notificación después de 4 segundos
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.5s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 4000);
}

// ========================================
// FUNCIÓN: OBTENER TODOS LOS CONTACTOS
// ========================================
function getAllContacts() {
    return JSON.parse(localStorage.getItem('contacts')) || [];
}

// ========================================
// FUNCIÓN: LIMPIAR TODO EL LOCALSTORAGE (SOLO PARA DESARROLLO)
// ========================================
function clearAllData() {
    if (confirm('¿Estás seguro de que deseas limpiar todos los datos?')) {
        localStorage.removeItem('comments');
        localStorage.removeItem('contacts');
        location.reload();
    }
}

// ========================================
// ANIMACIÓN FADE OUT
// ========================================
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(20px);
        }
    }
`;
document.head.appendChild(style);

// ========================================
// SMOOTH SCROLL PARA NAVEGACIÓN
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
        }
    });
});

// ========================================
// INFORMACIÓN DEL LOCALSTORAGE EN CONSOLA
// ========================================
function showStorageInfo() {
    console.log('=== INFORMACIÓN DE LOCALSTORAGE ===');
    console.log('Comentarios:', JSON.parse(localStorage.getItem('comments')) || []);
    console.log('Contactos:', JSON.parse(localStorage.getItem('contacts')) || []);
    console.log('====================================');
}

// Mostrar información de localStorage al cargar
console.log('Página cargada. Para ver información de localStorage, ejecuta: showStorageInfo()');
