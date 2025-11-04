/**
 * BlackJack - Juego de 21
 * 
 * Este módulo contiene toda la lógica del juego de BlackJack.
 * El juego permite a un jugador competir contra la computadora.
 * 
 * Reglas del juego:
 * - El objetivo es obtener 21 puntos o acercarse lo más posible sin pasarse
 * - Las cartas numéricas (2-10) valen su valor numérico
 * - Las cartas J, Q, K valen 10 puntos
 * - El As (A) puede valer 1 u 11 puntos, dependiendo de lo que sea más conveniente
 * - Si el jugador se pasa de 21, pierde automáticamente
 * - La computadora debe pedir cartas hasta igualar o superar los puntos del jugador
 */

import * as _ from 'underscore';
import './styles.css';

/**
 * Representación de los palos de las cartas:
 * C = Clubs (Tréboles)
 * D = Diamonds (Diamantes)
 * H = Hearts (Corazones)
 * S = Spades (Espadas)
 */

(() => {
    'use strict';

    // ==================== VARIABLES GLOBALES ====================
    
    /** @type {string[]} Deck de cartas mezcladas */
    let deck = [];
    
    /** @type {string[]} Palos de las cartas */
    const tipos = ['C', 'D', 'H', 'S'];
    
    /** @type {string[]} Cartas especiales (As, Jota, Reina, Rey) */
    const especiales = ['A', 'J', 'Q', 'K'];
    
    /** @type {number} Puntos del jugador */
    let puntosJugador = 0;
    
    /** @type {number} Puntos de la computadora */
    let puntosComputadora = 0;
    
    /** @type {number} Turno actual (0 = jugador, 1 = computadora) */
    let turno = 0;
    
    /** @type {number} Número de jugadores (actualmente solo 1) */
    const numJugadores = 1;
    
    /** @type {number[]} Array de puntos para cada participante */
    let puntos = [];

    // ==================== REFERENCIAS AL DOM ====================
    
    const btnPedir = document.querySelector('#btnPedir');
    const btnDetener = document.querySelector('#btnDetener');
    const btnNuevo = document.querySelector('#btnNuevo');
    const puntajesHTML = document.querySelectorAll('small');
    const divCartasJugador = document.querySelector('#jugador-cartas');
    const divCartasComputadora = document.querySelector('#computadora-cartas');

    // Validación de elementos del DOM
    if (!btnPedir || !btnDetener || !btnNuevo || !divCartasJugador || !divCartasComputadora) {
        console.error('Error: Faltan elementos necesarios en el DOM');
        return;
    }

    // ==================== FUNCIONES DEL JUEGO ====================

    /**
     * Inicializa un nuevo juego
     * Reinicia todas las variables, crea un nuevo deck y limpia la interfaz
     * 
     * @param {number} numJugadores - Número de jugadores (actualmente solo 1)
     */
    const inicializarJuego = (numJugadores) => {
        try {
            // Crear y mezclar nuevo deck
            deck = crearDeck();
            
            // Reiniciar puntos
            puntos = [];
            for (let i = 0; i <= numJugadores; i++) {
                puntos.push(0);
                if (puntajesHTML[i]) {
                    puntajesHTML[i].innerText = '0';
                }
            }
            
            // Reiniciar puntos individuales
            puntosJugador = 0;
            puntosComputadora = 0;
            turno = 0;
            
            // Habilitar botones
            btnPedir.disabled = false;
            btnDetener.disabled = false;
            
            // Limpiar cartas en pantalla
            divCartasJugador.innerHTML = '';
            divCartasComputadora.innerHTML = '';
        } catch (error) {
            console.error('Error al inicializar el juego:', error);
            alert('Error al inicializar el juego. Por favor, recarga la página.');
        }
    };

    /**
     * Crea un nuevo deck de cartas (52 cartas) y las mezcla
     * 
     * @returns {string[]} Array de cartas mezcladas
     */
    const crearDeck = () => {
        const nuevoDeck = [];
        
        // Agregar cartas numéricas (2-10) de cada palo
        for (let i = 2; i <= 10; i++) {
            for (let tipo of tipos) {
                nuevoDeck.push(i + tipo);
            }
        }
        
        // Agregar cartas especiales (A, J, Q, K) de cada palo
        for (let tipo of tipos) {
            for (let esp of especiales) {
                nuevoDeck.push(esp + tipo);
            }
        }
        
        // Mezclar el deck usando underscore
        return _.shuffle(nuevoDeck);
    };

    /**
     * Toma una carta del deck (la última del array)
     * 
     * @returns {string} Carta extraída (ej: "AH", "10C", "KD")
     * @throws {Error} Si no hay cartas disponibles en el deck
     */
    const pedirCarta = () => {
        if (deck.length === 0) {
            throw new Error('No hay cartas en el deck. El juego debe reiniciarse.');
        }
        return deck.pop();
    };

    /**
     * Calcula el valor de una carta según las reglas del BlackJack
     * 
     * @param {string} carta - Carta en formato "valorPalo" (ej: "AH", "10C", "KD")
     * @param {number} puntosActuales - Puntos actuales del jugador para calcular el As correctamente
     * @returns {number} Valor numérico de la carta (1-11)
     */
    const valorCarta = (carta, puntosActuales) => {
        // Extraer el valor de la carta (todo excepto el último carácter que es el palo)
        const valor = carta.substring(0, carta.length - 1);
        
        // Si es un número (2-10), devolver su valor numérico
        if (!isNaN(valor)) {
            return parseInt(valor);
        }
        
        // Si es un As (A), calcular dinámicamente: 11 si no se pasa de 21, 1 si se pasa
        if (valor === 'A') {
            // Si con 11 puntos no se pasa de 21, el As vale 11
            // Si con 11 puntos se pasa de 21, el As vale 1
            return (puntosActuales + 11 <= 21) ? 11 : 1;
        }
        
        // Para J, Q, K (cartas especiales), el valor es 10
        return 10;
    };

    /**
     * Acumula puntos para un jugador específico
     * 
     * @param {string} carta - Carta extraída
     * @param {number} indiceTurno - Índice del jugador (0 = jugador, 1 = computadora)
     * @returns {number} Puntos totales del jugador después de acumular
     */
    const acumularPuntos = (carta, indiceTurno) => {
        // Calcular el valor de la carta considerando los puntos actuales
        const valor = valorCarta(carta, puntos[indiceTurno]);
        
        // Acumular puntos
        puntos[indiceTurno] += valor;
        
        return puntos[indiceTurno];
    };

    /**
     * Crea y muestra una imagen de carta en el DOM
     * 
     * @param {string} carta - Carta a mostrar (ej: "AH", "10C")
     * @param {HTMLElement} contenedor - Contenedor donde se mostrará la carta
     */
    const mostrarCarta = (carta, contenedor) => {
        const imgCarta = document.createElement('img');
        imgCarta.src = `assets/cartas/${carta}.png`;
        imgCarta.classList.add('carta');
        imgCarta.alt = `Carta ${carta}`;
        contenedor.appendChild(imgCarta);
    };

    /**
     * Determina el resultado del juego y muestra un mensaje al jugador
     * 
     * @param {number} puntosJugador - Puntos finales del jugador
     * @param {number} puntosComputadora - Puntos finales de la computadora
     */
    const determinarResultado = (puntosJugador, puntosComputadora) => {
        let mensaje = '';
        
        // El jugador ya perdió (se pasó de 21)
        if (puntosJugador > 21) {
            mensaje = '¡Lo siento! Te pasaste de 21. Has perdido.';
        }
        // El jugador tiene exactamente 21 (BlackJack)
        else if (puntosJugador === 21 && puntosComputadora !== 21) {
            mensaje = '¡BlackJack! ¡Felicidades, has ganado!';
        }
        // La computadora se pasó de 21
        else if (puntosComputadora > 21) {
            mensaje = '¡Felicidades! La computadora se pasó de 21. Has ganado.';
        }
        // Empate
        else if (puntosJugador === puntosComputadora) {
            mensaje = '¡Empate! Ambos tienen los mismos puntos.';
        }
        // La computadora tiene más puntos (sin pasarse)
        else if (puntosComputadora > puntosJugador) {
            mensaje = 'Lo siento, has perdido. La computadora tiene más puntos.';
        }
        // El jugador tiene más puntos (sin pasarse)
        else {
            mensaje = '¡Felicidades! Has ganado con más puntos que la computadora.';
        }
        
        alert(mensaje);
    };

    /**
     * Ejecuta el turno de la computadora
     * La computadora debe pedir cartas hasta igualar o superar los puntos del jugador
     * (o hasta pasarse de 21)
     * 
     * @param {number} puntosMinimos - Puntos mínimos que la computadora debe alcanzar (puntos del jugador)
     */
    const turnoComputadora = (puntosMinimos) => {
        // Cambiar al turno de la computadora
        turno = 1;
        
        // La computadora debe pedir cartas hasta alcanzar o superar los puntos del jugador
        // pero solo si el jugador no se pasó de 21
        if (puntosMinimos > 21) {
            // Si el jugador ya perdió, la computadora no necesita jugar
            setTimeout(() => {
                determinarResultado(puntosJugador, puntosComputadora);
            }, 500);
            return;
        }
        
        // La computadora pide cartas hasta alcanzar o superar los puntos del jugador
        const pedirCartasComputadora = () => {
            try {
                const carta = pedirCarta();
                puntosComputadora = acumularPuntos(carta, turno);
                
                // Actualizar puntos en pantalla
                if (puntajesHTML[turno]) {
                    puntajesHTML[turno].innerText = puntosComputadora;
                }
                
                // Mostrar carta
                mostrarCarta(carta, divCartasComputadora);
                
                // Si la computadora se pasó de 21 o alcanzó/superó los puntos del jugador, terminar
                if (puntosComputadora >= puntosMinimos || puntosComputadora > 21) {
                    setTimeout(() => {
                        determinarResultado(puntosJugador, puntosComputadora);
                    }, 500);
                } else {
                    // Continuar pidiendo cartas con un pequeño delay para mejor UX
                    setTimeout(pedirCartasComputadora, 500);
                }
            } catch (error) {
                console.error('Error en el turno de la computadora:', error);
                alert('Error al procesar el turno de la computadora.');
            }
        };
        
        // Iniciar el turno de la computadora
        pedirCartasComputadora();
    };

    // ==================== EVENTOS ====================

    /**
     * Evento: Botón "Pedir Carta"
     * El jugador pide una nueva carta
     */
    btnPedir.addEventListener('click', () => {
        try {
            // Extraer una carta del deck
            const carta = pedirCarta();
            
            // Acumular puntos del jugador
            puntosJugador = acumularPuntos(carta, turno);
            
            // Actualizar puntos en pantalla
            if (puntajesHTML[turno]) {
                puntajesHTML[turno].innerText = puntosJugador;
            }
            
            // Mostrar carta en pantalla
            mostrarCarta(carta, divCartasJugador);
            
            // Verificar condiciones de fin de juego
            if (puntosJugador > 21) {
                // El jugador se pasó de 21, pierde automáticamente
                btnPedir.disabled = true;
                btnDetener.disabled = true;
                turnoComputadora(puntosJugador);
            } else if (puntosJugador === 21) {
                // El jugador tiene 21 (BlackJack), termina su turno
                btnPedir.disabled = true;
                btnDetener.disabled = true;
                turnoComputadora(puntosJugador);
            }
            // Si tiene menos de 21, puede seguir pidiendo cartas
        } catch (error) {
            console.error('Error al pedir carta:', error);
            alert('Error al pedir carta. Por favor, inicia un nuevo juego.');
            btnPedir.disabled = true;
        }
    });

    /**
     * Evento: Botón "Detener"
     * El jugador decide no pedir más cartas y pasa el turno a la computadora
     */
    btnDetener.addEventListener('click', () => {
        // Cambiar al turno de la computadora
        turno++;
        
        // Si hay más jugadores (futura implementación), esperar su turno
        if (turno < numJugadores) {
            console.log('Esperando turno de otro jugador...');
            // Aquí se podría implementar lógica para múltiples jugadores
        } else {
            // Deshabilitar botones y pasar el turno a la computadora
            btnPedir.disabled = true;
            btnDetener.disabled = true;
            turnoComputadora(puntosJugador);
        }
    });

    /**
     * Evento: Botón "Nuevo Juego"
     * Reinicia el juego completamente
     */
    btnNuevo.addEventListener('click', () => {
        inicializarJuego(numJugadores);
    });

    // ==================== INICIALIZACIÓN ====================
    
    /**
     * Inicializar el juego cuando se carga la página
     */
    inicializarJuego(numJugadores);
})();
