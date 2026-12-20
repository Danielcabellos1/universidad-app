// Contenido de la Universidad Permanente: fuentes, temarios, lecciones, prueba de nivel y entregas.
// Regla: cada apunte de una lección (campo n) lleva al menos una fuente de SRC.
(function (root) {
const FECHA = "20 dic 2026";
const SRC = {
  oai: { t: "Why language models hallucinate", w: "OpenAI, 2025", k: "Investigación", u: "https://openai.com/index/why-language-models-hallucinate/" },
  agents: { t: "Building effective agents", w: "Anthropic", k: "Guía del fabricante", u: "https://www.anthropic.com/engineering/building-effective-agents" },
  prompt: { t: "Be clear, direct, and detailed", w: "Documentación de Claude", k: "Guía del fabricante", u: "https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/be-clear-and-direct" },
  prompt2: { t: "Prompting best practices", w: "Documentación de Claude", k: "Guía del fabricante", u: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct" },
  doshi: { t: "Generative AI enhances individual creativity but reduces the collective diversity of novel content", w: "Doshi y Hauser, Science Advances, 2024", k: "Estudio científico", u: "https://pubmed.ncbi.nlm.nih.gov/38996021/" },
  doshi2: { t: "Texto completo del estudio de Doshi y Hauser", w: "PubMed Central", k: "Estudio científico", u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11244532" },
  bast: { t: "Generative AI without guardrails can harm learning", w: "Bastani y otros, PNAS, 2025", k: "Estudio científico", u: "https://papers.ssrn.com/abstract=4895486" },
  whar: { t: "Without guardrails, generative AI can harm education", w: "Wharton, Universidad de Pensilvania", k: "Resumen de los autores", u: "https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education" },
  bryn: { t: "Generative AI at Work", w: "Brynjolfsson, Li y Raymond, Quarterly Journal of Economics, 2025", k: "Estudio científico", u: "https://econpapers.repec.org/RePEc:oup:qjecon:v:140:y:2025:i:2:p:889-942." },
  nber: { t: "Generative AI at Work (versión de 2023)", w: "NBER", k: "Estudio científico", u: "https://nber.org/papers/w31161" },
  ue50: { t: "Transparency obligations under Article 50 of the AI Act", w: "Comisión Europea", k: "Fuente oficial", u: "https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act" },
  ue50b: { t: "Artículo 50 del Reglamento de IA", w: "AI Act Service Desk, Comisión Europea", k: "Fuente oficial", u: "https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50" },
  reglamento: {t:"Reglamento (UE) 2024/1689",w:"EUR-Lex · Art. 50.1 y 50.5",k:"Texto consolidado",u:"https://eur-lex.europa.eu/legal-content/ES/TXT/PDF/?uri=CELEX%3A02024R1689-20260727#page=59"},
  cp: { t: "Artículo 197 bis del Código Penal", w: "BOE", k: "Texto consolidado", u: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a197bis" },
  nist: { t: "SP 800-63B-4, Strength of Passwords", w: "NIST", k: "Fuente oficial", u: "https://pages.nist.gov/800-63-4/sp800-63b/passwords" },
  nistb: { t: "SP 800-63B-4, Authenticators", w: "NIST", k: "Fuente oficial", u: "https://pages.nist.gov/800-63-4/sp800-63b/authenticators" },
  inc1: { t: "Conoce a fondo qué es el phishing", w: "INCIBE", k: "Fuente oficial", u: "https://www.incibe.es/incibe/protegete-conoce-a-fondo-phishing" },
  inc2: { t: "Email spoofing: comprueba quién te envía un correo sospechoso", w: "INCIBE", k: "Fuente oficial", u: "https://www.incibe.es/ciudadania/blog/email-spoofing-comprueba-quien-te-envia-un-correo-sospechoso" },
  inc3: { t: "Busca otro al que engañar, que yo no voy a picar", w: "INCIBE", k: "Fuente oficial", u: "https://www.incibe.es/empresas/blog/busca-otro-al-enganar-yo-no-voy-picar" },
  inc4: { t: "Infografía: no fiarnos (017)", w: "INCIBE", k: "Fuente oficial", u: "https://www.incibe.es/sites/default/files/Cuidadan%C3%ADa/Infograf%C3%ADas/infografia_nofiarnos_psv.pdf" },
  bcpp: { t: "Present perfect", w: "British Council, LearnEnglish", k: "Gramática de referencia", u: "https://learnenglish.britishcouncil.org/free-resources/grammar/english-grammar-reference/present-perfect" },
  bcpp2: { t: "Present perfect (explicación con ejercicios)", w: "British Council, LearnEnglish", k: "Gramática de referencia", u: "https://learnenglish.britishcouncil.org/comment/203922" },
  bcpc: { t: "Present continuous", w: "British Council, LearnEnglish", k: "Gramática de referencia", u: "https://learnenglish.britishcouncil.org/comment/192471" },
  bcst: { t: "Present continuous: stative verbs", w: "British Council, LearnEnglish", k: "Gramática de referencia", u: "https://learnenglish.britishcouncil.org/comment/177274" },
  bcrt: { t: "Present continuous: routines", w: "British Council, LearnEnglish", k: "Gramática de referencia", u: "https://learnenglish.britishcouncil.org/comment/191075" },
  cam: { t: "Guided learning hours", w: "Cambridge English", k: "Fuente oficial", u: "https://support.cambridgeenglish.org/hc/en-gb/articles/202838506-Guided-learning-hours" },
  cefr: { t: "Guide to the CEFR", w: "Cambridge University Press, 2013", k: "Guía", u: "https://cefr.schools.ac.cy/downloads/GuideToCEFR.pdf" },
  ohm: { t: "20.2 Ohm's Law: Resistance and Simple Circuits", w: "OpenStax, College Physics 2e", k: "Libro universitario", u: "https://openstax.org/books/college-physics-2e/pages/20-2-ohms-law-resistance-and-simple-circuits" },
  ohm2: { t: "Ohm's Law: Resistance and Simple Circuits", w: "Universidad de Florida Central", k: "Libro universitario", u: "https://pressbooks.online.ucf.edu/phy2054lt/chapter/ohms-law-resistance-and-simple-circuits/" },
  ohm3: { t: "Physics: Ohm's Law", w: "Fanshawe College", k: "Libro universitario", u: "https://ecampusontario.pressbooks.pub/fanshawecollegephysics/?p=1393" },
  ard: { t: "Blink", w: "Documentación de Arduino", k: "Guía del fabricante", u: "https://docs.arduino.cc/tutorials/uno-rev3/Blink" },
  ard2: { t: "Blink (tutorial)", w: "Arduino", k: "Guía del fabricante", u: "https://www.arduino.cc/en/Tutorial/Blink" },
  ard3: { t: "Built-in examples: Blink", w: "Arduino", k: "Guía del fabricante", u: "https://wiki-content.arduino.cc/en/Tutorial/BuiltInExamples/Blink" },
  app: {t:"Información de seguridad del iPhone", w:"Apple · Manejo, reparación y batería",k:"Fabricante",u:"https://support.apple.com/es-es/guide/iphone/iph301fc905/ios"},
  dun: { t: "Improving Students' Learning With Effective Learning Techniques", w: "Dunlosky y otros, Psychological Science in the Public Interest, 2013", k: "Revisión científica", u: "https://www.psychologicalscience.org/journals/pspi/1529100612453266/" },
  kent: { t: "All Study Strategies Not Created Equal", w: "Kent State University", k: "Resumen de los autores", u: "https://www.kent.edu/kent/news/success/all-study-strategies-not-created-equal-according-kent-state-researchers" },
  kent2: { t: "All Study Strategies Not Created Equal (técnicas con nota baja)", w: "Kent State University", k: "Resumen de los autores", u: "https://www.kent.edu/node/295736" }
};

// c: carrera · t: título · min: minutos · pre: intento previo · n: apuntes [texto, fuentes]
// ex: ejemplo inventado · pro: criterio de experto [texto, fuentes] · pra: práctica · alt: otra explicación · q: prueba
const L = {
ia1: { c: "ia", t: "Cómo escribe una IA", min: 12,
  pre: { q: "Le pides a una IA la fecha de nacimiento de un vecino tuyo. No la sabe. ¿Qué es lo más probable que pase si nadie le ha dicho que puede dudar?", o: ["Puede darte una fecha concreta y falsa", "Se queda siempre en silencio", "Busca en el registro civil"], a: 0 },
  n: [
    ["Un modelo de lenguaje aprende leyendo cantidades enormes de texto y practicando una sola cosa: predecir la palabra que viene después.", ["oai"]],
    ["En ese entrenamiento nadie marca cada frase como verdadera o falsa. Aprende cómo suena el texto, no qué es cierto.", ["oai"]],
    ["Lo que sigue un patrón, como la ortografía, lo aprende bien. Un dato suelto y casi al azar, como un cumpleaños, no tiene patrón que aprender, y ahí los errores son inevitables.", ["oai"]]
  ],
  ex: "Escribe «Muchas gracias por su…» y tu cabeza propone «atención». Eso es predecir. Ahora completa «La matrícula del coche de mi primo es…». Puedes inventar una que suene bien, pero no hay forma de deducirla.",
  pro: ["Un experto separa las preguntas en dos montones antes de usar la IA: las que se resuelven con patrones (redactar, ordenar, explicar) y las que piden un dato exacto. En el segundo montón siempre da él la fuente.", ["oai"]],
  pra: { x: "Piensa en «Analiza tu empresa con IA». Escribe tres cosas que la IA hará bien sola y tres datos de la empresa que nunca deberías dejar que se imagine.", m: 5 },
  alt: "Imagina un loro genial que ha oído todas las conversaciones del mundo. Sabe qué frase pega en cada momento, pero nunca ha comprobado ninguna. Si le preguntas algo raro, te suelta lo que mejor suena.",
  q: [
    { q: "¿Qué practica el modelo durante su primer entrenamiento?", o: ["A predecir la palabra siguiente", "A comprobar si las frases son ciertas", "A buscar las respuestas en internet"], a: 0, e: "Aprende prediciendo texto. La verdad de cada frase no va etiquetada." },
    { q: "¿Por qué falla más con un cumpleaños que con la ortografía?", o: ["Porque el cumpleaños no sigue ningún patrón que se pueda aprender", "Porque los números se le dan peor que las letras", "Porque tiene prohibido dar datos personales"], a: 0, e: "La ortografía se repite con reglas. Una fecha concreta es casi azar." },
    { q: "Vas a pedirle el número de empleados de una pyme. ¿Qué haces?", o: ["Le das tú el dato o el documento donde aparece", "Se lo preguntas dos veces para asegurarte", "Le pides que conteste muy seguro"], a: 0, e: "Si el dato es exacto, la fuente la pones tú." }
  ] },
ia2: { c: "ia", t: "Por qué se inventa cosas con tanta seguridad", min: 12,
  pre: { q: "En un examen tipo test sin penalización no sabes una pregunta. ¿Qué te conviene?", o: ["Responder al azar", "Dejarla en blanco", "Escribir «no lo sé»"], a: 0 },
  n: [
    ["Se llama alucinación a una afirmación falsa que suena creíble. Aparece incluso en preguntas sencillas.", ["oai"]],
    ["OpenAI sostiene que una causa es cómo se examina a los modelos: si solo cuentan los aciertos, arriesgar da más puntos que reconocer que no se sabe.", ["oai"]],
    ["No es inevitable en cada respuesta: un modelo puede abstenerse cuando no está seguro.", ["oai"]],
    ["Los modelos nuevos alucinan menos, pero siguen haciéndolo.", ["oai"]]
  ],
  ex: "Dos alumnos hacen el mismo test. Uno deja en blanco lo que no sabe y el otro lo responde todo a boleo. Si fallar no resta, el segundo saca más nota y parece que sabe más.",
  pro: ["Un experto cambia el premio: en el prompt deja claro que «no lo sé» es una respuesta buena y pide que separe lo seguro de lo dudoso.", ["oai"]],
  pra: { x: "Abre Claude y hazle una pregunta muy concreta sobre tu barrio. Repítela añadiendo: «Si no estás seguro, dilo y explica qué te falta». Escribe aquí qué cambió.", m: 6 },
  alt: "Es como el amigo que nunca dice «ni idea». No miente con mala intención: ha aprendido que contestar algo queda mejor que callarse.",
  q: [
    { q: "¿Qué es una alucinación?", o: ["Una afirmación falsa que suena creíble", "Una respuesta demasiado larga", "Un fallo de conexión"], a: 0, e: "El peligro está en que suena bien." },
    { q: "Según OpenAI, ¿qué empuja a los modelos a arriesgar?", o: ["Que se les puntúe solo por acertar", "Que tengan poca memoria", "Que los usuarios escriban mal"], a: 0, e: "Si el blanco vale cero y el intento puede acertar, conviene arriesgar." },
    { q: "¿Qué instrucción ayuda a evitar que la IA adivine cuando le faltan datos?", o: ["«Si no estás seguro, dilo»", "«Responde más rápido»", "«Escribe con más detalle»"], a: 0, e: "Así reconocer la duda deja de ser una mala respuesta." }
  ] },
ia3: { c: "ia", t: "Pedir bien: el prompt que funciona", min: 12,
  pre: { q: "¿Cuál de estos encargos le harías a un empleado nuevo en su primer día?", o: ["«Escribe un correo de 80 palabras a una clienta que se quejó del retraso; ofrece un 10 %»", "«Haz un correo bueno»", "«Ya sabes lo que quiero»"], a: 0 },
  n: [
    ["Cuanto más exacto eres con lo que quieres, mejor responde Claude.", ["prompt"]],
    ["Dar contexto mejora el resultado, igual que le pasaría a una persona: para qué es, quién lo leerá, qué hace que esté bien hecho.", ["prompt"]],
    ["Si la tarea tiene pasos, escríbelos numerados.", ["prompt"]],
    ["Con un encargo vago, el modelo rellena los huecos con detalles inventados.", ["prompt"]],
    ["La documentación recomienda incluir entre 3 y 5 ejemplos de lo que buscas.", ["prompt2"]]
  ],
  ex: "Vago: «Analiza esta panadería». Claro: «Eres consultor. Lee la web que te pego. Devuelve 1) tres tareas repetitivas que se podrían automatizar, 2) cuánto esfuerzo pide cada una, 3) qué dato te falta. Máximo 200 palabras. Lo leerá el dueño, que no sabe de tecnología».",
  pro: ["La prueba del compañero: enseña tu prompt a alguien que no conozca el tema. Si se lía, el modelo también.", ["prompt"]],
  pra: { x: "Escribe el prompt de tu informe «Analiza tu empresa con IA». Debe llevar: para quién es, pasos numerados, formato de salida y qué hacer si falta un dato.", m: 8 },
  alt: "Pedir a una IA es como encargar un bocadillo por teléfono. «Uno rico» te trae cualquier cosa. «Pan integral, tortilla, sin cebolla, cortado en dos» te trae el tuyo.",
  q: [
    { q: "¿Qué hace el modelo con los huecos de un encargo vago?", o: ["Los rellena con detalles inventados", "Te pregunta siempre antes de seguir", "Los deja en blanco"], a: 0, e: "Por eso los datos que importan van en el prompt." },
    { q: "¿En qué consiste la prueba del compañero?", o: ["En ver si alguien sin contexto entiende el prompt", "En pedir a otra persona que lo escriba", "En comparar dos modelos distintos"], a: 0, e: "Si una persona se confunde, el modelo también." },
    { q: "Quieres que todos los informes salgan con el mismo estilo. ¿Qué añades?", o: ["Entre 3 y 5 ejemplos buenos", "La palabra «profesional» varias veces", "Signos de exclamación"], a: 0, e: "Los ejemplos enseñan el estilo mejor que un adjetivo." }
  ] },
ia4: { c: "ia", t: "Automatización o agente: cuál te hace falta", min: 13,
  pre: { q: "Cada lunes recibes facturas y siempre haces lo mismo con ellas. ¿Qué necesitas?", o: ["Un proceso fijo, paso a paso", "Un agente que decida por su cuenta", "Un chat abierto"], a: 0 },
  n: [
    ["Un flujo de trabajo lleva la IA por un camino que alguien ha fijado antes en el código.", ["agents"]],
    ["Un agente decide él mismo qué pasos da y qué herramientas usa.", ["agents"]],
    ["El flujo es más previsible y regular en tareas bien definidas. El agente compensa cuando hace falta flexibilidad.", ["agents"]],
    ["Anthropic aconseja empezar por la solución más simple y complicarla solo si hace falta. A veces eso significa no construir ningún agente.", ["agents"]],
    ["Los equipos a los que mejor les fue usaban piezas sencillas que se combinan, no grandes plataformas.", ["agents"]]
  ],
  ex: "Flujo: llega un formulario, la IA lee la web, rellena una plantilla y tú la revisas. Agente: «Averigua por qué esta tienda pierde clientes», y él decide si mira las reseñas, los precios o los horarios.",
  pro: ["Un experto hace tres preguntas: ¿puedo escribir los pasos?, ¿qué pasa si se equivoca?, ¿me basta con un buen prompt? Solo si las tres apuntan ahí construye un agente.", ["agents"]],
  pra: { x: "Dibuja con frases el flujo de «Analiza tu empresa con IA»: qué entra, qué pasos da y qué sale. Marca en qué paso revisas tú antes de que le llegue al cliente.", m: 8 },
  alt: "El flujo es un tren: va por la vía y llega siempre. El agente es un taxista: elige la ruta. Para ir cada día al mismo sitio, coge el tren.",
  q: [
    { q: "¿Qué distingue a un agente?", o: ["Que decide él qué pasos da", "Que usa un modelo más caro", "Que funciona sin internet"], a: 0, e: "En un flujo, los pasos están fijados de antemano." },
    { q: "Tarea repetitiva y bien definida. ¿Qué eliges?", o: ["Un flujo fijo", "Varios agentes coordinados", "Un agente sin supervisión"], a: 0, e: "Es más previsible y sencillo de mantener." },
    { q: "¿Por dónde recomienda empezar Anthropic?", o: ["Por la solución más simple", "Por la plataforma más completa", "Por el agente más autónomo"], a: 0, e: "La complejidad se añade solo cuando demuestra que mejora el resultado." }
  ] },
ia5: { c: "ia", t: "Creatividad con IA sin sonar como todos", min: 12,
  pre: { q: "Cien personas piden ideas de cuento a la misma IA. ¿Cómo crees que salen los cien cuentos?", o: ["Mejor valorados, pero más parecidos entre sí", "Peores y todos distintos", "Idénticos palabra por palabra"], a: 0 },
  n: [
    ["En un experimento con relatos cortos, los que partían de ideas de una IA se valoraron como más creativos y mejor escritos.", ["doshi", "doshi2"]],
    ["La mejora fue mayor entre las personas que partían de menos creatividad.", ["doshi", "doshi2"]],
    ["A cambio, esos relatos se parecían más entre sí que los escritos solo por personas.", ["doshi"]],
    ["Una explicación posible es el anclaje: si empiezas por la idea de la máquina, te cuesta alejarte de ella.", ["doshi2"]]
  ],
  ex: "Pides a la IA un nombre para una barbería y te da «Estilo Urbano». Se lo ha dado a otros mil. Si antes escribes tú diez nombres malos sacados del barrio, del dueño y de sus clientes, ya tienes material que nadie más tiene.",
  pro: ["Un experto pone primero su materia prima y usa la IA después, para estirar, mezclar y criticar. Así gana la mejora sin quedarse anclado.", ["doshi2"]],
  pra: { x: "Diez minutos sin IA: escribe diez ideas para presentar «Analiza tu empresa con IA» a un dueño de bar. Luego pide a Claude que mezcle las dos más raras. Pega aquí el resultado que te gusta.", m: 10 },
  alt: "La IA es como la base de una pizza del súper: te sale mejor que si no sabes hacer masa, pero todas saben parecido. Lo que la hace tuya es lo que pones encima, y eso lo eliges antes de abrir el horno.",
  q: [
    { q: "¿Qué ganaron los relatos con ideas de la IA?", o: ["Mejor valoración en creatividad y escritura", "Más variedad entre ellos", "Más longitud"], a: 0, e: "Cada relato salió mejor valorado por separado." },
    { q: "¿Qué perdieron en conjunto los relatos que partieron de ideas de IA?", o: ["Variedad: se parecían más entre sí", "Corrección gramatical", "Interés para el lector"], a: 0, e: "Gana cada autor y pierde el conjunto." },
    { q: "¿Qué orden de trabajo probarías para reducir el anclaje a la primera idea de la IA?", o: ["Tus ideas primero y la IA después", "La IA primero y tú corriges", "Pedir cien ideas y elegir una"], a: 0, e: "Lo que escribes antes de mirar a la IA no está influido por ella." }
  ] },
ia6: { c: "ia", t: "Qué gana una empresa con la IA, con datos", min: 12,
  pre: { q: "Metes un asistente de IA en un equipo de atención al cliente. ¿Quién mejora más?", o: ["La gente con menos experiencia", "Los más veteranos", "Todos exactamente igual"], a: 0 },
  n: [
    ["Un estudio siguió a 5.172 agentes de atención al cliente a los que se fue dando un asistente de IA.", ["bryn"]],
    ["De media resolvieron un 15 % más de casos por hora.", ["bryn"]],
    ["Los menos expertos mejoraron en velocidad y en calidad. Los mejores ganaron poca velocidad y perdieron algo de calidad.", ["bryn"]],
    ["Los autores ven indicios de que el asistente reparte entre los nuevos lo que ya hacían bien los veteranos.", ["nber"]]
  ],
  ex: "En una clínica dental, la persona que lleva dos semanas en recepción tiene al lado las respuestas que daría la que lleva diez años. Ahí se nota. A la veterana puede estorbarle.",
  pro: ["Un consultor honrado no promete «un 15 % más» a cualquiera: ese dato es de atención al cliente. Busca primero en qué puesto hay gente nueva haciendo tareas que otros ya dominan.", ["bryn", "nber"]],
  pra: { x: "Elige una empresa que conozcas. Escribe: un puesto con gente nueva, la tarea que más repite y cómo medirías, en números, si la IA ayuda o no.", m: 8 },
  alt: "Es como darle al becario el cuaderno de trucos del jefe. El becario vuela. Al jefe, que ya se lo sabe, el cuaderno le aporta poco.",
  q: [
    { q: "¿Quién mejoró más en el estudio sobre atención al cliente con IA?", o: ["Los agentes con menos experiencia", "Los agentes más expertos", "Los supervisores"], a: 0, e: "La ayuda llega donde faltaba oficio." },
    { q: "¿Qué pasó con los agentes más expertos al recibir el asistente de IA?", o: ["Ganaron poca velocidad y perdieron algo de calidad", "Doblaron su rendimiento", "Dejaron el trabajo"], a: 0, e: "La IA no mejora por igual a todo el mundo." },
    { q: "Un cliente con un taller te pregunta cuánto ganará. ¿Qué respondes?", o: ["Que hay que medirlo en una tarea concreta suya", "Que un 15 %, está demostrado", "Que siempre se duplica"], a: 0, e: "El 15 % es de atención al cliente. No vale para cualquier negocio." }
  ] },
ia7: { c: "ia", t: "IA en clase sin que dejen de aprender", min: 12,
  pre: { q: "Das a tus alumnos un chat de IA para practicar y se lo quitas en el examen. ¿Qué esperas?", o: ["Que saquen peor nota que quienes practicaron sin IA", "Que saquen mucha mejor nota", "Que no se note nada"], a: 0 },
  n: [
    ["Un experimento con casi mil alumnos de secundaria en Turquía les dio un tutor con IA para practicar matemáticas.", ["bast", "whar"]],
    ["Con un chat normal resolvieron un 48 % mejor los ejercicios mientras lo tenían delante.", ["whar"]],
    ["Al quitárselo en el examen, ese grupo sacó un 17 % menos que quienes nunca lo usaron.", ["whar"]],
    ["Otro grupo usó un tutor pensado para proteger el aprendizaje, y ahí el daño casi desapareció.", ["bast"]]
  ],
  ex: "Mismo ejercicio, dos chats. Uno contesta «la respuesta es 12 amperios». El otro pregunta: «¿Qué dato te da el enunciado y qué ley los relaciona?». El segundo tarda más y enseña.",
  pro: ["Un docente experto no pregunta si deja usar IA. Pregunta qué parte del esfuerzo es la que enseña, y prohíbe que la IA haga justo esa.", ["bast", "whar"]],
  pra: { x: "Escribe las instrucciones de un tutor para tus alumnos de Instalaciones Eléctricas: que nunca dé la solución, que pregunte primero qué han intentado y que solo dé una pista cada vez.", m: 8 },
  alt: "Es ir al gimnasio y que el monitor levante la pesa por ti. La sesión sale perfecta, y el día de la mudanza no puedes con la caja.",
  q: [
    { q: "En el experimento de matemáticas, ¿qué ocurrió al practicar con el chat sin protección?", o: ["Resolvían mejor los ejercicios", "Resolvían peor los ejercicios", "No cambió nada"], a: 0, e: "Parecía que aprendían, porque la práctica salía bien." },
    { q: "En el experimento de matemáticas, ¿qué pasó al retirar el chat sin protección para el examen?", o: ["Rindieron peor que quienes no la usaron", "Mantuvieron la mejora", "Empataron"], a: 0, e: "Usaron la IA como muleta." },
    { q: "En el experimento de matemáticas, ¿qué redujo el perjuicio observado al retirar la IA?", o: ["Un tutor diseñado para proteger el aprendizaje", "Prohibir los móviles", "Dar más ejercicios"], a: 0, e: "Cambia el diseño, no solo el permiso." }
  ] },
ia8: { c:"ia", t:"Cómo identificar un asistente de IA", min:8,
  pre:{open:true,q:"Un chatbot comercial parece una persona. ¿Cuándo explicarías que es una IA?"},
  n:[["En una interacción directa ordinaria, el proveedor debe diseñar el sistema para que se sepa que es IA. Se exceptúan los casos en que resulte evidente para una persona razonablemente informada, atenta y perspicaz en ese contexto.",["reglamento"]],
     ["La información debe ser clara y distinguible. Debe respetar los requisitos de accesibilidad y llegar, como tarde, en la primera interacción o exposición.",["reglamento"]]],
  ex:"En una escuela, un chat con nombre humano comienza con «Soy el asistente de IA del campus. Puedo consultar los horarios». Así identifica su naturaleza antes de la primera consulta.",
  pra:{x:"Redacta el primer mensaje de tu asistente de reservas. Explica por qué el aviso se distingue del resto.",m:5},
  alt:"Piensa en el primer contacto. Un aviso oculto al final puede llegar tarde.",
  q:[
    {q:"En un chat comercial que parece humano, ¿quién debe diseñar el sistema para informar?",o:["El proveedor","El visitante","Solo la primera persona que pregunte"],a:0,e:"La regla de diseño recae en el proveedor."},
    {q:"¿Cuándo debe llegar como tarde el aviso de que se interactúa con un sistema de IA?",o:["En la primera interacción","Al cerrar la cuenta","Al final del trimestre"],a:0,e:"Piensa en cuándo se inicia el contacto."},
    {q:"¿Qué excepción al aviso de interacción con IA contempla el artículo 50.1 del Reglamento (UE) 2024/1689 de Inteligencia Artificial en un chat comercial?",o:["Que resulte evidente que es IA","Que haya pocas visitas","Que sea un chat gratuito"],a:0,e:"Importa qué resulta evidente para una persona razonablemente informada, atenta y perspicaz."}
  ] },

en1: { c: "en", t: "I have done o I did: el error más español", min: 10,
  pre: { q: "¿Cuál suena bien?", o: ["I finished the report yesterday.", "I have finished the report yesterday.", "I have finish the report yesterday."], a: 0 },
  n: [
    ["El present perfect se forma con have o has y el participio: I have worked.", ["bcpp"]],
    ["Se usa para algo que pasó y todavía importa ahora: I can't get in. I've lost my keys.", ["bcpp"]],
    ["No va con expresiones de un tiempo pasado que ya terminó, como yesterday o last year.", ["bcpp"]],
    ["Si sitúas el hecho en un periodo pasado ya cerrado, usa el pasado simple.", ["bcpp2"]]
  ],
  ex: "I've built an app (la tengo, te la puedo enseñar). I built an app in 2025 (cuento cuándo la hice).",
  pro: ["Truco de examen: antes de elegir el tiempo, busca la expresión de tiempo de la frase. Si hay una fecha cerrada, ya tienes la respuesta.", ["bcpp", "bcpp2"]],
  pra: { x: "Write four sentences about your projects: two with «I've…» and two with a date and the past simple. Then say them aloud.", m: 5, lang: "en" },
  say: ["I've built three apps this year.", "I built my first app in October.", "I've never worked in English before.", "I worked with a small company last month."],
  alt: "Piensa en dos cajas. Caja cerrada con fecha: yesterday, in 2025, last week. Ahí va did. Caja que sigue abierta: today, this year, ever, never. Ahí va have done.",
  q: [
    { q: "We ___ a new client last week.", o: ["found", "have found", "have find"], a: 0, e: "Last week ya terminó: pasado simple." },
    { q: "I ___ my keys, so I can't get in.", o: ["have lost", "lose", "am losing"], a: 0, e: "El resultado importa ahora: no puedo entrar." },
    { q: "___ you ever ___ a chatbot?", o: ["Have / built", "Did / built", "Are / building"], a: 0, e: "Ever pregunta por toda tu vida hasta hoy." }
  ] },
en2: { c: "en", t: "Presentarte: I work o I'm working", min: 10,
  pre: { q: "Te preguntan a qué te dedicas. ¿Qué dices?", o: ["I teach at a vocational school.", "I'm teach at a vocational school.", "I teaching at a vocational school."], a: 0 },
  n: [
    ["Para rutinas y hechos generales se usa normalmente el present simple: I teach.", ["bcrt"]],
    ["El present continuous sirve para lo que ves como temporal: I'm working in London for the next two weeks.", ["bcpc"]],
    ["También sirve para planes ya organizados: What are you doing next week?", ["bcpc"]],
    ["Verbos como understand, know, need o want no suelen ir en continuo: I understand, no I'm understanding.", ["bcst"]]
  ],
  ex: "I'm a teacher. I teach digital skills in Madrid. At the moment I'm building a tool for small companies. I need feedback from real users.",
  pro: ["Un hablante con soltura cambia de tiempo para dar información: simple para quién eres, continuo para en qué andas ahora.", ["bcrt", "bcpc"]],
  pra: { x: "Record or write your 30-second introduction: who you are (simple), what you're building now (continuous) and what you need (a stative verb).", m: 6, lang: "en" },
  say: ["I teach digital skills in Madrid.", "At the moment I'm building a tool for small companies.", "I need feedback from real users.", "What are you working on?"],
  alt: "Simple es la foto del carné: lo que eres siempre. Continuo es el vídeo: lo que pasa estos días. Y saber, querer o necesitar no se mueven, así que nunca salen en el vídeo.",
  q: [
    { q: "I ___ in Getafe. I was born here.", o: ["live", "am living", "living"], a: 0, e: "Es un hecho estable: present simple." },
    { q: "This month I ___ on an AI project.", o: ["am working", "works", "am work"], a: 0, e: "This month lo presenta como temporal." },
    { q: "Sorry, I ___ what you mean.", o: ["don't understand", "am not understanding", "not understand"], a: 0, e: "Understand es un verbo de estado." }
  ] },
en3: { c: "en", t: "Qué título sacar y cuántas horas pide", min: 8,
  pre: { q: "¿Cuántas horas guiadas calcula Cambridge para subir un nivel?", o: ["Unas 200", "Unas 20", "Unas 2.000"], a: 0 },
  n: [
    ["El Marco europeo (MCER, CEFR en inglés) ordena los niveles de A1 a C2.", ["cefr"]],
    ["Cambridge calcula unas 200 horas guiadas para pasar de un nivel al siguiente.", ["cam"]],
    ["Desde cero, el B2 ronda las 500-600 horas acumuladas y el C1 las 700-800.", ["cefr", "cam"]],
    ["Son orientativas: cambian según la persona y los idiomas que ya ha estudiado.", ["cam"]],
    ["B2 First certifica un B2 y C1 Advanced un C1.", ["cam"]]
  ],
  ex: "Con 3 horas a la semana juntas unas 78 en seis meses: menos de medio nivel. Si además haces en inglés parte de las lecciones de IA, sumas horas sin buscar más hueco.",
  pro: ["Quien aprueba a la primera no se apunta por ilusión: hace un examen de muestra con reloj y reserva fecha cuando lo aprueba con margen.", ["cam"]],
  pra: { x: "Escribe qué título quieres, para qué lo quieres y tu nivel según la prueba de la app. Calcula: horas que faltan ÷ horas por semana = semanas.", m: 5 },
  alt: "Es como preparar una maratón: no importa cuánto corriste un domingo, sino los kilómetros que acumulas. Cada nivel son unos 200 «kilómetros».",
  q: [
    { q: "Según Cambridge, ¿cuántas horas guiadas puede llevar subir un nivel de inglés?", o: ["200", "50", "1.000"], a: 0, e: "Es la estimación de Cambridge, y es orientativa." },
    { q: "Estás en B1 y quieres B2 con 4 horas por semana. ¿Cuánto tardas?", o: ["Alrededor de un año", "Un mes", "Cinco años"], a: 0, e: "200 ÷ 4 = 50 semanas." },
    { q: "¿Qué examen certifica un C1?", o: ["C1 Advanced", "B2 First", "Cualquiera de los dos"], a: 0, e: "Cada examen está alineado con su nivel." }
  ] },
en4: { c: "en", t: "Explain your AI project in English", min: 12,
  pre: { q: "«Keep it simple» means…", o: ["No lo compliques", "Guárdalo en un sitio", "Hazlo gratis"], a: 0 },
  n: [
    ["A workflow follows steps that somebody fixed in advance. An agent chooses its own steps.", ["agents"]],
    ["Start with the simplest solution. Add complexity only when you need it.", ["agents"]],
    ["For a well-defined task, a workflow is more predictable.", ["agents"]],
    ["Some projects don't need an agent at all.", ["agents"]]
  ],
  ex: "Useful words: workflow (flujo), step (paso), in advance (de antemano), to rely on (depender de), feedback (opinión de quien lo usa), to ship (sacar, publicar).",
  pro: ["When an expert explains a project, they say the problem first, then the solution, then the limit: “It saves time, but a person checks every report.”", ["agents"]],
  pra: { x: "Explain «Analiza tu empresa con IA» in five sentences: the problem, who has it, what your tool does, how many steps it has and who checks the result.", m: 8, lang: "en" },
  say: ["Small companies waste hours on repetitive tasks.", "My tool reads their website and writes a short report.", "It's a simple workflow with three steps.", "I check every report before I send it."],
  alt: "Cinco frases, cinco huecos: The problem is… / It happens to… / My tool… / It has … steps. / I check…. Rellénalos con palabras que ya sabes y no traduzcas del español.",
  q: [
    { q: "An agent ___ its own steps.", o: ["chooses", "choose", "choosing"], a: 0, e: "An agent = it: tercera persona, con -s." },
    { q: "«In advance» means…", o: ["de antemano", "por adelanto de dinero", "avanzado"], a: 0, e: "Steps fixed in advance: pasos fijados antes." },
    { q: "Your task is always the same. What do you need?", o: ["A workflow", "An agent with no limits", "A bigger model"], a: 0, e: "A well-defined task fits a workflow." }
  ] },

ci1: { c: "ci", t: "El permiso es lo que te separa de un delito", min: 10,
  pre: { q: "Entras en un sistema ajeno saltándote su protección, solo para mirar. En España…", o: ["Puede ser delito aunque no toques nada", "Es legal si no robas nada", "Es legal si luego avisas"], a: 0 },
  n: [
    ["El artículo 197 bis del Código Penal (Ley Orgánica 10/1995) castiga acceder sin autorización a un sistema de información vulnerando las medidas que lo protegen.", ["cp"]],
    ["También castiga facilitar ese acceso a otra persona y quedarse dentro contra la voluntad de quien puede echarte.", ["cp"]],
    ["La pena va de seis meses a dos años de prisión.", ["cp"]],
    ["Interceptar transmisiones que no son públicas, sin permiso y con medios técnicos, se castiga con tres meses a dos años de prisión o con multa.", ["cp"]]
  ],
  ex: "Tu colega te deja su router para practicar: hay permiso. El vecino dejó la clave por defecto: no lo hay, aunque sea facilísimo.",
  pro: ["En este ejercicio documenta quién autoriza, qué sistemas entran y en qué fechas. Es una forma de dejar constancia del permiso. El artículo 197 bis.1 del Código Penal se refiere a la autorización.", ["cp"]],
  pra: { x: "Redacta la autorización para vuestro laboratorio del local: quién autoriza, qué equipos entran, cuáles no y qué días. Que la firme el dueño de cada equipo. Después contrasta el artículo en el BOE.", m: 8, link: ["Código Penal en el BOE", "https://boe.es/eli/es/lo/1995/11/23/10/con"] },
  alt: "Un cerrajero y un ladrón usan la misma ganzúa. Al cerrajero lo ha llamado el dueño de la casa, y lo puede demostrar.",
  q: [
    { q: "¿Qué condiciones contempla el artículo 197 bis.1 del Código Penal para el acceso no autorizado a un sistema?", o: ["Falta de autorización y saltarse la protección", "Usar un programa gratuito", "Hacerlo de noche"], a: 0, e: "Son los dos requisitos del primer apartado." },
    { q: "Pasas a un amigo la forma de entrar en un sistema ajeno protegido. ¿Y tú?", o: ["También puedes responder: facilitar el acceso se castiga", "Nada, entró él", "Solo si cobraste"], a: 0, e: "El artículo incluye facilitar el acceso a otro." },
    { q: "Para dejar constancia del permiso y sus límites, ¿qué pedirías a la empresa?", o: ["Autorización por escrito con su alcance", "Permiso de palabra de un empleado", "Nada si es gratis"], a: 0, e: "Quién, qué y cuándo, por escrito." }
  ] },
ci2: { c: "ci", t: "Contraseñas: gana la larga", min: 10,
  pre: { q: "¿Cuál aguanta mejor?", o: ["farola tranvía queso domingo", "P@ssw0rd!", "Getafe1"], a: 0 },
  n: [
    ["La longitud es uno de los factores principales de una contraseña. Las cortas caen por fuerza bruta o por diccionario.", ["nist"]],
    ["Obligar a poner mayúsculas y símbolos ayuda menos de lo que parece, porque la gente es previsible: password pasa a Password1 y luego a Password1!.", ["nist"]],
    ["Una frase de varias palabras suele ser una buena forma de conseguir longitud.", ["nist"]],
    ["Los sistemas deben rechazar las contraseñas que ya aparecen en listas de comunes o filtradas.", ["nistb", "nist"]],
    ["La guía de 2025 sube a 15 caracteres el mínimo cuando la contraseña es la única protección y descarta cambiarla cada cierto tiempo por rutina.", ["nistb"]]
  ],
  ex: "«Getafe2026!» cumple casi todas las normas antiguas y cae pronto: ciudad, año y exclamación. Cuatro palabras sin relación son más largas y más fáciles de recordar.",
  pro: ["Quien audita no prueba combinaciones al azar: empieza por lo que la gente hace siempre. Por eso la defensa es salirse del patrón.", ["nist"]],
  pra: { x: "Revisa tus tres cuentas más importantes. Escribe solo si cada una es larga, única y tiene segundo factor. No escribas aquí ninguna contraseña.", m: 8 },
  alt: "Una cerradura con una pieza rara se abre igual si solo tiene tres piezas. Una con veinte piezas normales cuesta mucho más. Añade piezas, no rarezas.",
  q: [
    { q: "Según el NIST, ¿qué característica de una contraseña es un factor principal de fortaleza?", o: ["La longitud", "Los símbolos", "Cambiarla cada mes"], a: 0, e: "Las cortas caen por fuerza bruta o diccionario." },
    { q: "¿Por qué ayudan poco las reglas de símbolos?", o: ["Porque la gente las cumple siempre igual", "Porque los símbolos no se guardan", "Porque son ilegales"], a: 0, e: "Password1! es el ejemplo típico." },
    { q: "Una web rechaza tu contraseña porque salió en una filtración. ¿Hace bien?", o: ["Sí, es lo que pide la norma", "No, es tu decisión", "Solo si es un banco"], a: 0, e: "Hay que compararla con una lista de contraseñas filtradas." }
  ] },
ci3: { c: "ci", t: "Phishing: cómo desmontarlo en un minuto", min: 10,
  pre: { q: "Correo del «banco»: tu cuenta se bloquea hoy si no entras en este enlace. ¿Qué te delata el engaño?", o: ["La prisa y el enlace", "Que el banco tenga tu correo", "Que esté en español"], a: 0 },
  n: [
    ["Con la urgencia buscan que decidas deprisa y caigas.", ["inc1"]],
    ["El enlace lleva a una web falsa donde te piden datos o contraseñas.", ["inc1"]],
    ["El remitente se puede falsificar: es la técnica llamada email spoofing. Que parezca el banco no prueba nada.", ["inc2"]],
    ["Si dudas, contacta con la entidad por otro medio.", ["inc3"]],
    ["INCIBE atiende gratis en el 017 y por WhatsApp en el 900 116 117.", ["inc4"]]
  ],
  ex: "«Su paquete no ha podido ser entregado. Pague 1,99 € en las próximas 2 horas». Prisa, enlace y un importe pequeño que no te hace dudar.",
  pro: ["Un experto no juzga si el correo parece real. Va por otro camino: abre él la web o llama al número que ya tenía.", ["inc3"]],
  pra: { x: "Busca en tu correo no deseado un mensaje sospechoso, sin abrir enlaces ni adjuntos. Apunta: qué prisa mete, qué remitente muestra y qué pide.", m: 6 },
  alt: "Es el timo de la puerta: «soy del gas, abra rápido». No discutas si el uniforme es bueno. Cierra y llama tú a la compañía.",
  q: [
    { q: "¿Para qué sirve la urgencia en un phishing?", o: ["Para que decidas sin pensar", "Para ahorrar tiempo al banco", "Para cumplir la ley"], a: 0, e: "La prisa tapa las señales." },
    { q: "El remitente es exactamente el de tu banco. ¿Es auténtico?", o: ["No tiene por qué: se puede falsificar", "Sí, siempre", "Sí, si lleva logotipo"], a: 0, e: "Es la técnica del email spoofing." },
    { q: "¿Qué haces ante un correo bancario que sospechas que es phishing?", o: ["Contactar con la entidad por otro medio", "Responder al correo y preguntar", "Abrir el enlace en incógnito"], a: 0, e: "Cambia de canal y el engaño se cae." }
  ] },

el1: { c: "el", t: "Voltaje, corriente y resistencia", min: 11,
  pre: { q: "Mismo voltaje, el doble de resistencia. ¿Qué pasa con la corriente?", o: ["Baja a la mitad", "Se dobla", "No cambia"], a: 0 },
  n: [
    ["La ley de Ohm une tres cosas: corriente = voltaje ÷ resistencia, o I = V/R.", ["ohm"]],
    ["El voltaje es la causa y la corriente el efecto.", ["ohm"]],
    ["Si doblas la resistencia, la corriente baja a la mitad.", ["ohm2"]],
    ["Un ohmio equivale a un voltio por amperio.", ["ohm"]],
    ["Se parece al agua: la fuente es la bomba que da presión y la resistencia, un tubo que limita el paso.", ["ohm3"]]
  ],
  ex: "Faro de coche: 12 V y 2,5 A. Resistencia = 12 ÷ 2,5 = 4,8 ohmios.",
  pro: ["Quien repara no empieza cambiando piezas: calcula qué debería medir y busca dónde la medida no cuadra.", ["ohm"]],
  pra: { x: "Calcula y escribe el resultado: a) pila de 9 V con 450 ohmios, ¿corriente? b) 5 V y 0,02 A, ¿resistencia? Solo en papel, sin tocar enchufes.", m: 6 },
  alt: "Manguera de jardín: abrir más el grifo es subir el voltaje, pisar la manguera es subir la resistencia, y el agua que sale es la corriente.",
  q: [
    { q: "12 V y 6 ohmios. ¿Corriente?", o: ["2 A", "72 A", "0,5 A"], a: 0, e: "12 ÷ 6 = 2." },
    { q: "Quieres menos corriente con la misma pila. ¿Qué haces?", o: ["Poner más resistencia", "Poner menos resistencia", "Dar la vuelta a la pila"], a: 0, e: "I = V/R: si R sube, I baja." },
    { q: "5 V y 0,01 A. ¿Resistencia?", o: ["500 ohmios", "50 ohmios", "0,05 ohmios"], a: 0, e: "5 ÷ 0,01 = 500." }
  ] },
el2: { c: "el", t: "Tu primer LED con Arduino", min: 12,
  pre: { q: "¿Para qué va una resistencia junto al LED?", o: ["Para limitar la corriente", "Para que brille más", "De adorno"], a: 0 },
  n: [
    ["El ejemplo Blink enciende y apaga cada segundo el LED que ya trae la placa. No necesitas montar nada.", ["ard"]],
    ["El ejemplo Blink de Arduino usa una resistencia de 220 ohmios para limitar la corriente del LED externo en el montaje descrito.", ["ard2"]],
    ["La pata larga del LED es la positiva (ánodo) y va hacia la resistencia. La corta va a GND.", ["ard3"]],
    ["En el ejemplo, aumentar la resistencia reduce la corriente si la tensión en ella se mantiene.", ["ohm", "ard3"]]
  ],
  ex: "Un LED rojo se queda unos 2 V. Sobran 3 V para la resistencia: 3 ÷ 220 = 0,0136 A, unos 14 miliamperios.",
  pro: ["Antes de dar corriente, un técnico sigue el camino con el dedo: pin, resistencia, pata larga, pata corta, GND. Si el dedo se pierde, el circuito también.", ["ard3"]],
  pra: { x: "Si tienes Arduino: carga Blink y cambia el tiempo a 200 milisegundos. Si no tienes: dibuja el circuito y escribe el recorrido de la corriente. ¿Qué has visto?", m: 12 },
  alt: "El LED es una bombilla glotona: si no le pones freno, traga corriente hasta estropearse. La resistencia es el freno.",
  q: [
    { q: "En el ejemplo Blink de Arduino con LED externo, ¿qué pata va hacia la resistencia?", o: ["La larga", "La corta", "Da igual"], a: 0, e: "La larga es la positiva." },
    { q: "Quieres probar Blink sin comprar nada más que la placa. ¿Puedes?", o: ["Sí, con el LED que ya trae", "No, hace falta un LED externo", "Solo con una pila"], a: 0, e: "La mayoría de placas llevan uno integrado." },
    { q:"Si la tensión sobre la resistencia se mantiene y duplicas su valor, ¿qué ocurre con la corriente?",o:["Se reduce a la mitad","Se duplica","Se mantiene"],a:0,e:"En I = V/R, el denominador se duplica." }
  ] },
el3: { c:"el",t:"Cuándo parar ante una batería dañada",min:8,
  pre:{open:true,q:"Sospechas que la batería de un iPhone ha sufrido daños. ¿Qué harías primero?"},
  n:[["Apple indica que dejes de usar el iPhone si sospechas daños en el dispositivo o su batería. Puede sobrecalentarse o causar lesiones.",["app"]],
     ["La sustitución corresponde a personal cualificado. Las baterías deben reciclarse o desecharse por separado de la basura doméstica según las normas locales.",["app"]]],
  ex:"Tras una caída, una alumna sospecha que su iPhone está dañado. Deja de usarlo y contacta con el servicio técnico. La clase continúa con un caso en papel.",
  alt:"Basta la sospecha para interrumpir el uso. El diagnóstico se deja a personal cualificado.",
  pra:{x:"Redacta para tu aula una tarjeta de actuación ante sospecha de daño en un iPhone. No manipules ningún equipo.",m:5},
  q:[
    {q:"¿Cuándo se debe interrumpir el uso según Apple?",o:["Al sospechar daños","Solo al agotar la batería","Tras abrir el móvil"],a:0,e:"La sospecha basta para dejar de utilizarlo."},
    {q:"Según Apple, ¿quién debe sustituir la batería de un iPhone?",o:["Personal cualificado","Cualquier alumno","Quien tenga un cable"],a:0,e:"Una sustitución inadecuada puede causar daños y lesiones."},
    {q:"¿Cómo se desecha una batería?",o:["Por separado según las normas locales","En la basura doméstica","Junto al papel"],a:0,e:"Apple indica gestionarla por separado de la basura doméstica."}
  ] }
};

// Temarios. Un elemento "@id" es una lección ya escrita; el resto se prepara dentro de la app con fuentes.
const K = [
  { id: "ia", n: "Inteligencia artificial", h: 4, fin: "Un producto tuyo con IA que alguien ya haya pagado.", subs: [
    { n: "Cómo funciona", t: ["@ia1", "@ia2", "Qué es un token y qué es la ventana de contexto", "Cómo se entrena un modelo, sin matemáticas", "Modelos de imagen, voz y vídeo"] },
    { n: "Pedir y dirigir", t: ["@ia3", "Dar ejemplos y formatos de salida", "Trabajar con documentos largos", "Comprobar lo que dice una IA", "Guardar tu forma de trabajar en instrucciones"] },
    { n: "Agentes y automatización", t: ["@ia4", "Dar herramientas a un modelo", "Automatizar un proceso de oficina", "Medir si una automatización merece la pena", "Riesgos: instrucciones escondidas en un texto"] },
    { n: "Creatividad aplicada a la IA", t: ["@ia5", "Combinar ideas que no se tocan", "Dirección de arte con IA", "Guion y narrativa con IA", "Tener criterio: elegir entre cien opciones"] },
    { n: "IA para modernizar empresas", t: ["@ia6", "Entrevistar a un dueño de pyme", "Encontrar la tarea que más tiempo quita", "Escribir un informe que se entienda", "Acompañar el cambio en un equipo"] },
    { n: "IA en el aula", t: ["@ia7", "Diseñar tutores que no dan la solución", "Evaluar cuando hay IA", "Adaptar materiales a cada alumno"] },
    { n: "Ética y ley", t: ["@ia8", "Protección de datos al usar IA", "Derechos de autor e IA", "Sesgos y decisiones sobre personas"] },
    { n: "Crear productos con IA", t: ["De la idea a la primera versión", "Claude Code desde cero", "Publicar y guardar versiones", "Probar con usuarios reales"] },
    { n: "Monetizar", t: ["Validar antes de construir", "Poner precio a un servicio", "Conseguir los tres primeros clientes", "Contratos y facturas básicas en España"] }
  ] },
  { id: "en", n: "Inglés", h: 3, fin: "Una conversación de 15 minutos sobre tu proyecto y un título oficial.", subs: [
    { n: "Hablar", t: ["@en2", "Hacer preguntas sin bloquearte", "Ganar tiempo mientras piensas", "Dar tu opinión y discrepar", "Contar una historia en pasado"] },
    { n: "Gramática que se nota", t: ["@en1", "Condicionales para negociar", "Hablar del futuro", "Phrasal verbs de trabajo", "Los errores típicos en español"] },
    { n: "Inglés técnico", t: ["@en4", "Leer documentación", "Escribir un correo a un cliente", "Vocabulario de ciberseguridad", "Vocabulario de electrónica"] },
    { n: "Título oficial", t: ["@en3", "Cómo es la parte de hablar", "Writing: un ensayo con estructura", "Listening: escuchar con plan", "Simulacro con reloj"] }
  ] },
  { id: "ci", n: "Ciberseguridad", h: 2, fin: "El informe completo de una máquina de laboratorio.", ext: { t: "Ciberlocal, tu primer curso", d: "20 lecciones con tus colegas. Aún no llevan fuentes.", u: "https://claude.ai/artifact/8rG8Hjom2Qdn2b5sqpFq2E" }, subs: [
    { n: "Bases y ley", t: ["@ci1", "@ci2", "@ci3", "Copias de seguridad que sirven"] },
    { n: "Redes", t: ["Direcciones IP y routers", "Puertos y servicios", "DNS y HTTPS", "Leer el tráfico de tu propia red"] },
    { n: "Linux", t: ["Moverte por la terminal", "Usuarios y permisos", "Procesos y registros"] },
    { n: "Web", t: ["Cómo funciona una web por dentro", "Los diez riesgos de OWASP", "Sesiones y accesos", "Laboratorio de práctica en tu equipo"] },
    { n: "Oficio", t: ["Las fases de una prueba de seguridad", "Escribir un informe que se entienda", "Avisar de un fallo de forma responsable", "Certificaciones de entrada"] },
    { n: "Seguridad de la IA", t: ["Inyección de instrucciones", "Qué no contarle a una IA", "Revisar código con Claude"] }
  ] },
  { id: "el", n: "Electrónica", h: 1, fin: "Un aparato reparado y un montaje con Arduino que funcione.", subs: [
    { n: "Base común", t: ["@el1", "Circuitos en serie y en paralelo", "Usar el multímetro", "Condensadores, diodos y transistores", "Soldar con seguridad"] },
    { n: "Arduino y robótica", t: ["@el2", "Leer un botón", "Sensores de luz y temperatura", "Mover un servo"] },
    { n: "Reparar móviles y consolas", t: ["@el3", "Diagnosticar antes de abrir", "Cambiar una pantalla", "Limpieza y drift en mandos", "Reacondicionar para vender"] },
    { n: "Electricidad y automatismos", t: ["Seguridad eléctrica y las cinco reglas de oro", "Leer un esquema eléctrico", "Contactores y relés", "Qué es un autómata programable"] },
    { n: "Hardware y ciberseguridad", t: ["Qué es el firmware", "Raspberry Pi como laboratorio", "Seguridad de los aparatos conectados"] }
  ] }
];

const FOL = { t: "Oposición FOL Madrid 2027", u: "https://claude.ai/artifact/41uXChoivWs52WomRhwQwN" };

// Prueba de nivel. l: lección que se puede saltar directamente a la prueba si se acierta. lv: nivel de inglés.
const N = {
  ia: [
    { q: "¿Qué predice un modelo de lenguaje al escribir?", o: ["La palabra siguiente", "La respuesta verificada", "La intención del usuario"], a: 0, l: "ia1" },
    { q: "¿Qué es una alucinación?", o: ["Un dato falso que suena creíble", "Una imagen generada", "Un fallo del servidor"], a: 0, l: "ia2" },
    { q: "Para que 20 textos salgan con el mismo estilo, lo más eficaz es…", o: ["Dar varios ejemplos", "Pedir que sea profesional", "Escribir en mayúsculas"], a: 0, l: "ia3" },
    { q: "¿Quién decide los pasos en un flujo de trabajo?", o: ["Quien lo programó", "El modelo", "El usuario final"], a: 0, l: "ia4" },
    { q: "Si mucha gente parte de ideas de la misma IA, el conjunto tiende a ser…", o: ["Más parecido", "Más variado", "Más corto"], a: 0, l: "ia5" },
    { q: "Con un asistente de IA en atención al cliente, ¿quién mejoró más?", o: ["Los menos expertos", "Los más expertos", "Nadie"], a: 0, l: "ia6" },
    { q: "En el experimento de matemáticas de la lección, ¿qué ocurrió al retirar el chat sin protección?", o: ["Se rinda peor", "Se rinda mejor", "No cambie nada"], a: 0, l: "ia7" },
    { q: "¿Qué artículo del Reglamento de IA obliga a avisar de que hablas con una IA?", o: ["El 50", "El 4", "El 197 bis"], a: 0, l: "ia8" }
  ],
  en: [
    { q: "She ___ coffee every morning.", o: ["drinks", "drink", "is drinking"], a: 0, lv: "A2", l: "en2" },
    { q: "There isn't ___ milk left.", o: ["any", "some", "many"], a: 0, lv: "A2" },
    { q: "I ___ in this city since 2010.", o: ["have lived", "live", "am living"], a: 0, lv: "B1", l: "en1" },
    { q: "If it rains, we ___ at home.", o: ["will stay", "would stay", "stayed"], a: 0, lv: "B1" },
    { q: "By the time you arrive, I ___ the report.", o: ["will have finished", "have finished", "finish"], a: 0, lv: "B2" },
    { q: "I'd rather you ___ him yet.", o: ["didn't tell", "don't tell", "not tell"], a: 0, lv: "B2" },
    { q: "Hardly ___ the meeting when the alarm went off.", o: ["had we started", "we had started", "did we started"], a: 0, lv: "C1" },
    { q: "___ it not been for your help, I would have failed.", o: ["Had", "If", "Has"], a: 0, lv: "C1" }
  ],
  ci: [
    { q: "¿Qué necesitas antes de probar la seguridad de un sistema ajeno?", o: ["Autorización por escrito", "Una VPN", "Un buen ordenador"], a: 0, l: "ci1" },
    { q: "¿Qué refuerza más una contraseña?", o: ["Que sea larga", "Que lleve un símbolo", "Cambiarla cada mes"], a: 0, l: "ci2" },
    { q: "Un correo muestra el remitente exacto de tu banco. Eso prueba que…", o: ["Nada: se puede falsificar", "Es auténtico", "Tu banco fue atacado"], a: 0, l: "ci3" }
  ],
  el: [
    { q: "10 V y 5 ohmios. ¿Corriente?", o: ["2 A", "50 A", "0,5 A"], a: 0, l: "el1" },
    { q: "En un LED, la pata larga es…", o: ["La positiva", "La negativa", "La de tierra"], a: 0, l: "el2" },
    { q: "¿Qué indica Apple si sospechas daños en la batería del iPhone?", o: ["Dejar de usarlo", "Seguir utilizándolo", "Esperar a que se agote"], a: 0, l: "el3" }
  ]
};

const E = [
  { id: "p1", n: "Analiza tu empresa con IA", h: [
    { id: "p1a", d: "2026-12-27", t: "Una frase y tres nombres", x: "Escribe a quién ayudas y qué problema le quitas, en una frase. Añade tres negocios que conozcas en persona." },
    { id: "p1b", d: "2027-01-03", t: "Un informe hecho a mano", x: "Haz el informe de uno de ellos, con su permiso. Una página: tres tareas que automatizar y por cuál empezar." },
    { id: "p1c", d: "2027-01-10", t: "El prompt que lo repite", x: "Convierte ese informe en un prompt con pasos, ejemplo y qué hacer si falta un dato." },
    { id: "p1d", d: "2027-01-17", t: "La página para pedirlo", x: "Una página con formulario corto, aviso de que usas IA y qué haces con los datos." },
    { id: "p1e", d: "2027-01-24", t: "Cinco opiniones reales", x: "Enseña el informe a cinco dueños. Apunta sus palabras exactas y si pagarían." },
    { id: "p1f", d: "2027-01-31", t: "La primera oferta con precio", x: "Una oferta concreta: qué incluye, cuánto cuesta y en cuántos días. Enviada a una persona." }
  ] },
  { id: "p2", n: "Software para profesores", h: [
    { id: "p2a", d: "2027-02-07", t: "Cinco conversaciones", x: "Habla con cinco profesores. Pregunta qué les quita más tiempo, sin contarles tu idea." },
    { id: "p2b", d: "2027-02-14", t: "Una sola función", x: "Elige el problema que más se repitió y descríbelo en tres líneas. Lo demás, fuera." },
    { id: "p2c", d: "2027-02-28", t: "Prototipo que se toca", x: "Una versión que haga esa única cosa. Sin registro y sin datos de alumnos." },
    { id: "p2d", d: "2027-03-14", t: "Tres profesores la usan", x: "Mírales usarla sin ayudar. Apunta dónde se atascan." },
    { id: "p2e", d: "2027-03-28", t: "Precio y primera reserva", x: "Pon un precio y pide una reserva. Un «me encanta» no cuenta, una reserva sí." }
  ] }
];

const M = [
  ["Una revisión de diez técnicas de estudio dio la nota más alta a dos: ponerse a prueba y repartir el estudio en el tiempo.", ["dun", "kent"]],
  ["Releer, resumir y subrayar sacaron nota baja. Por eso aquí lees poco y respondes mucho.", ["kent2"]],
  ["Practicar con una IA que da las soluciones perjudicó a los alumnos en el examen. Por eso el profesor de esta web da pistas antes que respuestas.", ["bast", "whar"]]
];

const D = { FECHA, SRC, L, K, FOL, N, E, M };
if (typeof module !== "undefined" && module.exports) {
  require("./ampliacion.js")(D);
  module.exports = D;
} else {
  root.ampliarUniversidad(D);
  root.UNI = D;
}
})(typeof window !== "undefined" ? window : globalThis);
