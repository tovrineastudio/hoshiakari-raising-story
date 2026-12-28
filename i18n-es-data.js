/* Official Spanish localization pack for Reino de Elsen: Cuento de Luz Estelar.
 * Internal save keys (知性, 武術, 騎士, etc.) remain unchanged for 100% save compatibility.
 * Tone: warm, understated storybook fantasy in neutral literary Spanish; guardian-ward trust;
 * 3-stage age growth (12-13, 14-15, 16-18); compact UI strings to prevent text overflow.
 */
(() => {
  'use strict';

  const ES = {
    defaultName: 'Lilia',

    stats: {
      '知性': 'Intelecto',
      '武術': 'Marcial',
      '魔力': 'Magia',
      '芸術': 'Arte',
      '魅力': 'Encanto',
      '社交': 'Social',
      '体力': 'Vigor',
      '所持金': 'Oro',
      '疲労': 'Fatiga',
      'ストレス': 'Estrés',
      '信頼度': 'Confianza',
    },

    places: {
      academy: 'Academia Real de Lieverk',
      knights: 'Orden del Roble Blanco',
      artisans: 'Gremio de Artesanos de Lieverk',
      merchants: 'Gremio de Mercaderes del Lago',
      explorers: 'Gremio «Cuervo Errante»',
      church: 'Capilla del Farol',
      home: 'Hogar del Barrio Artesano',
    },

    actions: {
      study: {
        name: 'Estudio',
        desc: 'Asistió a clases preparatorias en la Academia Real de Lieverk de aritmética y filosofía natural.',
        desc16: 'Participó en cátedras abiertas de la Academia Real sobre archivos históricos y ciencias naturales.',
      },
      sword: {
        name: 'Esgrima',
        desc: 'Practicó fundamentos con espada de madera y juego de pies con un instructor del Roble Blanco.',
      },
      magic: {
        name: 'Magia',
        desc: 'Estudió fórmulas básicas de luz y propiedades de reactivos en el curso preparatorio de magia.',
        desc16: 'Aprendió conjuros aplicados de conservación y topografía con un mago acreditado de la academia.',
      },
      art: {
        name: 'Arte',
        desc: 'Mezcló pigmentos en un taller del Barrio Artesano y pintó paisajes a orillas del lago.',
      },
      etiquette: {
        name: 'Etiqueta',
        desc: 'Aprendió saludos, redacción de cartas y trato considerado con los maestros de la Capilla del Farol.',
      },
      work: {
        name: 'Trabajo',
        desc: 'Ayudó a ordenar mercancías en el mercado mediante el Gremio de Mercaderes del Lago y ganó un salario.',
      },
      adventure: {
        name: 'Aventura',
        desc: 'Recolectó hierbas por caminos seguros bajo la supervisión del gremio «Cuervo Errante».',
        desc14: 'Exploró el lindero del Bosque de Abetos Negros con un guía de «Cuervo Errante» en un encargo seguro.',
        desc16: 'Recorrió la ruta hacia las Montañas Grau con veteranos de «Cuervo Errante» y colaboró en escoltas.',
      },
      rest: {
        name: 'Descanso',
        desc: 'Leyó con calma en la casa de dos pisos del Barrio Artesano y paseó a orillas del Lago Elsen.',
        descWinter: 'Leyó relatos junto a la chimenea de casa y descansó compartiendo comidas cálidas.',
        descSummer: 'Paseó bajo la brisa fresca del Lago Elsen y disfrutó de días tranquilos en casa.',
        descMild: 'Ayudó a cuidar el jardín y pasó días apacibles en la casa de entramado de madera.',
      },
    },

    adventureResults: {
      '大成功': '¡Un éxito brillante! ¡Regresó con una valiosa recompensa!',
      '成功': '¡Buen trabajo! Su esfuerzo le valió una justa recompensa.',
      '小成功': 'No halló nada extraordinario, pero volvió con una modesta paga.',
      '失敗': 'La expedición fracasó… Volvió con las manos vacías y agotada.',
    },

    fatigueGrades: {
      '良好': 'Óptima',
      '軽度': 'Leve',
      '中度': 'Media',
      '重度': 'Alta',
      '限界': 'Límite',
    },

    months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    seasons: {
      '冬': 'Invierno',
      '春': 'Primavera',
      '夏': 'Verano',
      '秋': 'Otoño',
      '春から夏': 'Prim.–Ver.',
      '秋から冬': 'Oto.–Inv.',
      '冬から春': 'Inv.–Prim.',
      '夏から秋': 'Ver.–Oto.',
    },

    novelMedia: {
      study: {
        place: 'Academia Real de Lieverk',
        lines: [
          '“¡Hoy entiendo este problema un poco mejor que ayer!”',
          '“Aprender cosas que no conocía es tan divertido.”',
        ],
      },
      sword: {
        place: 'Patio del Roble Blanco',
        lines: [
          '“La espada de madera pesa, ¡pero aguantaré un poco más!”',
          '“¡Creo que esta vez podré seguir la postura del instructor!”',
        ],
      },
      magic: {
        place: 'Aula de Magia',
        lines: [
          '“¡Encendí una lucecita! La magia es realmente asombrosa.”',
          '“Cuando entienda bien cada reactivo, seguro me servirá mucho.”',
        ],
      },
      art: {
        place: 'Taller del Barrio Artesano',
        lines: [
          '“¡Mira! ¡Creo que esta vez logré el color del lago!”',
          '“Mezclar pinturas podría ser mi momento favorito.”',
        ],
      },
      etiquette: {
        place: 'Aula de la Capilla del Farol',
        lines: [
          '“Elegir bien las palabras basta para transmitir lo que sientes.”',
          '“Me gustaría aprender a escribir cartas realmente elegantes.”',
        ],
      },
      work: {
        place: 'Mercado de Lieverk',
        lines: [
          '“¡El comerciante se alegró mucho al ver todo bien ordenado!”',
          '“Trabajar cansa, pero también me hace sentir un poco orgullosa.”',
        ],
      },
      adventure: {
        place: 'Camino del Bosque Negro',
        lines: [
          '“¿Qué paisajes nos esperarán más adelante?”',
          '“¡Cuántas flores silvestres nuevas! Preguntemos al guía.”',
        ],
      },
      rest: {
        place: 'Hogar del Barrio Artesano',
        lines: [
          '“Hoy me apetece leer un libro y descansar con calma.”',
          '“Después de un respiro, vuelvo a sentirme llena de ánimo.”',
        ],
      },
    },

    novelStatusLines: {
      forcedRest: '“Creo que me exigí demasiado. Hoy descansaré con calma.”',
      tired: '“Me siento bastante cansada… Será mejor no forzarme.”',
      stressed: '“Hoy me cuesta un poco concentrarme…”',
      turnStart: '“¡Muy bien, aprovechemos al máximo estos dos meses!”',
    },

    seasonalAgeLines: {
      festival: [
        '¡Guau! ¡Todo tiene una pinta deliciosa! ¿Por dónde empezamos?',
        'Lo que más me gusta de la Fiesta de la Cosecha es ver a toda la ciudad disfrutando.',
        'Cuánta gente trabaja entre bastidores para mantener viva una fiesta así.',
      ],
      lake: [
        '¡Mira! ¡Cuántos faroles flotan sobre el lago! ¡Es precioso!',
        'Solo mirar el brillo de los faroles en el agua me tranquiliza el corazón.',
        'Veladas así, viendo este paisaje juntos… sé que las atesoraré siempre.',
      ],
      birthday: [
        'Con tantos faroles encendidos, ¡el corazón ya me late con emoción!',
        'Elegir un regalo pensando en alguien especial es la mitad de la alegría, ¿verdad?',
        'Expresar gratitud da un poco de vergüenza… pero es algo hermoso.',
      ],
      spring: [
        '¡Siempre emociona empezar un curso nuevo!',
        'Este año quiero aprender incluso más que el año pasado.',
        'Todo lo que aprenda desde ahora puede guiarme hacia mi futuro.',
      ],
    },

    dailyLines: {
      study: [
        ['¡Quiero leer aún más sobre lo que aprendimos hoy!', 'Entender cosas que antes no sabía se siente genial.'],
        ['Los problemas que antes me costaban ya empiezan a cobrar sentido.', 'Todo lo que se estudia termina conectándose de formas sorprendentes.'],
        ['Todavía hay muchísimo que quiero estudiar a fondo.', 'No quiero saber solo para mí; ojalá algún día sirva para ayudar a otros.'],
      ],
      sword: [
        ['¡Hoy me moví muchísimo! ¿Crees que me volví un poco más fuerte?', '¡Siento el agarre de la espada más firme que antes!'],
        ['Blandir la espada solo con fuerza no basta, ¿verdad?', 'Ahora puedo leer los movimientos de mi rival con mucha más calma.'],
        ['No quiero ser fuerte sin más; quiero poder proteger a los demás.', 'Ninguna hora de entrenamiento ha sido en vano.'],
      ],
      magic: [
        ['¡Hoy mi hechizo salió un poco mejor!', 'La magia es maravillosa. ¡Quiero probar toda clase de fórmulas!'],
        ['Dicen que la calma y la atención son la clave para guiar bien la magia.', 'Empiezo a comprender cómo encajan los principios básicos.'],
        ['Poder usar magia también conlleva una tranquila responsabilidad, ¿no?', 'Algún día espero que mi magia ayude a quien lo necesite.'],
      ],
      art: [
        ['¡Creo que mi pintura quedó mejor que la vez pasada!', 'El tiempo vuela cada vez que sostengo un pincel.'],
        ['Últimamente disfruto muchísimo eligiendo cómo combinar los colores.', 'Por fin empiezo a plasmar en el lienzo lo que de verdad amo.'],
        ['Algún día me gustaría que mucha gente viera mis cuadros.', 'Más que pintar con técnica, quiero pintar con una voz propia.'],
      ],
      etiquette: [
        ['¿Hice bien el saludo hoy?', 'Hablar con cortesía requiere bastante práctica, ¿verdad?'],
        ['Pensar en los sentimientos del otro importa muchísimo al conversar.', 'Ya me siento mucho más serena al hablar con la gente.'],
        ['Quiero cuidar los lazos que construyo con quienes me rodean.', 'Una sola palabra bien elegida puede alegrar el corazón de alguien.'],
      ],
      work: [
        ['Hoy el trabajo cansó un poco, ¡pero fue muy divertido!', 'Ganar monedas con tus propias manos cuesta esfuerzo de verdad.'],
        ['Ya empiezan a confiarme tareas más importantes en el mercado.', 'Trabajar no es solo por monedas: también es una forma de ayudar.'],
        ['El trabajo tiene días duros, pero resulta muy gratificante.', '¿Qué clase de oficio encajará mejor conmigo?'],
      ],
      adventure: [
        ['¡Hoy vi tantas cosas nuevas allá afuera!', '¡El mundo exterior está lleno de maravillas que no conocía!'],
        ['Ahora observo el entorno con mucha más tranquilidad.', 'Una buena aventura requiere tanta preparación como valor.'],
        ['Todo lo que he visto en los caminos me servirá algún día.', 'Vaya adonde vaya, quiero pensar con claridad y valerme por mí misma.'],
      ],
      rest: [
        ['¡Hoy descansé tan a gusto!', '¡Cuando recupere energías, hay mil cosas que quiero probar!'],
        ['Esforzarse importa, pero saber descansar importa igual.', 'Tomarme un respiro me despejó la mente por completo.'],
        ['Cuidar mi propio ritmo también es parte de crecer, ¿verdad?', 'Quiero seguir avanzando con constancia, sin agotarme.'],
      ],
    },

    dailyHighLines: {
      '知性': 'Últimamente, cada libro que leo despierta mil nuevas preguntas en mi mente.',
      '武術': 'Cuando recuerdo mi primer día de práctica, veo cuánto camino he recorrido.',
      '魔力': 'Hechizos que antes parecían lejanos ya empiezan a salirme con naturalidad.',
      '芸術': '¡Mi maestro dijo que mis cuadros ya tienen un sello muy propio!',
      '社交': 'Hablar con tanta gente me mostró lo distinta que ve el mundo cada persona.',
      '魅力': 'Quizá simplemente ser fiel a mí misma sea la mayor gracia de todas.',
      '体力': 'Cosas que antes me dejaban sin aliento ahora casi no me cuestan.',
    },

    earlyTrustLines: {
      low: [
        'Todavía estoy un poco nerviosa… Ojalá me acostumbre poco a poco.',
        'Aún hay muchas cosas que no sé sobre vivir en esta casa.',
        'Jeje… Todavía me siento un poco tímida aquí.',
      ],
      warming: [
        'Creo que ya empiezo a sentirme en casa aquí.',
        'Pasar más tiempo juntos me hace sentir muy tranquila.',
        'Al principio estaba nerviosa, pero ahora disfruto cada día.',
      ],
    },

    lowTrustLines: [
      'Me gustaría que me preguntaras cómo me siento de vez en cuando.',
      'Últimamente me he sentido un poco sola.',
      'Me encantaría que pudiéramos conversar más a menudo.',
    ],

    specialQuotes: {
      '「新しい暮らし、わくわくするね！」': '“¡Qué emoción empezar esta nueva vida juntos!”',
      '「少し疲れちゃった。次は休む時間もほしいな……」': '“Estoy un poco cansada… ¿Podríamos dejar un rato para descansar?”',
      '「最近、ちょっと気持ちが落ち着かないの。」': '“Últimamente siento la mente algo inquieta.”',
      'あなたと一緒なら、どんな未来も楽しみ！': '¡Contigo a mi lado, espero con ilusión cualquier futuro!',
    },

    events: {
      injury: {
        title: 'Lesión en el entrenamiento',
        description: 'Forzarse estando agotada pasó factura: se torció un tobillo. Necesita atención y reposo, aunque no le quedará ninguna secuela.',
        opening: ['Creo que me esforcé un poco más de la cuenta…'],
        choices: [
          { label: 'Acudir a un médico para tratarla' },
          { label: 'Descansar con calma en casa' },
        ],
        outcome: 'Con buenos cuidados y reposo tranquilo, fue recuperando el ánimo poco a poco.',
        reactions: ['Gracias. En cuanto descanse un poco, volveré a darlo todo.'],
      },
      teacher: {
        title: 'Elogio en la Academia',
        description: 'Durante una clase en la Academia Real de Lieverk, el profesor revisó sus ejercicios de aritmética y elogió su dedicación.',
        opening: [
          '¡El profesor elogió mi trabajo! Era una tarea difícil, así que estoy muy feliz.',
          'Aunque todavía hay partes que no domino del todo. ¿Qué debería hacer ahora?',
        ],
        choices: [
          {
            label: 'Probemos ejercicios un poco más difíciles',
            outcome: 'De vuelta en casa, repasó la lección y se midió con ejercicios más exigentes. Su comprensión creció, aunque tanta concentración la dejó cansada.',
            reactions: ['¡Uf, estos sí son difíciles! Pero cosas que antes no entendía empiezan a encajar. Quiero seguir un poco más.'],
          },
          {
            label: 'Agradece con calidez a tu profesor',
            outcome: 'Agradeció sinceramente al profesor, quien le respondió con una sonrisa y la animó a preguntar siempre que lo necesite.',
            reactions: ['Me alegro de haberle dado las gracias. ¡Ahora me siento mucho más cómoda hablando con él!'],
          },
        ],
      },
      workfail: {
        title: 'Un pequeño descuido en el mercado',
        description: 'Entregó un paquete en el puesto equivocado del mercado. El comerciante del Gremio del Lago se ofreció amablemente a resolverlo juntos.',
        opening: [
          'Confundí la dirección de entrega… El tendero no se enfadó, pero igual causé molestias.',
          '¿Qué debería hacer…?',
        ],
        choices: [
          {
            label: 'Disculparse y llevarlo al puesto correcto',
            outcome: 'Se disculpó ante el tendero y el cliente, y entregó el paquete donde correspondía. Costó esfuerzo extra, pero cumplió con su deber.',
            reactions: ['Me alegro de haberme disculpado y terminado bien. Cuando uno falla, importa no huir.'],
          },
          {
            label: 'Cubrir el gasto y recuperar la calma',
            outcome: 'Saldaron el pequeño gasto con el comerciante y cerraron el asunto sin problemas. Después respiró hondo para serenarse.',
            reactions: ['Costó unas monedas, pero me alivia haberlo resuelto bien. La próxima revisaré todo dos veces.'],
          },
        ],
      },
      friend: {
        title: 'Una nueva amistad en la Plaza del Reloj',
        description: 'En el mercado primaveral de la Plaza del Reloj, alguien de su misma edad la saludó con una sonrisa amistosa.',
        opening: [
          '¡Alguien de mi edad me habló en la plaza! Me gustaría charlar más.',
          'Acabamos de conocernos… ¿cómo podríamos hacernos más cercanos?',
        ],
        choices: [
          {
            label: '¿Y si pasean juntos por el mercado?',
            outcome: 'Recorrió los puestos con su nueva amistad, compartiendo dulces favoritos y anécdotas. Pronto desapareció toda la timidez inicial.',
            reactions: ['¡Hablamos sin parar! Incluso prometimos volver a vernos pronto.'],
          },
          {
            label: '¿Por qué no invitarla a casa algún día?',
            outcome: 'La invitó a merendar en casa. Días después preparó té y pastelitos y la recibió con una sonrisa tímida y orgullosa.',
            reactions: ['¡Charlar tranquilos en casa fue genial! Gracias por dejarme invitarla.'],
          },
        ],
      },
      dream_young: {
        title: 'Sueños del mañana · 12–13 años',
        description: 'Junto a la ventana al atardecer, observa las calles de Lieverk donde pasan caballeros, mercaderes y artesanos.',
        opening: [
          'Los adultos saben hacer tantas cosas distintas, ¿verdad?',
          'Cuando crezca, ¿crees que yo también podré hacer algo especial?',
        ],
        choices: [
          {
            label: 'Descubramos paso a paso lo que te apasiona',
            outcome: 'Sonrió aliviada y empezó a hablar con entusiasmo de las clases que disfruta y de todo lo que desea intentar.',
            reactions: ['Es verdad, no tengo que decidir hoy. ¡Quiero descubrir muchísimas cosas desde ahora!'],
          },
          {
            label: 'Empecemos aprendiendo un poco de todo',
            outcome: 'Abrió libros sobre oficios desconocidos y tierras lejanas. Aprender la ilusionó, aunque la amplitud del mundo la abrumó un poco.',
            reactions: ['¡Cuánto no sabía! Recordar todo parece difícil, pero también me entusiasma.'],
          },
          {
            label: 'Vayamos juntos a ver distintos oficios',
            outcome: 'Recorrieron la capital escuchando a tenderos y artesanos contar cómo es su labor de cada día.',
            reactions: ['¡Cada persona hace un trabajo tan distinto! ¡Hoy escuché historias fascinantes!'],
          },
        ],
      },
      dream_middle: {
        title: 'Sueños del mañana · 14–15 años',
        description: 'Al mirar atrás sus estudios y trabajos, ha empezado a reflexionar con más seriedad sobre su porvenir.',
        opening: [
          'Antes pensaba que al crecer uno podía convertirse en cualquier cosa.',
          'Pero elegir un camino también significa dejar otros atrás, ¿verdad?',
          '¿Cómo sabe la gente qué senda es la suya?',
        ],
        choices: [
          {
            label: 'Sin prisa: piensa en lo que más valoras',
            outcome: 'Recordó los instantes que le trajeron alegría y orgullo. Aún no tenía una respuesta única, pero su pecho se sintió más ligero.',
            reactions: ['Aún no puedo decidir… pero me tomaré tiempo para pensar en lo que de verdad quiero cuidar.'],
          },
          {
            label: 'Sigue estudiando para mantener opciones abiertas',
            outcome: 'Reunió notas sobre distintas vocaciones y sus requisitos. Ganó claridad, junto con una ligera presión por el futuro.',
            reactions: ['Elija lo que elija, saber más siempre ayudará. Cuesta esfuerzo, pero me prepararé paso a paso.'],
          },
          {
            label: 'Visitemos talleres y gremios que te interesen',
            outcome: 'Visitaron juntos varios gremios y talleres de Lieverk, escuchando tanto las alegrías como los retos de cada oficio.',
            reactions: ['Hay tanto que no se ve desde fuera. ¡Qué bueno que fuimos a escuchar sus historias!'],
          },
        ],
      },
      dream_mature: {
        title: 'Sueños del mañana · 16–17 años',
        description: 'Con los dieciocho años cada vez más cerca, pasa más tardes serenas pensando en el camino que elegirá.',
        opening: [
          'Pronto tendré edad suficiente para elegir mi propia vida.',
          'Me ilusiona, pero también me asusta un poco. Nadie promete que el camino elegido sea fácil…',
          'Dime, ¿cómo debería afrontar un sentimiento así?',
        ],
        choices: [
          {
            label: 'Cualquier camino elegido por ti será valioso',
            outcome: 'Tras una pausa serena, asintió suavemente. Sus dudas no se esfumaron, pero decidir por sí misma dejó de darle tanto miedo.',
            reactions: ['Puede que tropiece, pero incluso eso será parte de mi historia. …Sí, quiero elegir yo misma.'],
          },
          {
            label: 'Reúne el saber necesario mientras puedes',
            outcome: 'Investigó sobre la vida adulta y los oficios, anotando cómo prepararse. Ganó foco y sintió el peso real de crecer.',
            reactions: ['Estar preparada da algo de calma. Hay mucho por hacer, así que iré paso a paso.'],
          },
          {
            label: 'Hablemos con quienes ya recorren esas sendas',
            outcome: 'Conversaron con artesanos, mercaderes y maestros. Aprendió no solo de su orgullo, sino de la paciencia tras cada logro.',
            reactions: ['Nadie tenía total seguridad al principio. Quizá yo también pueda avanzar poquito a poco.'],
          },
        ],
      },
      festival: {
        title: 'Fiesta de la Cosecha',
        description: 'Granos y frutas de las Llanuras de Verden llenan la plaza central, mientras melodías de juglares flotan en el aire otoñal.',
        opening: [
          '¡Mira! ¡La Fiesta de la Cosecha está animadísima otra vez!',
          'Hay puestos deliciosos y artistas callejeros por todas partes. ¿Cómo pasamos el día?',
        ],
        choices: [
          {
            label: 'Disfrutar juntos de los puestos de comida',
            outcome: 'Probaron platos calientes y dulces recién horneados mientras paseaban por la bulliciosa plaza.',
            reactions: ['¡Todo estaba riquísimo! ¡Pasear juntos por la fiesta fue lo mejor de todo!'],
          },
          {
            label: 'Observar con atención a los artistas',
            outcome: 'Miró fascinada a músicos y malabaristas, admirando cada gesto pensado para cautivar al público.',
            reactions: ['¡Fue increíble! Un pequeño gesto o expresión basta para hacer sonreír a toda la plaza.'],
          },
          {
            label: 'Echar una mano en un puesto concurrido',
            outcome: 'Ayudó en un puesto muy transitado y recibió una generosa paga de agradecimiento al calmarse la afluencia.',
            reactions: ['¡Fue movido, pero charlar con la gente fue genial! Y encima gané unas monedas.'],
          },
        ],
      },
      library: {
        title: 'Antiguos registros en la Academia',
        description: 'En el archivo de la Academia Real de Lieverk, un bibliotecario le mostró antiguos textos botánicos élficos del Bosque Negro.',
        opening: [
          'Dicen que este libro tiene siglos. No solo habla de plantas: también tiene runas curiosas en los márgenes.',
          'Ya que tenemos ocasión, ¿por dónde debería empezar a leer?',
        ],
        choices: [
          {
            label: 'Leer primero con calma las notas botánicas',
            outcome: 'Descifró la escritura antigua línea por línea y copió en su cuaderno los rasgos y usos de cada planta.',
            reactions: ['¡Había tantas plantas que no conocía! Costó leerlo, pero aprendí muchísimo.'],
          },
          {
            label: 'Investigar el sentido de las runas antiguas',
            outcome: 'Con ayuda del bibliotecario rastreó los símbolos y descubrió que pertenecían a una vieja fórmula mágica.',
            reactions: ['Así anotaban hechizos los magos de antaño. No entendí todo, ¡pero es fascinante!'],
          },
        ],
      },
      spark: {
        title: 'Una pequeña fórmula de luz',
        description: 'En el curso preparatorio de magia logró encender una lámpara con un conjuro básico. Su maestro elogió su paciencia.',
        opening: [
          '¡Mira! ¡La lámpara se encendió bien!',
          '¡Practiqué tantas veces que estoy feliz! ¿Qué debería probar ahora?',
        ],
        choices: [
          {
            label: 'Practicar para mantener la llama estable',
            outcome: 'Repitió la fórmula con cuidado, probando su firmeza y calidez hasta sostener un brillo constante.',
            reactions: ['¡Ahora se siente mucho más estable! Estoy algo cansada, pero practicar dio fruto.'],
          },
          {
            label: 'Explicar cómo funciona a tus compañeros',
            outcome: 'Guió a sus amigos paso a paso con el conjuro, respondiendo sus dudas mientras practicaban juntos.',
            reactions: ['¡Explicar cuesta más de lo que creía! Aun así, ver que lo entendían me hizo muy feliz.'],
          },
        ],
      },
      gallery: {
        title: 'Exposición del Barrio Artesano',
        description: 'En la muestra otoñal del Gremio de Artesanos, el maestro del taller elogió su cuadro y la invitó a exponerlo.',
        opening: [
          '¡El maestro del taller me preguntó si quiero exponer una de mis pinturas!',
          'Me alegra, pero que desconocidos miren mi obra me pone algo nerviosa… ¿Qué hago?',
        ],
        choices: [
          {
            label: 'Anímate y preséntala en la exposición',
            outcome: 'Retocó el lienzo, preparó un marco sencillo y dejó su cuadro listo para exhibir por un pequeño coste.',
            reactions: ['¡Mi cuadro de verdad irá en la pared! Me late fuerte el corazón pensando quién lo verá.'],
          },
          {
            label: 'Muéstraselo primero a tus amistades',
            outcome: 'Compartió la pintura con sus amigos y escuchó con calidez qué detalles llamaron su atención.',
            reactions: ['¡Escuchar a mis amigos me animó tanto! Notaron detalles que ni yo había visto.'],
          },
        ],
      },
      knight: {
        title: 'Combate de aprendices del Roble Blanco',
        description: 'En el patio otoñal de prácticas, un instructor del Roble Blanco la invitó a un duelo amistoso con espada de madera.',
        opening: [
          'El instructor me invitó a participar en un combate de práctica.',
          'Habrá aprendices muy fuertes, así que estoy algo tensa. ¿Qué debería hacer?',
        ],
        choices: [
          {
            label: 'Da un paso al frente y prueba tu nivel',
            outcome: 'Empuñando su espada de madera entró al combate. Aunque su rival la presionó mucho, resistió con gran temple.',
            reactions: ['¡Fue más duro de lo que imaginaba! Pero medirme con un rival real me enseñó muchísimo.'],
          },
          {
            label: 'Escucha primero la guía del instructor',
            outcome: 'Saludó con cortesía al instructor y participantes, observando las posturas y el porte en los combates de muestra.',
            reactions: ['La buena esgrima no es solo fuerza; la cortesía importa igual. Qué bueno haberlo aprendido.'],
          },
        ],
      },
      merchant: {
        title: 'Precios en el mercado del lago',
        description: 'En los muelles del Lago Elsen, un mercader del gremio la invitó a calcular el precio de mercancías recién llegadas.',
        opening: [
          'Un mercader me pidió calcular un precio justo de venta para estas cajas.',
          '¿Cómo se decide cuánto debe costar algo? Parece más complejo de lo que creía.',
        ],
        choices: [
          {
            label: 'Consulta al mercader e intenta negociar',
            outcome: 'Tras revisar coste y calidad, negoció con un comprador bajo la mirada atenta del mercader y recibió una paga.',
            reactions: ['¡Me temblaban un poco las manos, pero me escucharon! Hasta me pagaron por ayudar.'],
          },
          {
            label: 'Pregunta primero cómo funciona el cálculo',
            outcome: 'Hizo preguntas acertadas y aprendió cómo encajan el precio de compra, el transporte y un margen justo.',
            reactions: ['No se trata solo de vender caro: detrás de cada trato hay cuentas reales y confianza.'],
          },
        ],
      },
      rain: {
        title: 'Refugio bajo la lluvia',
        description: 'En una tarde en que la lluvia tamborilea sobre los tejados rojos, mira afuera esperando oír un viejo relato de Lieverk.',
        opening: [
          'No parece que esta lluvia vaya a parar pronto.',
          'Oye, ¿sabes alguna historia antigua de la capital? ¿O hacemos algo juntos en casa?',
        ],
        choices: [
          {
            label: 'Contar una vieja leyenda de la capital',
            outcome: 'Sentados junto a la ventana, compartieron leyendas del antiguo Lieverk mientras la lluvia arrullaba la tarde.',
            reactions: ['¡No conocía esa historia! Cuéntame más; los días de lluvia son hermosos cuando los pasamos así.'],
          },
          {
            label: 'Pintemos juntos mientras llueve',
            outcome: 'Extendieron papel y acuarelas para pintar la calle mojada mientras ella mezclaba los tonos mirando la ventana.',
            reactions: ['El paisaje bajo la lluvia es precioso si lo miras de cerca. ¡Pintar juntos fue genial!'],
          },
        ],
      },
      homesick: {
        title: 'Una tranquila noche de invierno',
        description: 'En una tarde nevada, se sienta junto al hogar de la casa observando las brasas con mirada un tanto nostálgica.',
        opening: [
          'Últimamente casi no hemos tenido tiempo para charlar sin prisa, ¿verdad?',
          'Sé que hemos estado ocupados… pero ¿podemos quedarnos juntos un ratito más esta noche?',
        ],
        choices: [
          {
            label: 'Claro, charlemos con calma esta noche',
            outcome: 'Sentados junto al fuego cálido, conversaron sin prisa sobre los últimos días y recuerdos compartidos.',
            reactions: ['Qué feliz estoy de haber charlado tanto. Siento el corazón calientito otra vez.'],
          },
          {
            label: 'Mañana descansaremos con tranquilidad',
            outcome: 'Aliviada por la promesa de un mañana sereno, se acostó temprano y durmió profundamente en su cuarto tibio.',
            reactions: ['Gracias. Mañana iremos con calma. Creo que esta noche dormiré muy en paz.'],
          },
        ],
      },
      birthday: {
        title: 'Un regalo del Festival de los Faroles',
        description: 'En el solsticio de invierno, luces cálidas brillan en cada ventana de la Capilla del Farol: el día de obsequiar a alguien querido.',
        opening: [
          'Estoy pensando qué elegir como regalo para el Festival de los Faroles.',
          'Quiero agradecer a alguien que siempre cuida de mí. ¿Qué le sacaría una sonrisa?',
        ],
        choices: [
          {
            label: 'Elegir juntos finos materiales de arte',
            outcome: 'En la tienda conocieron pigmentos y pinceles antes de escoger un regalo para una amistad pintora, entregándolo con gratitud.',
            reactions: ['¡Qué alegría que le gustara! Ver tantos pinceles me dio ganas de probarlos yo también.'],
          },
          {
            label: 'Escoger un buen libro para regalar',
            outcome: 'Recorriendo la librería juntos descubrió nuevas ideas mientras elegía el volumen ideal, recibido con gran ilusión.',
            reactions: ['Elegir un libro pensando en alguien es hermoso. Yo misma descubrí muchas cosas nuevas.'],
          },
          {
            label: 'Escribir una carta sincera',
            outcome: 'Extendió papel limpio y escribió la gratitud que solía darle timidez decir en voz alta, sonriendo al entregarla.',
            reactions: ['Me dio algo de vergüenza, pero me alegra que le llegara. No hacen falta monedas para dar algo valioso.'],
          },
        ],
      },
      lake: {
        title: 'Festival de Faroles del Lago Elsen',
        description: 'En pleno verano, barcas y faroles encendidos flotan sobre el Lago Elsen mientras suena un concierto al aire libre.',
        opening: [
          '¡Cuántos faroles flotando en el lago! ¡Quita el aliento!',
          'Podríamos pasear en barca o escuchar la música en la orilla. ¿Qué elegimos?',
        ],
        choices: [
          {
            label: 'Disfrutar de un paseo tranquilo en barca',
            outcome: 'Alquilaron una pequeña barca de madera y navegaron entre los reflejos dorados bajo la fresca brisa estival.',
            reactions: ['Ver los faroles desde el agua es mágico. Sé que nunca olvidaré esta noche.'],
          },
          {
            label: 'Escuchar el concierto junto al lago',
            outcome: 'Escuchó atenta las cuerdas y flautas junto al agua, y luego conversó alegremente con otros asistentes.',
            reactions: ['¡Qué melodía tan hermosa! Cada instrumento tiene una voz única.'],
          },
        ],
      },
      spring: {
        title: 'Un nuevo curso de primavera',
        description: 'Llegó la primavera y con ella un nuevo curso en la Academia Real. Su maestro habló con ella sobre sus metas.',
        opening: [
          '¡Empieza un curso nuevo! El maestro me pidió pensar en qué me gustaría enfocarme ahora.',
          'Podría asumir tareas más exigentes o estudiar con compañeros. ¿Tú qué opinas?',
        ],
        choices: [
          {
            label: 'Asumir un nuevo tema desafiante',
            outcome: 'Siguiendo el consejo del docente, eligió un tema exigente y se sumergió con entusiasmo en los libros de consulta.',
            reactions: ['Hay partes difíciles, pero aprender algo nuevo se siente bien. ¡Avanzaré poco a poco!'],
          },
          {
            label: 'Estudiar en grupo con tus compañeros',
            outcome: 'Se reunió con otros estudiantes para repasar juntos, y entre preguntas y risas todos se ayudaron a mejorar.',
            reactions: ['¡Noté cosas que sola jamás habría visto! Estudiar con amigos es maravilloso.'],
          },
        ],
      },
      forest: {
        title: 'Clase de recolección en el Bosque Negro',
        description: 'En el taller veraniego de «Cuervo Errante» al borde del Bosque de Abetos Negros, un guía enseña a distinguir plantas.',
        opening: [
          'El guía dice que muchas plantas del bosque se parecen muchísimo entre sí.',
          'Algunas incluso pueden ser peligrosas si las confundes. ¿En qué me enfoco hoy?',
        ],
        choices: [
          {
            label: 'Practicar cómo distinguir cada planta',
            outcome: 'Bajo la vista del guía examinó hojas y tallos con detalle, practicando una recolección segura por los senderos.',
            reactions: ['Incluso las parecidas tienen rasgos claros si miras bien. ¡Siempre revisaré antes de cortar!'],
          },
          {
            label: 'Escuchar historias y leyendas del bosque',
            outcome: 'Escuchó relatos sobre la fauna y el folclore antiguo del bosque bajo la sombra fresca, sintiéndose en paz.',
            reactions: ['Cuántas historias guardan estos árboles. El bosque parece mágico; me encantaría volver.'],
          },
        ],
      },
    },

    birthdays: {
      13: {
        title: 'Su primera fiesta de cumpleaños',
        lines: [
          'Un dulce aroma a pasteles llena la pequeña casa de Lieverk, donde flores y una tarta esperan sobre la mesa.',
          '“¡Guau! ¿Preparaste todo esto para mí?”',
          '“¡Gracias! Ya tengo trece años… todavía parece un sueño.”',
          '“¡Sé que recordaré este día para siempre!”',
          'Su risa clara resonó con calidez por toda la habitación soleada.',
        ],
      },
      14: {
        title: 'Un ramo y un pequeño obsequio',
        lines: [
          'En una sala bañada en suave luz primaveral, recibe un ramo fresco y un paquete envuelto con esmero.',
          '“¿Eh, para mí? …Gracias.”',
          '“El año pasado me emocioné tanto que me prometí portarme un poco más serena esta vez…”',
          '“Jeje… ¡Qué va, estoy igual de feliz!”',
          'En su sonrisa un poco tímida brillaba una gracia nueva que un año atrás aún no estaba allí.',
        ],
      },
      15: {
        title: 'Hoy me toca ser anfitriona',
        lines: [
          'Desde temprano en su cumpleaños estuvo atareada en la cocina. En la mesa aguardan platos algo desiguales pero hechos con cariño.',
          '“Hoy quería preparar algo para ti también.”',
          '“Siempre celebras mi día, así que quería darte las gracias a mi manera.”',
          '“Aunque todavía no cocino de maravilla… ¿comerás conmigo?”',
          'Mucho más que los platillos, su delicadeza hizo inolvidable aquel cumpleaños.',
        ],
      },
      16: {
        title: 'Un cumpleaños muy animado',
        lines: [
          'Este año, amigos de su edad de toda la capital vinieron a celebrarla. Las risas llenaron la mesa más alegres que nunca.',
          '“¡Jamás imaginé que vendría tanta gente!”',
          '“Es curioso: personas que hace unos años no conocía hoy son mis amigos más queridos.”',
          '“¡Pasar este día con todos me hace verdaderamente feliz!”',
          'Poco a poco, su mundo se abría ancho más allá del umbral de casa.',
        ],
      },
      17: {
        title: 'Una promesa bajo las estrellas',
        lines: [
          'La noche de su cumpleaños, cuando la celebración se apaga, contempla en el jardín el cielo sereno y estrellado.',
          '“Diecisiete ya… Solo falta un año para cumplir dieciocho.”',
          '“Me pregunto en qué clase de persona me habré convertido dentro de un año.”',
          '“Pero espere el futuro que espere, jamás olvidaré los años que pasamos aquí.”',
          'Sonriendo con suavidad, contempló el titilar de las estrellas en lo alto.',
        ],
      },
    },

    growthNotices: {
      14: {
        title: 'Un paso al crecer',
        lines: [
          'Ha cumplido catorce años. Gracias a tus cuidados, sus talentos naturales empiezan a brillar.',
          'Cuando quieras revisar sus posibles vocaciones, abre «Sendas futuras» en cualquier momento.',
        ],
      },
      16: {
        title: 'Preparando el mañana',
        lines: [
          'Ha cumplido dieciséis años: solo quedan dos años hasta su mayoría de edad a los dieciocho.',
          'Tómate un momento para revisar sus puntos fuertes y planear estos dos últimos años.',
          'Puedes consultar los requisitos de cada vocación en «Sendas futuras» cuando gustes.',
        ],
      },
    },

    turningEvents: {
      14: [
        {
          name: 'Dudas sobre su don',
          speech: 'Me he esforzado tanto… y últimamente ya no me sale tan bien como antes.\n¿Debería seguir así…?',
          intro: 'Ha perdido momentáneamente la confianza en el que era su mayor talento.',
          closing: '',
        },
        {
          name: 'Una nueva posibilidad',
          speech: 'Aún me importa lo que siempre amé… pero últimamente otra cosa me llamó el corazón.\nQuiero probar algo nuevo, aunque tampoco quiero perder lo que ya logré…',
          intro: 'Su curiosidad ha virado, despertando un talento nuevo.',
          closing: '',
        },
        {
          name: 'Gasto imprevisto',
          speech: 'Emm, hay unos materiales que de verdad necesito para seguir estudiando…\nCuestan más de lo que esperaba. Lo siento…\nTambién me esforzaré por ganar mi parte.',
          intro: 'Surgió un gasto imprevisto en herramientas y materiales para su aprendizaje.',
          closing: 'El oro disminuyó (coste estándar: 100G).',
        },
        {
          name: 'Agotamiento',
          speech: 'Últimamente, aunque quiera esforzarme, el cuerpo no me responde…\nQuizá me cansé demasiado. ¿Qué debería hacer…?',
          intro: 'Siente un profundo cansancio en cuerpo y mente.',
          closing: 'Considera darle tiempo para descansar pronto.',
        },
      ],
      16: [
        {
          name: 'Florece un talento oculto',
          speech: '¡Últimamente algo que creía que se me daba mal empezó a resultarme divertidísimo!\nAún estoy aprendiendo… ¡pero se siente como descubrir una nueva parte de mí!',
          intro: 'Una nueva posibilidad ha florecido en su interior.',
          closing: '',
        },
        {
          name: 'Ampliando horizontes',
          speech: 'Sigo valorando lo que siempre amé, pero quiero probarme también en nuevos campos.\n¡No te preocupes, no olvidé todo el esfuerzo que hice hasta hoy!',
          intro: 'Sus intereses se han ampliado hacia un nuevo horizonte.',
          closing: '',
        },
        {
          name: 'Frutos del esfuerzo',
          speech: '¡Qué alegría haber seguido adelante…! ¡Por fin siento verdadera confianza en mí!\nDe aquí en adelante quiero seguir cuidando lo que amo.',
          intro: 'Su constancia silenciosa ha madurado en un auténtico crecimiento.',
          closing: '',
        },
      ],
    },

    previousTurning14: [
      {
        name: 'Duda en su fuerte',
        speech: 'Últimamente justo lo que mejor se me daba no me sale… Perdí un poco de confianza.',
        intro: 'Parece haber perdido algo de confianza en su campo más fuerte.',
        closing: 'Incluso los tropiezos forman parte de crecer.',
      },
      {
        name: 'Un talento en brote',
        speech: '¡Algo que casi no había probado se volvió divertidísimo! Hasta yo me sorprendo.',
        intro: 'Ha brotado un nuevo talento en un ámbito inesperado.',
        closing: 'Sus posibilidades se amplían suavemente.',
      },
      {
        name: 'Nuevos intereses',
        speech: 'Antes solo miraba una cosa, ¡pero ahora tantas otras llaman mi atención!',
        intro: 'Su curiosidad se ha abierto hacia nuevos caminos.',
        closing: 'Piensa cómo te gustaría guiarla en adelante.',
      },
      {
        name: 'Un salto sereno',
        speech: '¡Escucha! Últimamente hago muchas cosas mejor que antes. ¡Empiezo a sentir confianza!',
        intro: 'Sus experiencias pasadas se han unido, impulsando su mejor habilidad.',
        closing: 'Su esfuerzo constante empieza a dar frutos.',
      },
    ],

    previousTurning16: [
      {
        name: 'Un muro empinado',
        speech: 'Oye… últimamente me cuesta justo aquello en lo que destacaba. Da algo de miedo… pero quiero intentarlo de nuevo.',
        intro: 'Se ha topado con un muro en su campo más fuerte.',
        closing: 'Quedan dos años hasta los dieciocho. Revisa el rumbo a seguir.',
      },
      {
        name: 'Despierta un don oculto',
        speech: '¡Escucha! ¡Algo que ni sabía que tenía dentro cobró sentido de golpe! ¡No imaginaba tener este don!',
        intro: 'Un talento inesperado ha despertado en su interior.',
        closing: 'Cultiva este nuevo don o mantén el rumbo: decide cómo vivir estos dos últimos años.',
      },
      {
        name: 'Cambio de perspectiva',
        speech: 'Últimamente me atraen cosas nuevas y hasta mis antiguas pasiones se ven distintas. Se siente curioso…',
        intro: 'Ha llegado un gran cambio en sus intereses y valores.',
        closing: 'Quedan dos años hasta los dieciocho. Imagina el nuevo futuro por venir.',
      },
      {
        name: 'Un salto de talento',
        speech: '¡Cosas que antes no lograba ahora encajan solas! ¡Me siento lista para retos mayores!',
        intro: 'Toda su experiencia acumulada ha florecido de manera inesperada.',
        closing: 'Piensa cómo aprovechar mejor este impulso en los dos últimos años.',
      },
    ],

    openingV3: [
      { title: 'Mucho gusto', text: 'Capital Real de Lieverk, en el Reino de Elsen. En una tibia tarde de invierno llega a tu puerta la niña que una vieja amistad confió a tu cuidado.' },
      { title: 'Mucho gusto', text: '“Emm… ¡mucho gusto! Muchas gracias por recibirme. ¡Quedo a su cuidado!”' },
      { title: 'Mucho gusto', text: 'Sosteniendo su pequeña maleta, se mantiene erguida con nerviosa cortesía. Cuando le ofreces una sonrisa serena, sus hombros se relajan aliviados.' },
      { title: 'Mucho gusto', text: '“¡La capital es muchísimo más grande de lo que imaginaba! Oh… digo, muy amplia, ¿verdad?\nJeje… me repetía que debía portarme formal.”' },
      { title: 'Mucho gusto', text: '“La verdad, todavía no sé bien qué quiero ser cuando crezca.\n¡Pero quiero probar mil cosas! Estudiar, trabajar… esta ciudad parece llena de maravillas.”' },
      { title: 'Mucho gusto', text: 'En sus ojos, la chispa luminosa de la curiosidad ya ha reemplazado a los nervios.' },
      { title: 'Mucho gusto', text: '“Algún día quiero decir con orgullo: ‘¡Este es el camino que elegí!’\nAsí que… ¿velarás por mí hasta que cumpla dieciocho?”' },
      { title: 'Mucho gusto', text: '' },
      { title: 'Mucho gusto', text: '“Jeje… ¡gracias! ¡Hagamos que estos seis años sean maravillosos!”' },
    ],

    openingV2: [
      { title: 'Capital Real de Lieverk', text: 'En la orilla sur del Lago Elsen se alza Lieverk, la capital del Reino de Elsen. Bajo el repique de su torre del reloj, la gente estudia, trabaja y sueña. Un día, llega una carta a tu puerta.' },
      { title: 'Carta de una vieja amistad', text: 'La envía una amistad querida de hace años.\n“Perdona esta petición repentina. Por asuntos familiares, ¿podría pedirte que cuides de mi hija un tiempo?”' },
      { title: 'Carta de una vieja amistad', text: '“Acaba de cumplir doce años y aún es joven para decidir su porvenir. Durante los seis años hasta los dieciocho, te agradecería de corazón que la acompañes mientras descubre su camino.”' },
      { title: 'Carta de una vieja amistad', text: 'Aceptaste la petición de tu amistad. Poco después llegó el día en que la niña arribaría a la capital.' },
      { title: 'Mucho gusto', text: 'Una suave luz invernal baña la tarde cuando llega a tu puerta con una pequeña maleta, erguida y algo nerviosa.' },
      { title: 'Mucho gusto', text: '“Emm… ¡mucho gusto! Gracias por recibirme. ¡Quedo a su cuidado!”' },
      { title: 'Mucho gusto', text: '“¡La capital es muchísimo más grande de lo que imaginaba! Oh… digo, ¡muy amplia!”' },
      { title: 'Mucho gusto', text: 'Al verla corregirse deprisa, sonríes, y ella responde con una risa tímida.' },
      { title: 'Mucho gusto', text: '“Jeje… pensé que debía portarme formal. La verdad, aún no sé qué quiero ser.”' },
      { title: 'Mucho gusto', text: '“¡Aun así quiero probar muchas cosas! Estudiar, trabajar… hay tanto por descubrir aquí.”' },
      { title: 'Mucho gusto', text: 'La curiosidad brilla ahora en sus ojos donde antes había nervios.' },
      { title: 'Mucho gusto', text: '“¿Cómo serán los próximos seis años?”' },
      { title: 'Mucho gusto', text: 'Así comienza vuestra nueva vida juntos. Lo que aprenda, a quién conozca y el futuro que elija se tejerán día a día.' },
      { title: 'Mucho gusto', text: '“Ah, claro… ¡cuidémonos mucho mutuamente!”' },
    ],

    openingV1: [
      { title: 'Capital Real de Lieverk', text: 'En la orilla sur del Lago Elsen se extiende Lieverk, la capital del Reino de Elsen.' },
      { title: 'Capital Real de Lieverk', text: 'Bajo las campanas de su torre del reloj, sus habitantes estudian, trabajan y persiguen sueños.' },
      { title: 'Capital Real de Lieverk', text: 'En un rincón tranquilo de la ciudad, llega una carta a tu puerta.' },
      { title: 'Carta de una vieja amistad', text: 'Estaba escrita por una vieja amistad.' },
      { title: 'Carta de una vieja amistad', text: '“Perdona esta petición tan repentina.”' },
      { title: 'Carta de una vieja amistad', text: '“Por asuntos familiares, ¿podrías cuidar de mi hija durante un tiempo?”' },
      { title: 'Carta de una vieja amistad', text: '“Cumple doce años: aún es muy joven para decidir su futuro.”' },
      { title: 'Carta de una vieja amistad', text: '“Hasta que cumpla dieciocho en seis años, te ruego la acompañes mientras encuentra su senda.”' },
      { title: 'Carta de una vieja amistad', text: 'Aceptaste el encargo de tu amistad.' },
      { title: 'Carta de una vieja amistad', text: 'Pronto llegó el día de su viaje hacia la capital.' },
      { title: 'Mucho gusto', text: 'La tibia luz de la tarde templa el aire invernal cuando una niña llega a tu umbral con su pequeña maleta.' },
      { title: 'Mucho gusto', text: '“Emm… ¡mucho gusto! ¡Gracias por recibirme!”' },
      { title: 'Mucho gusto', text: 'Permanece erguida, con un leve nerviosismo.' },
      { title: 'Mucho gusto', text: '“¡La capital es enorme! Oh… digo, ¡muy amplia!”' },
      { title: 'Mucho gusto', text: 'Al sonreír ante su rápida corrección, ella ríe con timidez.' },
      { title: 'Mucho gusto', text: '“Jeje… sentía que debía portarme muy formal.”' },
      { title: 'Mucho gusto', text: '“La verdad, todavía no sé qué quiero llegar a ser.”' },
      { title: 'Mucho gusto', text: '“¡Pero quiero probar de todo! Estudiar, trabajar… ¡aquí hay tanto!”' },
      { title: 'Mucho gusto', text: 'La curiosidad brilla ahora con fuerza en sus ojos.' },
      { title: 'Mucho gusto', text: '“¿Cómo serán estos seis años?”' },
      { title: 'Mucho gusto', text: 'Así comienza vuestra nueva vida juntos.' },
      { title: 'Mucho gusto', text: 'Lo que aprenda, a quién conozca y el futuro que elija aguardan por delante.' },
      { title: 'Mucho gusto', text: '“Ah, claro… ¡aprovechemos al máximo este tiempo juntos!”' },
    ],

    trust100: {
      title: 'Algo que quería decirte',
      lines: [
        ['', 'Una noche serena, un golpe suave suena en la puerta de tu habitación.'],
        ['girl', 'Oye… ¿podrías acompañarme un momento?'],
        ['', 'Te lleva junto a la ventana, donde innumerables estrellas brillan en el cielo nocturno.'],
        ['girl', 'Las estrellas desde aquí son preciosas. Tenía muchas ganas de mirarlas contigo.'],
        ['girl', 'Sabes… cuando llegué por primera vez, la verdad tenía un poco de miedo.'],
        ['girl', 'Una ciudad extraña, una casa desconocida… me preguntaba qué sería de mí.'],
        ['', 'Mirando hacia la noche, habló en voz suave.'],
        ['girl', 'Pero cada vez que veo estrellas en la oscuridad, mi corazón se calma.'],
        ['girl', 'Incluso de noche, siempre hay una luz esperando allí arriba.'],
        ['', 'Se volvió hacia ti con una sonrisa algo tímida y radiante.'],
        ['girl', '…Para mí, tú has sido justo como esa luz estelar.'],
        ['girl', 'Cada vez que dudaba o algo salía mal, siempre estuviste a mi lado.'],
        ['girl', 'Por eso pude buscar mi propio camino sin miedo.'],
        ['', 'Más allá del cristal, una estrella parpadeó suavemente.'],
        ['girl', 'Gracias por todo. Por favor, sigue cuidando de mí también en adelante.'],
        ['', 'Sobre su mirada alzada, una luz estelar infinita brillaba serena en el cielo.'],
      ],
    },

    careers: {
      '騎士': {
        name: 'Caballera',
        short: 'Senda de la espada para proteger a los demás.',
        hint: 'Guía: Marcial 90+ y Vigor 65+. Enfócate en Marcial y Vigor.',
      },
      '魔術師': {
        name: 'Maga',
        short: 'Senda del arte arcano y los misterios invisibles.',
        hint: 'Guía: Magia 90+ e Intelecto 55+. Combina Magia y Estudio.',
      },
      '学者': {
        name: 'Erudita',
        short: 'Senda del saber profundo y las verdades del mundo.',
        hint: 'Guía: Intelecto 95+. Cultiva Intelecto con Estudio.',
      },
      '芸術家': {
        name: 'Artista',
        short: 'Senda de la sensibilidad para dar vida a la belleza.',
        hint: 'Guía: Arte 95+. Dedica tu plan principalmente a Arte.',
      },
      '商人': {
        name: 'Mercader',
        short: 'Senda del comercio tejida con confianza y trato humano.',
        hint: 'Guía: Social 95+ y Encanto 90+. Desarrolla Social y Encanto.',
      },
      '一般市民': {
        name: 'Vida serena',
        short: 'Una vida cálida a su medida, libre de grandes títulos.',
        hint: 'Se alcanza si no cumple las cinco sendas anteriores. Cultiva lo que ame.',
      },
    },

    endingStory: {
      stageLabels: {
        prologue: 'Prólogo',
        career: '18 años · Su senda',
        later: 'Años después',
        closing: 'Nuevo horizonte',
        epilogue: 'Epílogo',
      },
      laterTitle: 'Años después',
      prologue: {
        title: 'La mañana de los dieciocho',
        body: 'Amanece serenamente sobre la Capital Real de Lieverk. La brisa del lago mece las flores del alféizar y las campanas del mercado suenan en el aire claro. Sobre su escritorio descansan pequeños recuerdos de seis años juntos. Hace seis años, con apenas doce, apenas podía imaginar la vida por delante. Hubo días alegres y otros difíciles, pequeños logros y tropiezos; cada uno fue un paso valioso. Hoy cumple dieciocho años. No todo salió perfecto, pero cada día vivido sigue latiendo en ella. Tras la ventana se extiende la misma capital familiar, pero la joven que la contempla ya no es la niña tímida de hace seis años.',
        lines: [
          '“Oye, ¿recuerdas cuando tenía doce años? Entonces los dieciocho parecían lejísimos.”',
          '“Muchas cosas tampoco salieron a la primera… pero hoy cada una es un recuerdo querido.”',
          '“Desde ahora elegiré mi propio camino y lo recorreré yo misma. …Me late un poco rápido el corazón.”',
        ],
      },
      jobs: {
        '騎士': {
          title: 'Caballera del Roble Blanco',
          body: 'Las órdenes matutinas resuenan en el patio de la Orden del Roble Blanco, donde aún brilla el rocío sobre las losas. Ella acomoda el cuello de su uniforme nuevo y comprueba la espada al cinto. Hoy es su primer día como miembro de pleno derecho. Sigue siendo novata, claro: junto a veteranos recuerda cuánto le falta por aprender. Aun así, rememora el día en que empuñó su primera espada de madera. Entre tropiezos y mañanas pacientes siguió entrenando. La verdadera fuerza no nace en un día; por eso vuelve a ceñir la empuñadura. Tras las puertas aguardan los caminos del reino y vidas cotidianas que proteger.',
          lines: [
            '“Antes creía que volverse fuerte bastaba para todo. Ahora veo que la verdadera prueba es para qué usas esa fuerza.”',
            '“Quiero usar esta espada para proteger a otros. Aún me queda camino… pero seré una caballera de la que te enorgullezcas.”',
          ],
          later: 'Patrullando rutas del reino, a veces lidió con sus límites, pero ganó la confianza de sus camaradas. Un duro invierno lideró una escolta de víveres a una aldea nevada; no fue una gran batalla, sino una bondad que nadie olvidó. Con el tiempo, jóvenes escuderos la miraron como guía serena. Aun así, cuando regresa a Lieverk de permiso, cruza el portal de su hogar infantil con la misma sonrisa cálida y algo tímida.',
          closing: '— Esa espada vela por el mañana sereno de alguien.',
        },
        '魔術師': {
          title: 'Maga lectora de estrellas',
          body: 'En lo alto de una antigua torre capitalina, su estudio rebosa grimorios e instrumentos de latón. Afuera, el ocaso tiñe de carmesí el Lago Elsen mientras despunta la primera estrella. Acaba de ingresar como asistente de investigación. Muchos conjuros avanzados aún se le escapan y varios días terminan limpiando ensayos fallidos. Aun así, sus ojos brillan cada vez que se sienta al escritorio. Hubo un tiempo en que hasta encender una chispa parecía imposible. Gracias a todas aquellas noches reescribiendo fórmulas, los misterios ante ella le resultan ahora más fascinantes que nada.',
          lines: [
            '“Cuanto más estudio, más misterios aparecen. Antes eso me habría desanimado, pero hoy es lo que más disfruto.”',
            '“La magia es maravillosa. Quiero descubrir los secretos silenciosos del mundo, uno por uno.”',
          ],
          later: 'Se sumó al estudio de las brumas luminosas del Lago Elsen y presentó sus hallazgos ante los magos de la capital. Aunque los nervios casi le robaron la voz, su labor recibió cálidos elogios. Parte de su trabajo perfeccionó faroles mágicos más seguros para guiar a los barqueros de noche. Incluso tras noches en vela en la torre, mirar las estrellas le devuelve el asombro de su primer conjuro.',
          closing: '— Las respuestas que busca aún titilan más allá de las estrellas.',
        },
        '学者': {
          title: 'Erudita de la Academia Real',
          body: 'Una luz apacible entra por los altos ventanales de la biblioteca de la Academia Real de Lieverk. Entre estanterías imponentes, pasa con cuidado las hojas de una crónica antigua. Reconocida por su saber e incansable curiosidad, fue invitada a permanecer como joven erudita. Sus días combinan catalogación y copias pacientes, y a veces una línea borrosa toma toda la tarde. Pero cada vez que una verdad olvidada emerge de la tinta, su ánimo se eleva. Ha llegado lejos desde sus primeras aritméticas, y su verdadero estudio apenas comienza.',
          lines: [
            '“Antes creía que estudiar era memorizar respuestas que el maestro ya conocía.”',
            '“Ahora quiero enfrentarme a preguntas que nadie ha respondido todavía. …Me emociona de la mejor manera.”',
          ],
          later: 'Recorriendo archivos del Reino de Elsen, reconstruyó la historia olvidada de las aldeas ribereñas. No fue un hallazgo llamativo, pero transformó cómo los estudiosos comprendían el pasado del reino. Pronto le confiaron guiar a alumnos jóvenes. Una tarde, al ver a un estudiante cavilar sobre una página difícil, no pudo evitar sonreír: era como verse a sí misma años atrás.',
          closing: '— Con cada libro que abre, el mundo se hace un poco más amplio.',
        },
        '芸術家': {
          title: 'Pincel a orillas del lago',
          body: 'En un rincón soleado del Barrio Artesano cerca del lago, levanta su pincel. El taller huele a aceite de linaza y pigmento mientras el Lago Elsen brilla dorado tras la ventana. Como aprendiz de un pintor local, ya crea obras propias. Amar el arte no paga el alquiler por sí solo: pinta rótulos, estandartes festivos y lidia con lienzos rebeldes. Pero jamás suelta el pincel. Aún recuerda el puro deleite de mezclar colores por primera vez. Sobre el caballete descansa una tarde luminosa y sencilla junto al lago.',
          lines: [
            '“Lograr que alguien ame lo que tú amas es más difícil de lo que pensaba.”',
            '“Aun así, nunca quiero dejar de pintar. Queda tantísimo en este mundo que aún no he pintado.”',
          ],
          later: 'Su fama creció suavemente hasta que una galería capitalina la invitó a exponer. Más que retratos nobles, sus lienzos de mercaderes y luz lacustre emocionaron en silencio a los visitantes. En un rincón colgaba un cuadrito que no estaba en venta: una vieja casa de madera con flores en la ventana y un farol cálido dentro, el hogar querido donde creció.',
          closing: '— Su pincel halla luz serena en los días sencillos.',
        },
        '商人': {
          title: 'Mercader de la ribera',
          body: 'Desde temprano resuenan las voces alegres de los mercaderes en la plaza de Lieverk, entre aroma a pan tibio y carros sobre el adoquín. Como miembro del Gremio de Mercaderes del Lago, ya le confían compras y tratos. Hace seis años era una niña curiosa; hoy negocia con serena soltura. El comercio no siempre es fácil: quedan mercancías sin vender y lecciones firmes. Pero ama conocer gente, oír historias de caminos lejanos y hallar objetos que iluminen un rostro. Cada mañana parece una pequeña travesía nueva.',
          lines: [
            '“El comercio no es solo monedas: es donde la gente se encuentra y lo bueno pasa de mano en mano.”',
            '“Algún día me encantaría abrir mi propia tiendita, llena de hallazgos maravillosos de todo el reino.”',
          ],
          later: 'Con experiencia ganada, abrió al fin una acogedora tienda en un rincón de la capital. No abundaban lujos, pero su trato honesto y buen ojo conquistaron clientes fieles. Un año la invitaron a una caravana hacia ciudades lejanas. Al empacar la víspera, se descubrió pensando qué recuerdo llevar a la casa donde creció. Su comercio apenas empezaba a abrirse al mundo.',
          closing: '— Cada encuentro ensancha el mapa de su mundo.',
        },
        '一般市民': {
          title: 'Luz en un pequeño hogar',
          body: 'La mañana en Lieverk es tan animada como siempre: carros hacia el mercado, campanas de la torre y olor a pan recién hecho. Al abrir la ventana, respira la brisa fresca del lago. A los dieciocho aún no ha elegido un único gran título. Ayudar en el mercado, dibujar en sus ratos libres, leer libros nuevos: cada puerta sigue abierta. ¿Exige la vida elegir una sola etiqueta? Al preguntárselo, mira la jardinera donde unos brotes abren hojas tiernas. No hay prisa; la vida aún se extiende larga y luminosa.',
          lines: [
            '“Todavía no tengo decidida cada pieza de mi futuro.”',
            '“Pero hay mucho que quiero probar: distintos trabajos, quizá visitar alguna ciudad nueva.”',
            '“No hay prisa, ¿verdad? Poco a poco construiré una vida que de verdad ame.”',
          ],
          later: 'Trabajando junto al lago, tejió una vida cálida a su ritmo: cambiando oficios de estación, aprendiendo manualidades y compartiendo favores con buenos vecinos. Pronto alquiló una casita sencilla y llenó sus ventanas de flores: jardinería en primavera, paseos en verano, ferias otoñales y lectura al hogar en invierno. No llevaba gran título, pero cada alegría era suya. Años después, al preguntarle si era feliz, sonrió: “Sí, amo mucho esta vida.”',
          closing: '— Los días sencillos tejen una vida irremplazable.',
        },
      },
      epilogue: {
        title: 'Luz estelar',
        body: 'Así llegan a su dulce cierre tus seis años cuidando de ella. Sin embargo, su historia no termina aquí. Quizá viaje a tierras que nunca viste, o construya días luminosos en esta querida ciudad. Por el camino conocerá nuevos rostros, a veces dudará, y reunirá alegrías y penas. Aun cuando la infancia quede lejos, los años vividos bajo aquel techo cálido nunca se borrarán. Como un pequeño farol encendido en la ventana, brillarán en su corazón para siempre.',
        closing: '— Cuento de Luz Estelar · Fin —',
      },
      trustEpilogue: {
        high: '“Oye, ¿recuerdas el primer día que llegué a esta casa? Estaba tan nerviosa… y hoy este lugar lo es todo para mí. Gracias por quedarte a mi lado estos seis años. ¡Espero que sigas cuidando de mí!”',
        middle: '“Cuántas cosas pasaron en estos seis años, ¿verdad? A veces aún me cuesta expresarlo en palabras, pero jamás olvidaré lo que me enseñaste aquí. Gracias por todo; seguiré esforzándome paso a paso.”',
        low: '“Gracias por estos seis años. La verdad, a veces deseé que habláramos más, solo que no sabía bien cómo acercarme… Algún día espero poder abrir mi corazón con más soltura.”',
      },
      trust100Epilogue: 'Aquel cielo estrellado que contemplaron juntos: ahora ella da el paso hacia la senda que eligió. Igual que la luz de aquella noche, el tiempo compartido seguirá iluminando suavemente su corazón.',
    },

    ui: {
      titleAria: 'Pantalla de título de Cuento de Luz Estelar',
      titleArtAlt: 'Cuento de Luz Estelar. Seis años juntos darán forma a su mañana.',
      newGameAria: 'Nueva partida',
      continueAria: 'Continuar',
      nameDialogTitle: 'Elige su nombre',
      nameLabel: 'Nombre',
      nameBack: 'Volver',
      nameConfirm: 'Comenzar así',
      nameRequired: 'Introduce un nombre.',
      overwriteMsg: 'Esto sobrescribirá tu partida guardada actual. ¿Iniciar nueva partida?',
      overwriteConfirm: 'Sobrescribir e iniciar',
      cancel: 'Volver',
      ok: 'Aceptar',
      noSave: 'No se encontró ninguna partida guardada.',
      saveSuccess: 'Partida guardada.',
      saveError: 'No se pudo guardar en este navegador. Revisa el espacio o el modo privado.',
      topbarEyebrow: 'REINO DE ELSEN · CAPITAL REAL DE LIEVERK',
      topbarTitle: 'Cuento de Luz Estelar',
      topbarSave: 'Guardar',
      topbarHome: 'Título',
      footerText: 'Mundo Ver.1.0 · 36 turnos · Guardado local en este navegador · © 2026 Tovrinea Studio',
      trainingTitle: 'Cuento de Luz Estelar',
      trainingSub: '— Reino de Elsen —',
      trainingAria: 'Pantalla de crianza en Lieverk',
      portraitAria: (age) => `Retrato a los ${age} años`,
      noticeLabel: 'Aviso',
      ageYears: (age) => `${age} años`,
      close: 'Cerrar',
      listenBtn: 'Escuchar ▾',
      confirmBtn: 'Listo ✓',
      turnCount: (turn) => `Turno ${turn} / 36`,
      goldLabel: 'Oro',
      careerGuideBtn: '✦ Sendas futuras',
      careerGuideKicker: 'SENDAS FUTURAS',
      careerGuideTitle: 'Sendas futuras',
      careerGuideIntro: 'Seis futuros distintos aguardan, cada uno con su propia luz. Usa esta guía para orientar su crecimiento.',
      careerGuideHintLabel: 'Orientación',
      careerGuideNote: 'Nota: No fija la senda manualmente. Si cumple varias condiciones, decide su puntuación más alta.',
      careerGuideReturn: 'Volver al plan',
      planSlot: (n) => `Plan ${n}`,
      planCardAria: (n, name) => `Plan ${n}: ${name}. Pulsa para cambiar`,
      pickerSub: (n) => `Elegir actividad del Plan ${n}`,
      pickerTitle: 'Actividad bimestral',
      pickerAria: 'Elegir actividad de crianza',
      costPrefix: (g) => `Coste ${g}G`,
      basePayPrefix: (g) => `Pago ${g}G`,
      basePayDetail: (g) => `Pago base ${g}G (según estado)`,
      rewardRange: 'Botín 0–150G',
      rewardDetail: 'Botín 0–150G (4 niveles)',
      free: 'Gratis',
      recoversBoth: 'Recupera Fatiga y Estrés',
      adventureBurden: 'Fatiga +15–35 · Estrés +0–20',
      estCost: 'Coste',
      estBalance: 'Saldo est.',
      estVaries: '(varía)',
      beginTwoMonths: 'Iniciar 2 meses',
      helpText: 'Elige cualquier tarjeta para ver detalles y cambiar la actividad.',
      helpMobile: 'En teléfonos se recomienda vista horizontal.',
      debugToggle: 'Ajustes de prueba',
      potionSpeech: 'Uff… creo que me exigí demasiado. Quizá debería descansar un poco…',
      potionHeading: '[Propuesta del boticario]',
      potionOfferBody: 'Su fatiga roza el límite. El boticario ofrece un Tónico Especial por 100G (recupera 35 de Fatiga). ¿Comprarlo?',
      potionBuy: 'Comprar (100G)',
      potionDecline: 'No comprar',
      potionNoGold: ' Se necesitan 100G. Déjala descansar para recuperarse.',
      potionBought: 'Usaste el Tónico Especial. La Fatiga bajó en 35.',
      warnDeficit: (slots) => `Plan ${slots.join(', ')}: podría faltar Oro y cambiar a Descanso.`,
      warnLimit: 'Fatiga o Estrés al límite: las demás actividades pasarán a Descanso.',
      warnHigh: 'La Fatiga o el Estrés reducen el progreso. Conviene descansar.',
      warnInjury: 'Alto riesgo de lesión en Esgrima o Aventura.',
      warnAdvTired: 'Aventurarse fatigada puede agotar mucho su salud. Considera descansar.',
      novelAria: 'Escena de actividad',
      novelNormal: 'Normal',
      novelFast: 'Rápido',
      novelSkipping: 'Saltando',
      novelSkip: 'Saltar',
      eventAria: 'Escena de evento',
      choicesAria: 'Opciones',
      choosePrompt: '¿Qué palabras le ofrecerás?',
      toChoices: 'Elegir',
      backToTraining: 'Seguir',
      next: 'Siguiente ▾',
      openingAria: 'Introducción',
      openingSkipAria: 'Saltar introducción',
      openingBegin: 'Comenzar',
      openingPromise: 'Por supuesto que sí',
      birthdayAria: (age) => `Evento de cumpleaños (${age} años)`,
      trust100Aria: 'Evento especial de confianza máxima',
      reportAria: 'Informe bimestral',
      reportTitle: (season) => `Resumen · ${season}`,
      reportPeriod: (age, m1, m2) => `${age} años · ${m1}–${m2}`,
      reportStatsHeading: 'Cambios de atributos',
      reportLifeHeading: 'Estado y recursos',
      reportNoStats: 'Sin cambios de atributos este turno.',
      reportNoLife: 'Sin cambios de estado este turno.',
      reportDetailsSummary: 'Atributos actuales y registro',
      reportNext: 'Próx. 2 meses →',
      reportToFuture: 'Ver su futuro →',
      endingAria: 'Escena final',
      endingLoadError: 'No se pudo cargar el final.',
      endingCloseStory: 'Cerrar historia',
      endingFinishLine: (name) => `La historia de ${name} continúa a partir de hoy.`,
      endingSummaryTitle: 'Cuento de Luz Estelar · Fin',
      endingSummaryFuture: (name, job) => `Futuro de ${name}: ${job}`,
      endingSummaryThanks: 'Gracias por acompañarla durante seis años.',
      endingSummaryDebug: '/ Final de prueba',
      endingCredit: 'Creado por Tovrinea Studio © 2026',
      replayBtn: 'Jugar de nuevo',
      replayConfirmMsg: '¿Sobrescribir la partida actual e iniciar un nuevo viaje de seis años?',
      replayConfirmBtn: 'Empezar de cero',
      seMute: '♪ SIL.',
      seOn: '♪ SE',
      seAria: 'Ajustes de efectos de sonido',
      seVolAria: 'Volumen de efectos de sonido',
      bgmAria: 'Ajustes de música',
      bgmVolAria: 'Volumen de música',
      trustPenaltyFatigue: 'La fatiga acumulada creó una pequeña distancia entre ambos.',
      trustPenaltyStress: 'El estrés acumulado la dejó sin apenas respiro.',
    },
  };

  // Build exact JA -> ES quote lookup for seamless mid-playthrough language switching
  const QUOTE_MAP = new Map();
  function stripJaQuotes(str) {
    return String(str || '').replace(/^「/, '').replace(/」$/, '');
  }
  function addQuotePair(jaText, esText) {
    if (!jaText || !esText) return;
    const cleanJa = stripJaQuotes(jaText);
    const cleanEs = String(esText).replace(/^“/, '').replace(/”$/, '');
    QUOTE_MAP.set(cleanJa, cleanEs);
    QUOTE_MAP.set('「' + cleanJa + '」', '“' + cleanEs + '”');
  }

  for (const [ja, es] of Object.entries(ES.specialQuotes)) {
    addQuotePair(ja, es);
  }

  ES.registerQuoteCatalog = function registerQuoteCatalog(catalog) {
    if (!catalog) return;
    const { DAILY_LINES, DAILY_HIGH_LINES, EARLY_TRUST_LINES, LOW_TRUST_LINES, EVENT_STORY } = catalog;
    if (DAILY_LINES) {
      for (const [k, stages] of Object.entries(DAILY_LINES)) {
        const esStages = ES.dailyLines[k];
        if (!esStages) continue;
        stages.forEach((lines, si) => lines.forEach((line, li) => addQuotePair(line, esStages[si]?.[li])));
      }
    }
    if (DAILY_HIGH_LINES) {
      for (const [stat, line] of Object.entries(DAILY_HIGH_LINES)) {
        addQuotePair(line, ES.dailyHighLines[stat]);
      }
    }
    if (EARLY_TRUST_LINES) {
      EARLY_TRUST_LINES.low.forEach((l, i) => addQuotePair(l, ES.earlyTrustLines.low[i]));
      EARLY_TRUST_LINES.warming.forEach((l, i) => addQuotePair(l, ES.earlyTrustLines.warming[i]));
    }
    if (LOW_TRUST_LINES) {
      LOW_TRUST_LINES.forEach((l, i) => addQuotePair(l, ES.lowTrustLines[i]));
    }
    if (EVENT_STORY) {
      for (const [id, story] of Object.entries(EVENT_STORY)) {
        const esStory = ES.events[id];
        if (!esStory || !story?.choices) continue;
        story.choices.forEach((ch, ci) => {
          (ch.reactions || []).forEach((r, ri) => addQuotePair(r, esStory.choices?.[ci]?.reactions?.[ri]));
        });
      }
    }
    addQuotePair('ありがとう。少し休んだらまた頑張れるよ。', ES.events.injury.reactions[0]);
  };

  ES.translateQuote = function translateQuote(rawQuote, name) {
    const str = String(rawQuote || '');
    const stripped = stripJaQuotes(str);
    if (QUOTE_MAP.has(stripped)) {
      const hasOuter = str.startsWith('「') && str.endsWith('」');
      const translated = QUOTE_MAP.get(stripped).replace(/\{\{name\}\}/g, name || ES.defaultName);
      return hasOuter ? `“${translated}”` : translated;
    }
    return str;
  };

  ES.translateLogLine = function translateLogLine(line) {
    const str = String(line || '');
    if (str === '信頼度：疲労が続き、心に少し距離ができた。') return `Confianza: ${ES.ui.trustPenaltyFatigue}`;
    if (str === '信頼度：ストレスが重なり、気持ちに余裕がなくなった。') return `Confianza: ${ES.ui.trustPenaltyStress}`;

    // Format: "{slot}枠目｜{actName}：{body}"
    const m = str.match(/^(\d+)枠目｜([^：]+)：(.*)$/);
    if (!m) return str;
    const slotNum = m[1];
    const jaActName = m[2];
    const body = m[3];
    const actNameMap = {
      '学問': 'Estudio',
      '武術訓練': 'Esgrima',
      '魔法学校': 'Magia',
      '芸術教室': 'Arte',
      '礼儀作法': 'Etiqueta',
      'アルバイト': 'Trabajo',
      '冒険': 'Aventura',
      '休養': 'Descanso',
    };
    const esAct = actNameMap[jaActName] || jaActName;

    if (body.includes('疲労が限界のため、無料の休養に変更した。')) {
      return `Plan ${slotNum} | ${esAct}: Cambió a Descanso gratuito por Fatiga extrema.`;
    }
    if (body.includes('心身の負担が限界のため、無料の休養に変更した。')) {
      return `Plan ${slotNum} | ${esAct}: Cambió a Descanso gratuito por Estrés extremo.`;
    }
    const deficitMatch = body.match(/教育費(\d+)Gに対して所持金が不足し、無料の休養に変更した。/);
    if (deficitMatch) {
      return `Plan ${slotNum} | ${esAct}: Faltó Oro para cubrir ${deficitMatch[1]}G; cambió a Descanso gratuito.`;
    }

    let esBody = body;
    const descMap = [
      ['冒険は大成功！ 貴重な報酬を手に入れた！', ES.adventureResults['大成功']],
      ['冒険は成功！ 頑張った分だけ報酬を得られた。', ES.adventureResults['成功']],
      ['大きな成果はなかったけれど、少しだけ報酬を持ち帰れた。', ES.adventureResults['小成功']],
      ['冒険は失敗……。報酬は得られず、心も体も疲れ切ってしまった。', ES.adventureResults['失敗']],
      ['王立リーヴェルク学院の予備講義で、算術と自然学を学んだ。', ES.actions.study.desc],
      ['王立リーヴェルク学院の公開講義で歴史資料と高度な自然学に取り組んだ。', ES.actions.study.desc16],
      ['白樫騎士団の教官に木剣と体術の基礎を教わった。', ES.actions.sword.desc],
      ['王立リーヴェルク学院の魔術予備課程で、照明術式と材料の性質を習った。', ES.actions.magic.desc],
      ['学院の認可魔術師から保存と測量の応用術式を学んだ。', ES.actions.magic.desc16],
      ['職人地区の工房で絵具を混ぜ、湖畔の景色を描いた。', ES.actions.art.desc],
      ['灯火教会の教育者から挨拶や手紙、相手への配慮を学んだ。', ES.actions.etiquette.desc],
      ['湖畔商人組合の紹介で、市場の商品整理を手伝い報酬を得た。', ES.actions.work.desc],
      ['「渡り鴉」の監督つきで安全な街道沿いの薬草を採集した。', ES.actions.adventure.desc],
      ['「渡り鴉」の案内人と黒樅の森の入口を探索し、安全な採集依頼を果たした。', ES.actions.adventure.desc14],
      ['「渡り鴉」の先輩とグラウ山地へ続く街道を調査し、護衛の補助も経験した。', ES.actions.adventure.desc16],
      ['職人地区近くの二階家で読書をし、エルゼン湖のほとりを散歩した。', ES.actions.rest.desc],
      ['二階家の炉端で物語を読み、暖かな食卓を囲んで休んだ。', ES.actions.rest.descWinter],
      ['エルゼン湖の涼しい湖畔を散歩し、家でゆっくり休んだ。', ES.actions.rest.descSummer],
      ['家の庭仕事を手伝い、木組みの家でのんびり過ごした。', ES.actions.rest.descMild],
    ];
    for (const [jaD, esD] of descMap) {
      if (esBody.startsWith(jaD)) {
        esBody = esD + esBody.slice(jaD.length);
        break;
      }
    }
    for (const [jaStat, esStat] of Object.entries(ES.stats)) {
      esBody = esBody.replaceAll(jaStat, esStat + ' ');
    }
    esBody = esBody.replaceAll('、', ', ');
    return `Plan ${slotNum} | ${esAct}: ${esBody}`;
  };

  window.ELSEN_ES = ES;
})();
