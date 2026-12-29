import type { DeityEntry, DeityId } from '../engine/types';

export const DAY_LORDS_ORDER: DeityId[] = [
  'xiuhtecuhtli',
  'tlaltecuhtli',
  'chalchiuhtlicue',
  'tonatiuh',
  'tlazolteotl',
  'mictlantecuhtli',
  'cinteotl',
  'tlaloc',
  'quetzalcoatl',
  'tezcatlipoca',
  'chalmecatecuhtli',
  'tlahuizcalpantecuhtli',
  'citlalicue',
];

export const NIGHT_LORDS_ORDER: DeityId[] = [
  'xiuhtecuhtli',
  'itztli',
  'piltzintecuhtli',
  'cinteotl',
  'mictlantecuhtli',
  'chalchiuhtlicue',
  'tlazolteotl',
  'tepeyollotl',
  'tlaloc',
];

export const TETEO: Record<DeityId, DeityEntry> = {
  xiuhtecuhtli: {
    id: 'xiuhtecuhtli',
    nombre: 'Xiuhtecuhtli',
    pronunciacion: 'shiu-te-KU-tli',
    epitetos: 'Señor de la Turquesa · Huehuetéotl',
    dominio: 'Fuego, tiempo, año y centro del cosmos',
    resumen: 'Deidad del fuego primordial y eje temporal que habita en el ombligo de la tierra.',
    narrativa:
      'Xiuhtecuhtli ("Señor de la Turquesa" o del año) figura en las cuatro series calendáricas principales: Señores del Día, Señores de la Noche, patronos de signo (Atl) y patronos de trecena (1 Coatl, 1 Itzcuintli y 1 Tochtli). Se reconoce por su diadema puntiaguda de turquesa (xiuhuitzolli) y su vínculo con el hogar y la renovación cíclica.',
    imagen: '/art/teteo/xiuhtecuhtli.webp',
    fuente: 'Códice Fejérváry-Mayer, lám. 1; Boone, Tables 2–6; fuentes/Los_Nueve_Señores_de_la_Noche_Mesoamericanos.md',
    rolDia: {
      orden: 1,
      resumen: 'Primer nivel celeste: fuego creador y arranque vital del día.',
      narrativa:
        'Abre el ciclo diurno de trece deidades junto al colibrí turquesa (xiuhuitzilin). En la cosmología mexica representa el primer escalón tocado por la luz del alba, aportando calor purificador e impulso inicial.',
    },
    rolNoche: {
      orden: 1,
      augurio: 'buena',
      notaAugurio: 'Regencia nocturna clasificada tradicionalmente como buena (Serna / Telleriano-Remensis).',
      resumen: 'El fuego del hogar que resguarda y orienta en la oscuridad.',
      narrativa:
        'Inicia la serie de nueve Yohualtecuhtin. En las glosas coloniales su noche se asocia con el templo y el amparo del fuego doméstico que no se apaga frente a la intemperie nocturna.',
    },
  },
  tlaltecuhtli: {
    id: 'tlaltecuhtli',
    nombre: 'Tlaltecuhtli',
    pronunciacion: 'tlal-te-KU-tli',
    epitetos: 'Señor/Señora de la Tierra',
    dominio: 'Superficie terrestre, fertilidad y reciprocidad',
    resumen: 'Deidad telúrica dual que sostiene la vida sobre el suelo y reclama ofrenda.',
    narrativa:
      'Representada habitualmente de frente, en postura flexionada con las fauces abiertas, Tlaltecuhtli encarna la corteza viva de la tierra que pare el alimento y recibe finalmente a los seres vivos. Es patrona del nombre ritual Ce Tochtli (1 Conejo).',
    imagen: '/art/teteo/tlaltecuhtli.webp',
    fuente: 'Boone, Table 2; fuentes/Los_Trece_Señores_del_Día_y_sus_Volátiles_Sagrados.md',
    rolDia: {
      orden: 2,
      resumen: 'Sustento material y raíz profunda de toda fecundidad.',
      narrativa:
        'Ocupa la segunda posición diurna acompañada del colibrí verde (quetzalhuitzilin). Recuerda que lo luminoso y precioso bajo el sol brota de la profundidad oscura de la tierra.',
    },
  },
  chalchiuhtlicue: {
    id: 'chalchiuhtlicue',
    nombre: 'Chalchiuhtlicue',
    pronunciacion: 'chal-chiu-TLI-kue',
    epitetos: 'La de la Falda de Jade',
    dominio: 'Aguas terrestres, ríos, lagos y manantiales',
    resumen: 'Señora de las aguas corrientes que purifican, nutren y transforman.',
    narrativa:
      'Presente en las cuatro series principales del Tonalamatl, Chalchiuhtlicue rige las aguas horizontales, las lagunas y el rito del nacimiento en que el recién nacido era lavado ("ahora de nuevo vive"). Su tocado suele incluir cuentas de jade y adornos de turquesa escalonados.',
    imagen: '/art/teteo/chalchiuhtlicue.webp',
    fuente: 'Boone, Tables 2–6; Sahagún, lib. VI; fuentes/Los_Nueve_Señores_de_la_Noche_Mesoamericanos.md',
    rolDia: {
      orden: 3,
      resumen: 'Fluidez purificadora y cautela ante las corrientes cambiantes.',
      narrativa:
        'Acompañada por la tortolita / ave agorera (cocotzin o huactli), marca un flujo móvil: el agua nutre la milpa, pero su corriente también recuerda la inconstancia de la fortuna.',
    },
    rolNoche: {
      orden: 6,
      augurio: 'indiferente',
      notaAugurio: 'Regencia nocturna clasificada como indiferente en los almanaques coloniales.',
      resumen: 'Aguas ocultas de la noche; flujo emocional que requiere adaptación.',
      narrativa:
        'Como sexta Señora de la Noche, evoca la dualidad del agua tranquila y del torrente inesperado. Sugiere fluir con prudencia sin aferrarse con rigidez.',
    },
  },
  tonatiuh: {
    id: 'tonatiuh',
    nombre: 'Tonatiuh',
    pronunciacion: 'to-NA-tiu',
    epitetos: 'El Sol · Nahui Ollin',
    dominio: 'Luz diurna, cenit y movimiento del Quinto Sol',
    resumen: 'Astro rey que sostiene la claridad del día y el orden dinámico del mundo.',
    narrativa:
      'Asociado al disco solar, al cabello dorado y a las narigueras de turquesa, Tonatiuh preside el Quinto Sol (Nahui Ollin). Aparece como Señor del Día en la cuarta casa, patrono del signo Quiahuitl y corregente en trecenas como 1 Miquiztli y 1 Tecpatl.',
    imagen: '/art/teteo/tonatiuh.webp',
    fuente: 'Boone, Tables 2–6; fuentes/Los_Trece_Señores_del_Día_y_sus_Volátiles_Sagrados.md',
    rolDia: {
      orden: 4,
      resumen: 'Claridad solar, vigor y exposición franca de las obras.',
      narrativa:
        'En el cuarto escalón diurno vuela junto a la codorniz (zolin), ave de las ofrendas matutinas. Remite a la luz meridiana bajo la cual nada permanece en sombra.',
    },
  },
  tlazolteotl: {
    id: 'tlazolteotl',
    nombre: 'Tlazoltéotl',
    pronunciacion: 'tla-sol-TE-otl',
    epitetos: 'Tlaelcuani · Ixcuina',
    dominio: 'Purificación, parto, tejido y pasiones humanas',
    resumen: 'Deidad de las transgresiones, el hilado y la renovación mediante la confesión.',
    narrativa:
      'Identificable por el parche negro de hule alrededor de la boca y los husos de algodón sin hilar en el tocado, Tlazoltéotl (o Tlaelcuani, "comedora de inmundicia") acompaña tanto el nacimiento como el rito único de limpieza moral. Figura en las cuatro series calendáricas del Tonalamatl.',
    imagen: '/art/teteo/tlazolteotl.webp',
    fuente: 'Boone, Tables 2–6; Sahagún, lib. I y IV; fuentes/Los_Nueve_Señores_de_la_Noche_Mesoamericanos.md',
    rolDia: {
      orden: 5,
      resumen: 'Inmersión en lo oscuro para recobrar limpieza y medida.',
      narrativa:
        'Emparejada con el cuervo (cacalotl), alude al acto de reconocer los propios errores y transformar el desgaste moral en claridad renovada.',
    },
    rolNoche: {
      orden: 7,
      augurio: 'mala',
      notaAugurio: 'Regencia nocturna clasificada como mala, ligada a las encrucijadas (Serna / Telleriano-Remensis).',
      resumen: 'Noche de pruebas frente al deseo, con posibilidad de purificación.',
      narrativa:
        'Séptima de la serie nocturna. Aunque señala tentación y extravío en los caminos cruzados, recuerda que en el pensamiento nahua la misma deidad absorbe la falta cuando hay disciplina y rectificación.',
    },
  },
  mictlantecuhtli: {
    id: 'mictlantecuhtli',
    nombre: 'Mictlantecuhtli',
    pronunciacion: 'mic-tlan-te-KU-tli',
    epitetos: 'Señor de la Región de los Muertos',
    dominio: 'Inframundo, silencio, reposo y término de ciclos',
    resumen: 'Gobernante esquelético del Mictlán que recuerda la caducidad y el renacer.',
    narrativa:
      'Distinguido por su cráneo descarnado, tocados de papel plisado y ojos estelares, Mictlantecuhtli reina sobre el norte frío y los nueve estratos del inframundo. En la visión nahua no es un enemigo maligno, sino el custodio de los huesos-semilla y del cierre necesario de todo ciclo.',
    imagen: '/art/teteo/mictlantecuhtli.webp',
    fuente: 'Códice Borgia; Boone, Tables 2–6; fuentes/Los_Nueve_Señores_de_la_Noche_Mesoamericanos.md',
    rolDia: {
      orden: 6,
      resumen: 'Corte de reflexión en medio del día; conciencia de lo finito.',
      narrativa:
        'Acompañado por el mochuelo (chicoatl), señala la necesidad de pausar, soltar lo prescindible y asumir la fragilidad humana con serenidad.',
    },
    rolNoche: {
      orden: 5,
      augurio: 'mala',
      notaAugurio: 'Regencia nocturna clasificada invariablemente como mala, vinculada a encrucijadas.',
      resumen: 'Quietud profunda del inframundo; desapego y silencio.',
      narrativa:
        'Quinto Señor de la Noche. Invoca recogimiento absoluto frente al término de las formas materiales y la reposición silenciosa en la oscuridad.',
    },
  },
  cinteotl: {
    id: 'cinteotl',
    nombre: 'Cintéotl',
    pronunciacion: 'sin-TE-otl',
    epitetos: 'Señor de la Mazorca',
    dominio: 'Maíz, sustento agrícola y fertilidad',
    resumen: 'Deidad joven del maíz sagrado, carne y sustento de la humanidad.',
    narrativa:
      'Reconocible por las mazorcas brotando de su tocado y las franjas faciales amarillas y rojas, Cintéotl representa la maduración del grano que brota del inframundo para alimentar a los pueblos. Aparece como Señor del Día (7), Señor de la Noche (4) y acompañante en la trecena 1 Malinalli.',
    imagen: '/art/teteo/cinteotl.webp',
    fuente: 'Boone, Tables 2–4; fuentes/Los_Nueve_Señores_de_la_Noche_Mesoamericanos.md',
    rolDia: {
      orden: 7,
      resumen: 'Victoria del sustento cultivado con constancia bajo el sol.',
      narrativa:
        'Vuela junto a la mariposa (papálotl), metáfora de metamorfosis y vida que emerge de la semilla enterrada. Subraya fruto, alimento y cuidado comunitario.',
    },
    rolNoche: {
      orden: 4,
      augurio: 'indiferente',
      notaAugurio: 'Clasificada como indiferente o muy favorable según las crónicas (Serna / Telleriano-Remensis).',
      resumen: 'La semilla en reposo que germina bajo la tierra oscura.',
      narrativa:
        'Cuarto Señor de la Noche. Expresa la gestación silenciosa: aunque el fruto todavía no sea visible, se está formando con paciencia bajo la superficie.',
    },
  },
  tlaloc: {
    id: 'tlaloc',
    nombre: 'Tláloc',
    pronunciacion: 'TLA-loc',
    epitetos: 'El que hace brotar las cosas',
    dominio: 'Lluvia, rayo, nubes y cumbres montañosas',
    resumen: 'Antiguo proveedor del agua celeste y custodio del Tlalocan.',
    narrativa:
      'Inconfundible por sus anteojeras circulares de turquesa, bigotera enrollada y colmillos, Tláloc figura en las cuatro listas principales del Tonalamatl. Es a la vez donador de la cosecha y señor de la tormenta destructiva, exigiendo respeto constante a los ciclos del agua.',
    imagen: '/art/teteo/tlaloc.webp',
    fuente: 'Códice Borgia, láms. 27–28; Boone, Tables 2–6; fuentes/Los_Nueve_Señores_de_la_Noche_Mesoamericanos.md',
    rolDia: {
      orden: 8,
      resumen: 'Lluvia y tormenta: respeto ante fuerzas climáticas imprevisibles.',
      narrativa:
        'Emparejado con el milano o halcón rayado (tlotli). Recuerda que el mismo poder celeste que riega la tierra irrumpe súbitamente como rayo y granizo.',
    },
    rolNoche: {
      orden: 9,
      augurio: 'indiferente',
      notaAugurio: 'Clasificada como indiferente; en 13 Xochitl comparte la noche de cierre con Tepeyóllotl (Códice Borbónico).',
      resumen: 'Cierre del ciclo nocturno; imprevisibilidad fecunda de la naturaleza.',
      narrativa:
        'Noveno Señor de la Noche. Señala que los mantenimientos y el clima obedecen a equilibrios mayores que el ser humano debe honrar con reciprocidad.',
    },
  },
  quetzalcoatl: {
    id: 'quetzalcoatl',
    nombre: 'Quetzalcóatl',
    pronunciacion: 'ket-sal-KO-atl',
    epitetos: 'Serpiente Emplumada · Ehécatl · Ce Acatl',
    dominio: 'Sabiduría, viento, sacerdocio y artes',
    resumen: 'Deidad creadora del aliento vital, la palabra sabia y la civilización.',
    narrativa:
      'Ataviado con gorro cónico de piel de jaguar, pectoral de caracol cortado (ehecacozcatl) y pintura facial roja, negra y amarilla, Quetzalcóatl preside el signo Ehecatl, la trecena 1 Ocelotl y el célebre nombre ritual Ce Acatl (1 Caña). En su aspecto de viento abre caminos antes de las lluvias.',
    imagen: '/art/teteo/quetzalcoatl.webp',
    fuente: 'Boone, Tables 2–6; Sahagún; fuentes/Los_Trece_Señores_del_Día_y_sus_Volátiles_Sagrados.md',
    rolDia: {
      orden: 9,
      resumen: 'Claridad intelectual, viento que despeja y búsqueda de conocimiento.',
      narrativa:
        'Acompañado por el guajolote precioso (chalchiuhtotolin) en la secuencia del Borgia/Borbónico. Favorece el estudio, la reflexión pausada y los oficios de creación.',
    },
  },
  tezcatlipoca: {
    id: 'tezcatlipoca',
    nombre: 'Tezcatlipoca',
    pronunciacion: 'tes-ka-tli-PO-ka',
    epitetos: 'Espejo Humeante · Yohualli Ehecatl',
    dominio: 'Providencia, noche, espejo de la verdad y cambio súbito',
    resumen: 'Deidad ubicua que observa lo humano y muda el curso de la fortuna.',
    narrativa:
      'Identificado por franjas faciales negras y amarillas y el espejo humeante de obsidiana en la sien, Tezcatlipoca ("como la noche y el viento") encarna la soberanía inescrutable del destino. En las crónicas humilla la soberbia y socorre al humilde, recordando la fragilidad del poder.',
    imagen: '/art/teteo/tezcatlipoca.webp',
    fuente: 'Boone, Tables 2–6; Sahagún, lib. IV y VI; fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
    rolDia: {
      orden: 10,
      resumen: 'Escrutinio agudo y llamado a la humildad frente a los giros de fortuna.',
      narrativa:
        'Escoltado por el búho cornudo (tecólotl), cuya mirada frontal vigila desde las sombras. Marca un tramo donde conviene examinar las propias intenciones con franqueza.',
    },
  },
  chalmecatecuhtli: {
    id: 'chalmecatecuhtli',
    nombre: 'Chalmecatecuhtli',
    pronunciacion: 'chal-me-ka-te-KU-tli',
    epitetos: 'Señor de Chalma · Deidad del sacrificio',
    dominio: 'Ofrenda ritual, rigor e inframundo',
    resumen: 'Deidad austera asociada al tributo sagrado y la vigilancia ritual.',
    narrativa:
      'Representado en los códices del Altiplano con insignias de papel sacrificial y atributos vinculados al inframundo, Chalmecatecuhtli ocupa la undécima casa diurna. En variantes pictográficas del Grupo Borgia comparte esfera iconográfica con Mictlantecuhtli y Yohualtecuhtli.',
    imagen: '/art/teteo/chalmecatecuhtli.webp',
    fuente: 'Códice Borbónico, lám. 16; Boone, Table 4; fuentes/Los_Trece_Señores_del_Día_y_sus_Volátiles_Sagrados.md',
    rolDia: {
      orden: 11,
      resumen: 'Atención vigilante y conciencia del precio que sostienen las cosas.',
      narrativa:
        'Asociado a la guacamaya escarlata (alotl), ave de fuego ardiente. Subraya que mantener el equilibrio exige entrega y reciprocidad oportuna.',
    },
  },
  tlahuizcalpantecuhtli: {
    id: 'tlahuizcalpantecuhtli',
    nombre: 'Tlahuizcalpantecuhtli',
    pronunciacion: 'tla-uis-kal-pan-te-KU-tli',
    epitetos: 'Señor de la Casa del Alba',
    dominio: 'Venus matutino, aurora y dardos celestes',
    resumen: 'Manifestación de Venus al amanecer; belleza ambivalente y rigor.',
    narrativa:
      'Pintado con franjas blancas y rojas y un antifaz negro salpicado de estrellas, el Señor del Alba personifica la estrella de la mañana. En los códices mexicas y mixteca-Puebla su brillo anunciaba tanto la luz nueva como dardos peligrosos contra gobernantes soberbios o descuidados.',
    imagen: '/art/teteo/tlahuizcalpantecuhtli.webp',
    fuente: 'Códice Borgia; Boone, Tables 2–6; fuentes/Los_Trece_Señores_del_Día_y_sus_Volátiles_Sagrados.md',
    rolDia: {
      orden: 12,
      resumen: 'Resplandor del alba unido a la cautela frente a la arrogancia.',
      narrativa:
        'Acompañado por el quetzal (quetzaltótotl). Une el máximo aprecio estético con la advertencia tradicional de mantener modestia ante el brillo propio.',
    },
  },
  citlalicue: {
    id: 'citlalicue',
    nombre: 'Citlalicue / Ilamatecuhtli',
    pronunciacion: 'sit-la-LI-kue',
    epitetos: 'La de la Falda de Estrellas · Tonacacíhuatl',
    dominio: 'Bóveda estrellada, memoria ancestral y origen dual',
    resumen: 'Deidad creadora anciana que cierra los trece niveles celestes.',
    narrativa:
      'Asociada en distintas fuentes a Tonacacíhuatl e Ilamatecuhtli ("la Señora Antigua"), Citlalicue preside la cúspide del decimotercer nivel celeste y el cierre de la cuenta diurna, vinculando la culminación del día con el firmamento nocturno del Omeyocan.',
    imagen: '/art/teteo/citlalicue.webp',
    fuente: 'Códice Borbónico; Boone, Table 4; fuentes/Los_Trece_Señores_del_Día_y_sus_Volátiles_Sagrados.md',
    rolDia: {
      orden: 13,
      resumen: 'Cúspide de la trecena: palabra, memoria y sentido de conjunto.',
      narrativa:
        'Vuela junto al loro o papagayo (toznene), emblema de memoria y elocuencia. Corona la serie diurna integrando experiencia y palabra mesurada.',
    },
  },
  itztli: {
    id: 'itztli',
    nombre: 'Itztli',
    pronunciacion: 'ITS-tli',
    epitetos: 'Obsidiana · Pedernal divinizado',
    dominio: 'Cuchillo ritual, justicia tajante y penitencia',
    resumen: 'Personificación del filo de obsidiana/pedernal como segundo Señor de la Noche.',
    narrativa:
      'Itztli representa la hoja cortante sacrificial deificada, estrechamente emparentada con Tezcatlipoca y con Itztapaltótec. Su imagen en los códices muestra un cuchillo bicolor dotado de rostro y plumas, evocando discernimiento implacable y disciplina.',
    imagen: '/art/teteo/itztli.webp',
    fuente: 'Códice Borgia; Boone, Tables 2–3; fuentes/Los_Nueve_Señores_de_la_Noche_Mesoamericanos.md',
    rolNoche: {
      orden: 2,
      augurio: 'mala',
      notaAugurio: 'Regencia nocturna catalogada unánimemente como mala y asociada a las encrucijadas.',
      resumen: 'El filo de la prueba nocturna; exige atención y rigor.',
      narrativa:
        'Segundo de los Yohualtecuhtin. En las glosas coloniales advierte sobre decisiones tajantes y pide prudencia donde los caminos se cruzan.',
    },
  },
  piltzintecuhtli: {
    id: 'piltzintecuhtli',
    nombre: 'Piltzintecuhtli',
    pronunciacion: 'pil-tsin-te-KU-tli',
    epitetos: 'El Señor Niño · Sol Joven',
    dominio: 'Sol nocturno, juventud y promesa del amanecer',
    resumen: 'Aspecto solar juvenil que transita las sombras preparando el alba.',
    narrativa:
      'Piltzintecuhtli comparte atributos radiantes con Tonatiuh y encarna al sol recién nacido que viaja durante la noche para volver a surgir al oriente. En las fuentes coloniales su regencia nocturna era altamente estimada.',
    imagen: '/art/teteo/piltzintecuhtli.webp',
    fuente: 'Boone, Tables 2–3; fuentes/Los_Nueve_Señores_de_la_Noche_Mesoamericanos.md',
    rolNoche: {
      orden: 3,
      augurio: 'buena',
      notaAugurio: 'Regencia nocturna considerada buena o muy buena y vinculada al templo.',
      resumen: 'Promesa de claridad y renovación tras la oscuridad.',
      narrativa:
        'Tercer Señor de la Noche. Sostiene la certeza de que la luz se gesta aun en las horas más densas de la noche.',
    },
  },
  tepeyollotl: {
    id: 'tepeyollotl',
    nombre: 'Tepeyóllotl',
    pronunciacion: 'te-pe-YO-lotl',
    epitetos: 'Corazón del Monte',
    dominio: 'Cuevas, montañas, jaguar y eco terrestre',
    resumen: 'Aspecto jaguar de Tezcatlipoca ligado a las cavernas y la protección.',
    narrativa:
      'Señor de las entrañas rocosas y cuyo bramido es el eco de la montaña, Tepeyóllotl preside el signo Calli (Casa), la trecena 1 Mazatl y la octava noche. Pese a su aspecto felino, las glosas lo vinculan con el amparo y la estabilidad.',
    imagen: '/art/teteo/tepeyollotl.webp',
    fuente: 'Códice Borgia; Boone, Tables 2–6; fuentes/Los_Nueve_Señores_de_la_Noche_Mesoamericanos.md',
    rolNoche: {
      orden: 8,
      augurio: 'buena',
      notaAugurio: 'Regencia nocturna catalogada como buena y asociada al resguardo del templo.',
      resumen: 'Fuerza telúrica contenida; visión serena en lo oscuro.',
      narrativa:
        'Octavo Señor de la Noche. En el Códice Borbónico comparte la noche final del ciclo de 260 días (13 Xochitl) con Tláloc para que el siguiente ciclo reinicie en Xiuhtecuhtli.',
    },
  },
  tonacatecuhtli: {
    id: 'tonacatecuhtli',
    nombre: 'Tonacatecuhtli',
    pronunciacion: 'to-na-ka-te-KU-tli',
    epitetos: 'Señor de Nuestro Sustento',
    dominio: 'Origen primordial, generación y abundancia',
    resumen: 'Deidad creadora anciana que inaugura el Tonalamatl y el signo Cipactli.',
    narrativa:
      'Junto a su consorte Tonacacíhuatl, Tonacatecuhtli representa la pareja primordial que mora en lo alto del cielo y da origen al alimento y al tiempo. Abre la primera trecena (1 Cipactli) y tutela el primer signo del calendario.',
    imagen: '/art/teteo/tonacatecuhtli.webp',
    fuente: 'Boone, Tables 5–6; fuentes/Las_Veinte_Trecenas_del_Tonalpohualli_y_sus_Destinos_Sagrados.md',
  },
  huehuecoyotl: {
    id: 'huehuecoyotl',
    nombre: 'Huehuecóyotl',
    pronunciacion: 'ue-ue-KO-yotl',
    epitetos: 'Coyote Viejo',
    dominio: 'Canto, danza, ingenio y placer ambivalente',
    resumen: 'Deidad coyote del festejo, la música y la travesura que exige mesura.',
    narrativa:
      'Fácilmente reconocible por su cabeza de coyote, banda ocular curva y adornos de concha, Huehuecóyotl patrocina el signo Cuetzpalin y la trecena 1 Xochitl. Encarna la vitalidad creativa y el peligro del exceso cuando se descuida el equilibrio.',
    imagen: '/art/teteo/huehuecoyotl.webp',
    fuente: 'Códice Borbónico, lám. 4; Boone, Tables 2, 5–6',
  },
  tecciztecatl: {
    id: 'tecciztecatl',
    nombre: 'Tecciztécatl',
    pronunciacion: 'tek-sis-TE-katl',
    epitetos: 'El del Caracol Marino',
    dominio: 'Luna, ciclo nocturno y transformación',
    resumen: 'Deidad lunar asociada al signo Miquiztli y la trecena 1 Miquiztli.',
    narrativa:
      'Representado como un personaje venerable tocado con un gran caracol blanco marino, Tecciztécatl recuerda el ciclo de mengua y renovación lunar. En el Grupo Borgia comparte el patronato de la sexta trecena junto a Tonatiuh o Tezcatlipoca.',
    imagen: '/art/teteo/tecciztecatl.webp',
    fuente: 'Códice Borgia; Sahagún, lib. VII; Boone, Tables 2, 5–6',
  },
  mayahuel: {
    id: 'mayahuel',
    nombre: 'Mayáhuel',
    pronunciacion: 'ma-YA-uel',
    epitetos: 'Señora del Maguey',
    dominio: 'Agave, fertilidad vegetal, fibras y pulque',
    resumen: 'Deidad joven que emerge del maguey; abundancia y advertencia ante el exceso.',
    narrativa:
      'Pintada surgiendo de pencas espinosas de maguey y portando nariguera lunar, Mayáhuel nutre la tierra con aguamiel, fibras y sombra. Tutela el signo Tochtli (Conejo) y la trecena 1 Malinalli.',
    imagen: '/art/teteo/mayahuel.webp',
    fuente: 'Códice Telleriano-Remensis; Boone, Tables 2, 5–6',
  },
  xochipilli: {
    id: 'xochipilli',
    nombre: 'Xochipilli',
    pronunciacion: 'sho-chi-PI-li',
    epitetos: 'Príncipe de las Flores',
    dominio: 'Arte, juventud, canto, juego y maíz tierno',
    resumen: 'Deidad festiva y solar del talento estético y la alegría comunitaria.',
    narrativa:
      'Con yelmo de ave coxcox, pintura solar roja y amarilla y motivo blanco alrededor de la boca, Xochipilli patrocina el signo Ozomahtli (Mono) y celebra la expresión artística en comunidad.',
    imagen: '/art/teteo/xochipilli.webp',
    fuente: 'Boone, Tables 2 y 5; fuentes/Los_Veinte_Signos_del_Calendario_Sagrado_Mexica.md',
  },
  patecatl: {
    id: 'patecatl',
    nombre: 'Patécatl',
    pronunciacion: 'pa-TE-katl',
    epitetos: 'Señor de las Medicinas',
    dominio: 'Raíces curativas, fermentación y remedios',
    resumen: 'Deidad del saber herbolario que tutela Malinalli y la trecena 1 Ozomahtli.',
    narrativa:
      'Con el rostro dividido verticalmente en rojo y negro y nariguera lunar, Patécatl es el descubridor de las raíces medicinales y de las plantas empleadas en el pulque ritual. Representa tanto el remedio como la medida.',
    imagen: '/art/teteo/patecatl.webp',
    fuente: 'Códice Borgia; Boone, Tables 2, 5–6',
  },
  'xipe-totec': {
    id: 'xipe-totec',
    nombre: 'Xipe Tótec',
    pronunciacion: 'SHI-pe TO-tek',
    epitetos: 'Nuestro Señor el Desollado · Tezcatlipoca Rojo',
    dominio: 'Renovación primaveral, regeneración y mando',
    resumen: 'Deidad del cambio de piel y del brote nuevo tras la estación seca.',
    narrativa:
      'Portando el gorro cónico yopitzontli y el sonajero ceremonial chicahuaztli, Xipe Tótec simboliza la semilla que rompe su cubierta para renacer. Preside el signo Cuauhtli y la auspiciosa trecena 1 Itzcuintli.',
    imagen: '/art/teteo/xipe-totec.webp',
    fuente: 'Boone, Tables 5–6; Sahagún, lib. II',
  },
  itzpapalotl: {
    id: 'itzpapalotl',
    nombre: 'Itzpapálotl',
    pronunciacion: 'its-pa-PA-lotl',
    epitetos: 'Mariposa de Obsidiana',
    dominio: 'Fuerza guerrera femenina, transformación y ocaso',
    resumen: 'Antigua deidad alada con filos de obsidiana; patrona de Cozcacuauhtli y 1 Calli.',
    narrativa:
      'Con rostro de quijada descarnada y alas de mariposa rematadas en navajones de pedernal, Itzpapálotl evoca el rigor protector del occidente y la purificación de lo caduco. Rige la decimoquinta trecena (1 Calli).',
    imagen: '/art/teteo/itzpapalotl.webp',
    fuente: 'Códice Borgia; Boone, Tables 2, 5–6',
  },
  xolotl: {
    id: 'xolotl',
    nombre: 'Xólotl',
    pronunciacion: 'SHO-lotl',
    epitetos: 'El Gemelo Divino · Venus vespertino',
    dominio: 'Ocaso, rayo, transformación y longevidad',
    resumen: 'Gemelo de Quetzalcóatl con cabeza de perro; guía del sol en su descenso.',
    narrativa:
      'Distinguible por su oreja hendida y su pectoral de caracol cortado (ehecacozcatl), Xólotl escolta al sol al poniente y acompaña al signo Ollin (Movimiento) y a la trecena 1 Cozcacuauhtli.',
    imagen: '/art/teteo/xolotl.webp',
    fuente: 'Códice Borgia; Boone, Tables 2, 5–6',
  },
  'chalchiuhtotolin-teotl': {
    id: 'chalchiuhtotolin-teotl',
    nombre: 'Chalchiuhtotolin',
    pronunciacion: 'chal-chiu-to-TO-lin',
    epitetos: 'Guajolote de Jade · Avatar de Tezcatlipoca',
    dominio: 'Autosacrificio, prueba y cambio de fortuna',
    resumen: 'Forma nahualli de Tezcatlipoca que preside Tecpatl y la trecena 1 Atl.',
    narrativa:
      'En figura de pavo precioso con espejos de obsidiana, Chalchiuhtotolin recuerda la inestabilidad de la suerte y el valor de la penitencia humilde frente a los giros inesperados.',
    imagen: '/art/teteo/chalchiuhtotolin-teotl.webp',
    fuente: 'Códice Borgia; Boone, Tables 5–6',
  },
  chantico: {
    id: 'chantico',
    nombre: 'Chantico',
    pronunciacion: 'chan-TI-ko',
    epitetos: 'La que habita en la casa',
    dominio: 'Fuego del hogar, fogón volcánico y transformación',
    resumen: 'Diosa del fuego doméstico y del signo atl-tlachinolli; patrona de 1 Ehecatl.',
    narrativa:
      'Con tocado rojo salpicado de motas de algodón blanco y el emblema agua-fuego, Chantico guarda la brasa íntima del hogar y el poder volcánico. Rige la decimoctava trecena (1 Ehecatl).',
    imagen: '/art/teteo/chantico.webp',
    fuente: 'Códice Borgia; Boone, Tables 2 y 6',
  },
  xochiquetzal: {
    id: 'xochiquetzal',
    nombre: 'Xochiquetzal',
    pronunciacion: 'sho-chi-KET-sal',
    epitetos: 'Flor Preciosa · Pluma de Quetzal Florida',
    dominio: 'Belleza, amor, pintura y tejido',
    resumen: 'Joven diosa de las artes y la frescura florida; patrona de Xochitl y 1 Cuauhtli.',
    narrativa:
      'Adornada con dos altas plumas de quetzal y flores en el cabello, Xochiquetzal tutela a las tejedoras, pintores (tlacuilos) y orfebres. Preside el último signo (Xochitl) y la penúltima trecena (1 Cuauhtli).',
    imagen: '/art/teteo/xochiquetzal.webp',
    fuente: 'Códice Borgia; Boone, Tables 2, 5–6',
  },
  itztlacoliuhqui: {
    id: 'itztlacoliuhqui',
    nombre: 'Itztlacoliuhqui',
    pronunciacion: 'its-tla-ko-LIU-ki',
    epitetos: 'Cuchillo Curvo de Obsidiana',
    dominio: 'Helada, rigor, justicia severa y maíz maduro',
    resumen: 'Deidad con ojos vendados y gorro curvo dentado; patrono de 1 Cuetzpalin.',
    narrativa:
      'Con pintura facial vertical en blanco y negro y gorro puntiagudo curvo, Itztlacoliuhqui vincula el frío de la helada con la corrección moral y el carácter templado de la duodécima trecena.',
    imagen: '/art/teteo/itztlacoliuhqui.webp',
    fuente: 'Códice Borgia; Boone, Tables 2 y 6',
  },
  huitzilopochtli: {
    id: 'huitzilopochtli',
    nombre: 'Huitzilopochtli',
    pronunciacion: 'uit-si-lo-POCH-tli',
    epitetos: 'Colibrí del Sur · Ce Tecpatl',
    dominio: 'Sol guerrero, voluntad y cohesión mexica',
    resumen: 'Numen solar tutelar de Tenochtitlan asociado al nombre ritual 1 Tecpatl.',
    narrativa:
      'Distinguido por sus franjas faciales azules y amarillas, yelmo de colibrí y el xiuhcoatl (serpiente de fuego), Huitzilopochtli simboliza la determinación del sol joven y aparece vinculado al signo 1 Tecpatl en la tradición mexica.',
    imagen: '/art/teteo/huitzilopochtli.webp',
    fuente: 'Sahagún, lib. I y III; fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  chicomecoatl: {
    id: 'chicomecoatl',
    nombre: 'Chicomecóatl',
    pronunciacion: 'chi-ko-me-KO-atl',
    epitetos: 'Siete Serpiente',
    dominio: 'Maíz maduro, semillas y mantenimientos',
    resumen: 'Deidad del maíz y los alimentos cuyo nombre ritual es 7 Serpiente.',
    narrativa:
      'Reconocible por su pintura facial roja y el gran tocado rectangular de papel (amacalco) flanqueado por mazorcas, Chicomecóatl asegura la continuidad de las cosechas y encarna el nombre calendárico del maíz maduro.',
    imagen: '/art/teteo/chicomecoatl.webp',
    fuente: 'Boone, Table 2; fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  macuilxochitl: {
    id: 'macuilxochitl',
    nombre: 'Macuilxóchitl',
    pronunciacion: 'ma-kuil-SHO-chitl',
    epitetos: 'Cinco Flor · Cabeza de los Ahuiateteo',
    dominio: 'Música, danza, juego ritual y placer con límite',
    resumen: 'Principal figura de los cinco Macuiltonaleque (numeral 5 en signos del Sur).',
    narrativa:
      'Identificado por la característica mano blanca pintada en torno a la boca y cinco flores en el tocado, Macuilxóchitl preside el arte festivo, el patolli y la sensualidad, advirtiendo siempre sobre las consecuencias del exceso.',
    imagen: '/art/teteo/macuilxochitl.webp',
    fuente: 'Códice Magliabechiano; Boone, Table 2; fuentes/Nombres_Rituales_y_Deidades_en_el_Tonalpohualli.md',
  },
  cihuateteo: {
    id: 'cihuateteo',
    nombre: 'Cihuateteo',
    pronunciacion: 'si-ua-te-TE-o',
    epitetos: 'Cihuapipiltin · Mocihuaquetzque',
    dominio: 'Occidente (Cihuatlampa), parto y descenso en las cinco trecenas del Oeste',
    resumen: 'Mujeres divinizadas que murieron en su primer parto y escoltan al Sol poniente.',
    narrativa:
      'Equiparadas a guerreras caídas en combate, las Cihuateteo relevan a los guerreros en el cenit para acompañar al Sol hasta el ocaso en Cihuatlampa. Según las crónicas, descendían a las encrucijadas cada 52 días en el primer día de las cinco trecenas del Oeste (1 Mazatl, 1 Quiahuitl, 1 Ozomahtli, 1 Calli y 1 Cuauhtli).',
    imagen: '/art/teteo/cihuateteo.webp',
    fuente: 'Códice Florentino, lib. IV y VI; fuentes/Cihuateteo_Guerreras_Divinas_y_Sombras_del_Occidente_Nahua.md',
  },
};
