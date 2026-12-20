// Motor sin red. La ficha de la lección conserva su calendario y sus fallos.
(function (root) {
  function errores(l, estado) {
    // Conserva también la pregunta pendiente de las versiones anteriores.
    const lista = estado.fallos ?? (estado.preguntaPendiente
      ? [{q:estado.preguntaPendiente, fecha:estado.at || "", veces:1}] : []);
    const banco = [...l.q, l.exam].filter(Boolean);
    return lista.filter(f => banco.some(p => p.q === f.q));
  }

  function registrar(l, estado, pregunta, acierto, fecha, origen) {
    const lista = errores(l, estado);
    const previo = lista.find(f => f.q === pregunta.q);
    const resto = lista.filter(f => f.q !== pregunta.q);
    if (!acierto) {
      resto.push({q:pregunta.q, fecha, origen, veces:(previo?.veces || 0)+1});
    } else if (!previo) {
      return lista;
    } else if (previo.fecha >= fecha) {
      resto.push({...previo, ensayada:fecha});
    }
    return resto;
  }

  function nivel(e) {
    if (!e.ok) return "Por estudiar";
    if (e.fallos?.length || e.preguntaPendiente) return "Para reforzar";
    if (e.reto?.dias >= 2) return "Consolidada";
    if (e.reto?.dias === 1) return "Un día con 2/2";
    return "En práctica";
  }

  function resultadoReto(anterior, puntos, fecha) {
    // Repetir hoy no genera otro día de dominio.
    const dias = puntos === 2 ? Math.min(2,(anterior?.dias || 0) +
      Number(anterior?.fecha !== fecha || anterior?.puntos !== 2)) : 0;
    return {dias, puntos, fecha, intentos:(anterior?.intentos || 0)+1};
  }

  function reto(fichas, mezclar) {
    // Empates aleatorios, prioridad a fallos, luego a lo menos consolidado y más antiguo.
    const riesgo = f => errores(f.l,f.e).length ? -1 : f.e.reto?.dias || 0;
    const seleccion = mezclar(fichas).sort((a,b)=>riesgo(a)-riesgo(b) ||
      (a.e.reto?.fecha || "").localeCompare(b.e.reto?.fecha || "")).slice(0,3);
    const pares = seleccion.map(({l,e}) => {
      const pendientes = new Set(errores(l,e).map(f=>f.q));
      return mezclar(l.q).sort((a,b)=>Number(pendientes.has(b.q))-Number(pendientes.has(a.q)))
        .slice(0,2).map(p=>({...p,id:l.id}));
    });
    return [...pares.map(p=>p[0]), ...pares.map(p=>p[1])];
  }

  // Supuestos inventados. Las reglas y las fuentes son las de las lecciones vinculadas.
  const paso = (q, respuesta, unidad, pista, razon) => ({q,respuesta,unidad,pista,razon});
  const talleres = {
    fol:{
      titulo:"¿Sale rentable el campus?", refs:["fol_umbral"],
      datos:[[410,25,5],[365,30,10],[525,35,10],[690,40,15],[440,32,12],[470,28,8]],
      caso([f,p,v]){
        const m=p-v, n=Math.ceil(f/m);
        return {texto:`El campus cuesta ${f} € de alquiler. Cobras ${p} € por plaza y gastas ${v} € en material por participante. No hay más gastos.`,
          pasos:[
            paso("¿Cuánto aporta cada plaza para cubrir el alquiler?",m,"€","Descuenta el gasto por participante del precio de venta.",`${p} − ${v} = ${m} € por plaza.`),
            paso("¿Cuál es el mínimo de plazas enteras que debes vender para cubrir costes?",n,"plazas","Divide el alquiler entre lo que aporta cada plaza. Si queda una fracción, necesitas la siguiente plaza entera.",`${f} ÷ ${m} = ${(f/m).toLocaleString('es-ES')}. Con ${n} plazas cubres el alquiler. Con ${n-1}, aún faltan ${f-(n-1)*m} €.`),
            paso("Si vendes ese mínimo, ¿cuántos euros quedan después de cubrir todos los costes?",n*m-f,"€","Multiplica las plazas por su aportación y resta el alquiler.",`${n} × ${m} − ${f} = ${n*m-f} €.`)
          ]};
      }
    },
    ia:{
      titulo:"¿Se puede confiar en las alertas?",refs:["ia_precision","ia_sensibilidad"],
      datos:[[20,10,8],[25,20,15],[40,25,20],[30,20,18],[50,40,30],[20,25,15]],
      caso([reales,avisos,bien]){
        const p=100*bien/avisos,s=100*bien/reales;
        return {texto:`Un entrenador identifica ${reales} paradas reales en vídeo. La IA señala ${avisos} jugadas. De ellas, ${bien} son paradas reales.`,
          pasos:[
            paso("¿Cuántas falsas alarmas ha dado la IA?",avisos-bien,"avisos","Parte del total de alertas y quita las correctas.",`${avisos} − ${bien} = ${avisos-bien} avisos falsos.`),
            paso("¿Qué porcentaje de las alertas era correcto? Calcula la precisión.",p,"%","Divide los aciertos entre las alertas y multiplica por cien.",`${bien} ÷ ${avisos} × 100 = ${p} % de precisión.`),
            paso("¿Qué porcentaje de las paradas reales detectó? Calcula la sensibilidad.",s,"%","Ahora usa todas las paradas reales como denominador.",`${bien} ÷ ${reales} × 100 = ${s} % de sensibilidad. Se escaparon ${reales-bien} paradas.`)
          ]};
      }
    },
    en:{
      titulo:"Entrevista con un club inglés",refs:["en_inversion","en_mixed","en_participio"],
      datos:[
        ["review","reviewed","a match","take","taken","the job","miss","a session"],
        ["watch","watched","a training video","join","joined","the club","cancel","training"],
        ["read","read","the report","accept","accepted","the offer","lose","at home"],
        ["finish","finished","my course","sign","signed","the contract","change","my routine"],
        ["see","seen","the replay","win","won","the position","skip","a warm-up"],
        ["write","written","the plan","choose","chosen","that team","leave","early"]
      ],
      caso([base,part,obj,v,vp,n,accion,fin]){
        return {texto:"Completa tres frases para una entrevista. Escribe solo las palabras que faltan. Usa formas completas en inglés británico.",
          pasos:[
            paso(`Having ___ ${obj}, I called the coach. (${base})`,part,"","Después de having necesitas el participio pasado.",`Having ${part} ${obj}, I called the coach. La primera acción ya había terminado.`),
            paso(`If I ___ ${n} last year, I would be in London now. (${v})`,"had "+vp,"","La decisión es pasada y el resultado actual. Usa had más el participio.",`If I had ${vp} ${n} last year, I would be in London now.`),
            paso(`Rarely ___ ${fin} last season. (I, ${accion} · pasado simple)`,"did I "+accion,"","Al empezar con Rarely, pon el auxiliar de pasado antes de I y deja el verbo en forma base.",`Rarely did I ${accion} ${fin} last season. El auxiliar did ya marca el pasado.`)
          ]};
      }
    },
    ci:{
      titulo:"Una caída en la web de reservas",refs:["ci_rpo","ci_rto"],
      datos:[[15,40,30],[32,20,45],[8,55,40],[25,35,35],[12,50,45],[42,18,30]],
      caso([antes,despues,max]){
        return {texto:`El servicio cae a las 12:00. La última copia recuperable es de las 11:${60-antes}. La web vuelve a las 12:${despues}. El tiempo máximo de interrupción acordado es de ${max} minutos.`,
          pasos:[
            paso("¿Cuántos minutos de cambios podrían haberse perdido?",antes,"min","Mira hacia atrás desde el corte hasta la copia.",`Entre la copia y el corte hay ${antes} minutos de cambios en riesgo. Compáralos con el RPO.`),
            paso("¿Cuántos minutos estuvo interrumpido el servicio?",despues,"min","Mide desde la caída hasta la vuelta del servicio.",`El servicio estuvo caído ${despues} minutos. Esta cifra se compara con el RTO.`),
            paso("¿En cuántos minutos se superó el límite de interrupción? Escribe 0 si se cumplió.",Math.max(0,despues-max),"min","Resta el límite a la duración del corte. Si el resultado es negativo, no hubo exceso.",despues>max?`El exceso fue de ${despues-max} minutos.`:`Se cumplió el objetivo con ${max-despues} minutos de margen.`)
          ]};
      }
    },
    el:{
      titulo:"Programar la luz del marcador",refs:["el_pwm"],
      datos:[[12,3,75],[20,8,60],[10,7,30],[16,8,25],[40,12,80],[20,18,45]],
      caso([periodo,on,nuevo]){
        return {texto:`Simulación en papel. Una luz recibe pulsos de ${periodo} milisegundos (ms) de periodo. Está encendida ${on} ms en cada ciclo.`,
          pasos:[
            paso("¿Cuánto tiempo permanece apagada en cada ciclo?",periodo-on,"ms","El periodo incluye el tramo encendido y el apagado.",`${periodo} − ${on} = ${periodo-on} ms.`),
            paso("¿Qué porcentaje del periodo está encendida?",100*on/periodo,"%","Divide la duración activa entre el periodo y multiplica por cien.",`${on} ÷ ${periodo} × 100 = ${100*on/periodo} % de ciclo de trabajo.`),
            paso(`Mantienes el periodo y buscas un ciclo de trabajo del ${nuevo} %. ¿Cuántos ms debe estar encendida?`,periodo*nuevo/100,"ms","Multiplica el periodo por la fracción activa que buscas.",`${periodo} × ${nuevo} ÷ 100 = ${periodo*nuevo/100} ms.`)
          ]};
      }
    }
  };

  function comprobar(valor, esperada) {
    const normal = t => t.trim().toLowerCase().replace(/\s+/g," ");
    if (typeof esperada === "string") return normal(valor) === normal(esperada);
    const n = valor.trim().replace(",",".");
    return /^\d+(\.\d+)?$/.test(n) && Number(n) === esperada;
  }

  const api = {errores,registrar,nivel,resultadoReto,reto,talleres,comprobar};
  if (typeof module !== "undefined" && module.exports) module.exports=api;
  else root.Practica=api;
})(typeof window !== "undefined" ? window : globalThis);
