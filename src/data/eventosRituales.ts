import type { RitualNameEntry, SignId } from '../engine/types';

export const CIHUATETEO_DESCENSO_SIGNOS: SignId[] = [
  'mazatl',
  'quiahuitl',
  'ozomahtli',
  'calli',
  'cuauhtli',
];

export const AHUIATETEO_SIGNOS: SignId[] = [
  'cuetzpalin',
  'cozcacuauhtli',
  'tochtli',
  'malinalli',
  'xochitl',
];

export const CIHUATETEO_INFO = {
  titulo: 'Descenso de las Cihuateteo',
  subtitulo: 'Mujeres divinizadas de Cihuatlampa (ciclo de cada 52 días)',
  resumen:
    'Hoy inicia una de las cinco trecenas del Oeste: fecha tradicional del descenso de las Cihuateteo a las encrucijadas.',
  narrativa:
    'Las Cihuateteo o Cihuapipiltin representan a las mujeres que murieron durante su primer parto, honradas como guerreras que escoltaban al Sol desde el cenit hasta el ocaso. Descendían exactamente cada 52 días en el primer día de las cinco trecenas occidentales (1 Mazatl, 1 Quiahuitl, 1 Ozomahtli, 1 Calli y 1 Cuauhtli). Las familias resguardaban a los niños en casa y dejaban ofrendas de copal, panes xonecuilli y papeles con hule en los cruces de caminos (cihuateucalli).',
  imagen: '/art/teteo/cihuateteo.webp',
  fuente: 'Códice Florentino, lib. IV y VI; fuentes/Cihuateteo_Guerreras_Divinas_y_Sombras_del_Occidente_Nahua.md',
};

export const CIHUATETEO_TRECENA_INFO = {
  titulo: 'Trecena bajo influjo de Cihuatlampa',
  subtitulo: 'Contexto de las cinco trecenas del Oeste',
  resumen:
    'Esta trecena pertenece al grupo occidental en cuyo primer día descienden las Cihuateteo.',
  narrativa:
    'El descenso específico ocurre en el día 1 de la trecena; a lo largo de los días 2 a 13 perdura el marco simbólico del poniente: resguardo doméstico, madurez reflexiva y atención al cuidado comunitario.',
  imagen: '/art/teteo/cihuateteo.webp',
  fuente: 'fuentes/Cihuateteo_Guerreras_Divinas_y_Sombras_del_Occidente_Nahua.md',
};

export const AHUIATETEO_INFO = {
  titulo: 'Día de los Ahuiateteo (Macuiltonaleque)',
  subtitulo: 'Los cinco dioses del placer y el exceso · Rumbo Sur',
  resumen:
    'Coincidencia del numeral 5 (Macuilli) con un signo del rumbo del Sur (Huitztlampa).',
  narrativa:
    'Los Ahuiateteo o Macuiltonaleque conforman el grupo de cinco deidades encabezadas por Macuilxóchitl (5 Flor), junto con 5 Lagartija, 5 Zopilote, 5 Conejo y 5 Hierba. Rigen el goce, el canto, las apuestas y la sensualidad, acompañados siempre de una advertencia moral contra el desborde y el rompimiento de los ayunos.',
  imagen: '/art/teteo/macuilxochitl.webp',
  fuente: 'Códice Borgia; Códice Magliabechiano; fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
};

export const NOMBRES_RITUALES: RitualNameEntry[] = [
  {
    numeral: 1,
    signoId: 'cipactli',
    nombreCalendario: 'Ce Cipactli',
    deidad: 'Tonacatecuhtli',
    deidadId: 'tonacatecuhtli',
    elementoNahuallatolli: 'Inicio absoluto y sustento primordial',
    resumen: 'Nombre calendárico de origen que inaugura la cuenta entera de 260 días.',
    narrativa:
      'Invoca a Tonacatecuhtli, el Señor de Nuestro Sustento, sobre el monstruo primordial del cual brota la tierra habitable y los mantenimientos.',
    fuente: 'Códice Borbónico; Sahagún, lib. IV; fuentes/Las_Veinte_Trecenas_del_Tonalpohualli_y_sus_Destinos_Sagrados.md',
  },
  {
    numeral: 1,
    signoId: 'acatl',
    nombreCalendario: 'Ce Acatl',
    deidad: 'Quetzalcóatl',
    deidadId: 'quetzalcoatl',
    elementoNahuallatolli: 'Aliento de vida, lucero del alba (Venus)',
    resumen: 'Nombre ritual de Quetzalcóatl como sabiduría, sacerdocio y estrella matutina.',
    narrativa:
      'En la tradición del Altiplano, Ce Acatl identifica tanto al sumo sacerdote histórico-mítico de Tollan como a la aparición de Venus al amanecer. Evoca autoridad legítima, conocimiento y rectitud.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 4,
    signoId: 'acatl',
    nombreCalendario: 'Nahui Acatl',
    deidad: 'Xiuhtecuhtli / Huehuetéotl',
    deidadId: 'xiuhtecuhtli',
    elementoNahuallatolli: 'El Fuego y el hogar',
    resumen: 'Designación ritual del fuego mismo en el lenguaje enmascarado (nahuallatolli).',
    narrativa:
      'Une los cuatro pilares cósmicos (Nahui) con la caña transmisora de energía (Acatl), nombrando de manera sagrada al fuego que sostiene el hogar y purifica la comunidad.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 1,
    signoId: 'tochtli',
    nombreCalendario: 'Ce Tochtli',
    deidad: 'Tlaltecuhtli',
    deidadId: 'tlaltecuhtli',
    elementoNahuallatolli: 'La Tierra material',
    resumen: 'Nombre calendárico de la tierra sólida y fértil tras el retiro de las aguas.',
    narrativa:
      'En el nahuallatolli designa la superficie de la tierra como madre fecunda y exigente que sostiene las cosechas y demanda respeto tributario.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 2,
    signoId: 'tochtli',
    nombreCalendario: 'Ome Tochtli',
    deidad: 'Ometochtli / Centzon Totochtin',
    deidadId: 'mayahuel',
    elementoNahuallatolli: 'El pulque y los fermentos',
    resumen: 'Nombre ritual del pulque y de la dualidad festiva asociada a la embriaguez.',
    narrativa:
      'Emblema de las deidades lunares del maguey. Remite al éxtasis ceremonial y a la advertencia frente a la pérdida del juicio cuando se rebasa la medida.',
    fuente: 'Códice Magliabechiano; fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 1,
    signoId: 'atl',
    nombreCalendario: 'Ce Atl',
    deidad: 'Chalchiuhtlicue',
    deidadId: 'chalchiuhtlicue',
    elementoNahuallatolli: 'Árboles, madera y savia',
    resumen: 'Nombre ritual de Chalchiuhtlicue y, en el nahuallatolli, de la madera viva.',
    narrativa:
      'Alude tanto a las corrientes acuáticas como a los troncos e instrumentos de madera recorridos por la savia húmeda.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 7,
    signoId: 'coatl',
    nombreCalendario: 'Chicomecóatl',
    deidad: 'Chicomecóatl',
    deidadId: 'chicomecoatl',
    elementoNahuallatolli: 'Maíz maduro, frijol, chía y semillas',
    resumen: 'Nombre literal de la gran diosa del maíz y de los mantenimientos.',
    narrativa:
      'Conjuga el numeral favorable 7 con la serpiente fértil. En el lenguaje sagrado nombra directamente el alimento que sustenta la vida humana.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 4,
    signoId: 'ollin',
    nombreCalendario: 'Nahui Ollin',
    deidad: 'Tonatiuh',
    deidadId: 'tonatiuh',
    elementoNahuallatolli: 'El Quinto Sol y los terremotos',
    resumen: 'Nombre cosmogónico de la era presente y de la dinámica solar.',
    narrativa:
      'Identifica el corazón del Quinto Sol, un cosmos en movimiento continuo sostenido mediante la acción y la reciprocidad.',
    fuente: 'Piedra del Sol; fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 1,
    signoId: 'miquiztli',
    nombreCalendario: 'Ce Miquiztli',
    deidad: 'Tezcatlipoca',
    deidadId: 'tezcatlipoca',
    elementoNahuallatolli: 'La noche, el espejo y las sustancias terrosas',
    resumen: 'Nombre ritual de Tezcatlipoca como escrutinio en la oscuridad.',
    narrativa:
      'Invoca el silencio nocturno y la voluntad inescrutable del Espejo Humeante, que pondera las acciones con imparcialidad.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 5,
    signoId: 'xochitl',
    nombreCalendario: 'Macuilxóchitl',
    deidad: 'Macuilxóchitl',
    deidadId: 'macuilxochitl',
    elementoNahuallatolli: 'El canto, la danza, el patolli y las flores',
    resumen: 'Cabeza de los Ahuiateteo; belleza y juego que demandan mesura.',
    narrativa:
      'Enlaza la creación artística y cortesana con el rigor moral: las fuentes recuerdan que el exceso en el placer atraía castigos físicos.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 5,
    signoId: 'cuetzpalin',
    nombreCalendario: 'Macuilcuetzpalin',
    deidad: 'Ahuiateteo',
    deidadId: 'macuilxochitl',
    elementoNahuallatolli: 'Vigor festivo del Sur',
    resumen: 'Uno de los cinco nombres calendáricos de los Macuiltonaleque.',
    narrativa:
      'Combina la energía intensa del cinco con la resiliencia de la lagartija en el cuadrante meridional.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 5,
    signoId: 'cozcacuauhtli',
    nombreCalendario: 'Macuilcozcacuauhtli',
    deidad: 'Ahuiateteo',
    deidadId: 'macuilxochitl',
    elementoNahuallatolli: 'Goce y vigilancia del Sur',
    resumen: 'Integrante del grupo de los cinco Ahuiateteo asociados al Sur.',
    narrativa:
      'Invoca la tensión entre el disfrute desbordado y la sabiduría reflexiva del zopilote rey.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 5,
    signoId: 'tochtli',
    nombreCalendario: 'Macuiltochtli',
    deidad: 'Ahuiateteo',
    deidadId: 'macuilxochitl',
    elementoNahuallatolli: 'Fertilidad y exceso',
    resumen: 'Deidad del grupo Macuiltonaleque vinculada al conejo y la embriaguez.',
    narrativa:
      'Acentúa la necesidad de autocontrol allí donde confluyen la exuberancia del conejo y la intensidad del numeral cinco.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 5,
    signoId: 'malinalli',
    nombreCalendario: 'Macuilmalinalli',
    deidad: 'Ahuiateteo',
    deidadId: 'macuilxochitl',
    elementoNahuallatolli: 'Renovación y prueba del Sur',
    resumen: 'Quinto nombre del conjunto Ahuiateteo en los signos meridionales.',
    narrativa:
      'Señala el contraste entre lo efímero de la hierba y el impulso desbordado del numeral cinco.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 9,
    signoId: 'ehecatl',
    nombreCalendario: 'Chiconahui Ehecatl',
    deidad: 'Quetzalcóatl (fase creadora)',
    deidadId: 'quetzalcoatl',
    elementoNahuallatolli: 'La obsidiana',
    resumen: 'Nombre esotérico de la obsidiana y de la faceta ancestral de Quetzalcóatl.',
    narrativa:
      'Une el nueve subterráneo con el viento cortante, evocando la piedra volcánica afilada y el descenso mítico para recuperar la vida.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 1,
    signoId: 'tecpatl',
    nombreCalendario: 'Ce Tecpatl',
    deidad: 'Huitzilopochtli / Camaxtle',
    deidadId: 'huitzilopochtli',
    elementoNahuallatolli: 'Las piedras y el pedernal',
    resumen: 'Nombre ritual de la piedra dura y de la voluntad solar guerrera.',
    narrativa:
      'Representa el temple firme con que se tallan las puntas de sacrificio y el inicio de las migraciones y empresas solares.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 1,
    signoId: 'ocelotl',
    nombreCalendario: 'Ce Ocelotl',
    deidad: 'Deidad telúrica y nocturna',
    deidadId: 'tepeyollotl',
    elementoNahuallatolli: 'La sangre y objetos punzantes',
    resumen: 'En el nahuallatolli designa el líquido vital precioso.',
    narrativa:
      'Asociado al vigor del jaguar nocturno, pide sobriedad ante la fuerza y cautela frente a la arrogancia.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 1,
    signoId: 'malinalli',
    nombreCalendario: 'Ce Malinalli',
    deidad: 'Fuerza vegetal telúrica',
    deidadId: 'patecatl',
    elementoNahuallatolli: 'La tierra geológica, lianas y mecates',
    resumen: 'Designación ritual de las fibras que atan y estructuran.',
    narrativa:
      'Refleja la tenacidad de lo trenzado: aquello que vuelve a enlazarse y brotar tras la adversidad.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 8,
    signoId: 'tecpatl',
    nombreCalendario: 'Chicuei Tecpatl',
    deidad: 'Aspecto protector de Mayáhuel',
    deidadId: 'mayahuel',
    elementoNahuallatolli: 'Los magueyes y sus púas',
    resumen: 'Nombre enmascarado de los magueyes, provistos de espinas como pedernales.',
    narrativa:
      'Une la inestabilidad del ocho con el filo defensivo de la planta sagrada que ofrece fibras y aguamiel.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 7,
    signoId: 'xochitl',
    nombreCalendario: 'Chicomexóchitl',
    deidad: 'Tutelar de pintores y tejedores',
    deidadId: 'xochiquetzal',
    elementoNahuallatolli: 'Los ciervos y el oficio visual',
    resumen: 'Misticismo del siete aplicado a la gracia estética y al arte manual.',
    narrativa:
      'Celebrado por artistas, tlacuilos y tejedoras; en el nahuallatolli alude asimismo a los venados y al goce equilibrado de la belleza.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 9,
    signoId: 'acatl',
    nombreCalendario: 'Chiconahui Acatl',
    deidad: 'Tlazoltéotl',
    deidadId: 'tlazolteotl',
    elementoNahuallatolli: 'Tejido nocturno del destino',
    resumen: 'Nombre calendárico alterno de Tlazoltéotl en su esfera de purificación.',
    narrativa:
      'Evoca la absorción de las faltas y la renovación espiritual en las profundidades del ciclo nocturno.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  {
    numeral: 5,
    signoId: 'itzcuintli',
    nombreCalendario: 'Macuilitzcuintli',
    deidad: 'Mictlantecuhtli',
    deidadId: 'mictlantecuhtli',
    elementoNahuallatolli: 'El guía al reposo final',
    resumen: 'Nombre alterno de Mictlantecuhtli unido al perro acompañante.',
    narrativa:
      'Enlaza la intensidad del cinco con el animal que acompaña al alma por el camino del inframundo.',
    fuente: 'fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
];
