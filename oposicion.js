// Temario de la oposición de FOL: 69 temas del BOE de 13 de febrero de 1996, con títulos abreviados.
// El texto oficial completo está en el enlace de la fuente «temario».
(function (root) {
const bloques = [
  [1, "Orientación y empleo"], [16, "Grupos y organización"], [21, "Derecho del trabajo y Seguridad Social"],
  [40, "Economía"], [46, "Empresa"], [57, "Prevención de riesgos laborales"]
];
const titulos = [
  "Orientación como actividad educativa", "Orientación profesional y laboral: modelos", "Orientación en la Unión Europea",
  "Sistema de orientación en España", "Departamento de Orientación y su plan", "Transición a la vida activa",
  "Sesgos sexistas y racistas en educación", "Evaluación del potencial y autoorientación", "Información profesional y sus fuentes",
  "Áreas ocupacionales e itinerarios formativos", "Toma de decisiones y madurez profesional", "Búsqueda de empleo y autoempleo",
  "Mercado de trabajo y políticas de empleo", "Adaptación al puesto y formación continua", "Discapacidad y necesidades educativas especiales",
  "Dinámica y organización de grupos", "Liderazgo y relaciones de poder", "Equipos de trabajo y dirección de reuniones",
  "Motivación laboral: teorías y técnicas", "Empresa como sistema social y recursos humanos",
  "Fuentes y jerarquía del Derecho del Trabajo", "Derecho laboral supranacional y comunitario",
  "Marco jurídico de las profesiones y libre circulación", "Relación laboral en España y órganos asociados",
  "Contrato de trabajo: elementos y período de prueba", "Modalidades de contratación y colectivos específicos",
  "Derechos, deberes y poder disciplinario", "Jornada, descansos y vacaciones", "Salario: clases, pago y salario mínimo",
  "Recibo de salarios y cotizaciones", "Representación de los trabajadores en la empresa", "Sindicatos y asociaciones empresariales",
  "Convenios colectivos y negociación", "Modificación, subrogación y suspensión del contrato", "Extinción del contrato y despido",
  "Conflictos individuales y proceso laboral", "Conflictos colectivos, huelga y cierre patronal",
  "Seguridad Social: estructura y acción protectora", "Prestaciones de la Seguridad Social y autónomos",
  "Economía: escasez, factores y coste de oportunidad", "Sistemas y agentes económicos", "Oferta, demanda y equilibrio de mercado",
  "Flujo circular de la renta y macromagnitudes", "Política económica, fiscal y monetaria", "Comercio exterior y Unión Europea",
  "La empresa: elementos, objetivos y clasificación", "Organización empresarial y organigramas", "Comunicación en la empresa",
  "Marketing, ventas y atención al cliente", "Negociación, conflicto y mediación", "Resolución de problemas y toma de decisiones",
  "Dirección empresarial y estilos de mando", "Financiación y costes empresariales", "Documentación, contabilidad e impuestos",
  "Análisis económico-financiero de la pequeña empresa", "Creación de una pequeña empresa",
  "Prevención de riesgos laborales: conceptos y normativa", "Factores de riesgo y salud", "Accidentes de trabajo y siniestralidad",
  "Enfermedades profesionales", "Medidas de prevención y mapa de riesgos", "Acción preventiva e investigación de accidentes",
  "Centros de trabajo, señalización y emergencias", "Factor humano y equipos de protección individual",
  "Organización de la prevención y responsabilidades", "Máquinas, riesgo eléctrico e incendios", "Salud laboral y nuevas tecnologías",
  "Salud laboral, calidad de vida y medio ambiente", "Primeros auxilios"
];
// Rúbrica propia de Universidad Permanente para practicar. No es el baremo de ningún tribunal.
const rubrica = [
  ["indice", "Índice y estructura", "Introducción, apartados numerados y conclusión que se pueden seguir."],
  ["norma", "Norma exacta", "Cita la ley y el artículo de cada regla, en su versión vigente."],
  ["caso", "Caso aplicado", "Un ejemplo resuelto que muestra la regla en una situación concreta."],
  ["aula", "Enfoque docente", "Relaciona el tema con el alumnado de FP y cómo lo enseñarías."],
  ["cierre", "Conclusión propia", "Cierra con una idea que resume y aporta, sin repetir el índice."]
];
const temas = titulos.map((t, i) => ({ n: i + 1, t, b: [...bloques].reverse().find(b => b[0] <= i + 1)[1] }));
const api = { temas, bloques, rubrica };
if (typeof module !== "undefined" && module.exports) module.exports = api; else root.Oposicion = api;
})(typeof window !== "undefined" ? window : globalThis);
