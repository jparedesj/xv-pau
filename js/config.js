/**
 * ============================================================================
 *  CONFIGURACIÓN DE LA INVITACIÓN · XV AÑOS DE PAU
 *  "Noche Real en el Jardín de Cristal"
 * ============================================================================
 *  Edita únicamente los valores de este archivo para personalizar por completo
 *  textos, fecha, nombres, lugares, mapas, fotos, mesa de regalos y WhatsApp.
 * ============================================================================
 */

window.XV_CONFIG = {
  quinceanera: {
    nombreCompleto: 'Paulina',
    apodo: 'Pau',
    monograma: 'P',
    eyebrowPortada: 'Noche Real · Jardín de Cristal',
    tituloPortada: 'Mis XV Años',
    subtituloPortada: 'Una noche escrita entre estrellas, música y cristal',
    fraseApertura: 'Tiene el honor de invitarte a celebrar el comienzo de un nuevo sueño',
    hashtag: '#XVPau2027'
  },

  evento: {
    // Formato ISO con zona horaria (-06:00 para México / Monterrey).
    // Se usa para la cuenta regresiva en tiempo real y el archivo de calendario (.ics).
    fechaISO: '2027-02-06T18:00:00-06:00',
    fechaTexto: 'Sábado 6 de Febrero, 2027',
    diaSemana: 'Sábado',
    diaNumero: '6',
    mes: 'Febrero',
    anio: '2027',
    horaInicioTexto: '18:00 hrs',
    ciudad: 'Santiago, Nuevo León',
    duracionHoras: 7,
    recepcionResumenPase: 'Las Nubes Eventos · Salón Jardín (Misa 18:00 / Fiesta 19:00 hrs)',
    ubicacionResumenCalendario: 'Las Nubes Eventos · Capilla Santo Niño de Praga y Salón Jardín, Carretera Nacional Km. 254, Santiago, Nuevo León'
  },

  musica: {
    // Si deseas usar tu propia canción MP3, colócala en assets/audio/ y cambia
    // usarAudioPersonalizado a true. Si es false, sonará una caja de música
    // celestial de cuento de hadas generada automáticamente.
    usarAudioPersonalizado: false,
    archivoMp3: 'assets/audio/vals-encantado.mp3',
    tituloCancion: 'Vals del Jardín de Cristal',
    subtituloCancion: 'Melodía de cuento de hadas'
  },

  imagenes: {
    portada: 'assets/images/hero-palace.jpg',
    retrato: 'assets/images/portrait-pau.jpg'
  },

  historia: {
    eyebrow: 'Capítulo I · Érase una vez',
    titulo: 'Un Sueño que Florece en Cristal',
    cita: '«Hay noches en las que el tiempo se detiene, las estrellas descienden al jardín y un sueño de infancia se convierte en el inicio de una historia inolvidable.»',
    parrafos: [
      'Hace quince años comenzó el cuento más hermoso de mi vida, rodeada del amor incondicional de mi familia y de personas extraordinarias que han llenado cada página de luz, risas y aprendizajes.',
      'Hoy mi corazón late lleno de ilusión al celebrar esta nueva etapa. Nada haría esta noche más mágica que compartirla contigo bajo un cielo estrellado, donde cada abrazo y cada brindis quedarán guardados para siempre.'
    ],
    padres: {
      etiqueta: 'Con la bendición de mis padres',
      nombres: ['Sr. Alejandro Martínez', 'Sra. Sofía Mendoza']
    },
    padrinos: {
      etiqueta: 'Acompañada de mis padrinos',
      nombres: ['Sr. Carlos Ramírez', 'Sra. Valeria Torres']
    },
    notaFamilia: 'Y con el cariño inmenso de mi familia y amigos, quienes hacen posible este cuento.'
  },

  itinerario: {
    eyebrow: 'Capítulo II · El Reloj Encantado',
    titulo: 'Itinerario de la Noche',
    subtitulo: 'Celebraremos la misa y la fiesta en el mismo lugar mágico: Las Nubes Eventos, para disfrutar cada instante sin traslados.',
    momentos: [
      {
        hora: '18:00 hrs',
        titulo: 'Ceremonia de Acción de Gracias',
        lugar: 'Capilla Santo Niño de Praga · Las Nubes Eventos',
        descripcion: 'Elevaremos una oración llena de gratitud en la capilla del recinto por estos quince años de vida, amor y bendiciones.',
        icono: 'chapel'
      },
      {
        hora: '19:00 hrs',
        titulo: 'Inicio de la Fiesta y Recepción',
        lugar: 'Salón Jardín · Las Nubes Eventos (mismo recinto)',
        descripcion: 'Al salir de misa pasaremos directamente al Salón Jardín para la bienvenida, bebidas de autor y fotografías bajo el cielo de luces.',
        icono: 'sparkle'
      },
      {
        hora: '20:00 hrs',
        titulo: 'Gran Entrada y Vals Real',
        lugar: 'Salón Jardín · Las Nubes Eventos',
        descripcion: 'El momento más esperado: la entrada de Pau, el vals tradicional y un baile mágico bajo las luces del Salón Jardín.',
        icono: 'crown'
      },
      {
        hora: '21:00 hrs',
        titulo: 'Cena de Gala & Brindis',
        lugar: 'Salón Jardín · Banquete de XV Años',
        descripcion: 'Menú especialmente diseñado para celebrar, brindar y compartir los mejores deseos con Pau.',
        icono: 'champagne'
      },
      {
        hora: '22:00 hrs',
        titulo: 'Baile Encantado',
        lugar: 'Pista Estelar · Salón Jardín',
        descripcion: '¡Que continúe la celebración! Música, luces, sorpresas y fiesta hasta el amanecer.',
        icono: 'music'
      }
    ]
  },

  ubicaciones: {
    eyebrow: 'Capítulo III · Escenarios del Cuento',
    titulo: 'Ceremonia & Fiesta en un Mismo Lugar',
    subtitulo: 'La misa y la fiesta se celebrarán dentro de Las Nubes Eventos, entre la capilla y el encantador Salón Jardín.',
    lugares: [
      {
        badge: 'Misa · 6:00 PM',
        titulo: 'Capilla Santo Niño de Praga',
        hora: '18:00 hrs',
        direccion: 'Dentro de Las Nubes Eventos · Carretera Nacional Km. 254, Col. Los Rodríguez, C.P. 67300, Santiago, N.L.',
        detalle: 'La iglesia se encuentra dentro de las mismas instalaciones. Te sugerimos llegar 15 minutos antes de la misa.',
        imagen: 'assets/images/venue-capilla-las-nubes.jpg',
        mapsUrl: 'https://www.google.com/maps/place/Las+Nubes+Eventos/@25.4672104,-100.176926,17z/data=!3m1!4b1!4m5!3m4!1s0x86629893a4333f81:0xa02d51e7eb0f3ae7!8m2!3d25.4672056!4d-100.1747373'
      },
      {
        badge: 'Fiesta · 7:00 PM',
        titulo: 'Salón Jardín · Las Nubes Eventos',
        hora: '19:00 hrs',
        direccion: 'Carretera Nacional Km. 254, Col. Los Rodríguez, C.P. 67300, Santiago, N.L.',
        detalle: 'Al terminar la ceremonia religiosa pasaremos directamente al Salón Jardín en el mismo recinto. Estacionamiento y valet parking en el lugar.',
        imagen: 'assets/images/venue-salon-jardin-las-nubes.jpg',
        mapsUrl: 'https://www.google.com/maps/place/Las+Nubes+Eventos/@25.4672104,-100.176926,17z/data=!3m1!4b1!4m5!3m4!1s0x86629893a4333f81:0xa02d51e7eb0f3ae7!8m2!3d25.4672056!4d-100.1747373'
      }
    ]
  },

  vestimenta: {
    eyebrow: 'Capítulo IV · Atelier Real',
    titulo: 'Código de Vestimenta',
    codigo: 'Etiqueta Rigurosa · Formal de Gala',
    descripcion: 'Para armonizar con nuestra noche encantada, te invitamos a lucir un atuendo formal elegante que brille bajo la luz de la luna.',
    damas: {
      titulo: 'Damas',
      texto: 'Vestido largo de noche o gala. Telas fluidas, destellos sutiles y tonos joya, nocturnos o neutros elegantes.'
    },
    caballeros: {
      titulo: 'Caballeros',
      texto: 'Traje formal oscuro (azul noche, carbón o negro) o smoking con corbata o moño.'
    },
    colorReservado: {
      etiqueta: 'Color Reservado para la Quinceañera',
      nombre: 'Lila Encantado & Lavanda Cristal',
      hex: '#C9B8F7',
      nota: 'Con muchísimo cariño, te pedimos reservar los tonos lila, lavanda y morado pastel exclusivamente para Pau.'
    },
    paletaSugerida: [
      { nombre: 'Zafiro Noche', hex: '#23336C' },
      { nombre: 'Plata Lunar', hex: '#C6CFE2' },
      { nombre: 'Gris Perla', hex: '#7A839E' },
      { nombre: 'Esmeralda', hex: '#1E4C4A' },
      { nombre: 'Obsidiana', hex: '#1B1D2C' },
      { nombre: 'Rosa Nieve', hex: '#E5CEDB' }
    ]
  },

  galeria: {
    eyebrow: 'Capítulo V · Destellos de un Sueño',
    titulo: 'Galería Encantada',
    subtitulo: 'Pequeños fragmentos visuales que anuncian la atmósfera mágica que nos espera.',
    fotos: [
      {
        src: 'assets/images/portrait-pau.jpg',
        titulo: 'Luz de Luna',
        subtitulo: 'Sesión previa · Jardín de Cristal',
        formato: 'tall'
      },
      {
        src: 'assets/images/gallery-tiara.jpg',
        titulo: 'Zapatillas y Tiara',
        subtitulo: 'Detalles de cuento en plata y cristal',
        formato: 'normal'
      },
      {
        src: 'assets/images/gallery-staircase.jpg',
        titulo: 'La Gran Escalinata',
        subtitulo: 'El camino hacia una noche inolvidable',
        formato: 'normal'
      },
      {
        src: 'assets/images/gallery-gown.jpg',
        titulo: 'Bordado Estelar',
        subtitulo: 'Destellos de lavanda y polvo de estrellas',
        formato: 'tall'
      },
      {
        src: 'assets/images/gallery-carriage.jpg',
        titulo: 'Antes de Medianoche',
        subtitulo: 'Carruaje de cristal bajo la luna creciente',
        formato: 'normal'
      },
      {
        src: 'assets/images/venue-salon-jardin-las-nubes.jpg',
        titulo: 'Salón Jardín · Las Nubes',
        subtitulo: 'Bajo un cielo de luces donde celebraremos esta noche mágica',
        formato: 'normal'
      }
    ]
  },

  regalos: {
    eyebrow: 'Capítulo VI · Detalles con Cariño',
    titulo: 'Mesa de Regalos',
    subtitulo: 'Tu presencia y alegría son el mejor regalo que Pau podría recibir. Si deseas tener un detalle adicional, compartimos estas opciones con todo nuestro agradecimiento.',
    mesa: {
      etiqueta: 'Tienda Departamental',
      tienda: 'Liverpool',
      numeroEvento: '51842907',
      descripcion: 'Puedes consultar la mesa de regalos en línea o en tienda mencionando el número de evento:',
      url: 'https://mesaderegalos.liverpool.com.mx/'
    },
    sobre: {
      etiqueta: 'Lluvia de Sobres',
      titulo: 'Cofre de Cristal & Transferencia',
      descripcion: 'En la recepción dispondremos de un cofre de cristal para sobres, o si prefieres realizar un detalle por transferencia bancaria:',
      banco: 'BBVA México',
      titular: 'Sofía Mendoza (XV Pau)',
      clabe: '0121 8001 5842 9012 34'
    }
  },

  rsvp: {
    eyebrow: 'Capítulo VII · Confirmación Real',
    titulo: 'Confirma tu Asistencia',
    subtitulo: 'Nos llenará de alegría saber que nos acompañarás en esta noche de ensueño.',
    fechaLimite: 'Por favor confirma antes del 15 de Enero, 2027',
    // Número de WhatsApp en formato internacional SIN signo + ni espacios (ej: 521 + 10 dígitos en México)
    whatsappNumero: '5215512345678',
    maxInvitados: 5,
    notaPase: 'Al confirmar recibirás tu Pase Real digital y podrás enviarnos tu confirmación en un toque por WhatsApp.'
  },

  cierre: {
    frase: '«Y así, entre constelaciones de plata y flores de cristal, comienza el capítulo más brillante de mi vida.»',
    firma: 'Con todo mi cariño, Pau',
    notaPie: 'XV Años de Paulina · 6 de Febrero, 2027 · Las Nubes Eventos'
  }
};
