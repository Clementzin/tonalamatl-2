import type { RumboEntry, RumboId } from '../engine/types';

export const RUMBOS: Record<RumboId, RumboEntry> = {
  este: {
    id: 'este',
    nombre: 'Tlahuiztlampa',
    nombresAlternos: 'Tonatiuh iquizayampa · Tlapallan',
    direccion: 'Este · Oriente',
    pronunciacion: 'tla-uis-TLAM-pa',
    colorTradicional: 'Rojo cochinilla',
    colorCss: '#9E2A2B',
    colorSoftCss: 'rgba(158, 42, 43, 0.09)',
    signoEmblema: 'Acatl (Caña)',
    resumen: 'Región de la luz naciente, el renacimiento solar y la fuerza creadora.',
    narrativa:
      'El Oriente es la puerta cósmica por donde emerge el Sol cada mañana tras atravesar las aguas nocturnas. Conocido como Tlapallan —tierra del color rojo y la luz—, alberga la morada luminosa de los guerreros y comerciantes (pochteca) caídos, quienes escoltan al astro rey desde el alba hasta el cenit. En la rueda del tonalpohualli, el bloque de cinco trecenas del Este (1 Cipactli, 1 Acatl, 1 Coatl, 1 Ollin y 1 Atl) se asocia con inicios vigorosos, liderazgo y crecimiento material.',
    influenciaTrecenas:
      'Trecenas orientadas al impulso solar, la génesis y la renovación cíclica.',
    fuente: 'Códice Fejérváry-Mayer, lám. 1; Sahagún, Historia General; fuentes/Los_Cuatro_Rumbos_del_Cosmos_Mesoamericano.md',
  },
  norte: {
    id: 'norte',
    nombre: 'Mictlampa',
    nombresAlternos: 'Teotlalpan',
    direccion: 'Norte · Septentrión',
    pronunciacion: 'mic-TLAM-pa',
    colorTradicional: 'Negro obsidiana',
    colorCss: '#2B2D30',
    colorSoftCss: 'rgba(43, 45, 48, 0.09)',
    signoEmblema: 'Tecpatl (Pedernal)',
    resumen: 'Región del frío, la quietud, el rigor del pedernal y el reposo ancestral.',
    narrativa:
      'A la derecha del camino solar se extiende Mictlampa, el rumbo asociado al color negro, al frío y al filo del pedernal (tecpatl). Es la vía hacia los nueve estratos del Mictlán, pero también se llamaba Teotlalpan —tierra de los dioses—, pues en la cosmología nahua la disolución de la materia prepara el retorno de la vida. Sus cinco trecenas (1 Ocelotl, 1 Miquiztli, 1 Tecpatl, 1 Itzcuintli y 1 Ehecatl) se caracterizan por el recogimiento, la disciplina y la sobriedad.',
    influenciaTrecenas:
      'Trecenas asociadas al silencio, la introspección y la prueba rigurosa.',
    fuente: 'Códice Borgia, lám. 27; Sahagún; fuentes/Los_Cuatro_Rumbos_del_Cosmos_Mesoamericano.md',
  },
  oeste: {
    id: 'oeste',
    nombre: 'Cihuatlampa',
    nombresAlternos: 'Tonatiuh icalaquian',
    direccion: 'Oeste · Poniente',
    pronunciacion: 'si-ua-TLAM-pa',
    colorTradicional: 'Blanco hueso · Índigo ritual',
    colorCss: '#3D405B',
    colorSoftCss: 'rgba(61, 64, 91, 0.09)',
    signoEmblema: 'Calli (Casa)',
    resumen: 'Rumbo del ocaso solar y morada de las Cihuateteo, mujeres divinas.',
    narrativa:
      'Frente al amanecer se abre Cihuatlampa, el "rumbo de las mujeres", vinculado al color blanco, al signo Calli y al descenso vespertino del Sol. En este cuadrante habitan las Cihuateteo o mocihuaquetzque —mujeres que murieron en su primer parto y fueron equiparadas a guerreras—; ellas relevan a los varones en el cenit para escoltar al Sol hasta el ocaso. En sus cinco trecenas (1 Mazatl, 1 Quiahuitl, 1 Ozomahtli, 1 Calli y 1 Cuauhtli) se concentra la memoria del resguardo, la madurez y los descensos rituales en sus primeros días.',
    influenciaTrecenas:
      'Trecenas ligadas al recogimiento, la protección del hogar y el ciclo de las Cihuateteo.',
    fuente: 'Códice Florentino, lib. IV y VI; Códice Borgia; fuentes/Los_Cuatro_Rumbos_del_Cosmos_Mesoamericano.md',
  },
  sur: {
    id: 'sur',
    nombre: 'Huitztlampa',
    nombresAlternos: 'Amilpampa',
    direccion: 'Sur · Mediodía',
    pronunciacion: 'uits-TLAM-pa',
    colorTradicional: 'Verde jade · Azul-turquesa',
    colorCss: '#1F6F5B',
    colorSoftCss: 'rgba(31, 111, 91, 0.09)',
    signoEmblema: 'Tochtli (Conejo)',
    resumen: 'Región de exuberancia agrícola, humedad fértil e ímpetu inestable.',
    narrativa:
      'A la izquierda del astro rey se sitúa Huitztlampa ("lugar de las espinas") y Amilpampa ("lugar de regadío"), asociado al verdor húmedo del Tlalocan y al ardor solar del mediodía. Su signo emblema es el Conejo (Tochtli), figura de fertilidad copiosa pero también de suerte cambiante —"nadie sabe por dónde salta"—. Sus cinco trecenas (1 Xochitl, 1 Malinalli, 1 Cuetzpalin, 1 Cozcacuauhtli y 1 Tochtli) reúnen abundancia, talento artístico y la advertencia tradicional frente al desborde y el exceso.',
    influenciaTrecenas:
      'Trecenas de vitalidad fértil, arte y exuberancia que exigen mesura.',
    fuente: 'Códice Fejérváry-Mayer, lám. 1; Códice Borgia; fuentes/Los_Cuatro_Rumbos_del_Cosmos_Mesoamericano.md',
  },
};

export const RUMBOS_ORDEN: RumboId[] = ['este', 'norte', 'oeste', 'sur'];
