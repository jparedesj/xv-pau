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
    eyebrowPortada: '',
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
    usarAudioPersonalizado: true,
    archivoMp3: 'assets/audio/out-of-the-woods-piano.mp3',
    tituloCancion: 'Out of the Woods (Piano)',
    subtituloCancion: 'Piano Version'
  },

  imagenes: {
    portada: 'assets/images/hero-pau-5237.jpg',
    retrato: 'assets/images/pau-sueno-cristal.jpg'
  },

  historia: {
    eyebrow: 'Capítulo I · Érase una vez',
    titulo: 'Un Sueño que Florece',
    cita: '',
    parrafos: [
      'Hace quince años comenzó el cuento más hermoso de mi vida, rodeada del amor incondicional de mi familia y de personas extraordinarias que han llenado cada página de luz, risas y aprendizajes.',
      'Hoy mi corazón late lleno de ilusión al celebrar esta nueva etapa. Nada haría esta noche más mágica que compartirla contigo bajo un cielo estrellado, donde cada abrazo y cada brindis quedarán guardados para siempre.'
    ],
    padres: {
      etiqueta: 'Con la bendición de mis padres',
      nombres: ['Jorge Paredes', 'Miryam Yedra']
    },
    padrinos: {
      etiqueta: 'Acompañada de mis madrinas',
      nombres: ['Berenice Paredes', 'Dulce Yedra']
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
        descripcion: '',
        icono: 'chapel'
      },
      {
        hora: '19:00 hrs',
        titulo: 'Inicio de la Recepción',
        lugar: 'Salón Jardín · Las Nubes Eventos',
        descripcion: '',
        icono: 'sparkle'
      },
      {
        hora: '19:30 hrs',
        titulo: 'Entrada y Vals',
        lugar: 'Salón Jardín · Las Nubes Eventos',
        descripcion: '',
        icono: 'crown'
      },
      {
        hora: '20:30 hrs',
        titulo: 'Cena & Brindis',
        lugar: '',
        descripcion: '',
        icono: 'champagne'
      },
      {
        hora: '21:30 hrs',
        titulo: 'Baile Encantado',
        lugar: '',
        descripcion: '¡Que continúe la celebración! Música, luces y sorpresas.',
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
        direccion: 'Carretera Nacional Km. 254, Col. Los Rodríguez, C.P. 67300, Santiago, N.L.',
        detalle: 'Te sugerimos llegar 15 minutos antes de la misa.',
        imagen: 'assets/images/venue-capilla-las-nubes.jpg',
        mapsUrl: 'https://www.google.com/maps/place/Las+Nubes+Eventos/@25.4672104,-100.176926,17z/data=!3m1!4b1!4m5!3m4!1s0x86629893a4333f81:0xa02d51e7eb0f3ae7!8m2!3d25.4672056!4d-100.1747373'
      },
      {
        badge: 'Fiesta · 7:00 PM',
        titulo: 'Salón Jardín · Las Nubes Eventos',
        hora: '19:00 hrs',
        direccion: 'Carretera Nacional Km. 254, Col. Los Rodríguez, C.P. 67300, Santiago, N.L.',
        detalle: '',
        imagen: 'assets/images/venue-salon-jardin-las-nubes.jpg',
        mapsUrl: 'https://www.google.com/maps/place/Las+Nubes+Eventos/@25.4672104,-100.176926,17z/data=!3m1!4b1!4m5!3m4!1s0x86629893a4333f81:0xa02d51e7eb0f3ae7!8m2!3d25.4672056!4d-100.1747373'
      }
    ]
  },

  vestimenta: {
    eyebrow: 'Capítulo IV · Atelier Real',
    titulo: 'Código de Vestimenta',
    codigo: 'Etiqueta Rigurosa · Formal',
    descripcion: 'Para armonizar con nuestra noche encantada, te invitamos a lucir un atuendo formal elegante que brille bajo la luz de la luna.',
    damas: {
      titulo: 'Damas',
      texto: 'Vestido largo de noche.'
    },
    caballeros: {
      titulo: 'Caballeros',
      texto: 'Traje formal oscuro.'
    },
    colorReservado: {
      etiqueta: 'Color Reservado para la Quinceañera',
      hex: '#C9B8F7',
      nota: 'Con muchísimo cariño, te pedimos reservar los tonos Lila & Lavanda exclusivamente para Pau.'
    }
  },

  galeria: {
    eyebrow: 'Capítulo V · Destellos de un Sueño',
    titulo: 'Galería Encantada',
    subtitulo: '',
    fotos: [
      {
        src: 'assets/images/galeria-1.jpg',
        titulo: '',
        subtitulo: '',
        posicion: '50% 35%',
        formato: 'normal'
      },
      {
        src: 'assets/images/galeria-2.jpg',
        titulo: '',
        subtitulo: '',
        posicion: '52% 20%',
        formato: 'normal'
      },
      {
        src: 'assets/images/galeria-3.jpg',
        titulo: '',
        subtitulo: '',
        posicion: '50% 28%',
        formato: 'normal'
      },
      {
        src: 'assets/images/galeria-4.jpg',
        titulo: '',
        subtitulo: '',
        posicion: '42% 38%',
        formato: 'normal'
      },
      {
        src: 'assets/images/galeria-5.jpg',
        titulo: '',
        subtitulo: '',
        posicion: '50% 38%',
        formato: 'normal'
      },
      {
        src: 'assets/images/galeria-6.jpg',
        titulo: '',
        subtitulo: '',
        posicion: '52% 45%',
        formato: 'normal'
      },
      {
        src: 'assets/images/galeria-7.jpg',
        titulo: '',
        subtitulo: '',
        posicion: '48% 58%',
        formato: 'wide'
      }
    ]
  },

  regalos: {
    eyebrow: 'Capítulo VI · Detalles con Cariño',
    titulo: 'Lluvia de Sobres',
    subtitulo: 'Tu presencia y alegría son el mejor regalo que Pau podría recibir. Si deseas tener un detalle adicional, compartimos esta opción con todo nuestro agradecimiento.',
    sobre: {
      etiqueta: 'Cofre & Transferencia',
      titulo: 'Cofre de Cristal & Cuenta CLABE',
      descripcion: 'En la recepción contaremos con un cofre de cristal para sobres, o si prefieres realizar un detalle mediante transferencia bancaria:',
      banco: 'Banorte',
      titular: 'Paulina Paredes Yedra',
      clabe: '0725 8001 3671 4518 24'
    }
  },

  rsvp: {
    eyebrow: 'Capítulo VII · Confirmación Real',
    titulo: 'Confirma tu Asistencia',
    subtitulo: 'Nos llenará de alegría saber que nos acompañarás en esta noche de ensueño.',
    fechaLimite: 'Por favor confirma antes del 15 de Enero, 2027',
    // Número de WhatsApp en formato internacional SIN signo + ni espacios (ej: 521 + 10 dígitos en México)
    whatsappNumero: '528119903044',
    maxInvitados: 5,
    notaPase: 'Al confirmar recibirás tu Pase Real digital y podrás enviarnos tu confirmación en un toque por WhatsApp.'
  },

  cierre: {
    frase: '«Gracias por ser parte de este capítulo muy especial en mi vida.»',
    firma: 'Con todo mi cariño, Pau',
    notaPie: 'XV Años de Paulina · 6 de Febrero, 2027 · Las Nubes Eventos'
  }
};
