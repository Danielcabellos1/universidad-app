// Cada fuente cubre la regla, el esquema y las soluciones de la ficha.
// Las tres primeras preguntas son de práctica. La cuarta se reserva para el examen.
(function (root) {
function ampliar(U) {
  const sources = {
    empleo: ['Ley 3/2023 de Empleo', 'https://www.boe.es/buscar/act.php?id=BOE-A-2023-5365'],
    et: ['Estatuto de los Trabajadores', 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11430'],
    ss: ['Ley General de la Seguridad Social', 'https://www.boe.es/buscar/pdf/2015/BOE-A-2015-11724-consolidado.pdf#page=86'],
    prl: ['Ley de Prevención de Riesgos Laborales', 'https://www.boe.es/buscar/act.php?id=BOE-A-1995-24292'],
    equipo: ['Tannenbaum y Cerasoli (2013)', 'https://pubmed.ncbi.nlm.nih.gov/23516804/'],
    coste: ['EducaMadrid · Marta G. (2023)', 'https://mediateca.educa.madrid.org/video/ldzv536hew75cfec']
  };

  const fol = { id: 'fol', n: 'Oposición FOL', h: 3, subs: [],
    fin: 'Defiende un dossier laboral de una escuela de porteros. Usa datos inventados y justifica tus decisiones.',
    ext: { ...U.FOL, d: 'Material externo anterior. Las lecciones de esta página se estudian aquí.' } };
  U.K.push(fol);
  U.SRC.temario = { t:'Temario de Formación y Orientación Laboral', w:'BOE, 13 de febrero de 1996', k:'Páginas 11 a 13',
    u:'https://www.boe.es/boe/dias/1996/02/13/pdfs/C00001-00096.pdf#page=11' };

  // Se conservan las claves de los temas anteriores y los apuntes guardados.
  let course = fol;
  function add(id, block, topic, title, source, article, before, rule, diagram, example, why, task, ...items) {
    const [name, url] = sources[source];
    const key = course.id + '_' + id;
    const refs = [key];
    U.SRC[key] = {t:name, w:article, k:course === fol && !['equipo','coste'].includes(source) ? 'BOE' : 'Referencia', u:url};
    const questions = items.map(s => {
      const [q, correct, b, c, e] = s.split('|');
      return {q, o:[correct,b,c], a:0, e, refs};
    });
    let sub = course.subs.find(s => s.n === block);
    if (!sub) { sub = {n:block, t:[]}; course.subs.push(sub); }
    sub.t.push('@' + key);
    U.L[key] = {c:course.id, t:title, min:8, pre:{q:before, open:true}, n:[[rule,refs]],
      topic, diagram:diagram.split('|'), ex:example, why,
      pra:{x:task,m:6}, alt:questions[0].e, q:questions.slice(0,3), exam:questions[3]};
  }

  add('perfil','Orientación y equipos',8,'Del diagnóstico al plan de empleo','empleo','Art. 56.1 a–d',
    'Dos personas con el mismo título quieren entrenar porteros. ¿Les propondrías el mismo camino?',
    'El servicio público de empleo analiza la situación de cada persona. Valora competencias, experiencia y circunstancias personales. Con ella diseña un itinerario que incluye formación y alternativas de empleo o emprendimiento. Ambos firman el acuerdo de actividad. La tutoría permite revisar el plan.',
    'Punto de partida|Perfil individual|Plan acordado|Seguimiento',
    'Eva sabe entrenar, pero necesita aprender a editar vídeo para el puesto que busca. Solo tiene libres las mañanas. El orientador y Eva eligen un curso compatible y señalan dos tipos de vacantes donde usarlo. Después revisarán sus candidaturas.',
    '¿Por qué sería insuficiente elegir el curso solo por la titulación de Eva?',
    'Redacta una ficha de orientación para un aspirante a tu escuela. Incluye una destreza, una barrera, una formación y dos salidas posibles.',
    '¿Qué precede a la elaboración del perfil?|Diagnosticar la situación de partida|Firmar un contrato laboral|Elegir un curso estándar|Primero averigua qué sabe hacer la persona y qué necesita. El curso llega después.',
    '¿Quién interviene en el diseño del itinerario?|El servicio con la persona usuaria|Solo la empresa de destino|Solo el centro que imparte el curso|La persona participa en el diseño. El acuerdo de actividad se firma con el servicio público.',
    'El horario familiar cambia. ¿Qué permite ajustar el plan?|El seguimiento individual|El acuerdo firmado al inicio|Una nueva inscripción como demandante|La tutoría revisa las acciones y el itinerario debe tener en cuenta la conciliación.',
    'Un plan solo enumera cursos. ¿Qué componente mínimo falta entre estas opciones?|Alternativas de empleo o emprendimiento|Una oferta con contrato garantizado|El salario exacto del primer puesto|El plan debe identificar salidas acordes con el perfil y las necesidades productivas.');

  add('equipo','Orientación y equipos',18,'Revisar el trabajo de un equipo','equipo','Metaanálisis, 46 muestras',
    'El grupo llegó tarde al calentamiento. ¿Qué preguntarías al acabar la sesión?',
    'Una revisión tras la actividad combina reflexión, conversación y objetivos. El metaanálisis encontró mejoras medias de rendimiento. Conviene alinear la revisión con quién hizo la tarea, qué quería lograr y cómo se medirá el cambio. La mejora de un grupo concreto es incierta.',
    'Objetivo común|Resultado observado|Cambio acordado|Nueva medición',
    'Los entrenadores querían montar tres estaciones en seis minutos. Tardaron nueve. Al revisar el retraso vieron que dos personas buscaron el mismo material. Repartieron funciones y decidieron cronometrar el siguiente montaje.',
    '¿Por qué contar los goles del partido no comprobaría el cambio en el montaje?',
    'Prepara tres preguntas para una reunión tras el entrenamiento. Añade una señal observable de mejora para la próxima sesión.',
    '¿Qué cierra una revisión orientada a aprender?|Una meta para el próximo intento|La nota media del equipo|Un resumen sin propuestas|Recuerda la secuencia. Se comenta lo observado y se decide qué hacer después.',
    'Se revisa la coordinación de un grupo. ¿Qué dato encaja mejor?|Tiempo conjunto de montaje|Goles encajados en el partido|Satisfacción del público|La medida debe referirse al trabajo del equipo que se quiere cambiar.',
    '¿Qué permite afirmar una mejora media en varios estudios?|Hubo beneficio en promedio|Todos mejoraron lo mismo|La mejora individual está garantizada|Una media resume resultados diversos. No predice cada sesión.',
    'Se quiere reducir el tiempo de transición entre ejercicios. ¿Qué compararías tras cambiar el reparto de funciones?|Duración de las transiciones antes y después|Goles marcados en la sesión|Opinión del entrenador principal|La medida ha de corresponder al objetivo revisado.');

  add('relacion','Contratación',21,'Reconocer una relación laboral','et','Arts. 1.1 y 8.1',
    'Un monitor cobra por clase. ¿Qué más necesitas saber para encuadrar su trabajo?',
    'Busca trabajo voluntario y remunerado por cuenta ajena. Comprueba quién organiza y dirige la actividad. El artículo 8.1 del Estatuto de los Trabajadores presume que hay contrato si una persona presta un servicio por cuenta de otra, bajo su organización y dirección, a cambio de remuneración.',
    'Servicio voluntario|Retribución|Por cuenta ajena|Dirección de otro',
    'Una escuela vende las plazas, fija grupos y dirige las sesiones. Leo acepta impartirlas para ella a cambio de dinero. El conjunto de datos apunta a una relación laboral. Si solo supiéramos cuánto cobra Leo, faltaría estudiar cómo trabaja.',
    '¿Por qué el precio por sesión deja abierta la cuestión de quién dirige la actividad?',
    'Redacta una entrevista de cuatro preguntas para analizar el trabajo de un entrenador. Relaciona cada pregunta con un requisito legal.',
    '¿Qué hecho apunta a la dirección de otra persona?|La escuela decide cómo se trabaja|El monitor ha estudiado deporte|El monitor cobra por clase|Busca quién organiza el servicio y dicta las instrucciones.',
    'Solo consta un pago. ¿Qué queda por investigar?|Por cuenta de quién se trabaja y quién dirige|Si el pago es mensual o por clase|Si el monitor tiene título oficial|También hay servicios pagados cuya organización aún desconoces. Analiza el resto de requisitos.',
    'Si se cumplen los hechos del artículo 8.1 del Estatuto de los Trabajadores, ¿qué se presume?|La existencia de contrato laboral|La jornada completa|El carácter temporal del contrato|La presunción responde a si existe el vínculo. Su duración es otra cuestión.',
    'Un centro vende las clases, dirige el trabajo y paga al monitor que acepta trabajar por cuenta del centro. ¿Qué encaja con estos hechos?|La presunción de relación laboral|Un arrendamiento de servicios civil|Un trabajo amistoso o de buena vecindad|Hay dirección, trabajo por cuenta ajena y pago por un servicio aceptado voluntariamente.');

  add('minimos','Contratación',24,'Detectar una cláusula perjudicial','et','Art. 3.1 a–c',
    'Si firmas un contrato que reduce un mínimo del convenio aplicable, ¿qué valor tiene la firma?',
    'La ley, el convenio colectivo aplicable y el contrato regulan las condiciones de trabajo. El pacto individual debe ser lícito. No puede imponer al trabajador condiciones peores o contrarias a las normas legales o al convenio aplicable.',
    'Identifica la norma|Localiza el mínimo|Compara el pacto|Detecta la rebaja',
    'Un convenio ficticio fija un complemento mínimo de 80 € al mes para el puesto. El contrato ofrece 65 € en idénticas condiciones. Compara el mismo concepto y periodo. Faltan 15 € para alcanzar ese mínimo. La firma no corrige la rebaja.',
    '¿Por qué necesitas conocer el ámbito del convenio antes de comparar importes?',
    'Crea una tabla de dos cláusulas de una escuela ficticia. Indica el mínimo aplicable, el pacto individual y el motivo de tu decisión.',
    '¿Qué convenio usas para contrastar el pacto?|El aplicable a esa relación|El más favorable de cualquier sector|El más reciente de otro sector|Comprueba primero si el convenio regula ese puesto y esa empresa.',
    '¿Qué efecto tiene firmar una rebaja de un mínimo obligatorio?|La firma no permite esa rebaja|La firma la hace válida|Vale si la propone el trabajador|La voluntad individual tiene límites aunque ambas partes firmen.',
    'El mínimo aislado es 95 € y se pactan 90 €. ¿Qué falta para alcanzarlo?|5 €|90 €|Nada|Resta el importe pactado al mínimo de ese mismo concepto.',
    'Una cláusula individual contradice en perjuicio del trabajador una regla legal obligatoria. ¿Qué criterio aplicas?|El pacto debe respetar la regla|Prevalece el contrato por ser más específico|Vale si se firma ante testigos|El contrato no permite empeorar la regla obligatoria en perjuicio de quien trabaja.');

  add('parcial','Contratación',26,'Documentar la jornada parcial','et','Arts. 8.2 y 12.4 a',
    'Un papel dice solo «media jornada». ¿Qué datos pedirías para comprobar el horario?',
    'El contrato a tiempo parcial se formaliza por escrito. Debe indicar las horas ordinarias contratadas al día, semana, mes o año y su distribución según el convenio. Si faltan estas exigencias, se presume jornada completa. Se admite prueba en contrario que acredite la parcialidad.',
    'Contrato escrito|Horas y reparto|Si faltan datos|Presunción rebatible',
    'Un club escribe «12 horas semanales» y omite cómo se reparten. La cifra cubre la cantidad, pero falta la distribución. Para analizar la jornada real, revisa si existe prueba suficiente del trabajo parcial.',
    '¿Por qué una cifra semanal no explica cómo se reparte el trabajo?',
    'Redacta la cláusula de horas de un monitor a tiempo parcial. Distingue cantidad, periodo y reparto. Deja marcada la comprobación del convenio.',
    '¿Qué debe acompañar al número de horas ordinarias?|La forma de distribuirlas|El salario por hora|La duración del contrato|Una cantidad no dice cuándo se trabaja. El reparto completa la información.',
    'Falta la forma exigida. ¿Qué jornada se presume según el art. 12.4 a del Estatuto de los Trabajadores?|Completa|Media jornada|La mitad de la completa|La norma parte de la jornada completa cuando no se cumplen esos requisitos.',
    '¿Qué podría desvirtuar esa presunción?|Prueba suficiente de la jornada parcial|Que el trabajador no reclame|La mera preferencia de la empresa|Una presunción rebatible permite acreditar los hechos contrarios.',
    'El contrato detalla el reparto, pero omite el número de horas ordinarias. ¿Está completa la información exigida?|Falta la cantidad de horas|Basta identificar los días|Solo importa la retribución|La distribución y la cantidad son dos exigencias distintas.');

  add('causa','Contratación',26,'Justificar la duración temporal','et','Art. 15.1–2 y art. 16.1',
    'Un club quiere contratar a alguien «hasta junio». ¿Qué dato falta para justificar esa duración?',
    'La regla de partida es el contrato indefinido. El artículo 15 del Estatuto de los Trabajadores contempla circunstancias de la producción o sustitución. Hay que precisar la causa, los hechos y su conexión con el plazo. Un aumento ocasional e imprevisible puede crear un desajuste temporal si queda fuera del artículo 16.1 del mismo Estatuto.',
    'Hecho concreto|Necesidad temporal|Causa admitida|Plazo justificado',
    'El cierre inesperado de otra pista desvía alumnos durante dos semanas. El club documenta las nuevas reservas y la falta puntual de personal. La reapertura prevista explica las dos semanas. Aún debe comprobar que la necesidad no sea de temporada.',
    '¿Por qué la fecha de reapertura ayuda más que la expresión «mucho trabajo»?',
    'Escribe tres líneas para justificar un refuerzo ficticio. Separa el hecho, la falta de personal y la duración. Cambia el caso para que se repita cada verano.',
    '¿Qué duración se presume de partida?|Indefinida|Un trimestre|Solo la temporada|El límite temporal necesita una causa legal que se pueda explicar.',
    '¿Qué falta si solo pone «refuerzo hasta junio»?|Hechos concretos y su relación con el plazo|Una fecha de cierre|La firma del trabajador|Poner fin en el calendario no explica por qué la necesidad termina ese día.',
    '¿Qué supuesto exige estudiar el artículo 16.1 del Estatuto de los Trabajadores antes de atribuirlo a un pico imprevisible?|Una actividad estacional recurrente|Una baja con reserva de puesto|Un cierre imprevisto de otra pista|La repetición de temporada es una pista para examinar el fijo discontinuo.',
    'Un cierre imprevisto causa un exceso puntual de demanda. ¿Qué dato justifica mejor el plazo del refuerzo?|Cuándo se reabrirá y cesará el exceso|Los alumnos del año pasado|El presupuesto anual del club|Relaciona la duración de la necesidad con un hecho comprobable.');

  add('sustitucion','Contratación',26,'Planificar el relevo de una persona','et','Art. 15.3, primer párrafo',
    'Una entrenadora conservará su puesto durante una ausencia. ¿Puede empezar antes quien la sustituye?',
    'Para cubrir esta ausencia hay que identificar a la persona sustituida e indicar la causa. Si hace falta un relevo previo, pueden coincidir el tiempo imprescindible para garantizar el desempeño del puesto. El máximo de coincidencia previa es de 15 días.',
    'Puesto reservado|Nombre y causa|Relevo necesario|Hasta 15 días antes',
    'Rocío estará ausente con reserva de puesto. Se necesitan cuatro días para pasar los grupos a su relevo. Se documentan su nombre y el motivo. El solapamiento justificado es de cuatro días. Agotar los quince carece de justificación en este caso.',
    '¿Por qué el límite de quince días no fija la duración total de la sustitución?',
    'Prepara el calendario de un relevo. Señala la ausencia, las tareas imprescindibles de traspaso y el tiempo que justifica cada una.',
    '¿Qué exige el contrato para esta ausencia con reserva?|Nombre de la persona sustituida y causa|Solo el departamento|Solo el horario|Identifica la ausencia concreta que origina la cobertura.',
    'El traspaso exige dos días. ¿Cuánto solapamiento previo justifican esos hechos?|Dos días|Quince días automáticos|Un mes|Primero calcula el tiempo imprescindible. Luego contrástalo con el máximo.',
    '¿A qué se refiere el máximo de 15 días aquí?|A la coincidencia previa|A toda la ausencia|A la jornada semanal|Dibuja dos tramos. El límite afecta al tramo en que todavía trabajan ambas personas.',
    'Quieren coincidir 18 días antes de una ausencia con reserva. ¿Qué falla?|Superan el máximo previo de 15 días|Toda coincidencia está prohibida|El máximo es de 30 días|Aunque haya tareas de relevo, la coincidencia previa tiene un tope legal.');

  add('temporada','Contratación',26,'Organizar el llamamiento de temporada','et','Art. 16.1–3',
    'Si una escuela abre el campus cada verano, ¿cómo dejarías constancia de la vuelta al trabajo?',
    'El fijo discontinuo es indefinido y cubre, entre otros casos, el trabajo estacional. Se formaliza por escrito. El convenio o, en su defecto, el acuerdo de empresa fija criterios objetivos y formales de llamamiento. El aviso debe poder acreditarse e indicar las condiciones precisas con antelación adecuada.',
    'Trabajo estacional|Vínculo indefinido|Criterios de llamada|Aviso acreditable',
    'Una escuela organiza el mismo campus cada verano. Revisa los criterios del convenio, concreta la incorporación del monitor y conserva constancia del aviso. Un mensaje sin fechas que solo dice «ya veremos» deja sin precisar la vuelta.',
    '¿Por qué importa separar el contrato del aviso de incorporación?',
    'Redacta un llamamiento ficticio con fecha, hora, lugar y condiciones. Anota cómo comprobarías la recepción y el criterio de orden.',
    '¿Qué duración tiene el vínculo fijo discontinuo?|Indefinida|Solo la primera campaña|Quince días|El trabajo tiene periodos de actividad. El vínculo puede continuar entre ellos.',
    'Si el convenio no fija criterios, ¿qué instrumento señala el art. 16.3 del Estatuto de los Trabajadores?|Acuerdo de empresa|La decisión del empresario|El contrato de cada persona|La norma sitúa el acuerdo de empresa en defecto del convenio.',
    '¿Qué debe permitir el medio de aviso?|Dejar constancia de la notificación|Que lo elija cada trabajador|Prescindir de la antelación|Necesitas poder acreditar que se notificó debidamente la incorporación.',
    'Se avisa con tiempo y consta la entrega, pero el texto dice solo «pronto». ¿Qué falta?|Condiciones precisas de incorporación|La firma del trabajador en el aviso|Una nueva causa de temporalidad|Probar la entrega cubre el medio. Aún hay que concretar cómo será la vuelta.');

  add('descanso','Condiciones de trabajo',28,'Distinguir dos tipos de descanso','et','Art. 34.3–4',
    'Una persona adulta termina a las 22 h y vuelve a las 9 h. ¿Compensa una pausa larga durante el turno?',
    'En el régimen general, entre dos jornadas deben pasar al menos 12 horas. Para adultos, si la jornada continuada supera seis horas, la pausa interna mínima es de 15 minutos. Cuenta como trabajo efectivo cuando así lo establece el convenio o el contrato.',
    'Fin del turno|12 h entre jornadas|Nuevo turno|Pausa si supera 6 h',
    'De las 22 h a medianoche pasan dos horas. Hasta las 9 h pasan nueve más. Son once. Falta una hora de descanso entre jornadas. La pausa dentro del turno se calcula por separado.',
    '¿Por qué importa distinguir «seis horas» de «más de seis horas»?',
    'Cuadra dos turnos consecutivos de un entrenador adulto. Indica el descanso entre ambos y las pausas internas con la regla general.',
    'En el régimen general, ¿cuándo puede volver quien acaba a las 21 h?|A las 9 h del día siguiente|A las 8 h del día siguiente|A las 7 h del día siguiente|Suma tres horas hasta medianoche y otras nueve para completar doce.',
    'Un adulto trabaja siete horas continuadas. ¿Qué pausa mínima establece esta regla?|15 minutos|10 minutos|Ninguna|Las siete horas cruzan el umbral de seis. Hay que prever un cuarto de hora como mínimo.',
    '¿Cuándo computa la pausa como trabajo efectivo según el art. 34.4 del Estatuto de los Trabajadores?|Cuando lo fija convenio o contrato|Siempre, por ley|Nunca cuenta como trabajo|Distingue el derecho a descansar de cómo se computa el tiempo.',
    'Un adulto trabaja exactamente seis horas continuadas. Sin mejoras pactadas, ¿se activa la pausa general por duración del art. 34.4 del Estatuto de los Trabajadores?|No se supera el umbral|Sí, al alcanzar seis|Sí, al alcanzar cinco|El artículo exige exceder las seis horas en este supuesto.');

  add('salario','Condiciones de trabajo',30,'Separar salario y reembolso','et','Art. 26.1–2',
    'El club te abona una clase y devuelve el billete de tren de un viaje de trabajo. ¿Todo es salario?',
    'El salario remunera en dinero o en especie los servicios por cuenta ajena y los descansos que cuentan como trabajo. Un suplido devuelve un gasto causado por la actividad laboral. Ese reintegro queda fuera del salario.',
    'Identifica el pago|¿Remunera trabajo?|¿Devuelve un gasto?|Clasifica y suma',
    'Una monitora cobra 900 € por las clases y recupera 60 € que adelantó para material del centro. Recibe 960 €. Solo 900 € remuneran el trabajo. Aquí dejamos aparte impuestos y cotizaciones.',
    '¿Por qué mirar solo el total ingresado impide saber cuánto se paga por trabajar?',
    'Prepara un recibo ficticio con dos conceptos salariales y un gasto devuelto. Calcula el subtotal salarial y explica la diferencia.',
    '¿Qué dato permite clasificar un pago?|Su finalidad real|El importe|El nombre del concepto en el recibo|Busca qué se está pagando. Un mismo ingreso puede incluir conceptos distintos.',
    'Se devuelven exactamente 35 € adelantados en material de la empresa. ¿Qué son?|Un suplido|Salario base|Una paga extra|La persona recupera un gasto de trabajo que había anticipado.',
    '¿Puede existir salario en especie?|Sí, si remunera el trabajo|Solo si devuelve un gasto|Nunca|El pago que retribuye servicios puede ser también en especie.',
    'Se abonan 740 € por impartir clases y 16 € por material adelantado para el club. ¿Cuánto es salario?|740 €|756 €|724 €|El reembolso se separa. Los 740 € ya son la remuneración de las clases.');

  add('extras','Condiciones de trabajo',29,'Comprobar el prorrateo de pagas','et','Art. 31',
    'Si cobras en doce mensualidades, ¿cómo comprobarías si incluyen las pagas extra?',
    'El Estatuto reconoce dos gratificaciones extraordinarias al año. El convenio fija su cuantía y puede acordar repartirlas en doce mensualidades. En un año completo con importes constantes, suma las extras y divide entre doce para comprobar el reparto.',
    'Suma las extras|Divide entre 12|Añade al mes|Comprueba el anual',
    'Un convenio inventado prevé dos extras de 900 € y permite prorratear. Son 1.800 € anuales. Al dividir entre doce salen 150 € al mes. Con una base mensual de 1.000 €, el total anual de esos conceptos suma 13.800 €.',
    '¿Por qué no puedes suponer que cada extra coincide con el salario de un mes?',
    'Compara el bruto anual de una oferta de 12 pagos con otra de 14. Especifica el importe de cada extra y el supuesto de convenio utilizado.',
    '¿Dónde buscas la cuantía de las extras?|En el convenio colectivo|En el Estatuto de los Trabajadores|En el contrato, siempre|El número de pagas no fija el importe. Consulta el convenio.',
    'Dos extras de 720 € cada una se reparten en doce meses. ¿Cuánto se añade al mes?|120 €|60 €|144 €|La bolsa anual suma 1.440 €. Divide esa bolsa entre doce meses.',
    '¿Qué instrumento puede acordar el prorrateo según el art. 31 del Estatuto de los Trabajadores?|El convenio colectivo|La decisión unilateral del director|El contrato individual|Comprueba la regla colectiva antes de calcular el reparto.',
    'Cada mensualidad de 1.300 € ya incluye el prorrateo. Sin otros conceptos, ¿cuánto se cobra en un año completo?|15.600 €|18.200 €|13.000 €|Multiplica por doce. Volver a sumar dos extras duplicaría su importe.');

  add('representacion','Condiciones de trabajo',31,'Elegir la representación del centro','et','Arts. 62.1 y 63.1',
    'En un único centro, ¿qué cambia al pasar de 49 a 50 personas en el censo?',
    'Para un único centro, de 11 a 30 corresponde un delegado de personal. De 31 a 49 corresponden tres. Entre 6 y 10 puede haber uno si lo decide la mayoría. Con 50 o más corresponde comité de empresa. Partimos de un censo ya calculado.',
    '6–10 por mayoría|11–30 un delegado|31–49 tres|50 o más comité',
    'La escuela tiene un solo centro con 30 personas computables. Corresponde un delegado. Si el censo pasa a 31, el tramo cambia y corresponden tres. Con 50 cambia el tipo de órgano.',
    '¿Por qué no aplicarías el mismo cálculo a varios centros sin revisar antes las reglas específicas?',
    'Prepara una tabla para censos de 8, 30, 31 y 50 personas en un solo centro. Señala dónde hay que comprobar una decisión por mayoría.',
    '¿Qué necesita un centro de ocho para contar con delegado?|Decisión mayoritaria de la plantilla|Autorización de la autoridad laboral|Llegar siempre a once|Entre seis y diez la mayoría puede decidir contar con un delegado.',
    '¿Cuántos delegados corresponden con un censo de 30?|Uno|Tres|Cinco|El primer tramo incluye treinta. El siguiente comienza en treinta y uno.',
    '¿Qué figura corresponde al alcanzar 50 en un único centro?|Comité de empresa|Tres delegados de personal|Un delegado de personal|Cincuenta pertenece al tramo del órgano colegiado.',
    'En un centro único con censo de 47, ¿qué representación unitaria corresponde?|Tres delegados de personal|Un delegado de personal|Comité de empresa|El censo cae dentro del tramo de 31 a 49.');

  add('umbral','Empresa',53,'Calcular plazas para cubrir costes','coste','Umbral de rentabilidad · explicación y fórmula',
    'Si cada plaza se vende a 25 €, ¿basta dividir el alquiler por 25 para saber cuántas vender?',
    'En un modelo con precio y coste variable unitario constantes, resta al precio lo que cuesta atender una plaza más. Si el margen es positivo, divide los costes fijos entre ese margen. En el punto de equilibrio, ingresos y costes se igualan.',
    'Precio − variable|Margen por plaza|Fijos ÷ margen|Plazas de equilibrio',
    'El campus cuesta 410 € fijos. Cada plaza aporta 25 − 5 = 20 €. El umbral es 20,5 plazas. Con 20 faltan 10 €. Con 21 sobran 10 €. Si solo caben 20, el plan no cubre los costes con esos precios.',
    '¿Por qué vender más plazas no cubre costes fijos positivos si el margen por plaza es cero?',
    'Diseña un campus con aforo limitado. Calcula el umbral y comprueba el resultado con una plaza menos. Repite con un alquiler mayor.',
    'Precio de 30 € y gasto variable de 8 €. ¿Cuánto aporta una plaza a cubrir los fijos?|22 €|30 €|38 €|Cada nueva inscripción también genera gasto. Resta ocho a treinta.',
    'Fijos de 300 € y margen de 20 €. ¿Dónde se igualan ingresos y costes?|15 plazas|20 plazas|6 plazas|Busca cuántas aportaciones de veinte suman trescientos.',
    'El cálculo da 12,2 plazas. ¿Qué mínimo de plazas enteras cubre los costes con margen positivo?|13|12|11|Con doce aún quedan costes sin cubrir. Hay que subir a la siguiente unidad.',
    'Hay 16 plazas, precio de 24 €, variable de 4 € y fijos de 350 €. ¿Qué ocurre si se llena?|Faltan 30 €|Sobran 34 €|Se alcanza el equilibrio|Las plazas aportan 16 × 20 = 320 €. Faltan 30 € para cubrir los fijos.');

  add('accidente','Salud laboral',59,'Razonar la presunción de accidente','ss','Art. 156.1, 2 a y 3',
    'Si una persona se lesiona en el centro durante su jornada, ¿qué presume la ley?',
    'Para el trabajo por cuenta ajena se estudia el vínculo de la lesión con el trabajo. Si sucede en tiempo y lugar de trabajo, se presume accidente laboral salvo prueba en contrario. La ley también incluye los accidentes al ir o volver del trabajo. Son vías distintas de análisis.',
    'Identifica la lesión|Comprueba tiempo|Comprueba lugar|Admite prueba contraria',
    'Una entrenadora se lesiona al colocar conos en la pista durante su turno. Concurren tiempo y lugar. Parte de la presunción y comprueba si hay datos que la desvirtúen. Si ocurre durante el trayecto, analiza ese supuesto por separado.',
    '¿Por qué quedar fuera de la presunción no basta para descartar el origen laboral?',
    'Redacta dos supuestos sobre una entrenadora por cuenta ajena. Uno ocurre en el campo y otro en el trayecto directo a trabajar. Indica qué hechos comprobarías.',
    '¿Qué combinación activa la presunción del art. 156.3 de la Ley General de la Seguridad Social?|Tiempo y lugar de trabajo|Solo el lugar de trabajo|Solo el tiempo de trabajo|Comprueba conjuntamente cuándo y dónde sucede la lesión.',
    '¿La presunción admite prueba en contrario?|Sí|Nunca|Solo si la lesión es leve|La presunción es el punto de partida y puede desvirtuarse con prueba.',
    '¿Dónde se recoge específicamente el viaje al trabajo?|Art. 156.2 a de la Ley General de la Seguridad Social|Solo en la presunción del art. 156.3|Queda siempre excluido|El trayecto de ida o vuelta tiene previsión expresa independiente.',
    'Una lesión ocurre en tiempo y lugar de trabajo sin datos que contradigan el vínculo. ¿Qué razonamiento corresponde?|Aplicar la presunción laboral|Exigir que sea un viaje de ida|Descartarla por ocurrir en el centro|Se dan juntos los dos hechos en que se apoya el art. 156.3 de la Ley General de la Seguridad Social.');

  add('enfermedad','Salud laboral',60,'Diferenciar enfermedad y accidente','ss','Arts. 156.2 e y 157',
    '¿Qué investigarías si una dolencia relacionada con el trabajo no encaja en el cuadro de enfermedades profesionales?',
    'Para reconocer una enfermedad profesional del artículo 157 de la Ley General de la Seguridad Social, contrasta enfermedad, actividad y agente con el cuadro oficial y comprueba su relación con el trabajo. Si una enfermedad queda fuera, el artículo 156.2 e de la Ley General de la Seguridad Social permite tratarla como accidente cuando se prueba que su causa exclusiva fue el trabajo.',
    'Enfermedad|Actividad y agente|Contrasta el cuadro|Si queda fuera, 156.2 e',
    'Un supuesto de examen indica que la dolencia queda fuera del cuadro y que se acredita el trabajo como causa exclusiva. Aplica la vía del accidente de trabajo. Si el caso solo menciona una coincidencia temporal, falta probar esa causa.',
    '¿Por qué una coincidencia de fechas no prueba por sí sola la causa exclusiva?',
    'Construye un cuadro comparativo de ambas vías. Añade el dato que pedirías si el enunciado solo mencionase la profesión.',
    'Además de la enfermedad y la actividad, ¿qué debes contrastar con el cuadro?|El agente causante|La categoría profesional|La duración de la baja|El cuadro vincula la enfermedad con actividades y elementos o sustancias concretos.',
    'Fuera del art. 157 de la Ley General de la Seguridad Social, ¿qué exige su art. 156.2 e?|Probar causa laboral exclusiva|Que aparezca durante la jornada|Que la empresa lo reconozca|La coincidencia con el empleo no acredita por sí sola el origen exclusivo.',
    '¿Qué categoría contempla esa vía del art. 156.2 e de la Ley General de la Seguridad Social?|Accidente de trabajo|Permiso retribuido|Enfermedad profesional automática|Localiza el artículo. Es una de las situaciones que la ley incluye como accidente.',
    'Una dolencia queda fuera del cuadro y solo consta que apareció al empezar a trabajar. ¿Qué falta para aplicar el 156.2 e?|Acreditar que el trabajo fue la causa exclusiva|Demostrar que el contrato es indefinido|Que la baja dure más de un mes|La fecha aporta contexto, pero no prueba la causa exclusiva.');

  add('prioridad','Prevención',61,'Priorizar la protección colectiva','prl','Art. 15.1 a–c y h',
    'Ante un peligro que afecta a todo el grupo, ¿por dónde empezarías?',
    'Primero intenta evitar el riesgo. Evalúa el que no puedas evitar y actúa en su origen. La protección colectiva tiene prioridad sobre la individual.',
    'Evitar|Evaluar lo inevitable|Actuar en origen|Prioridad colectiva',
    'Un cable cruza el paso a la pista. La primera pregunta es si puede eliminarse ese cruce. Una solución que retire el obstáculo del paso actúa sobre el origen. Después se comprueban los riesgos que queden.',
    '¿Por qué una medida que depende de cada persona puede dejar expuestos a otros usuarios?',
    'En un plano ficticio de la escuela, marca un riesgo, una forma de evitarlo y qué quedaría por evaluar. Justifica el orden.',
    '¿Qué pregunta va primero?|¿Se puede evitar el riesgo?|¿Qué equipo de protección compramos?|¿Cuál es la medida más barata?|Antes de elegir protección comprueba si puede desaparecer el peligro.',
    'Si un riesgo no se puede evitar, ¿qué exige el principio preventivo?|Evaluarlo|Entregar protección individual sin más|Dejarlo en manos de cada persona|Conocer el riesgo residual permite decidir cómo combatirlo.',
    '¿Qué protección tiene prioridad?|La colectiva|La individual siempre|La de menor precio|Cuando compares medidas, identifica a cuántas personas protege cada una y aplica el orden legal.',
    'Un objeto obstaculiza el paso. ¿Qué propuesta ataca el origen del problema?|Eliminar el obstáculo del paso|Pedir más atención|Repartir calzado antideslizante|Retirar la causa del peligro responde al principio de actuar en origen.');

  add('plan','Prevención',62,'Convertir la evaluación en un plan','prl','Art. 16.2 b',
    'La evaluación dice «mejorar la iluminación». ¿Qué le falta para convertirse en una acción que se pueda comprobar?',
    'Para cada actividad preventiva hay que fijar un plazo, designar responsables y asignar los medios humanos y materiales necesarios. La empresa debe hacer un seguimiento continuo para comprobar la ejecución.',
    'Riesgo evaluado|Acción y plazo|Responsable y medios|Seguimiento',
    'El informe identifica un problema en la entrada. La ficha asigna la revisión a mantenimiento, fija fecha y reserva personal y material. La dirección verifica la ejecución y registra qué queda pendiente.',
    '¿Por qué una fecha de cierre prevista no demuestra que la acción se ejecutó?',
    'Crea una ficha preventiva para la escuela. Incluye la medida, el plazo, la persona responsable, los medios y cómo verificarás su ejecución.',
    'En una acción que ya tiene plazo y medios, ¿qué falta asignar?|Quién responde de ella|La firma de cada trabajador|Una nueva evaluación de riesgos|Una fecha no ejecuta la medida. Alguien debe asumir la responsabilidad.',
    '¿Qué recursos pide concretar el art. 16.2 b de la Ley de Prevención de Riesgos Laborales?|Humanos y materiales|Solo los económicos|Solo los equipos de protección individual|Piensa en quién hará la tarea y qué necesitará para hacerla.',
    '¿Cómo se comprueba la ejecución?|Con seguimiento continuo|Archivando el plan al firmarlo|Revisándolo solo tras un accidente|Planificar y verificar son pasos diferentes. Hay que controlar lo que se lleva a cabo.',
    'El responsable y los medios están definidos. La única fecha dice «algún día». ¿Qué debes concretar?|El plazo de ejecución|Una nueva evaluación|El presupuesto del año siguiente|La acción necesita un plazo que permita comprobar su cumplimiento.');

  add('emergencia','Prevención',63,'Prever quién estará en el centro','prl','Art. 20',
    'En una jornada de puertas abiertas, ¿a quién incluirías al analizar las emergencias?',
    'La empresa considera su tamaño, actividad y posible presencia de personas externas. Analiza primeros auxilios, incendios y evacuación. Designa personal suficiente, formado y con medios. Comprueba periódicamente el funcionamiento cuando proceda y organiza la coordinación externa necesaria.',
    'Actividad y visitantes|Emergencias posibles|Personal y medios|Coordinación externa',
    'La escuela prevé familias en la presentación del curso. Añade esa asistencia al análisis, revisa quién cubre las funciones previstas y comprueba la coordinación con servicios externos.',
    '¿Por qué el número habitual de empleados no describe por sí solo esa jornada?',
    'Redacta una lista de comprobación para una jornada con familias. Separa ocupación prevista, personal formado, medios y coordinación.',
    '¿Qué cambia si se invita a las familias?|Debe considerarse la presencia de personas ajenas|Basta avisar a las familias de las salidas|Solo cuentan los empleados|El análisis debe contemplar también a quienes pueden visitar el lugar.',
    '¿Basta nombrar a una persona sin comprobar su preparación?|Hay que comprobar formación, número y medios|Basta el nombramiento|Basta una lista de teléfonos|Una designación sirve si el equipo tiene capacidad y medios suficientes.',
    '¿Con quién se organizan las relaciones necesarias para responder a emergencias?|Servicios externos de apoyo|Solo la plantilla propia|Solo la dirección del centro|La respuesta puede requerir asistencia urgente, salvamento o lucha contra incendios.',
    '¿Qué conjunto de medidas exige considerar el art. 20 de la Ley de Prevención de Riesgos Laborales?|Primeros auxilios, incendios y evacuación|Primeros auxilios, formación y vigilancia de la salud|Evacuación, protección individual y señalización|Piensa en qué respuesta habría que preparar ante una emergencia en el centro.');

  U.N.fol = ['perfil','relacion','parcial','descanso','umbral','plan'].map(id => U.L['fol_'+id].q[0]);

  // Cada itinerario añade casos al final sin mover el contenido guardado.
  function itinerario(c, mapas) {
    course = U.K.find(x => x.id === c);
    mapas.forEach((s,i) => {
      const l = U.L[c+(i+1)];
      l.diagram = s.split('|');
      l.why = '¿Por qué funciona aquí la regla? Cambia un dato y explica si cambiaría tu respuesta.';
    });
  }
  itinerario('ia', [
    'Texto anterior|Patrón aprendido|Predicción|Verifica los datos',
    'Pregunta|¿Hay evidencia?|Contrasta la fuente|Responde o indica la duda',
    'Objetivo|Contexto|Pasos|Ejemplos de salida',
    'Tarea definida|Pasos fijos → flujo|Ruta flexible → agente|Evalúa la complejidad',
    'Ideas iniciales|Relatos individuales|Calidad percibida|Diversidad del conjunto',
    'Punto de partida|Asistente de IA|Casos por hora|Calidad por nivel',
    'Ejercicio con ayuda|Prueba sin ayuda|Compara resultados|Revisa las pistas',
    'Interacción directa|¿Es evidente que es IA?|Si hay duda, informa|Primera interacción'
  ]);
  Object.assign(sources,{
    datos:['Google · Machine Learning Crash Course','https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets'],
    fuga:['scikit-learn · Common pitfalls','https://scikit-learn.org/1.1/common_pitfalls.html'],
    metricas:['Google · Classification','https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=en'],
    rag:['Anthropic · Contextual Retrieval','https://www.anthropic.com/engineering/contextual-retrieval'],
    evaluar:['OpenAI · Evaluation best practices','https://developers.openai.com/api/docs/guides/evaluation-best-practices']
  });
  const ml = 'Evaluación de modelos y asistentes';
  add('particion',ml,null,'Reservar una prueba que el modelo no conozca','datos','Training, validation and test sets',
    'Si eliges la mejor versión mirando siempre el examen final, ¿qué queda por comprobar?',
    'Separa los datos en tres grupos. Entrena con el primero. Compara versiones con el de validación. Usa el de prueba para medir la elegida. Consultar este último para ajustar el modelo reduce su valor como examen independiente.',
    'Entrena|Compara en validación|Elige una versión|Mide en prueba',
    'Guardas 100 clips ficticios de paradas. Usas 70 para aprender, 15 para comparar dos modelos y 15 inéditos para medir el ganador. Es un reparto de ejemplo.',
    '¿Por qué repetir el mismo examen para elegir versiones puede engañarte?',
    'Divide 60 clips ficticios en tres grupos. Escribe qué decisión tomarás con cada grupo.',
    '¿Con qué grupo ajustas el modelo?|Entrenamiento|Prueba final|Resultados publicados|Aquí es donde el sistema aprende de los ejemplos.',
    '¿Dónde comparas versiones antes de elegir?|Validación|En la prueba final|Solo en los casos acertados|Reserva la prueba para después de la elección.',
    '¿Qué desgasta el conjunto de prueba?|Usarlo para decidir cada ajuste|Mantenerlo separado|Abrirlo al final|Cada decisión basada en la nota adapta indirectamente la versión al examen.',
    'Has elegido el modelo tras veinte consultas al examen. ¿Qué mejora la estimación final?|Otros casos inéditos|La mejor de las veinte notas|Repetir exactamente esa prueba|Hace falta una comprobación independiente de la selección.');
  add('fuga',ml,null,'Detectar fugas de información','fuga','Apartado 10.2',
    '¿Puedes usar la nota final para predecir en octubre quién necesitará apoyo?',
    'Hay fuga cuando el modelo aprende con datos que no tendría al predecir. También ocurre si calculas una transformación con toda la muestra antes de separarla. Divide primero. Aprende los ajustes solo con entrenamiento y aplícalos después al resto.',
    'Separa los datos|Ajusta en entrenamiento|Aplica sin reajustar|Evalúa',
    'Para anticipar renovaciones en mayo usas una columna con pagos de junio. Retírala. Después calcula la media de sustitución de valores ausentes solo con el grupo de entrenamiento.',
    '¿Qué información del futuro se cuela aunque borres la columna objetivo?',
    'Dibuja una línea temporal para prever asistencia al campus. Tacha dos datos que llegarían demasiado tarde.',
    '¿Qué dato se filtra al predecir hoy la asistencia de mañana?|El registro real de mañana|La reserva de ayer|El horario ya publicado|Comprueba qué existía al emitir la predicción.',
    '¿Cuándo separas los datos?|Antes de aprender la transformación|Después de calcular todas las medias|Después de evaluar|Una media global puede introducir información de prueba.',
    '¿Qué aplicas a la prueba?|La transformación ya ajustada|Un ajuste con todo el examen|Solo los ejemplos fáciles|Usa la regla aprendida con entrenamiento sin volver a estimarla.',
    'Una variable incluye cobros posteriores a la predicción. ¿Qué riesgo presenta?|Fuga de información|Falta de resultados futuros|Exceso de validación|Una buena nota con datos futuros puede ser engañosa.');
  add('precision',ml,null,'Medir la fiabilidad de una alerta','metricas','Precision',
    'De diez avisos del asistente, cuatro son falsos. ¿Cuántos merecían atención?',
    'La precisión es la proporción de alertas emitidas que eran correctas. Divide los positivos verdaderos entre todas las alertas. Si no hubo alertas, el cociente carece de denominador válido.',
    'Cuenta las alertas|Verifica cada aviso|Aciertos ÷ avisos|Interpreta la precisión',
    'El detector señala 20 saltos. El entrenador confirma 15. La precisión es 15 ÷ 20 = 75 %. Aún desconoces cuántos saltos quedaron sin marcar.',
    '¿Por qué podría acertar todos sus avisos y dejar pasar muchos saltos?',
    'Inventa diez alertas de vídeo. Marca las falsas y calcula la precisión. Explica qué queda sin medir.',
    '¿Qué va en el denominador?|Todas las alertas|Todos los vídeos|Solo los casos omitidos|Empieza por lo que anunció el detector.',
    'Son correctos 8 de 10 avisos. ¿Qué precisión hay?|80 %|20 %|125 %|Divide ocho entre diez y multiplica por cien.',
    'Sin avisos, ¿qué ocurre con la fórmula?|Queda indefinida|Garantiza el 100 %|Da siempre 50 %|La división tendría cero en el denominador.',
    'Hay 12 avisos y tres son falsos. ¿Cuál es la precisión?|75 %|25 %|33 %|Nueve de doce avisos son válidos.');
  add('sensibilidad',ml,null,'Contar los casos que se escapan','metricas','Recall o sensibilidad',
    'Si detectas seis de diez caídas reales, ¿cuántas se escapan?',
    'La sensibilidad mide qué parte de los positivos reales detectas. El denominador suma los detectados y los omitidos. La precisión, en cambio, toma como referencia las alertas emitidas.',
    'Identifica casos reales|Cuenta los omitidos|Calcula los detectados|Detectados ÷ reales',
    'Hay diez paradas reales. La IA señala ocho jugadas y seis son paradas. La sensibilidad es 6/10, un 60 %. La precisión es 6/8, un 75 %.',
    '¿Por qué el mismo listado de jugadas puede producir dos porcentajes distintos?',
    'Etiqueta 20 jugadas ficticias. Crea una tabla con aciertos, falsas alarmas y omisiones. Calcula las dos métricas.',
    '¿Qué usa la sensibilidad como denominador?|Positivos reales|Alertas emitidas|Falsas alarmas|Incluye hasta los positivos que el modelo no vio.',
    'Hay seis aciertos y dos omisiones de positivos. ¿Qué sensibilidad hay?|75 %|33 %|25 %|El total real es ocho. Seis dividido entre ocho da 0,75.',
    '¿Qué error reduce la sensibilidad al perder un positivo real?|Falso negativo|Verdadero negativo|Verdadero positivo|Un caso real que pasa inadvertido resta cobertura.',
    'Hay 20 casos reales y se omiten cinco. ¿Cuánto se detecta?|75 %|25 %|80 %|Quedan quince detectados sobre veinte reales.');
  add('rag',ml,null,'Buscar documentos antes de responder','rag','Recuperación contextual y BM25',
    'Tu asistente conoce el tema de una circular pero confunde su número. ¿Dónde mirarías primero?',
    'En la generación con recuperación de información (RAG), el sistema busca fragmentos para dar contexto al modelo. Una representación numérica del significado ayuda a buscar ideas parecidas. La búsqueda léxica BM25 ayuda con palabras y códigos exactos. Se pueden combinar.',
    'Divide el documento|Busca ideas y términos|Selecciona fragmentos|Genera con contexto',
    'Buscas «reserva P-184». La búsqueda por significado trae otra reserva. Compruebas si la búsqueda por términos encuentra P-184 y revisas qué fragmento recibe el asistente.',
    '¿Por qué conviene inspeccionar el texto recuperado antes de cambiar las instrucciones?',
    'Crea dos circulares ficticias con códigos parecidos. Formula una pregunta literal y una paráfrasis. Indica qué fragmento debería recuperar cada una.',
    '¿Qué se entrega como contexto?|Fragmentos recuperados|Solo el tamaño del archivo|La contraseña del autor|El modelo necesita la evidencia seleccionada.',
    '¿Qué ayuda a localizar un código concreto?|La coincidencia léxica|Solo la longitud del documento|El color de la página|Los identificadores exactos pueden perderse al comparar significados.',
    '¿Qué se busca con un vector semántico?|Similitud de significado|Identidad de fecha|Número de caracteres|Frases distintas pueden expresar la misma idea.',
    'El asistente cita otra circular. ¿Qué revisarías en la fase de recuperación?|Qué fragmentos se seleccionaron|La tipografía del chat|La longitud del saludo|Un error puede aparecer antes de redactar la respuesta.');
  add('eval',ml,null,'Evaluar un asistente después de un cambio','evaluar','Casos límite y evaluación continua',
    '¿Cómo sabrás si las nuevas instrucciones del tutor empeoran explicaciones que antes funcionaban?',
    'Define una tarea y criterios observables. Conserva casos frecuentes y difíciles. Compara versiones con los mismos criterios y combina medidas automáticas con revisión humana. Repite la evaluación tras los cambios.',
    'Define el objetivo|Prepara casos límite|Compara versiones|Repite tras cambios',
    'Un tutor debe dar pistas sin revelar el resultado. Comparas dos versiones en diez ejercicios. Anotas cuántas veces da la solución y revisas si las pistas ayudan a razonar.',
    '¿Por qué una respuesta más larga podría recibir peor valoración?',
    'Crea una rúbrica para el tutor de FOL. Incluye una norma ausente, una pregunta ambigua y una consulta que sí se puede resolver.',
    '¿Qué criterio se puede comprobar directamente?|Si revela la solución|Si parece mágico|Si suena moderno|Busca una conducta observable en la salida.',
    '¿Qué añadirías a los casos normales?|Consultas ambiguas y difíciles|Solo respuestas excelentes|Copias idénticas del caso fácil|Los casos límite prueban la conducta fuera de lo habitual.',
    '¿Qué complementa una puntuación automática?|Revisión humana|Un título más largo|Ocultar los fallos|Una cifra puede dejar fuera la calidad de la explicación.',
    'Tras modificar las instrucciones, ¿qué permite detectar retrocesos?|Repetir la evaluación comparable|Revisar solo un acierto nuevo|Borrar el conjunto anterior|Los mismos criterios permiten detectar qué se perdió.');

  itinerario('en',[
    'Past event|Finished time → I did|Link to now → I have done',
    'Routine → I work|Temporary → I am working|State → I know',
    'Nivel de partida|Meta B2 o C1|Horas orientativas|Revisa el avance',
    'Define the task|Describe the steps|Explain the choice'
  ]);
  const bc = 'https://learnenglish.britishcouncil.org/free-resources/grammar/';
  ['b1-b2/conditionals-third-mixed','c1/inversion-after-negative-adverbials',
   'c1/emphasis-cleft-sentences-inversion-auxiliaries','c1/participle-clauses',
   'c1/advanced-passives-review','c1/ellipsis'].forEach((path,i) => {
    sources['bc'+i] = ['British Council · LearnEnglish',bc+path];
  });
  const english = 'Inglés profesional · De B2 a C1';
  add('mixed',english,null,'Explicar una consecuencia actual','bc0','Third and mixed conditionals',
    '¿Cómo dirías «Si hubiera aceptado el puesto, ahora estaría en Londres»?',
    'Para imaginar un pasado distinto con efecto ahora, usa if + had + participio y would + verbo base. Para un resultado también pasado, cambia el final a would have + participio.',
    'If I had accepted|Decisión pasada|I would be there now|Efecto presente',
    'If I had joined the club, I would be in London now. La decisión ya pasó. Para hablar del viaje de ayer dirías I would have travelled yesterday.',
    '¿Qué parte cambia si el resultado ocurrió ayer?',
    'Graba dos respuestas de entrevista. Imagina que aceptaste una oferta. Explica qué habría cambiado ayer y qué sería distinto hoy.',
    'If I ___ the job, I would be abroad now.|had taken|would take|have took|La condición mira hacia un pasado imaginario. Usa had y el participio taken.',
    'El efecto se sitúa ahora. I ___ in London now.|would be|would have been yesterday|would being|Después de would va la forma base be.',
    'El viaje habría ocurrido ayer. I ___ yesterday.|would have travelled|would travelling|would travelled|Para el resultado pasado combina would, have y participio.',
    'If we had trained harder, we ___ fitter now.|would be|would been|would have be|Now sitúa el resultado en el presente.');
  add('inversion',english,null,'Dar énfasis con inversión','bc1','Inversion after negative adverbials',
    '¿Qué orden de palabras usarías después de Never al abrir una frase enfática?',
    'Tras Never o Rarely al principio para dar énfasis, coloca el auxiliar antes del sujeto. Si el pasado simple no lleva auxiliar, introduce did y devuelve el verbo principal a su forma base.',
    'Rarely|did|we|lose at home',
    'We rarely lost at home se convierte en Rarely did we lose at home. Did ya marca el pasado. Por eso lost pasa a lose.',
    '¿Por qué sería incorrecto escribir did we lost?',
    'Convierte dos frases sobre un partido en aperturas de una crónica. Empieza una con Never y la otra con Rarely.',
    'Never ___ such a save.|have I seen|I have seen|have seen I|Al adelantar Never, coloca have antes de I.',
    'Rarely ___ a session last year.|did we miss|did we missed|we did missed|Did expresa pasado. Miss queda en forma base.',
    '¿Qué auxiliar añades a Rarely ___ he train alone en presente?|does|has|is|El presente simple de train con he necesita does en la inversión.',
    'Nunca habíamos jugado así. Never ___ like that.|had we played|we had played|had played we|Se invierten el sujeto y had. El participio queda detrás.');
  add('foco',english,null,'Destacar el dato que importa','bc2','Cleft sentences',
    'Un compañero cree que cambiaste el horario. ¿Cómo destacarías que cambiaste el método?',
    'Divide el mensaje para destacar un elemento. Con It was … that, el foco queda entre las dos partes. Con What … was, presentas una idea y reservas el dato destacado para el final.',
    'We changed the method|What we changed|was|the method',
    'It was the method that we changed destaca el método. It was on Monday that we changed it destaca el momento. Los hechos pueden ser iguales y el énfasis distinto.',
    '¿Qué malentendido corrige cada versión?',
    'Presenta tu metodología en inglés. Destaca primero qué cambiaste y luego quién propuso el cambio.',
    'It was the coach who called. ¿Qué destaca?|La persona|La fecha|La duración|El elemento tras It was es the coach.',
    'What we need ___ a bigger pitch.|is|does|has|La segunda parte identifica aquello que necesitamos.',
    '¿Qué frase pone el foco en el día?|It was on Friday that we met.|It was Sam who met us.|What we need is time.|Busca la expresión de tiempo entre It was y that.',
    'It was the price that worried us. ¿Qué se resalta?|El precio|El comprador|La fecha|Localiza el grupo de palabras situado entre las dos partes.');
  add('participio',english,null,'Resumir dos acciones en un informe','bc3','Participle clauses',
    '¿Quién vio el vídeo en Having watched the video, I changed the drill?',
    'Una construcción con participio puede compartir el sujeto de la oración principal. Having + participio indica que la primera acción terminó antes de la principal. Comprueba quién realiza ambas acciones.',
    'I watched the game|Having watched the game|I changed the drill|Mismo sujeto',
    'Having reviewed the clips, Eva shortened the session. Eva revisó y acortó. Si el sujeto principal fuera the session, le atribuirías a la sesión la revisión de los vídeos.',
    '¿Qué error aparece si el segundo sujeto no puede hacer la primera acción?',
    'Escribe un informe de dos frases sobre un vídeo de entrenamiento. Une dos acciones del mismo entrenador con Having.',
    'Having seen the clip, Leo paused. ¿Quién vio el vídeo?|Leo|El vídeo|No hay sujeto compartido|El sujeto de paused controla también la primera acción.',
    'Having ___ the data, I called Eva.|checked|check|checking|Having va seguido del participio pasado.',
    '¿Qué ocurrió primero en Having finished, we left?|Terminamos|Nos fuimos|Seguimos trabajando al salir|La construcción perfecta presenta una acción ya terminada.',
    'Completa con quien leyó. Having read the report, ___.|I called the coach|the phone rang|the rain stopped|El sujeto que sigue debe poder leer el informe.');
  add('passive',english,null,'Atribuir una información con cautela','bc4','Advanced passives review',
    '¿Cómo dirías «Se cree que el club ha firmado un acuerdo» sin nombrar una fuente concreta?',
    'It is believed that introduce una creencia atribuida. También puedes empezar con el sujeto y usar is believed to. Si la acción ocurrió antes, usa to have + participio.',
    'People believe|The club is believed|to have signed|Acción anterior',
    'It is believed that the club signed a deal. También puedes decir The club is believed to have signed a deal. La firma es anterior a la creencia actual.',
    '¿Por qué is believed no garantiza la veracidad del acuerdo?',
    'Redacta dos titulares ficticios sobre un fichaje. Usa la pasiva impersonal y después la personal. Indica qué falta por confirmar.',
    'It is ___ that the club will expand.|believed|believe|believing|Tras is, esta pasiva usa el participio.',
    'The coach is said ___ yesterday.|to have arrived|to arriving|arrive|La llegada precede al comentario de hoy. Usa el infinitivo perfecto.',
    '¿Qué comunica It is believed that…?|Una creencia atribuida|Una garantía de certeza|Una orden directa|La expresión presenta lo que se cree.',
    'The team ___ to be ready.|is thought|thought is|is think|La pasiva combina be con el participio thought.');
  add('ellipsis',english,null,'Entender preguntas informales abreviadas','bc5','Ellipsis',
    'En el campo oyes Got a minute? ¿Cómo reconstruirías la pregunta completa?',
    'En una conversación informal se pueden omitir palabras que se entienden por el contexto. A veces faltan sujeto y auxiliar. En otros casos se conserva el sujeto y se omite solo el auxiliar.',
    'Got a minute?|Recupera Have you|Have you got a minute?',
    'Want a lift? equivale aquí a Do you want a lift? En You coming tomorrow? sigue apareciendo you. Recupera Are para formar la pregunta completa.',
    '¿Por qué en el segundo ejemplo basta con recuperar una palabra?',
    'Escribe tres mensajes breves entre entrenadores y sus versiones completas. Léelos en voz alta. Identifica qué se omitió.',
    'Reconstruye Want some water?|Do you want some water?|Are you want some water?|Have you want some water?|Recupera Do you delante del verbo want.',
    'You joining us? ¿Qué falta?|Are|Does|Has|Joining forma el continuo con are y el sujeto ya está.',
    '¿En qué contexto encaja especialmente esta omisión?|Una conversación informal|Un ejercicio que exige la forma completa|Una transcripción que exige añadir cada auxiliar|La conversación permite recuperar palabras del contexto.',
    'Reconstruye Got a second? con have got.|Have you got a second?|Do you got a second?|Are you got a second?|La expresión conserva got y omite Have you.');
  const frases = {
    mixed:"If I had taken the job, I would be in London now.",
    inversion:"Rarely did we lose at home.",
    foco:"It was the method that we changed.",
    participio:"Having reviewed the clips, Eva shortened the session.",
    passive:"The club is believed to have signed a deal.",
    ellipsis:"Have you got a minute?"
  };
  Object.entries(frases).forEach(([id,frase]) => {
    U.L['en_'+id].pra.lang = 'en';
    U.L['en_'+id].say = [frase];
  });

  itinerario('ci',[
    'Autorización|Alcance acordado|Respeta los límites',
    'Longitud|Evita claves filtradas|Clave única|Revisa si se compromete',
    'Mensaje urgente|No sigas el enlace|Verifica por otra vía'
  ]);
  Object.assign(sources,{
    copia:['CISA · StopRansomware Guide','https://www.cisa.gov/sites/default/files/2025-03/StopRansomware-Guide%20508.pdf#page=5'],
    dr:['AWS · Reliability Pillar','https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html'],
    rol:['Microsoft Learn · Entra','https://learn.microsoft.com/en-us/entra/id-governance/best-practices-secure-id-governance'],
    mfa:['CISA · Implementing Phishing-Resistant MFA','https://www.cisa.gov/sites/default/files/2023-01/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf#page=3'],
    csf:['NIST SP 800-61 Rev. 3','https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf#page=13']
  });
  const seg = 'Continuidad y control de accesos';
  add('copias',seg,null,'Demostrar que una copia sirve','copia','Copias de seguridad y pruebas de recuperación',
    'El sistema dice «copia completada». ¿Cómo demostrarías que podrás recuperar las reservas?',
    'CISA recomienda conservar copias cifradas y desconectadas de los datos críticos. Comprueba periódicamente su disponibilidad e integridad en ejercicios de recuperación. Una prueba debe verificar que el contenido recuperado sirve.',
    'Datos críticos|Copia cifrada y aislada|Prueba de restauración|Verifica el contenido',
    'Una hoja ficticia tiene 40 reservas. La restauras en una carpeta de prueba. Se abre, pero solo contiene 31 filas. Comprueba la fecha y compara los datos antes de dar la prueba por buena.',
    '¿Qué demuestra abrir el archivo y qué falta por comprobar?',
    'Diseña un simulacro con cinco reservas ficticias. Anota el resultado esperado, qué compararás y cuándo repetirás la prueba. Mantén intactos los originales.',
    '¿Qué recomienda CISA para copias críticas?|Cifradas y desconectadas|Siempre conectadas y públicas|Solo un acceso directo|El aislamiento separa la copia del entorno de trabajo.',
    '¿Qué comprueba una restauración de prueba?|Si puedes recuperar el contenido|El diseño del icono|La popularidad de la aplicación|El aviso de fin de copia no muestra el resultado de restaurarla.',
    'Faltan registros esperados. ¿Qué debes revisar?|La integridad y la versión|Solo el nombre del archivo|La resolución de pantalla|Una copia legible puede estar incompleta o corresponder a otra fecha.',
    '¿Qué evidencia respalda mejor la recuperación?|Una restauración con datos contrastados|Un correo de inicio de copia|Una carpeta vacía con la fecha correcta|La prueba debe comprobar disponibilidad e integridad.');
  add('rpo',seg,null,'Fijar cuántos datos puedes perder','dr','Recovery Point Objective',
    'La última copia útil es de las 9 h y el servicio cae a las 11 h. ¿Qué periodo de cambios queda expuesto?',
    'El objetivo de punto de recuperación (RPO) limita cuánta actividad reciente aceptas perder, medida en tiempo. Compara el momento del corte con el último punto recuperable. La diferencia indica la ventana potencial de pérdida.',
    'Último dato recuperable|Intervalo hasta el corte|Compara con el RPO',
    'La escuela acepta perder como máximo 30 minutos de cambios. El corte ocurre a las 18 h y la copia recuperable es de las 17.10 h. La ventana es de 50 minutos. Supera el objetivo en 20.',
    '¿Por qué esa ventana no indica el número exacto de reservas perdidas?',
    'Define un RPO para reservas y otro para carteles del campus. Justifica por qué podrían ser distintos.',
    '¿Qué indica el RPO?|Pérdida temporal admisible de datos|Duración de la reparación|Número de equipos|Mira hacia atrás desde el corte hasta los últimos datos recuperables.',
    'Última copia a las 13.45 h y fallo a las 14 h. ¿Qué ventana queda?|15 minutos|45 minutos|Una hora|Cuenta los minutos anteriores a las dos.',
    'Con RPO de 20 minutos y una ventana de 35, ¿cuál es el exceso?|15 minutos|55 minutos|Ninguno|Resta el máximo aceptado a la ventana observada.',
    'Una copia recupera hasta las 8.40 h y el corte fue a las 9 h. ¿Se cumple un RPO de 30 minutos?|Sí, son 20 minutos|No, son 40 minutos|Depende solo del tiempo de reparación|La diferencia previa al corte queda por debajo de media hora.');
  add('rto',seg,null,'Medir cuánto puede durar una parada','dr','Recovery Time Objective',
    'Las reservas dejan de funcionar antes del campus. ¿Qué tiempo de interrupción puedes admitir?',
    'El objetivo de tiempo de recuperación (RTO) es la interrupción máxima aceptable hasta restaurar el servicio. Se mide desde el corte. El RPO mira los datos anteriores al corte. Es posible cumplir solo uno de los dos.',
    'Interrupción|Restaura el servicio|Mide el tiempo real|Contrasta con el RTO',
    'El servicio falla a las 10 h. Vuelve a las 11.20 h con todos los datos. El RTO era de una hora. Hay 20 minutos de exceso aunque no se pierda ninguna reserva.',
    '¿Por qué disponer de todos los datos no garantiza cumplir el RTO?',
    'Prepara una línea temporal para la apertura de inscripciones. Señala copia, interrupción y restablecimiento. Evalúa ambos objetivos.',
    '¿Cuándo empieza la medición del tiempo de parada?|En la interrupción|En la copia anterior|Al recibir la factura|El reloj mide cuánto permanece indisponible el servicio.',
    'Corte de 45 minutos con RTO de una hora. ¿Qué margen queda?|15 minutos|45 minutos|Ninguno|Queda un cuarto de hora hasta el límite.',
    '¿Qué objetivo se refiere a la vuelta del servicio?|RTO|RPO|Número de copias|El tiempo de recuperación es distinto de la antigüedad de los datos.',
    'Vuelve el servicio en 25 minutos y faltan dos horas de cambios. RTO de 30 minutos y RPO de 15. ¿Qué se cumple?|Solo el RTO|Solo el RPO|Ambos|La parada es breve, pero la pérdida de datos supera lo tolerado.');
  add('roles',seg,null,'Limitar los permisos por función y tiempo','rol','Least privilege y acceso temporal',
    'Un entrenador suplente necesita leer su grupo un sábado. ¿Qué permisos le darías?',
    'El principio de mínimo privilegio limita el acceso a los recursos y acciones necesarios para una tarea. El acceso temporal permite activar permisos solo durante el periodo en que se necesitan.',
    'Tarea concreta|Recurso necesario|Acción mínima|Duración limitada',
    'Para consultar el grupo del sábado, el suplente recibe lectura de esa lista durante la jornada. Se excluyen edición de cobros y administración de cuentas porque la tarea no las necesita.',
    '¿Qué riesgo de exceso quedaría si limitas las acciones pero olvidas la fecha de fin?',
    'Dibuja una matriz ficticia de permisos para dirección, entrenador y suplente. Revisa una concesión que haya dejado de ser necesaria.',
    '¿Qué determina el permiso mínimo?|La tarea que debe realizarse|La confianza personal|El tamaño de la pantalla|Parte de la operación concreta sobre el recurso.',
    'Si solo necesita consultar, ¿qué acción encaja?|Lectura|Borrado|Gestión de usuarios|Leer satisface la tarea sin incorporar operaciones adicionales.',
    '¿Qué añade el acceso temporal?|Una ventana de uso limitada|Acceso universal|Una copia pública|El tiempo también es parte del alcance del permiso.',
    'Una sustitución ha terminado. ¿Qué encaja con el mínimo privilegio?|Retirar el acceso que ya no necesita|Ampliar el acceso al archivo completo|Mantener permisos de edición de por vida|La necesidad desapareció al terminar la tarea.');
  add('mfa',seg,null,'Distinguir métodos de autenticación','mfa','FIDO y WebAuthn',
    '¿Todos los métodos con dos factores ofrecen la misma resistencia al phishing?',
    'La autenticación multifactor (MFA) combina factores para acceder a una cuenta. CISA distingue los métodos resistentes al phishing, como FIDO/WebAuthn, de otros como los códigos que se introducen a mano. Comprueba qué método ofrece cada cuenta.',
    'Cuenta prioritaria|Métodos disponibles|¿Admite FIDO/WebAuthn?|Elige protección resistente',
    'Un servicio ficticio permite código por SMS o llave de seguridad FIDO. Para la cuenta de administración eliges la llave por su resistencia al phishing.',
    '¿Por qué saber que la cuenta tiene MFA no identifica el tipo de protección?',
    'Redacta una ficha comparativa de dos métodos para una cuenta ficticia del centro. No escribas contraseñas ni códigos.',
    '¿Qué método identifica CISA como resistente al phishing?|FIDO/WebAuthn|Contraseña sola|Código por SMS|Busca el estándar de la credencial y no solo el número de pasos.',
    '¿Qué significa MFA?|Autenticación multifactor|Archivo multimedia|Medición de facturas anuales|Se refiere a combinar factores de autenticación.',
    '¿Qué dato pedirías además de «tenemos MFA»?|Qué método está activo|Qué navegador tiene más marcadores|Cuántas fotos hay|La resistencia depende del mecanismo concreto.',
    'Se ofrece llave FIDO o código por SMS. ¿Qué eliges si priorizas resistencia al phishing?|Llave FIDO|Código por SMS|Solo contraseña|La guía incluye FIDO entre los mecanismos resistentes.');
  add('csf',seg,null,'Organizar una respuesta a incidentes','csf','Funciones del CSF 2.0 y respuesta a incidentes',
    '¿Qué diferencia hay entre detectar una caída y recuperar el servicio?',
    'El marco CSF 2.0 agrupa resultados en seis funciones. Gobernar fija estrategia y políticas. Identificar ayuda a conocer los riesgos. Proteger reúne salvaguardas. Detectar descubre posibles incidentes. Responder organiza la actuación. Recuperar restablece capacidades afectadas.',
    'Gobernar e identificar|Proteger|Detectar y responder|Recuperar',
    'El club define responsables y revisa sus riesgos. Protege las reservas con accesos limitados. Una alerta comunica una interrupción. El equipo coordina la respuesta y comprueba la vuelta del servicio.',
    '¿Por qué una alerta por sí sola no restablece el servicio?',
    'Escribe una acción para cada función en una interrupción ficticia del campus. Asigna un responsable y una evidencia de recuperación.',
    '¿Dónde ubicas la política de gestión de riesgos?|Gobernar|Detectar|Recuperar|La estrategia fija el criterio para el resto de decisiones.',
    '¿Qué función descubre un posible incidente?|Detectar|Gobernar|Recuperar|Una alerta señala un hecho que requiere análisis.',
    '¿Dónde ubicas la vuelta del servicio?|Recuperar|Identificar|Gobernar|La recuperación restaura operaciones afectadas.',
    'Tras una alerta, el equipo coordina medidas para gestionar el incidente. ¿Qué función ilustra?|Responder|Gobernar|Identificar|Actuar ante el incidente pertenece a la respuesta.');

  itinerario('el',[
    'Tensión en voltios|Resistencia en ohmios|I = V ÷ R|Corriente en amperios',
    'Pin del ejemplo|Resistencia|LED del montaje externo|GND',
    'Sospecha de daño|Interrumpe el uso|Asistencia cualificada'
  ]);
  Object.assign(sources,{
    redes:['OpenStax · University Physics II','https://openstax.org/books/university-physics-volume-2/pages/10-2-resistors-in-series-and-parallel'],
    adc:['Arduino · Analog Input','https://docs.arduino.cc/tutorials/uno-rev3-smd/AnalogInput'],
    pwm:['Arduino · Basics of PWM','https://docs.arduino.cc/learn/microcontrollers/analog-output/'],
    rebote:['Arduino · Debounce','https://docs.arduino.cc/built-in-examples/digital/Debounce/'],
    tiempo:['Arduino · Blink Without Delay','https://docs.arduino.cc/built-in-examples/digital/BlinkWithoutDelay/'],
    rc:['Analog Devices · Basic Linear Design','https://www.analog.com/media/en/training-seminars/design-handbooks/basic-linear-design/chapter8.pdf#page=92']
  });
  const circuitos='Diseño de un marcador · Simulación en papel';
  add('red',circuitos,null,'Reducir una red de resistencias','redes','Apartado 10.2',
    'Si tienes dos resistencias de 100 Ω, ¿importa cómo estén conectadas?',
    'En serie pasa la misma corriente y sumas resistencias. En paralelo las ramas comparten tensión y sumas los inversos de sus resistencias. Para dos resistencias en paralelo, multiplica sus valores y divide entre la suma.',
    'Identifica los nodos|Reduce las ramas|Suma las partes en serie|Comprueba las unidades',
    'En un esquema, 100 Ω y 100 Ω en paralelo equivalen a 10.000/200 = 50 Ω. Si añades 30 Ω en serie con el conjunto, el equivalente es 80 Ω.',
    '¿Por qué sería incorrecto sumar las tres resistencias directamente?',
    'Dibuja en papel dos ramas de 200 Ω en paralelo y una resistencia de 40 Ω en serie. Reduce la red en dos pasos.',
    '¿Qué magnitud comparten dos ramas en paralelo?|Tensión|Siempre corriente|Siempre resistencia|Ambas ramas conectan los mismos dos puntos.',
    'Dos resistencias de 60 Ω en paralelo equivalen a…|30 Ω|120 Ω|60 Ω|Dos ramas iguales dan la mitad del valor de una rama.',
    'Añades 20 Ω en serie a un equivalente de 30 Ω. ¿Qué obtienes?|50 Ω|10 Ω|12 Ω|En el recorrido único se suman los dos valores.',
    'Dos ramas de 120 Ω en paralelo y luego 10 Ω en serie. ¿Cuánto suman?|70 Ω|250 Ω|60 Ω|Las ramas dan 60 Ω. Falta añadir los diez de la parte en serie.');
  add('adc',circuitos,null,'Interpretar una lectura digital','adc','Conversión analógica a digital en UNO',
    '¿Qué podría significar que un sensor entregue el número 512?',
    'En el ejemplo de Arduino UNO, el conversor analógico a digital traduce de 0 a 5 V en códigos de 0 a 1023. Son 1024 niveles. Para una estimación con los extremos de la escala, multiplica el código por 5 y divide entre 1023.',
    'Tensión de entrada|Conversor del UNO|Código de 0 a 1023|Estima la tensión',
    'El marcador simulado lee 512. Estimas 512 × 5 ÷ 1023 ≈ 2,50 V. El dato es una lectura de tensión. Para expresarlo como distancia necesitarías otra relación.',
    '¿Por qué el número 512 no especifica por sí solo una distancia?',
    'Haz una tabla para los códigos 0, 256, 512 y 1023 con la referencia del ejemplo. Redondea a dos decimales.',
    '¿Cuántos niveles enteros hay de 0 a 1023 inclusive?|1024|1023|1025|Incluye el cero al contar.',
    '¿Qué código corresponde al extremo alto del ejemplo?|1023|5|1024|Distingue el último código del número total de niveles.',
    '¿Qué tensión aproximas con un código de 512?|2,5 V|5 V|512 V|Es aproximadamente la mitad del intervalo de cinco voltios.',
    'El código es 256 en el ejemplo de 5 V. ¿Qué tensión aproximas?|1,25 V|2,5 V|4 V|El código ocupa aproximadamente un cuarto de escala.');
  add('pwm',circuitos,null,'Leer una señal de pulsos','pwm','Ciclo de trabajo',
    'Si una salida solo cambia entre encendido y apagado, ¿cómo puede variar el brillo?',
    'La modulación por ancho de pulsos (PWM) cambia la fracción de cada ciclo que la salida permanece activa. Esa fracción es el ciclo de trabajo. Divide el tiempo activo entre el periodo completo. El resultado no implica una tensión intermedia constante.',
    'Mide el periodo|Mide el tiempo activo|Activo ÷ periodo|Convierte a porcentaje',
    'Una luz del marcador permanece activa 2 milisegundos de cada 8. Su ciclo de trabajo es 2/8 = 25 %. Si duplicas el tiempo activo con el mismo periodo llegas al 50 %.',
    '¿Por qué dos pulsos de distinta duración pueden compartir el mismo porcentaje?',
    'Dibuja dos ciclos de 12 milisegundos. Representa un 25 % y un 75 % de tiempo activo. Calcula ambos intervalos.',
    '¿Qué representa el ciclo de trabajo?|La fracción de tiempo activo|La temperatura|El número de cables|Compara el tramo encendido con el ciclo entero.',
    'Un pulso activo 3 ms de cada 6 ms equivale a…|50 %|30 %|20 %|Tres es la mitad de seis.',
    'Con periodo de 10 ms y ciclo del 80 %, ¿cuánto está apagado?|2 ms|8 ms|10 ms|El 20 % del ciclo queda inactivo.',
    '¿Qué señal tiene el mismo ciclo de trabajo que 2 ms activos de 5?|4 ms de 10|2 ms de 10|5 ms de 10|Multiplica ambos tiempos por dos y la proporción se mantiene.');
  add('rebote',circuitos,null,'Evitar puntos duplicados por rebote','rebote','Estabilidad de un pulsador',
    'Pulsas el botón una vez y el marcador suma tres. ¿Qué podría estar leyendo?',
    'Un pulsador mecánico puede alternar entre abierto y cerrado varias veces al presionarlo. El filtrado de rebote espera a que la lectura se mantenga estable durante un intervalo antes de aceptar el nuevo estado.',
    'Cambio observado|Inicia la espera|¿Sigue estable?|Acepta un cambio',
    'En el simulador lees 0, 1, 0, 1 y luego una serie de unos. Con un criterio inventado de tres lecturas iguales, solo confirmas el nuevo estado al tercer uno seguido.',
    '¿Qué podrías perder si eliges una espera demasiado larga?',
    'Traza ocho lecturas de un botón de marcador. Marca cuándo aceptarías el cambio con dos y con tres lecturas iguales.',
    '¿Qué puede causar varios cambios muy rápidos?|El rebote mecánico|La puntuación anterior|El idioma de la pantalla|Los contactos pueden alternar varias veces durante una pulsación.',
    '¿Qué se comprueba antes de aceptar un estado?|Que permanezca estable|Que el tanteo sea impar|Que la pantalla sea azul|La lectura inicial puede ser transitoria.',
    'Con tres unos seguidos como criterio, ¿qué secuencia confirma un uno?|0 1 1 1|1 0 1 1|1 1 0 1|Busca tres unos consecutivos al final.',
    'El estado oscila durante el intervalo de comprobación. ¿Qué procede en este filtro?|Esperar estabilidad|Contar cada oscilación|Sumar siempre dos|El cambio aún no se ha mantenido durante el intervalo elegido.');
  add('tiempo',circuitos,null,'Temporizar sin detener la lectura','tiempo','Ejemplo Blink Without Delay',
    '¿Cómo harías parpadear una luz sin dejar de comprobar un botón?',
    'El ejemplo Blink Without Delay consulta el reloj en milisegundos con millis(). Compara el tiempo transcurrido con un intervalo. Si aún no toca cambiar la luz, el programa puede seguir haciendo otras comprobaciones.',
    'Consulta el reloj|Resta la marca anterior|¿Se cumplió el intervalo?|Sigue leyendo el botón',
    'Último cambio a 300 ms. Intervalo de 200 ms. A 450 ms solo han pasado 150. A 510 ms han pasado 210. Cambias el estado y guardas la nueva marca.',
    '¿Por qué comparar con «mayor o igual» evita depender de leer el milisegundo exacto?',
    'Simula un marcador con intervalo de 250 ms desde cero. Anota el estado al consultar en 200, 260, 400 y 520 ms. Guarda la hora de cada cambio.',
    '¿Qué aporta millis()?|Una referencia temporal|Una tensión|El número de pulsadores|Se usa para determinar cuánto tiempo ha pasado.',
    'Marca previa 100 ms y reloj 280 ms. ¿Qué ha pasado?|180 ms|380 ms|100 ms|Resta la marca anterior a la actual.',
    '¿Qué puedes hacer antes de que venza el intervalo?|Comprobar el botón|Solo apagar el sistema|Descartar toda entrada|Consultar el tiempo evita detener todo el ciclo durante la espera.',
    'Intervalo de 300 ms y última marca a 400 ms. ¿Qué lectura ya permite cambiar?|710 ms|690 ms|500 ms|A 710 han pasado 310 ms, suficientes para ese intervalo.');
  add('filtro',circuitos,null,'Calcular el corte de un filtro RC','rc','Capítulo 8 · Filtro pasivo de un polo',
    '¿Qué ocurrirá con la frecuencia de corte si duplicas la resistencia del filtro?',
    'Un filtro paso bajo RC de primer orden atenúa más las frecuencias altas. Para el modelo ideal, la frecuencia de corte es 1 dividido entre 2πRC. Usa la resistencia R en ohmios y la capacidad C en faradios. El resultado se expresa en hercios.',
    'R en ohmios|C en faradios|Calcula 2πRC|Invierte para obtener Hz',
    'En una simulación R vale 1.000 Ω y C vale 0,000001 F. El producto RC es 0,001. El corte es aproximadamente 159 Hz. Con el doble de resistencia baja a unos 79,6 Hz.',
    '¿Qué pasa si duplicas R y divides C entre dos a la vez?',
    'Compara sobre papel dos filtros para un sensor ficticio. Mantén C y cambia R. Anota el corte y justifica cuál atenúa antes las variaciones rápidas.',
    '¿Qué aparece en el denominador?|2πRC|R + C|Solo C|Primero multiplica resistencia y capacidad y luego por dos pi.',
    'Al duplicar C y mantener R, el corte…|Se reduce a la mitad|Se duplica|No cambia|El denominador se duplica.',
    '¿Qué frecuencias atenúa más un paso bajo ideal de este tipo?|Las altas|Las bajas|Todas igual|El nombre indica qué zona deja pasar con menor atenuación.',
    'Si R se multiplica por tres y C se divide entre tres, ¿qué pasa con el corte?|Se mantiene|Se triplica|Se divide entre nueve|El producto RC permanece constante.');
  // «Cómo lo piensa un experto»: el orden de preguntas que aplica quien domina la regla. Usa solo la fuente de la lección.
  const PRO = {
    ia8: 'Un experto no se fija en el nombre del asistente, sino en el primer mensaje. Se pregunta si una persona atenta sabría que habla con una IA desde la primera interacción. Si la respuesta es «depende», lo dice claro y al principio.',
    el3: 'Un técnico no intenta averiguar cuánto daño tiene la batería. Ante la sospecha, primero deja de usar el aparato y después decide quién lo repara. Nunca al revés.',
    fol_perfil: 'Un orientador no abre el catálogo de cursos hasta tener el perfil. Primero anota qué sabe hacer la persona, qué le falta y qué la limita. Cada acción del itinerario debe responder a una de esas tres notas.',
    fol_equipo: 'Quien dirige bien una revisión empieza por la meta que se fijó, no por quién falló. Compara lo previsto con lo ocurrido y cierra con un cambio que se pueda medir la próxima vez.',
    fol_relacion: 'Un laboralista no se queda con el nombre del contrato ni con la forma de pago. Comprueba los cuatro requisitos uno a uno: voluntario, retribuido, por cuenta ajena y bajo dirección de otro. Si están todos, parte de la presunción del art. 8.1 del Estatuto de los Trabajadores.',
    fol_minimos: 'Antes de opinar, un experto localiza la norma y el convenio que se aplican a ese puesto. Después compara concepto con concepto y periodo con periodo. La firma del trabajador no entra en el cálculo.',
    fol_parcial: 'Ante un contrato parcial, un experto busca dos datos separados: cuántas horas y cómo se reparten. Si falta alguno, parte de la jornada completa y se pregunta qué prueba podría demostrar lo contrario.',
    fol_causa: 'Un experto lee un contrato temporal buscando el hecho, no la fecha. Pregunta qué ocurrió, por qué es pasajero y por qué termina ese día. Si se repite cada año, lo lleva al art. 16.1 del Estatuto de los Trabajadores antes que al 15.',
    fol_sustitucion: 'Quien planifica un relevo calcula primero los días de traspaso que hacen falta de verdad. Solo después mira el tope de 15. El tope limita, no da derecho a agotarlo.',
    fol_temporada: 'Un experto separa dos documentos: el contrato fijo discontinuo y cada llamamiento. Del llamamiento comprueba tres cosas: que siga el criterio del convenio, que concrete la vuelta y que quede constancia de la recepción.',
    fol_descanso: 'Un experto dibuja una línea de tiempo con el fin de un turno y el inicio del siguiente y cuenta las horas. Luego, por separado, mira la duración de cada turno para la pausa interna. Nunca mezcla los dos descansos.',
    fol_salario: 'Ante una nómina, un experto pregunta concepto por concepto qué se está pagando. Lo que retribuye trabajo es salario. Lo que devuelve un gasto adelantado se aparta antes de sumar.',
    fol_extras: 'Un experto no supone el importe de las pagas extra. Lo busca en el convenio, calcula la bolsa anual y la divide entre doce. Al final comprueba que el total anual no cuenta las extras dos veces.',
    fol_representacion: 'Un experto parte de tres datos: si es un solo centro, cuál es el censo y en qué tramo cae. Mira los bordes de cada tramo (10, 30, 49, 50), porque ahí están las preguntas trampa.',
    fol_umbral: 'Un analista calcula primero el margen de una plaza (precio menos coste variable). Si el margen no es positivo, para: no hay umbral. Si lo es, divide los fijos, redondea hacia arriba y lo compara con el aforo.',
    fol_accidente: 'Un experto pregunta primero cuándo y dónde ocurrió. Si fue en tiempo y lugar de trabajo, parte de la presunción y busca si hay prueba en contra. Si fue en el trayecto, lo analiza por la otra vía.',
    fol_enfermedad: 'Un experto contrasta primero la dolencia con el cuadro oficial: enfermedad, actividad y agente. Si encaja, es enfermedad profesional. Si no encaja, busca la prueba de causa exclusiva del trabajo antes de llamarla accidente.',
    fol_prioridad: 'Un técnico de prevención sigue siempre el mismo orden: ¿puedo eliminar el riesgo? Si no, lo evalúa y actúa en el origen. La protección individual es lo último que propone, no lo primero.',
    fol_plan: 'Un técnico revisa cada acción del plan con cuatro preguntas: quién la hace, cuándo, con qué medios y quién comprueba que se hizo. Si falta una, la acción no está planificada.',
    fol_emergencia: 'Un experto empieza por contar quién puede estar en el centro, también visitas y familias. Con ese número decide cuántas personas formadas hacen falta y qué servicios externos hay que tener coordinados.',
    ia_particion: 'Un profesional decide qué datos son la prueba antes de entrenar nada y no vuelve a mirarlos hasta el final. Si los usa para ajustar el modelo, ya no le sirven para medirlo.',
    ia_fuga: 'Un experto revisa cada columna preguntando si estaría disponible en el momento de predecir. Si no lo estaría, la quita. Y siempre separa los datos antes de calcular medias o escalas.',
    ia_precision: 'Ante una precisión alta, un experto pregunta enseguida cuántos casos se quedaron sin alerta. La precisión solo mira las alertas emitidas. Por eso nunca la presenta sola.',
    ia_sensibilidad: 'Un experto elige la medida según el error que más duele. Si perder un caso real es grave, mira la sensibilidad. Si una falsa alarma es cara, mira la precisión. Calcula las dos y explica cuál prioriza.',
    ia_rag: 'Cuando un asistente falla, un experto mira primero qué fragmentos recibió, antes de culpar al modelo. Si la consulta lleva códigos exactos, comprueba que la búsqueda por términos los encuentra.',
    ia_eval: 'Un profesional escribe los criterios y guarda los casos difíciles antes de cambiar nada. Después compara las dos versiones con esos mismos casos. Sin la misma prueba no se puede decir cuál es mejor.',
    en_mixed: 'Un hablante experto se pregunta cuándo ocurre el resultado. Si el resultado es ahora, usa would + verbo. Si también es pasado, usa would have + participio. La condición pasada va siempre con had.',
    en_inversion: 'Un hablante experto, al empezar con Never o Rarely, busca el auxiliar y lo pone delante del sujeto. Si no hay auxiliar, añade do, does o did y deja el verbo en forma base.',
    en_foco: 'Un hablante experto decide primero qué dato quiere destacar. Ese dato va entre It was y that. O bien, con What… was, lo deja para el final.',
    en_participio: 'Un experto comprueba quién hace las dos acciones antes de usar un participio. Si el sujeto no es el mismo, la frase atribuye la acción a quien no es y la reescribe.',
    en_passive: 'Un periodista que no puede confirmar un dato lo atribuye con It is believed that o con is believed to. Si el hecho ya ocurrió, usa to have + participio.',
    en_ellipsis: 'Un oyente experto reconstruye la pregunta completa en su cabeza. Añade el auxiliar y, si falta, el sujeto que el contexto deja claro. Así entiende el mensaje y el tiempo verbal.',
    ci_copias: 'Un experto no da por buena una copia porque exista. La restaura en un entorno de prueba y compara lo recuperado con lo esperado: número de registros, fecha y si se abre. Hasta entonces, la copia no está probada.',
    ci_rpo: 'Un experto pregunta cuántos minutos de trabajo se pueden perder sin daño grave. Con esa respuesta fija cada cuánto hace falta copia. Después mide la distancia real entre el corte y la última copia recuperable.',
    ci_rto: 'Un experto mide el tiempo desde que se cae el servicio hasta que vuelve a funcionar, no hasta que se avisa. Revisa por separado el tiempo de parada y los datos perdidos, porque se puede cumplir uno y fallar el otro.',
    ci_roles: 'Un administrador parte de la tarea, no de la persona. Da solo los permisos que pide esa tarea y durante el tiempo que dura. Al acabar, comprueba que el acceso temporal se ha retirado.',
    ci_mfa: 'Un experto no se conforma con saber que hay segundo factor. Pregunta qué método es y si resiste el phishing. Para las cuentas con más poder elige el más resistente que ofrezca el servicio.',
    ci_csf: 'Ante un incidente, un experto ubica cada tarea en una de las seis funciones. Así ve qué parte falta: quién decide, qué se protege, cómo se detecta, cómo se responde y cómo se recupera.',
    el_red: 'Un técnico no calcula toda la red de una vez. Busca primero el grupo más interno en serie o en paralelo, lo sustituye por su equivalente y redibuja. Repite hasta que queda una sola resistencia.',
    el_adc: 'Un técnico separa dos pasos: pasar el código a voltios y pasar los voltios a la magnitud física. Para el segundo necesita la relación del sensor. Sin ella, se queda en la tensión.',
    el_pwm: 'Un técnico mide el tiempo activo y el periodo antes de opinar. Calcula el ciclo de trabajo y recuerda que la salida sigue alternando entre encendida y apagada, no da una tensión intermedia fija.',
    el_rebote: 'Un técnico desconfía de la primera lectura tras pulsar. Fija un criterio de estabilidad, como un tiempo o varias lecturas iguales, y solo cambia el estado cuando se cumple.',
    el_tiempo: 'Un programador guarda la marca del último cambio y pregunta en cada vuelta cuánto tiempo ha pasado. Si aún no toca, sigue leyendo el resto. Nunca detiene el programa para esperar.',
    el_filtro: 'Un técnico pasa primero R a ohmios y C a faradios y solo después calcula. Comprueba el resultado con una intuición: si RC sube, el corte baja.'
  };
  for (const [k, x] of Object.entries(PRO)) if (U.L[k] && !U.L[k].pro) U.L[k].pro = [x, U.L[k].n[0][1]];
  for (const l of Object.values(U.L)) {
    const refs = [...new Set(l.n.flatMap(n=>n[1]).concat(l.pro?.[1] || []))];
    for (const q of [l.pre,...l.q]) q.refs ||= refs;
  }

}
if (typeof module !== 'undefined' && module.exports) module.exports = ampliar;
else root.ampliarUniversidad = ampliar;
})(typeof window !== 'undefined' ? window : globalThis);
