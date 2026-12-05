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
    // Formato ISO con zona horaria (-06:00 para Centro de México).
    // Se usa para la cuenta regresiva en tiempo real y el archivo de calendario (.ics).
    fechaISO: '2027-05-15T17:30:00-06:00',
    fechaTexto: 'Sábado 15 de Mayo, 2027',
    diaSemana: 'Sábado',
    diaNumero: '15',
    mes: 'Mayo',
    anio: '2027',
    horaInicioTexto: '17:30 hrs',
    ciudad: 'Ciudad de México',
    duracionHoras: 7,
    ubicacionResumenCalendario: 'Parroquia de Santa Clara y Jardín Palacio de Cristal, Ciudad de México'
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
    subtitulo: 'Cada instante fue pensado como un capítulo de ensueño para disfrutar juntos antes y después de la medianoche.',
    momentos: [
      {
        hora: '17:30 hrs',
        titulo: 'Ceremonia de Acción de Gracias',
        lugar: 'Parroquia de Santa Clara',
        descripcion: 'Elevaremos una oración llena de gratitud por estos quince años de vida, amor y bendiciones.',
        icono: 'chapel'
      },
      {
        hora: '19:30 hrs',
        titulo: 'Recepción en el Jardín de Cristal',
        lugar: 'Invernadero Real · Terraza Lunar',
        descripcion: 'Bienvenida con bebidas de autor, cuarteto de cuerdas en vivo y fotografía en el jardín iluminado.',
        icono: 'sparkle'
      },
      {
        hora: '20:30 hrs',
        titulo: 'Gran Entrada y Vals Real',
        lugar: 'Salón de los Cristales',
        descripcion: 'El momento más esperado: la entrada de Pau, el vals tradicional y un baile mágico bajo las estrellas.',
        icono: 'crown'
      },
      {
        hora: '21:30 hrs',
        titulo: 'Cena de Gala & Brindis',
        lugar: 'Banquete de Medianoche',
        descripcion: 'Menú de tres tiempos especialmente diseñado para celebrar, brindar y compartir buenos deseos.',
        icono: 'champagne'
      },
      {
        hora: '22:30 hrs',
        titulo: 'Baile Encantado',
        lugar: 'Pista Estelar',
        descripcion: '¡Que comience la fiesta! Música, luces, sorpresas y celebración hasta el amanecer.',
        icono: 'music'
      }
    ]
  },

  ubicaciones: {
    eyebrow: 'Capítulo III · Escenarios del Cuento',
    titulo: 'Ceremonia & Recepción',
    subtitulo: 'Dos escenarios llenos de encanto elegidos para enmarcar esta noche inolvidable.',
    lugares: [
      {
        badge: 'Ceremonia Religiosa',
        titulo: 'Parroquia de Santa Clara',
        hora: '17:30 hrs',
        direccion: 'Av. Paseo de las Palmas 480, Lomas de Chapultepec, Ciudad de México',
        detalle: 'Te sugerimos llegar 15 minutos antes para disfrutar el cortejo de entrada.',
        imagen: 'assets/images/venue-church.jpg',
        mapsUrl: 'https://maps.google.com/?q=Lomas+de+Chapultepec+Ciudad+de+Mexico'
      },
      {
        badge: 'Recepción & Gala',
        titulo: 'Jardín Palacio de Cristal',
        hora: '19:30 hrs',
        direccion: 'Calz. del Bosque Encantado 1250, Jardines del Pedregal, Ciudad de México',
        detalle: 'Contaremos con servicio de valet parking gratuito y recepción en el jardín principal.',
        imagen: 'assets/images/venue-palace.jpg',
        mapsUrl: 'https://maps.google.com/?q=Jardines+del+Pedregal+Ciudad+de+Mexico'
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
        src: 'assets/images/venue-palace.jpg',
        titulo: 'El Invernadero Real',
        subtitulo: 'Donde bailaremos bajo el cielo estrellado',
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
    fechaLimite: 'Por favor confirma antes del 20 de Abril, 2027',
    // Número de WhatsApp en formato internacional SIN signo + ni espacios (ej: 521 + 10 dígitos en México)
    whatsappNumero: '5215512345678',
    maxInvitados: 5,
    notaPase: 'Al confirmar recibirás tu Pase Real digital y podrás enviarnos tu confirmación en un toque por WhatsApp.'
  },

  cierre: {
    frase: '«Y así, entre constelaciones de plata y flores de cristal, comienza el capítulo más brillante de mi vida.»',
    firma: 'Con todo mi cariño, Pau',
    notaPie: 'XV Años de Paulina · 15 de Mayo, 2027'
  }
};
