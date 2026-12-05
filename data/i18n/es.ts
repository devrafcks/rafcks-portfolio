import type { ContentText } from "./types";

/** Contenido largo en español. Mismo orden que los archivos de data/. */
export const es: ContentText = {
  projects: {
    coachup: {
      summary:
        "SaaS multi-tenant para gimnasios y personal trainers: cada uno recibe su propia app de entrenamiento con su marca, instalable en Android e iPhone sin tienda de apps. Planes según la cantidad de alumnos, Pix o tarjeta y 7 días gratis. Soy cofundador y CTO y construí todo el sistema.",
      points: [
        "CoachUp es un SaaS multi-tenant: cada gimnasio o personal trainer recibe su propia app de entrenamiento, con nombre, color, logo y dirección propios, que el alumno instala en Android o iPhone como PWA, sin pasar por una tienda de apps. El acceso es con Google, contraseña o enlace por correo, y un mismo acceso puede administrar varios espacios.",
        "En el panel, la pantalla \"Para hoy\" lista lo que necesita acción, junto con los KPIs, el gráfico de entrenamientos, el mapa de engagement con las horas pico y el conteo de alumnos por profesor.",
        "Alumnos: invitación por enlace o WhatsApp, editor de plan en rotación A, B, C y planes listos, historial de entrenamientos, anamnesis con LGPD y PAR-Q, medidas, archivos privados con enlace que caduca y unidades.",
        "Contenido y engagement: plantillas de entrenamiento y biblioteca de ejercicios con vídeo, con moderación del admin, además de tablón de avisos, desafíos y ranking por puntos.",
        "App del alumno: temporizador de descanso, registro de carga, tema claro y oscuro, opciones de accesibilidad, recordatorios por notificación en el móvil y pantallas de entrenamiento guardadas en el dispositivo para abrir incluso sin señal.",
        "Marca y cobro: colores, logo, código QR y página pública para difundir, varios profesores y unidades y gestión de la suscripción. El plan varía según los alumnos activos (de R$ 39,90 a R$ 299,90 al mes), con cobro integrado con AbacatePay por Pix o tarjeta, 7 días gratis, cupones y enlace de recomendación.",
        "Admin de la plataforma: MRR, ARR, ticket medio (ARPA), churn, conversión de prueba a pago, planes, cupones y moderación de la biblioteca, con 2FA opcional.",
        "Soy cofundador y CTO de CoachUp desde octubre de 2026 y construí todo el sistema, de la app del alumno al panel de la plataforma y al cobro. El producto está en línea en orgcoachup.com.br. Las capturas son de cuentas de demostración, con datos ficticios.",
      ],
      alts: [
        "Página de inicio de CoachUp, con la llamada a la app de entrenamiento para gimnasios y personal trainers",
        "Landing: funciones de la app, del modo entrenamiento a la biblioteca con vídeo",
        "Landing: las secciones para gimnasios y para personal trainers",
        "Landing: preguntas frecuentes y la llamada para empezar gratis",
        "Página de precios: planes Essencial y Pro para personal trainers",
        "Página de precios: comparativa función por función entre los planes",
        "Selector de espacios: un mismo acceso administra varios gimnasios y entrenadores",
        "Panel del gimnasio: acciones de hoy, KPIs y entrenamientos de la semana",
        "Panel del gimnasio: engagement de los alumnos, ranking y horas pico",
        "Lista de alumnos, con invitación por enlace o WhatsApp y alerta de quién necesita atención",
        "Alumno: plan de entrenamiento en rotación A, B, C",
        "Alumno: últimos entrenamientos, anamnesis, medidas, archivos privados y unidad",
        "Plantillas de entrenamiento",
        "Editor de plantilla de entrenamiento",
        "Biblioteca de ejercicios con vídeo",
        "Tablón de avisos",
        "Desafíos y ranking de puntos",
        "Equipo y unidades",
        "Marca de la app: colores, logo, código QR y vista previa en el móvil",
        "Suscripción: planes por cantidad de alumnos y enlace de recomendación",
        "Panel del personal trainer: resumen",
        "Página pública del entrenador, con código QR y botón de WhatsApp",
        "Alumnos del entrenador: invitación y seguimiento",
        "Admin de la plataforma: MRR, ARR, ARPA, churn y conversión de la prueba",
        "Admin de la plataforma: planes y precios, con el cobro integrado con AbacatePay",
        "App del alumno en el móvil: inicio con los días de la semana y el desafío",
        "App del alumno: ranking del mes y por desafío",
        "App del alumno: tablón de avisos",
        "App del alumno: evolución y medidas, aún sin entrenamientos",
        "App del alumno: plan de entrenamiento aún vacío",
      ],
    },
    t2: {
      summary:
        "Sitio web de T2 Educação, una escuela que prepara para certificaciones financieras como CPA, CPRO-R, CPRO-I, CFP y ANCORD. Una página de inicio que lleva al visitante desde la primera pantalla hasta la inscripción, una página de venta para cada certificación, suscripción, combos y quiénes somos. Rehecho en Next.js 16 con foco en rendimiento, SEO y conversión.",
      points: [
        "T2 prepara profesionales para las certificaciones del mercado financiero, como CPA, CPRO-R, CPRO-I, CFP y ANCORD. El sitio tenía que cargar rápido, aparecer bien en Google y llevar al visitante desde la primera pantalla hasta la inscripción, y antes dependía de un constructor visual.",
        "Lo reconstruí todo en Next.js 16 con App Router, React 19 y Tailwind CSS 4. La página de inicio tiene un hero con el profesor, un carrusel con los planes y precios de cada curso, el método explicado en tres pasos, garantía de 15 días, preguntas frecuentes y un bloque de soporte.",
        "Cada certificación tiene su propia página de venta, con los pasos para dominar el contenido, el plan y el precio. También hay páginas para el curso Visión de Mercado, la Suscripción con todos los cursos, los Combos, Quiénes somos, el curso de HP-12C y un formulario de contacto.",
        "Me ocupé de los Core Web Vitals, del SEO técnico, de la accesibilidad, de las animaciones con GSAP y Three.js y del seguimiento de conversión y checkout en GA4. El sitio usa Supabase y Resend, y el dominio pasa por Cloudflare.",
        "Soy el desarrollador responsable de la tecnología de la empresa. Las capturas muestran el sitio público tal como estaba en octubre de 2026, solo con páginas públicas. El Hub interno, las integraciones y la plataforma del alumno no aparecen aquí.",
      ],
      alts: [
        "Página de inicio de T2 Educação, con el profesor y la llamada a los cursos preparatorios",
        "Inicio: carrusel con los planes y precios de cada curso preparatorio",
        "Inicio: el método en tres pasos y la plataforma de clases en un portátil",
        "Inicio: garantía de 15 días para probar la plataforma sin riesgo",
        "Inicio: preguntas frecuentes y el bloque de soporte por WhatsApp",
        "Página del curso preparatorio de CPA, con el precio en 12 cuotas y la llamada a la inscripción",
        "Página de la CPA: los cuatro pasos para dominar el contenido",
        "Página de la CPA: el plan completo con todo lo incluido",
        "Página del curso preparatorio de CPRO-R",
        "Página del CPRO-R: planes y garantía de 15 días",
        "Página del curso preparatorio de CPRO-I",
        "Página del preparatorio de CFP®, para quien va a asumir la gestión de patrimonio",
        "Página del preparatorio de ANCORD, con la llamada a empezar ahora",
        "Página de la suscripción, con acceso completo a todos los cursos",
        "Página de la suscripción, con el vídeo de presentación",
        "Página de combos: una decisión, tres preparatorios",
        "Página del curso Visión de Mercado, con el vídeo de presentación",
        "Visión de Mercado: el antes y el después de seguir el mercado con método",
        "Quiénes somos: la historia de T2, que nació en 2016",
        "Quiénes somos: la carrera es más grande que el empleo",
        "Página del curso de Matemática Financiera con HP-12C",
        "Inicio de T2 en el móvil",
        "Planes y precios de T2 en el móvil",
        "El método de T2 en el móvil",
        "Página de la CPA en el móvil",
        "Página de la CPA en el móvil: la cuenta entre inversión y retorno",
        "Página de la suscripción en el móvil",
        "Suscripción en el móvil: por qué elegir la suscripción",
        "Quiénes somos de T2 en el móvil",
      ],
    },
    "t2-blog": {
      summary:
        "Blog público de T2 con artículos y guías sobre certificaciones financieras, carrera y mercado, con destacado editorial, búsqueda, filtro por certificación y lectura cómoda en el móvil. Hecho en Next.js 16 con un SEO técnico sólido.",
      points: [
        "El blog es la principal puerta de entrada orgánica de T2. Necesitaba un SEO técnico sólido, lectura cómoda en el móvil y un flujo sencillo para que el equipo publique.",
        "La página de inicio abre con un destacado editorial, el buscador \"¿Qué quieres aprender?\", la lista de lo más reciente y una cuadrícula de artículos con filtro por certificación (CPA, CPRO-R, CPRO-I, CFP y ANCORD) y paginación.",
        "Cada artículo tiene un índice lateral (\"Ir directo al tema\"), autoría, fecha y tiempo de lectura, con esquema JSON-LD y Open Graph para verse bien en Google y en las redes.",
        "Los posts se escriben y se publican en el panel interno de T2, y el blog revalida las páginas bajo demanda: el artículo sale en segundos y sigue siendo rápido como página estática.",
        "Hice el front en Next.js 16 con Tailwind CSS 4, leyendo los posts desde Supabase, y GA4 sigue cada publicación. Las capturas solo muestran contenido editorial público.",
      ],
      alts: [
        "Página de inicio del Blog T2, con el destacado editorial y la búsqueda por tema",
        "Inicio del Blog T2: artículo destacado, más recientes y filtro por certificación",
        "Cuadrícula de artículos del Blog T2",
        "Más artículos y la paginación del Blog T2",
        "Artículo sobre el IPCA, con el índice lateral y la autoría",
        "Artículo sobre el IPCA, con listas y subtítulos",
        "Artículo sobre el árbol de decisión de la nueva CPA",
        "Artículo de la CPA: la diferencia entre estudio de caso y árbol de decisión",
        "Artículo para quien empieza en el mercado financiero",
        "Artículo sobre SAC o Price en la financiación inmobiliaria",
        "Blog T2 en el móvil",
        "Inicio del Blog T2 en el móvil: búsqueda y más recientes",
        "Artículos del Blog T2 en el móvil",
        "Artículo del Blog T2 en el móvil, con el índice",
        "Artículo del Blog T2 en el móvil, con autoría y tiempo de lectura",
      ],
    },
    "t2-docs": {
      title: "T2 Materiales Gratuitos",
      summary:
        "Portal público de materiales gratuitos de T2: hojas de cálculo en Excel, PDF y cuadernos de preguntas para CPA, CPRO-R, CPRO-I, CFP y ANCORD, con búsqueda y filtros por certificación, tema y formato. Hecho en Next.js 16 con Supabase.",
      points: [
        "T2 ofrece materiales de estudio gratuitos para quien se prepara para certificaciones y para quien quiere practicar el mercado financiero. El portal reúne todo en un único catálogo, fácil de recorrer y de encontrar en Google.",
        "Cada tarjeta muestra el formato (PDF u hoja de cálculo Excel), el tema, la descripción, el tamaño del archivo y la fecha de publicación, con botones para abrir el archivo y un enlace a la clase que lo explica. Va desde un backtest de Petrobras y un simulador Black-Scholes hasta cuadernos de preguntas del CFP.",
        "Los filtros funcionan en tiempo real: pestañas por certificación (CPA, CPRO-R, CPRO-I, CFP y ANCORD), búsqueda por título o asunto y selectores de tema y formato, con botón para limpiar los filtros y una pantalla vacía cuando no hay resultados.",
        "El catálogo viene de Supabase, así que el equipo publica y actualiza los materiales sin necesidad de deploy. Hice el portal en Next.js 16 con Tailwind CSS 4 y GSAP, con sitemap y robots dinámicos para Google y un diseño que funciona bien en el móvil.",
        "Los materiales son contenido de estudio y públicos. Ningún dato de alumnos aparece en el portal ni en las capturas.",
      ],
      alts: [
        "Página de inicio de los materiales gratuitos de T2, con pestañas por certificación, búsqueda y filtros",
        "Catálogo de materiales gratuitos de T2, con PDF y hojas de cálculo",
        "Hojas de cálculo gratuitas de T2: simulador Black-Scholes y backtest",
        "Materiales en PDF y hojas de cálculo, con el tamaño y la fecha de cada archivo",
        "Cuadernos de preguntas y simulaciones del catálogo gratuito de T2",
        "Filtro por CFP® mostrando solo los cuadernos de preguntas de la certificación",
        "Materiales gratuitos de T2 en el móvil",
        "Búsqueda y filtros de los materiales en el móvil",
        "Lista de materiales gratuitos en el móvil",
      ],
    },
    mirante: {
      summary:
        "ERP multiempresa con punto de venta (PDV), NF-e (factura electrónica brasileña) integrada a la SEFAZ, finanzas con conciliación, inventario, compras y K8 Pay para Pix y boleto bancario. El sistema más grande que he construido.",
      points: [
        "Las pequeñas y medianas empresas suelen controlar ventas, inventario, compras y finanzas en herramientas sueltas. Mirante reúne todo en un solo sistema, con varias empresas y sucursales en la misma cuenta y un selector de unidad arriba.",
        "Ventas: PDV de caja con pago y cierre, pedidos de venta con vendedores y presupuestos. Inventario con dashboard de productos por debajo del mínimo o en negativo, catálogo, precios, categorías y servicios.",
        "Fiscal y compras: emisión y gestión de NF-e integrada a la SEFAZ con certificado A1, panel de facturas recibidas con manifestación, solicitudes de compra con aprobación o rechazo y entrada de mercancías por XML, por la clave de la NF-e o manual.",
        "Finanzas: cuentas por pagar y por cobrar, apertura y cierre de caja, cuentas bancarias con extracto y conciliación, anticipos, refinanciación de cuotas, centro de costos y plan de cuentas. También integré al ERP K8 Pay, la pasarela de K8 Fintech, para cobrar por Pix y boleto.",
        "Gestión: dashboard con KPIs, facturación año a año y proyección de ventas, registro unificado de clientes, proveedores y empleados, usuarios y permisos, log de auditoría exportable, búsqueda global y acciones rápidas con Ctrl+K y personalización de tema, densidad y animaciones.",
        "Hice el sistema en ByStartup, en unos tres meses. La idea del producto vino del cliente. El prototipo, el diseño del producto, el desarrollo full stack y la infraestructura quedaron a mi cargo, del front-end a la base de datos, las integraciones y el deploy. Las capturas son de una cuenta de prueba, con datos ficticios.",
      ],
      alts: [
        "Dashboard: KPIs y gráficos",
        "Dashboard: facturación y proyección",
        "Dashboard: categorías y actividad reciente",
        "Productos e inventario: alertas por debajo del mínimo",
        "Dashboard de inventario: productos por debajo del mínimo",
        "PDV: caja de venta",
        "PDV: pago y cierre de la venta",
        "Pedidos de venta",
        "Nuevo pedido de venta",
        "Nuevo presupuesto",
        "Presupuestos",
        "Cuentas por cobrar",
        "Cuentas por pagar",
        "Registro de personas",
        "Gestión de caja",
        "Solicitudes de compra",
        "Nueva solicitud de compra",
        "Solicitud de compra: aprobar o rechazar",
        "Entrada de mercancías por XML",
        "Configuración",
        "Búsqueda global, Ctrl+K",
        "Empresas y sucursales",
        "Usuarios y permisos",
        "Log de auditoría",
        "Personalización del tema",
      ],
      coverAlt: "Dashboard: facturación y proyección",
    },
    gatlas: {
      summary:
        "Atlas interactivo de curiosidades con datos reales: el cielo de cualquier fecha, los terremotos de ahora, el otro lado de la Tierra, la geografía de tu nombre y 11 expediciones más, guiadas por un gato cartógrafo. Sin cuenta, sin servidor de datos y sin rastreo.",
      points: [
        "Hay datos abiertos sobre el cielo, la Tierra, la vida y la memoria humana por todas partes, pero están en portales técnicos y responden preguntas que nadie hizo. Gatlas hace el camino contrario: cada expedición parte de una pregunta simple, como qué hay al otro lado de la Tierra o cómo era el cielo el día en que naciste, y responde con fuente, fecha de la consulta y límites explícitos.",
        "Son 15 expediciones en cinco dominios (Universo, Planeta, Naturaleza, Historia y Humanidad). Entre ellas: Antes de Mim, con el mundo el día en que naciste; Mesmo Céu, que reconstruye las estrellas de una fecha y las convierte en un póster en PNG o SVG; Pulso, con los terremotos de las últimas horas en el mapa; Antípoda; Fronteiras, para ver el mundo que dejó de existir en 1945, 1985 o 2000; Xará, la geografía de un nombre según el censo del IBGE; y Gatélite, la puerta a mi otro proyecto de satélites.",
        "Cada expedición sigue el mismo contrato, para que el visitante lo aprenda una sola vez: pregunta, formulario mínimo, ejemplos clicables, resultado con insights, metodología y fuentes, guardar, compartir y la siguiente expedición. El flujo contempla carga, vacío y error, y todo mapa o gráfico tiene una tabla accesible equivalente.",
        "El sitio es estático (export de Next.js 16) y las consultas salen del navegador directo a las fuentes abiertas: Open-Meteo, USGS, GBIF, IBGE, Wikimedia, Internet Archive, Banco Mundial y CelesTrak, entre otras. Las posiciones de los astros, las fases de la Luna y el cielo estrellado se calculan en el propio dispositivo, con astronomy-engine y satellite.js, y los mapas usan d3-geo sobre datos de Natural Earth.",
        "Tiene un diario local de expediciones visitadas, favoritas y descubrimientos guardados, con exportación e importación en JSON, enlace de compartir reproducible (los datos personales quedan fuera por defecto), una tarjeta PNG generada en el navegador, búsqueda global con Ctrl+K y respeto al movimiento reducido. El panel de accesibilidad SeeB, mi otro proyecto, va integrado en todas las páginas.",
        "El diseño es un cielo abierto con la Tierra naciendo: tipografía condensada, una tarjeta con esquinas en corchete para cada herramienta, un par de colores por dominio y un pie de página con un gato gigante cuyos ojos siguen el cursor. El SEO se pensó desde el principio, con metadatos e imagen Open Graph propios para cada expedición, JSON-LD, sitemap y manifest. Es un proyecto personal de código abierto, con licencia MIT.",
      ],
      alts: [
        "Página de inicio de Gatlas, con el gato cartógrafo y la Tierra naciendo en el horizonte",
        "Catálogo con las 15 expediciones de Gatlas, con búsqueda y filtros por dominio",
        "Sección que muestra el camino del dato abierto a la página del atlas",
        "Expedición Mesmo Céu, con el mapa de estrellas de una fecha y los datos del Sol, la Luna y las estrellas",
        "Expedición Pulso, con los terremotos de las últimas 24 horas en el mapamundi",
        "Expedición Última Luz, con el día y la noche sobre el planeta",
        "Expedición Xará, con los nacimientos por década de un nombre en Brasil",
        "Expedición Fronteiras, con el mapa del mundo de 1985 y la Unión Soviética resaltada",
        "Página de inicio de Gatlas en el celular",
        "Póster del cielo de la expedición Mesmo Céu en el celular",
        "Expedición Pulso en el celular, con el mapa de los terremotos",
      ],
    },
    carretel: {
      summary:
        "Mi SaaS propio para talleres de costura: registra el corte, comprueba la entrega y cobra por Pix desde el celular, incluso con poca señal. Bilingüe, en portugués y español.",
      points: [
        "Los dueños y dueñas de talleres de costura, muchos de la comunidad boliviana en São Paulo, controlan cortes, entregas y pagos en un cuaderno y en WhatsApp. Cuando surge una diferencia de cantidad o de valor, no hay prueba de nada. Carretel lo resuelve con tres verbos: registra, comprueba y cobra.",
        "Registrar: el corte recibido entra con foto, cantidad y precio dictados por voz, curva de tallas, plazo y avíos, y la producción se anota por persona, operación y máquina. Comprobar: un enlace público muestra fotos, tallas, valor y código de verificación, y el contratante confirma por WhatsApp sin crear cuenta. La aceptación guarda hora, navegador e IP y queda inmutable en la base de datos.",
        "Cobrar: la pantalla muestra quién debe y desde hace cuántos días, genera el mensaje listo para WhatsApp con Pix Copia e Cola y código QR (BR Code con CRC16 hecho en el propio proyecto) y permite registrar el pago total o parcial. También tiene liquidación semanal con recibo bilingüe, calculadora de precio justo por pieza, exportación de datos según la LGPD (la ley brasileña de protección de datos) y eliminación de cuenta.",
        "La app es offline first: las acciones entran en una cola idempotente en IndexedDB y se sincronizan cuando vuelve la señal, con service worker e instalación como PWA. Es multi-tenant, con aislamiento por taller probado contra un Postgres real.",
        "La suscripción funciona con AbacatePay, con webhook validado por HMAC-SHA256. La interfaz sigue WCAG 2.2 AA, con áreas táctiles grandes y SeeB integrado, y el proyecto tiene pruebas con Vitest, pruebas de propiedades con fast-check y pruebas de accesibilidad con Playwright y axe.",
        "Es un producto mío, de la idea a la especificación, el diseño y el código. Está en prelanzamiento.",
      ],
      alts: [
        "Página de inicio de Carretel",
        "Parte de la página de Carretel",
        "Otra vista de la página de Carretel",
        "Sección de cómo funciona Carretel",
        "Carretel en el celular",
        "Otra pantalla de Carretel en el celular",
        "Panel Hoy de Carretel, con lo que debe el taller, piezas en producción y la liquidación de la semana",
        "Lista de cortes del taller en Carretel, con estado de costura y entrega",
        "Corte entregado en Carretel, con curva de tallas, operaciones y precio por pieza",
        "Cobros de Carretel por días de atraso, con botón para cobrar por WhatsApp",
        "Código QR de Pix generado por Carretel para un cobro",
        "Producción del día en Carretel, con piezas y monto a pagar por persona",
        "Liquidación semanal del equipo en Carretel",
        "Calculadora de Carretel para ver si un corte deja ganancia",
        "Informes de Carretel, con cortes del mes y facturación",
        "Comprobante de entrega confirmado en Carretel, con código de verificación",
        "Panel Hoy de Carretel en el celular",
        "Cobros de Carretel en el celular",
      ],
    },
    gatelite: {
      summary:
        "La Tierra de hoy, vista desde arriba: elige un lugar y mira la imagen satelital del día, qué satélites pasaron por encima, cómo cambió desde 2000 y qué está pasando cerca ahora. Todo con datos abiertos de la NASA, sin login y sin base de datos.",
      points: [
        "El nombre une gato y satélite. Las imágenes satelitales de la NASA son abiertas, pero están repartidas en portales técnicos. Gatélite las reúne en un solo sitio, pensado para quien quiere ver su barrio, su ciudad o el planeta entero desde arriba.",
        "Explorar: un globo con el mosaico diario de los satélites de la NASA (VIIRS y MODIS), Landsat y Sentinel a 30 m, infrarrojo, luces nocturnas, temperatura y humo. Cuando el zoom pasa de lo que muestra la imagen del día, el mapa cambia solo a una capa de alta resolución, en la que se ven casas, manzanas y el Cristo Redentor. Toda la vista queda en la URL.",
        "La pestaña Tiempo muestra los últimos 14 días del lugar lado a lado y estima la nubosidad de cada uno por el color de la imagen, con la salida y la puesta del Sol. Los pasos de 14 satélites en las últimas y las próximas 24 horas se calculan en el navegador, con SGP4 en un Web Worker. También hay un time-lapse del mismo día del año desde 2001 y un antes y después con cortina deslizable.",
        "El planeta ahora: un mapamundi con el día y la noche avanzando en tiempo real, las luces de las ciudades, la flota de satélites en vivo, los eventos naturales activos (incendios, tormentas, volcanes e icebergs) y las fotos de la cámara EPIC, tomadas a 1,5 millones de km.",
        "No hay cuenta ni base de datos: la URL guarda la vista, el dispositivo guarda los lugares guardados y el servidor solo hace caché de las APIs externas. El dominio (órbitas, nubes, Sol y eventos) está hecho de reglas puras probadas con Vitest. Es un proyecto personal de código abierto, con licencia MIT y sin vínculo oficial con la NASA.",
        "También es la expedición 15 de Gatlas, mi atlas de curiosidades, y el repositorio tiene un único comando (verificar) que ejecuta la revisión de tipos, las pruebas y el build.",
      ],
      alts: [
        "Página de inicio de Gatélite, con la Tierra fotografiada hoy por la cámara EPIC",
        "El planeta entero en fotos del día y el conteo de pasos sobre ciudades brasileñas",
        "Explorador de Gatélite con Río de Janeiro en la imagen satelital del día",
        "Capa de alta resolución con zoom en Alto da Boa Vista, en Río de Janeiro",
        "Pestaña Tiempo con los últimos 14 días del lugar, la nubosidad de cada uno y la salida y la puesta del Sol",
        "Pasos de los satélites sobre el lugar en las últimas y las próximas 24 horas",
        "Explorador con el globo entero y la pestaña de eventos naturales abierta",
        "Mapa del planeta ahora, con el día, la noche y las luces de las ciudades",
        "Fotos de la cámara EPIC día a día, tomadas a 1,5 millones de km",
        "Flota de satélites en vivo, con la ficha del Landsat 9",
        "Tabla de los satélites seguidos, por resolución y ancho de franja",
        "Página de la marca de Gatélite",
        "Página 404 de Gatélite, Fuera de la franja",
        "Capa de luces nocturnas sobre São Paulo y el interior del estado",
        "Página Sobre de Gatélite, con la explicación de cómo se calculan las pasadas de los satélites y las fuentes de los datos",
        "Página de inicio de Gatélite en el celular",
        "Explorador en el celular, con la pestaña Tiempo abierta",
        "El planeta ahora en el celular",
      ],
    },
    cresce: {
      summary:
        "SaaS de gestión para micro y pequeños negocios. Reescribí el producto en Next.js 16 y migré la infraestructura a Neon y Vercel.",
      points: [
        "El SaaS de Cresce+ organiza inventario, ventas, tareas y equipo de micro y pequeños negocios. La versión anterior estaba repartida entre Azure, Railway y Hostinger, era cara de mantener y difícil de evolucionar.",
        "Reescribí la aplicación en Next.js 16 full stack con App Router y Tailwind CSS, con autenticación y pagos por Mercado Pago.",
        "Llevé la base de datos a Neon PostgreSQL y la aplicación a Vercel, y centralicé el dominio.",
        "También hice el sitio institucional de la consultora, que está en otra tarjeta.",
      ],
      alts: [
        "Panel de Cresce+ Futuro, con facturación, días de venta y ticket promedio",
        "Historial de ventas de Cresce+ Futuro, con canal y forma de pago",
      ],
    },
    xerox: {
      summary:
        "Sistema de producción para imprentas que reemplazó los vales de caja en papel y las planillas por registros digitales, inventario automático e informes en Excel y PDF.",
      points: [
        "En muchas imprentas y centros de copiado, cada servicio se anota en un vale de papel y se suma en una planilla al cierre del día. Eso genera errores, pérdida de historial y ningún control de inventario. Xerox Manager cambia ese flujo por un sistema simple, rastreable y en tiempo real.",
        "El empleado escribe el código del producto, y el nombre y el precio aparecen solos. Ajusta cantidad y precio, confirma, y el inventario se descuenta automáticamente. Editar y borrar solo se permite el mismo día.",
        "El administrador gestiona empleados, productos e inventario, con alerta de inventario bajo y ajuste manual, y saca informes por período con producción por empleado y consumo de inventario, exportados en Excel con tres hojas y en PDF.",
        "La seguridad se trató con cuidado: contraseñas con bcrypt, sesiones en JWT en una cookie httpOnly con tabla de sesiones que se puede invalidar, verificación de permisos en cada Server Action y filtros validados con Zod.",
        "Es una versión de demostración que sigue la misma lógica del sistema usado en producción. Hice todo, de la base de datos a la interfaz, con SeeB integrado.",
      ],
      alts: [
        "Pantalla de acceso de Xerox Manager",
        "Panel del administrador en Xerox Manager, con ingresos del día, inventario y productos más vendidos",
        "Resumen por empleado en el panel de Xerox Manager",
        "Registro de empleados de Xerox Manager",
        "Productos e inventario de Xerox Manager, con alerta de inventario bajo",
        "Informes de producción e inventario de Xerox Manager",
        "Informe en PDF de Xerox Manager, con consumo de inventario y desempeño del equipo",
        "Panel del empleado en Xerox Manager, con la producción del día",
        "Nuevo registro en Xerox Manager, con producto, cantidad e inventario disponible",
        "Panel del empleado en Xerox Manager, en el celular",
        "Nuevo registro en Xerox Manager, en el celular",
      ],
    },
    somnus: {
      summary:
        "App para registrar las horas de sueño y ver patrones: promedio, mejor y peor noche y gráficos de evolución, con cuenta por usuario y accesibilidad integrada.",
      points: [
        "Quien quiere mejorar su sueño necesita datos simples y constantes, sin apps llenas de funciones que nadie usa. Somnus hace una cosa bien: registrar y analizar las horas dormidas.",
        "El flujo es directo: entras, registras la noche y ves el análisis. El panel muestra el promedio de sueño, la mejor y la peor noche, el historial completo y gráficos de evolución.",
        "La autenticación usa Clerk, y cada persona solo ve sus propios datos. El back-end corre en Server Actions de Next.js, tipado de punta a punta con Prisma y PostgreSQL en Neon.",
        "La accesibilidad fue un requisito desde el principio, con SeeB integrado. Hice el proyecto solo, de la base de datos al deploy en Vercel.",
      ],
      alts: [
        "Página de inicio de Somnus",
        "Otra vista de la página de Somnus",
        "Somnus en el celular",
        "Otra pantalla de Somnus en el celular",
      ],
    },
    bicus: {
      summary:
        "App de servicios, productos, alquileres y tiendas de la ciudad, con mapa, chat y anuncios destacados pagados por Pix, tarjeta o boleto. En la App Store, en Google Play y en la web.",
      points: [
        "Bicus reúne servicios, productos, alquileres y tiendas de la ciudad en una sola app, con búsqueda por cercanía y vendedores verificados.",
        "La app muestra los anuncios en el mapa, con selección de ubicación y búsqueda de direcciones, y tiene chat dentro de la aplicación para acordar directamente con el vendedor.",
        "Quien publica puede impulsar su anuncio. El pago se hace por Mercado Pago, con Pix, tarjeta o boleto, y el destacado se activa solo después de la confirmación. La app no recibe ni guarda datos de tarjeta.",
        "Un único código en Expo y React Native genera las apps de iOS y Android y la versión web. Del cliente recibí la idea del producto. El prototipo, el producto, el desarrollo full stack y la infraestructura quedaron a mi cargo.",
      ],
      alts: [
        "Versión web de Bicus",
        "Bicus en el celular, versión web",
        "Página de Bicus en Google Play",
        "Pantalla de Bicus publicada en Google Play",
        "Otra pantalla de Bicus publicada en Google Play",
        "Pantalla de Bicus publicada en la App Store",
        "Otra pantalla de Bicus publicada en la App Store",
      ],
    },
    apertou: {
      summary:
        "Marketplace para que las tiendas físicas vendan por el celular, con app, panel del comerciante y administración. Pix o tarjeta, split automático para cada tienda y pedido condicional.",
      points: [
        "Las tiendas de barrio pierden ventas porque no están en el celular del cliente, y montar un e-commerce propio sale caro. Apertou Comprou pone esas tiendas en un marketplace local, con entrega a domicilio o retiro en el local.",
        "El cliente compra por la app o por el sitio, habla con la tienda por el chat y puede pedir prendas para probárselas antes de pagar, en el pedido condicional. El pago es por Pix o tarjeta.",
        "Cada tienda tiene un receptor en Pagar.me, y el valor de cada venta se divide automáticamente por split y se transfiere a la cuenta bancaria del comerciante. El panel guía el registro bancario y bloquea la activación de la tienda hasta que esté completo.",
        "El producto tiene tres frentes: la app para el cliente, el panel del comerciante y la administración del marketplace, con gráficos de seguimiento. La idea vino del cliente. Yo hice el prototipo, el producto, el desarrollo full stack y la infraestructura.",
      ],
      alts: [
        "Página de Apertou Comprou",
        "Parte de la página de Apertou Comprou",
        "Otra vista de la página de Apertou Comprou",
        "Otra parte de la página de Apertou Comprou",
        "Apertou Comprou en el celular",
        "Página de Apertou Comprou en la App Store",
        "Página de Apertou Comprou en Google Play",
        "Pantalla de la app publicada en la App Store",
        "Otra pantalla de la app publicada en la App Store",
        "Pantalla de la app publicada en Google Play",
        "Otra pantalla de la app publicada en Google Play",
      ],
    },
    junto: {
      summary:
        "App y sitio para encontrar entrenamientos abiertos de carrera cerca de ti, creados por gente real. Puedes ver quién va, confirmar asistencia y crear tu propio entrenamiento. En la web, en Google Play y en la App Store.",
      points: [
        "Correr solo desanima, y combinar por el grupo no siempre funciona. Junto muestra entrenamientos abiertos cerca de ti, creados por gente real. La frase del producto es: encuentra a alguien, corre junto.",
        "Puedes ver quién va, confirmar asistencia, entrar al chat del entrenamiento, hacer check-in en el punto de encuentro y crear tu propio entrenamiento, con lugar, día y tono. Los entrenamientos aparecen por barrio y horario, y hay un filtro de entrenamientos solo para mujeres. La app es gratis, sin tarjeta.",
        "La página explica la seguridad del encuentro: identidad verificada, lista abierta de confirmados, rastreo en vivo con una persona de confianza, check-out automático y botón de emergencia. Los crews y las asesorías tienen página, agenda y entrenamientos abiertos. La beta está abierta en Río de Janeiro.",
        "En la App Store y en Google Play la app se llama \"junto: companhia para correr\". La idea del producto vino del cliente. El prototipo, el producto, el desarrollo full stack y la infraestructura fueron trabajo mío.",
      ],
      alts: [
        "Página inicial de Junto",
        "Cómo funciona Junto",
        "Seguridad del encuentro en el sitio de Junto",
        "Recursos de Junto en el sitio",
        "Junto en el celular",
        "Página de Junto en Google Play",
        "Pantalla de Junto publicada en Google Play",
        "Otra pantalla de Junto publicada en Google Play",
        "Tercera pantalla de Junto publicada en Google Play",
      ],
    },
    voxx: {
      summary:
        "Sitio de Agência Voxx, de marketing digital en Itapetininga, con animaciones en Framer Motion y formulario de contacto con envío de correo.",
      points: [
        "La agencia necesitaba un sitio que mostrara su trabajo con la misma calidad visual que entrega a sus clientes, sin quedar pesado en el celular.",
        "La página presenta planificación, redes sociales, identidad visual y publicidad pagada, con animaciones de entrada y de scroll hechas en Framer Motion.",
        "Lo hice en Next.js 16 con App Router, Tailwind CSS y fuentes de Google (Besley y DM Sans). El formulario de contacto envía el correo por Resend con Nodemailer, y Google Analytics entra por @next/third-parties.",
      ],
      alts: [
        "Página de inicio de Agência Voxx",
        "Servicios en la página de Agência Voxx",
        "Agência Voxx en el celular",
      ],
    },
    jotape: {
      summary:
        "E-commerce de relojes originales, hecho como freelance: catálogo por marca, búsqueda, checkout con Pix o tarjeta por Mercado Pago, seguimiento de pedidos y WhatsApp.",
      points: [
        "Tienda de relojes originales que necesitaba un e-commerce propio, donde el cliente compra solo, a cualquier hora.",
        "El catálogo está organizado por marca, con búsqueda, página de producto y carrito. El pago se hace en el propio sitio, por Pix o tarjeta de crédito, procesado por Mercado Pago.",
        "El cliente sigue su pedido en el sitio y habla con la tienda por WhatsApp. La tienda también se puede instalar como app en el celular. Recibí la idea de la tienda y me encargué del resto: prototipo, producto, desarrollo full stack e infraestructura.",
      ],
      alts: [
        "Página de Jotape Relógios",
        "Parte de la página de Jotape Relógios",
        "Otra vista de Jotape Relógios",
        "Catálogo de Jotape Relógios",
        "Jotape Relógios en el celular",
        "Otra pantalla de Jotape Relógios en el celular",
      ],
    },
    seeb: {
      summary:
        "Widget y extensión de accesibilidad open source, creados en mi trabajo de conclusión de curso (TCC). Con una línea de script, cualquier sitio gana contraste, filtros para daltonismo, lector de voz y más, sin recopilar datos.",
      points: [
        "Mucha gente con baja visión, daltonismo o TDAH encuentra barreras para leer la web, y la mayoría de los sitios no ofrece ningún ajuste. SeeB nació como extensión gratuita para Chromium y se convirtió también en un widget que cualquier sitio integra con una línea.",
        "El panel reúne filtros de protanopia, deuteranopia, tritanopia y monocromático, alto contraste, inversión de colores y modo oscuro, texto ampliado, espaciado, negrita, enlaces subrayados y destacados, regla y línea de enfoque de lectura, brillo y saturación, ocultar imágenes, detener animaciones, resaltado del foco del teclado, cursor grande y lector de voz con elección de voz y velocidad.",
        "El widget se sirve por CDN en Cloudflare Pages, así que cada mejora llega al instante a quien ya lo usa. La documentación pública enseña a integrarlo en HTML puro, Vite, Vue, Angular y Next.js con App Router, incluidos los cuidados con SSR e hydration que yo mismo resolví al integrar el widget en proyectos Next.js.",
        "La extensión usa Manifest V3, solo pide los permisos storage y activeTab y está en la Chrome Web Store. No se recopila nada: las preferencias quedan en el propio navegador.",
        "Hoy SeeB va integrado en mis proyectos, como Carretel, Xerox Manager, Somnus, Giz, Velory, el dashboard de Excel, Agência Voxx y el sitio institucional de Cresce+ Futuro. Hice la parte técnica del TCC en la ETEC Parque Belém y sigo manteniendo el proyecto abierto en GitHub.",
      ],
      alts: [
        "Portada de la página de SeeB",
        "Funciones de SeeB",
        "Documentación pública de SeeB",
        "Parte de la documentación de SeeB",
      ],
    },
    giz: {
      title: "GIZ, asistente de IA",
      summary:
        "Agente de IA que recibe un briefing corto y escribe los textos para WhatsApp, Instagram y correo. Protege los datos personales antes de llamar al modelo y solo publica con aprobación humana.",
      points: [
        "Proyecto del desafío \"Seu Primeiro Agente de IA\" (Tu primer agente de IA). Giz es una cadena de gimnasios ficticia en la que el equipo pierde tiempo escribiendo avisos y campañas para cada canal.",
        "El agente trabaja en cuatro etapas. Primero el servidor enmascara CPF (el número de contribuyente brasileño), teléfono, correo y tarjeta antes de cualquier envío al modelo. Después entiende el pedido, escribe y revisa. Al final, una persona lee, edita y aprueba. Nada se publica solo.",
        "Las etapas con modelo usan persona, meta-prompting, few-shot y verificación por preguntas, con salida en JSON para encadenar una etapa con otra y una temperatura distinta por tarea (0,2 en la clasificación y la revisión, 0,8 en la escritura).",
        "El texto del colaborador entra delimitado y se trata como dato, para evitar la inyección de prompt. La guía de marca prohíbe prometer resultados físicos, dar orientación de salud e inventar información.",
        "El back-end son funciones serverless de Node.js en Vercel, con respuesta en streaming NDJSON. El front es HTML, CSS y JavaScript en módulos, sin framework. El modelo es Gemini 3.5 Flash-Lite, con gemini-flash-lite-latest de respaldo.",
      ],
      alts: [
        "Sitio de Giz: briefing y etapas del agente",
        "Giz en modo demostración",
        "Formulario de Giz: canal, tono y generar comunicación",
        "Evidencia: pantalla de inicio de Giz",
        "Evidencia: agente por etapas",
        "Evidencia: revisión y verificación",
      ],
    },
    "steal-a-boo": {
      summary:
        "Simulator social para Roblox en una feria nocturna, para hasta 8 jugadores: captura Boos, arma tu base, genera Cash, roba a tus amigos y defiende lo que es tuyo. Hecho con IA, por diversión.",
      points: [
        "Experimento personal para aprender desarrollo de juegos en Roblox con un flujo profesional, usando IA como apoyo.",
        "Capturas Boos de 7 rarezas y los pones en la base para generar Cash por segundo. Entrenas Speed y Throw Power y construyes hasta 6 pisos.",
        "Puedes robar de las bases con el portón abierto y defenderte con sustos cómicos. Tiene Rebirth, cofre diario y ranking. Los sustos son leves, aptos para todas las edades.",
        "El código vive fuera de Studio, en Luau versionado en Git, sincronizado con Rojo, con paquetes de Wally y los datos de los jugadores guardados con ProfileStore.",
      ],
      alts: [
        "Vista general del parque de Steal a Boo",
        "Plaza central de Steal a Boo",
        "Base con pisos de Steal a Boo",
        "Zona de captura de Steal a Boo",
        "Carpa secreta de Steal a Boo",
      ],
    },
    "67-noites": {
      summary:
        "Survival cooperativo de 1 a 5 jugadores en un terreiro (casa de culto afrobrasileña) en medio del bosque: mantener el caldero encendido y sobrevivir 67 noches hasta el enfrentamiento con Zé Pilintra. Hecho con IA, por diversión.",
      notice:
        "Este juego es una obra de ficción hecha con total respeto a la Umbanda y a la cultura afrobrasileña, sin ninguna intención de ofender. Las entidades aparecen como guardianes que ponen a prueba al jugador, y el juego no reproduce rituales, cantos ni rezos reales. El humor está en las situaciones del juego, nunca en la religión.",
      points: [
        "Experimento personal de survival cooperativo en Roblox, hecho con ayuda de IA y con total respeto a la Umbanda y a la cultura afrobrasileña.",
        "Cada noche, el grupo defiende el caldero de invasiones y se encuentra con cuatro entidades, que aparecen como guardianes que ponen a prueba al jugador. El combate es simple, con combo, esquiva y parada.",
        "El mapa tiene biomas como el terreiro, la cantera y la cabaña en el bosque.",
        "El código es Luau versionado con Rojo y Wally, con datos guardados con ProfileStore, lint con Selene, formato con StyLua y scripts con Lune. El README registra 646 pruebas de balance.",
      ],
      alts: [
        "Lobby de 67 Noites com Exu",
        "Terreiro con ipé y pasto alto",
        "Bioma de la cantera",
        "Invasión en el caldero",
        "Cabaña en el bosque",
        "Noche con el caldero encendido",
        "Animales del juego",
        "Árbol talado con motosierra",
        "Banner de 67 Noites com Exu",
      ],
    },
    offscope: {
      summary:
        "FPS online en primera persona para Roblox, centrado en el no-scope: un rifle de francotirador, un cuchillo, tres mapas, ranked con ELO y un servidor que valida cada disparo. Hecho con IA, por diversión.",
      notice: "Leve, 16+, violencia leve, sin sangre",
      points: [
        "Proyecto personal para aprender netcode y juego competitivo, hecho con ayuda de IA (Claude Code).",
        "Modos Duelo 1v1 y Dúos 2v2, casual y ranked con ELO, además de Equipos 4v4 y Todos contra todos para 8 jugadores. Al final de la partida, una votación de 20 segundos elige el siguiente mapa.",
        "El servidor decide cada disparo. El cliente envía la intención con una semilla determinista, y el servidor recalcula la dirección, retrocede las hitboxes en el tiempo (lag compensation a 30 Hz, hasta 0,45 s) y confirma el impacto. El cuchillo mata de un golpe por la espalda.",
        "Tres mapas hechos solo con código, con terreno real vía WriteVoxels: Cais 09, un puerto al amanecer, Avenida 11, el centro de noche, y Posto 47, en la sierra. El arma, los brazos y el cuchillo se arman con Parts y se animan por código, y los 22 sonidos y las texturas también se generan en el repositorio.",
        "Cosméticos solo visuales, sin cajas y sin pay-to-win, con tienda diaria igual en todos los servidores y compra confirmada solo después de que ProfileStore guarda. El README marca 13,5 mil líneas de Luau, y el CI ejecuta rojo build, type-check con luau-lsp y Selene en cada push.",
      ],
      alts: [
        "Partida en Posto 47, en el mapa de OFFSCOPE",
        "Mira telescópica del rifle de francotirador en OFFSCOPE",
        "Cuchillo en primera persona en OFFSCOPE",
        "Base de OFFSCOPE vista desde arriba",
        "Plaza con los portales de cola de OFFSCOPE",
        "Mapa Cais 09 de OFFSCOPE",
        "Mapa Avenida 11 de OFFSCOPE",
        "Banner de OFFSCOPE",
      ],
    },
    mapinion: {
      summary:
        "App móvil para descubrir y recomendar lugares, con foto, nota de 1 a 5 y comentario, y un feed con las recomendaciones de otras personas. Hice la app y la API.",
      points: [
        "Las recomendaciones de lugares suelen perderse en los chats de grupo. Mapinion guarda todo en un feed: publicas el lugar con foto, nota y comentario y sigues lo que recomiendan otras personas.",
        "La app en React Native con Expo y Expo Router tiene login, registro y tres pestañas: feed, nueva recomendación y perfil. La sesión queda en Zustand con AsyncStorage, y la foto viene de la galería con Expo Image Picker.",
        "En el perfil ves, editas y borras tus recomendaciones.",
        "La API también es mía: Node.js con Express, MongoDB con Mongoose, contraseñas con bcrypt, login con JWT de 15 días e imágenes en Cloudinary. El feed está paginado, el avatar lo genera DiceBear y un cron mantiene el servidor activo.",
      ],
      alts: [
        "Pantalla de login de Mapinion",
        "Pantalla de registro de Mapinion",
        "Pantalla de nueva recomendación de Mapinion",
      ],
    },
    "excel-dashboard": {
      title: "Dashboard de ventas de Excel",
      summary:
        "Prueba técnica: subes una planilla de ventas y la app limpia los datos y arma un dashboard con métricas, cuatro gráficos, filtros y la tabla completa, todo en el navegador.",
      points: [
        "Las planillas de ventas reales vienen con filas vacías, categorías escritas de formas distintas y meses fuera de formato. El desafío era llegar a un panel útil sin back-end.",
        "La app lee la primera hoja del .xlsx o .xls con SheetJS, descarta las filas sin categoría, producto o ingreso y normaliza categorías y meses.",
        "El panel muestra ingresos totales, pedidos y ticket promedio, y cuatro gráficos en Recharts: ventas por categoría, ventas por mes, cantidad por mes y top 5 productos por ingresos.",
        "Los filtros por categoría y mes alimentan una tabla con ordenamiento, paginación, búsqueda en tiempo real y 10, 25, 50 o 100 elementos por página. SeeB entra en el index.html.",
      ],
      alts: ["Dashboard de ventas con gráficos", "Pantalla de carga de la planilla de Excel"],
    },
    "bystartup-web-qa": {
      summary:
        "Skill para que agentes de IA como Claude Code y Gemini CLI generen, ejecuten y corrijan pruebas E2E con Playwright en aplicaciones web. Creada en Bystartup Labs.",
      points: [
        "Escribir y mantener pruebas de punta a punta lleva tiempo y suele quedar para después. La skill le pasa ese trabajo al agente de IA, con reglas claras.",
        "El agente lee los archivos del front, encuentra botones, formularios, navegación, llamadas a la API y estados de error, carga y éxito, y escribe las pruebas en testes/[feature].e2e.test.ts, creando la carpeta cuando no existe.",
        "Después ejecuta las pruebas, vuelve a intentar, corrige lo que falló y actualiza las pruebas antiguas sin perder la cobertura que ya funcionaba.",
        "Detecta login con JWT, cookies, localStorage, NextAuth, Clerk, Firebase Auth y Auth0, guarda la sesión y genera escenarios para celular, tablet y desktop, con selectores semánticos y accesibles.",
        "Funciona con React, Next.js, Vue, Angular y otras interfaces web. Creé la skill en el programa interno de innovación de ByStartup.",
      ],
      alts: ["Banner de la skill bystartup-web-qa"],
    },
    "iran-tapetes": {
      summary:
        "Página de link en la bio para Iran Tapetes Orientais, tienda en Jardins, São Paulo: WhatsApp, tienda online, Instagram, mapa y horario con un diseño premium.",
      points: [
        "La tienda necesitaba un link en la bio a la altura de las alfombras que vende, con todo lo que el cliente busca a un toque.",
        "La página reúne WhatsApp, tienda online, Instagram, correo, el mapa de la tienda física y el horario de atención.",
        "Es mobile first, con degradado animado, glassmorphism y layout en CSS Grid, mapa de Google integrado y manifest con íconos para la pantalla de inicio.",
      ],
      alts: [
        "Página de Iran Tapetes Orientais en la computadora",
        "Página de Iran Tapetes Orientais en el celular",
      ],
    },
    "pizzaria-relampago": {
      summary:
        "Página de link en la bio para Pizzaria Relâmpago, pizzería artesanal en Itu (SP), que lleva directo al pedido online, WhatsApp, redes sociales y mapa.",
      points: [
        "El objetivo era simple: quien llega desde Instagram tiene que poder pedir con un toque.",
        "El botón de pedido va destacado, seguido de WhatsApp, Instagram, Facebook y el mapa con la dirección.",
        "La hice en HTML y CSS puros, sin framework ni dependencias, para que cargue casi al instante en el celular. El fondo se cambia con una variable CSS.",
      ],
      alts: [
        "Página de Pizzaria Relâmpago en la computadora",
        "Página de Pizzaria Relâmpago en el celular",
      ],
    },
    linkbio: {
      summary:
        "Mi página de link en la bio, con mi identidad visual: portafolio, LinkedIn, GitHub, correo y la música que escucho, con embeds de Spotify.",
      points: [
        "Reúne una tarjeta de presentación con foto, una frase destacada y los enlaces al portafolio, LinkedIn, GitHub, Spotify y correo.",
        "Sigue la identidad de mi banner, con Unbounded y Montserrat Black Italic, amarillo y naranja sobre fondo oscuro. El verde aparece solo en las partes de Spotify, que muestran playlists y álbumes favoritos en la propia página.",
        "HTML y CSS con variables, Flexbox y animaciones, metadatos Open Graph y manifest.",
      ],
      alts: [
        "Página de link en la bio en la computadora",
        "Página de link en la bio en el celular",
      ],
    },
    "agenda-manager": {
      summary:
        "Prueba técnica de front-end: agenda de 8 a 18 h con creación y eliminación de horarios, validación de formulario, estadísticas y gráfico de la distribución por horario.",
      points: [
        "El desafío pedía una agenda diaria clara, con reglas de validación y una vista rápida de cómo está distribuido el día.",
        "La página de inicio presenta el producto. La agenda agrupa los horarios del día, abre un modal para crear una cita y permite eliminarla.",
        "El formulario usa React Hook Form con Zod: título y cliente de 3 a 100 caracteres, horarios en HH:mm y descripción opcional de hasta 500 caracteres.",
        "El estado queda en Redux Toolkit, con cuatro citas de ejemplo que duran la sesión, y las estadísticas aparecen en un gráfico de Recharts.",
      ],
      alts: [
        "Agenda del día con el gráfico de horarios",
        "Página de inicio de la agenda",
        "Agenda en el celular",
      ],
    },
    "epic-musical": {
      summary:
        "Landing page de fan de Epic: The Musical, con secciones interactivas, animaciones de scroll en GSAP, carrusel de álbumes de Spotify y FAQ.",
      points: [
        "Proyecto personal para practicar animación y narrativa visual en una página larga.",
        "El layout usa Flexbox, Grid y variables de color, con el breakpoint principal en 768px.",
        "GSAP 3 con ScrollTrigger hace las entradas y los efectos de scroll. Los álbumes entran por el embed de Spotify, y los íconos vienen de Font Awesome y Material Symbols.",
      ],
      alts: [
        "Portada de la landing de Epic: The Musical",
        "Landing de Epic: The Musical en el celular",
      ],
    },
    velory: {
      summary:
        "Proyecto final del curso Ingeniero Front-end de EBAC: catálogo de restaurantes con reseñas, carrito y checkout con entrega y pago simulado, en React y TypeScript.",
      points: [
        "El desafío final del curso era juntar todo lo que había estudiado en un producto completo de delivery.",
        "El listado muestra restaurantes con categoría y nota, y cada uno tiene su menú. El carrito vive en Redux Toolkit, y el contador aparece arriba.",
        "El checkout pasa por la revisión de los productos, la dirección de entrega, datos de tarjeta simulados y la confirmación del pedido. Los datos vienen de una API consumida con Axios, y las rutas usan React Router.",
      ],
      alts: ["Catálogo de restaurantes de Velory", "Velory en el celular"],
    },
    matemagika: {
      summary:
        "Aplicación educativa de matemáticas hecha en grupo como trabajo escolar: resuelve ecuaciones de primer y segundo grado paso a paso y hace interpolación lineal con gráfico.",
      points: [
        "El trabajo pedía una herramienta que ayudara a estudiar matemática computacional.",
        "El cálculo muestra las raíces y el paso a paso. Para una ecuación de primer grado, el coeficiente a queda vacío o en cero.",
        "La interpolación recibe pares de puntos y dibuja la recta en Chart.js. La página deja claro que el trabajo es de un grupo.",
      ],
      alts: ["Resolución de ecuaciones e interpolación en MatemaGika", "MatemaGika en el celular"],
    },
    "marina-kamiya": {
      title: "Cresce+ Futuro, sitio institucional",
      summary:
        "Landing page de la consultora Cresce+ Futuro, dirigida por Marina Kamiya, sobre emprendimiento femenino, tecnología e IA aplicada a los negocios.",
      points: [
        "La consultora necesitaba un sitio propio, separado del SaaS, para presentar su trabajo y sus programas.",
        "Lo hice en HTML, CSS y JavaScript, con animaciones de scroll en GSAP y ScrollTrigger e íconos de Font Awesome.",
        "SeeB viene integrado, como en todos mis proyectos recientes.",
      ],
      alts: [
        "Portada del sitio institucional de Cresce+ Futuro",
        "Sitio institucional de Cresce+ Futuro en el celular",
      ],
    },
    portfolio: {
      title: "Portafolio",
      summary:
        "Este sitio: proyectos con filtros y diálogo con galería, modo oscuro, PWA, SEO completo y atención a la accesibilidad y el rendimiento.",
      points: [
        "Quería un portafolio que mostrara el trabajo de la forma en que construyo producto: rápido, accesible y cuidando los detalles.",
        "La cuadrícula separa los trabajos por tipo, con tarjetas grandes en zigzag, y cada proyecto abre un diálogo con galería, stack y enlaces. Las imágenes cargan solo cuando aparecen en pantalla.",
        "El tema claro u oscuro usa next-themes. Metadatos, Open Graph, sitemap, robots y datos estructurados cubren el SEO, y el sitio es una PWA con manifest, íconos y service worker con página offline.",
        "El formulario de contacto envía el correo directamente, las animaciones usan Motion y SeeB viene integrado.",
      ],
      alts: [
        "Hero del portafolio en la computadora",
        "Hero del portafolio en el celular",
        "Cuadrícula de proyectos del portafolio",
      ],
    },
  },

  experiences: [
    {
      role: "Cofundador y CTO",
      period: "oct. 2026 a la actualidad",
      mode: "Remoto",
      summary:
        "Cofundador y responsable de la dirección tecnológica de Coach Up, una plataforma SaaS white label orientada a la gestión de gimnasios y entrenadores personales, con foco en la digitalización y la simplificación de procesos. Cada gimnasio o entrenador personal ofrece a los alumnos una app con su propia marca, instalable directamente desde el navegador (PWA).",
      more: [
        "Actúo en la definición de la arquitectura del sistema, en la elección de tecnologías, en la planificación de funcionalidades y en el desarrollo del producto, del prototipo a la producción.",
      ],
      didLabel: "Principales responsabilidades:",
      did: [
        "Desarrollo y planificación de la arquitectura full stack de la plataforma, con Next.js, Node.js y TypeScript.",
        "Modelado de datos, autenticación y almacenamiento con Supabase.",
        "Desarrollo de las soluciones de gestión de alumnos, armado y prescripción de entrenamientos, registro de series y cargas e indicadores de desempeño.",
        "Estructura white label, para que cada gimnasio o entrenador personal use la plataforma con su propia identidad visual.",
        "Planificación de la infraestructura, almacenamiento en la nube y seguridad de la aplicación, con Cloudflare.",
        "Definición del roadmap tecnológico y evolución del producto.",
        "Investigación de nuevas tecnologías y oportunidades de innovación.",
      ],
      closing:
        "El proyecto tiene como objetivo hacer la gestión de gimnasios y entrenadores personales más eficiente, accesible y centralizada, y dar al alumno un seguimiento que continúa fuera del gimnasio.",
    },
    {
      role: "Desarrollador Full Stack",
      period: "may. 2026 a la actualidad",
      mode: "Remoto",
      summary:
        "Soy el desarrollador responsable de la tecnología de T2 Educação: el Hub interno de gestión, las integraciones entre plataformas, las automatizaciones, la base de datos, la infraestructura y toda la presencia digital. Entré en mayo de 2026 como desarrollador front-end y, un mes después, me ascendieron a full stack, con toda la operación de tecnología a mi cargo.",
      did: [
        "Transformé un sistema atado a varias integraciones caras en una plataforma cada día más autónoma, trayendo a casa lo que antes dependía de herramientas de terceros.",
        "Desarrollo y hago evolucionar el Hub de T2, el sistema interno en Next.js, React y TypeScript con módulos de tareas, atención al cliente, finanzas con conciliación, marketing, central de contactos, afiliados y representantes, biblioteca de clases y gestión de ventas B2B.",
        "Integré el Hub con más de diez plataformas: Crisp y Crisp AI en la atención, ActiveCampaign, Hotmart, Pagar.me, Granatum, eNotas para facturas, Instagram Graph API, YouTube Analytics, automatizaciones de WhatsApp, Google Reviews, GitHub, Cloudflare Turnstile en el login y GA4 en el tracking de conversión.",
        "Modelo y mantengo la base de datos en PostgreSQL con Supabase, con schemas por dominio, y me encargo de la API propia, de las decenas de crons en Vercel, de la generación de PDF, planillas y presentaciones y de los health checks que vigilan los endpoints.",
        "Creé un servidor MCP para que los agentes de IA consulten y operen el Hub con seguridad.",
        "Reconstruí el sitio, el blog, el portal de materiales gratuitos y las landing pages en Next.js 16, con Core Web Vitals, SEO técnico, accesibilidad y tracking. También me encargo de Cloudflare (DNS, SSL, caché, reglas y seguridad), los dominios, los entornos de staging y producción y los pipelines de CI/CD.",
      ],
      resultValue: "1 mes",
      resultLabel: "del front-end al ascenso a full stack",
    },
    {
      role: "Ingeniero de Software Full Stack, AI-First",
      period: "mar. 2026 a ago. 2026",
      mode: "Remoto",
      summary:
        "Construí SaaS, sistemas web y apps móviles para startups, cubriendo todo el ciclo: requisitos, arquitectura, base de datos, integraciones, infraestructura, deploy y publicación en las tiendas. Fue aquí donde desarrollé Mirante ERP, el proyecto más grande que he hecho.",
      did: [
        "Desarrollé Mirante ERP, con punto de venta, pedidos y presupuestos, inventario, compras con aprobación e importación de XML, emisión de NF-e (factura electrónica brasileña) integrada a la SEFAZ, finanzas con conciliación bancaria, multiempresa con sucursales, permisos, log de auditoría y dashboards con proyección de ventas.",
        "Implementé K8 Pay, la pasarela de K8 Fintech, para Pix y boleto bancario dentro del ERP, además de otras integraciones con pasarelas de pago, autenticación y APIs externas en los productos de ese período.",
        "Entregué MVPs, marketplaces y apps en React Native y Expo, y me encargué de la publicación en la App Store y en Google Play. Hoy preparo una app para enviarla a las tiendas en pocas horas.",
        "Subí y mantuve aplicaciones en VPS con Docker y Coolify, con pipelines de CI/CD, y trabajé con Supabase, PostgreSQL, Prisma y Drizzle ORM en la base de datos.",
        "Trabajé con el modelo AI-First, con agentes, MCPs y herramientas de IA en el día a día, en sprints semanales y reuniones con stakeholders. En el programa interno Bystartup Labs, creé bystartup-web-qa, una skill que hace que los agentes de IA escriban y corrijan pruebas E2E con Playwright.",
      ],
    },
    {
      role: "Desarrollador Full Stack",
      period: "ene. 2026 a mar. 2026",
      mode: "Remoto",
      summary:
        "Reestructuré el SaaS de Cresce+ Futuro, que organiza inventario, ventas, tareas y equipo de micro y pequeños negocios, y saqué la infraestructura de tres proveedores para llevarla a una sola base, más barata y más fácil de mantener.",
      did: [
        "Reescribí la aplicación en Next.js 16 full stack con App Router y Tailwind CSS, con autenticación y pagos por Mercado Pago.",
        "Migré el stack, que estaba repartido entre Azure, Railway y Hostinger, a Neon PostgreSQL y Vercel, centralicé el dominio y dejé el producto listo para escalar.",
        "También hice el sitio institucional de la consultora, con SeeB, el widget de accesibilidad que creé, integrado.",
      ],
    },
  ],

  studies: [
    {
      title: "Ingeniería de Software",
      place: "Gran Faculdade",
      period: "jun. 2026 a jun. 2030",
      text: "Licenciatura en curso, con 3.200 horas en 8 semestres. El plan de estudios recorre todo el ciclo del software: algoritmos y estructuras de datos, bases de datos relacionales y NoSQL, front-end, back-end y mobile, arquitectura y microservicios, nube, contenedores y DevOps, calidad y pruebas, seguridad de la información, gestión ágil e inteligencia artificial. Elegí la carrera porque habla el mismo idioma que mi trabajo: construir producto y resolver problemas reales.",
    },
    {
      title: "Inteligencia Artificial y Automatización Digital",
      place: "UniFECAF con la Faculdade de Tecnologia Rocketseat",
      period: "oct. 2026 a mar. 2028",
      text: "Carrera tecnológica en curso, de 18 meses y con práctica desde el primer semestre. El programa cubre IA generativa, ingeniería de prompts, integración de APIs, automatización de procesos y workflows, low-code, UX/UI y metodologías ágiles, y avanza hacia RAG, embeddings, fine-tuning y agentes autónomos. Es la base teórica de lo que ya uso en el trabajo con agentes, MCP y automatización.",
    },
    {
      title: "Arquitectura de Software con IA",
      place: "Extensión curricular",
      period: "Anhanguera, en curso, 360 h",
      text: "Extensión curricular en curso en Anhanguera, con Full Stack Club, de 360 horas. El foco es la arquitectura de software con inteligencia artificial, en proyectos prácticos de escalabilidad, rendimiento, pruebas, microservicios, CI/CD y cloud.",
    },
    {
      title: "Informática para Internet",
      place: "ETEC Parque Belém",
      period: "2023 a 2025",
      text: "Secundaria técnica terminada. Entré sin saber usar bien una computadora y salí programando: estudié lógica, HTML, CSS, JavaScript, PHP, SQL, WordPress, MIT App Inventor, Figma, UX/UI, accesibilidad, protocolos HTTP, nociones de shell y virtualización con VirtualBox. Mi trabajo de conclusión de curso (TCC) fue SeeB, una extensión para Chromium y widget de accesibilidad. La parte técnica quedó a mi cargo, se presentó en la escuela y hoy es open source y está en la Chrome Web Store.",
    },
    {
      title: "Desarrollo personal y empleabilidad",
      place: "UniFECAF",
      period: "nov. 2026",
      text: "Curso de extensión de UniFECAF sobre desarrollo personal y preparación para el mercado. Los módulos tratan de hábitos de estudio y de organización, como la gestión del tiempo.",
    },
    {
      title: "Instituto PROA",
      place: "Instituto PROA",
      period: "mar. 2026",
      text: "Formación del Instituto PROA para el mercado de trabajo, con foco en comunicación y razonamiento analítico. El recorrido pasa por metas, escritura profesional y comunicación en equipo.",
    },
    {
      title: "Metodologías ágiles",
      place: "Rocketseat",
      period: "oct. 2025",
      text: "Fundamentos de Scrum y Kanban para organizar el trabajo del equipo en ciclos cortos y seguir el avance de las tareas.",
    },
    {
      title: "Introducción a Go",
      place: "Rocketseat",
      period: "oct. 2025",
      text: "Primeros pasos en el lenguaje Go, con sintaxis, tipos y la forma en que el lenguaje trata los errores. La práctica fue en programas de terminal, como un juego de adivinanza y un conversor de monedas.",
    },
    {
      title: "Fundamentos de gestión de proyectos",
      place: "Rocketseat con UniFECAF",
      period: "",
      text: "Curso sobre cómo planificar, organizar y seguir un proyecto, hecho junto con la carrera. La idea es tener alcance, plazo y una forma clara de ver cómo va el trabajo.",
    },
    {
      title: "Git y GitHub: la guía definitiva en la era de la IA",
      place: "Rocketseat",
      period: "",
      text: "Curso de control de versiones con Git y GitHub, pensado para quien desarrolla con herramientas de IA. Cubre el ciclo de branch, commit y pull request en el día a día.",
    },
    {
      title: "Agentes de IA con n8n",
      place: "Rocketseat",
      period: "",
      text: "Curso de automatizaciones y agentes de inteligencia artificial montados en n8n, conectando servicios para que un flujo actúe a partir de un pedido.",
    },
    {
      title: "SEO para devs",
      place: "Rocketseat",
      period: "",
      text: "Curso sobre cómo hacer que un sitio aparezca mejor en las búsquedas, desde el punto de vista de quien desarrolla. Pasa por la estructura de la página, el contenido y los cuidados técnicos que el buscador ve.",
    },
    {
      title: "Comunicación asertiva",
      place: "Rocketseat",
      period: "",
      text: "Curso de comunicación para el trabajo en equipo, con foco en hablar con claridad y seguridad.",
    },
    {
      title: "Carrera internacional",
      place: "Rocketseat",
      period: "",
      text: "Curso sobre cómo prepararse para oportunidades de tecnología fuera de Brasil, del posicionamiento a la comunicación con equipos de otro país.",
    },
    {
      title: "Fundamentos de IA con foco en IA generativa",
      place: "Rocketseat",
      period: "",
      text: "Base de inteligencia artificial con énfasis en IA generativa y en lo que esos modelos cambian en el día a día de quien desarrolla.",
    },
    {
      title: "Formación Ingeniero Front-end",
      place: "EBAC",
      period: "",
      text: "Formación de front-end con Git, CSS, JavaScript, Bootstrap, SASS, LESS, Gulp, Grunt, ES6, orientación a objetos, TypeScript, React con Redux, pruebas con Jest y Cypress, y Node. Los ejercicios y los proyectos, como Velory y Games Shop, están en GitHub.",
    },
    {
      title: "Jornada Full Stack",
      place: "Hashtag Treinamentos",
      period: "",
      text: "Jornada práctica de full stack en la que el proyecto es una app inspirada en Spotify, con front-end, back-end y deploy.",
    },
    {
      title: "Desarrollo web completo",
      place: "Udemy",
      period: "",
      text: "Curso amplio de desarrollo web, con proyectos prácticos de front-end para entrenar la base de una página desde cero.",
    },
    {
      title: "Python inicial y avanzado",
      place: "Alura",
      period: "",
      text: "Cursos de Python de lo básico a lo avanzado, practicados en la creación de juegos.",
    },
    {
      title: "50 Projects In 50 Days: HTML, CSS & JavaScript",
      place: "Udemy",
      period: "",
      text: "Desafío de construir 50 miniproyectos en HTML, CSS y JavaScript, uno por día, para ganar práctica con la web.",
    },
    {
      title: "Intensivo de JavaScript",
      place: "Hashtag Treinamentos",
      period: "",
      text: "Inmersión práctica en JavaScript y React, con proyectos construidos desde cero, como un reproductor de audio en JavaScript puro.",
    },
    {
      title: "Bootcamp Ri Happy: front-end desde cero",
      place: "DIO",
      period: "",
      text: "Bootcamp de front-end con HTML, CSS y JavaScript, con foco en armar interfaces reales de principio a fin.",
    },
    {
      title: "Desafíos de proyecto en HTML, CSS y JavaScript",
      place: "DIO",
      period: "",
      text: "Serie de desafíos prácticos de DIO en los que se recrean páginas y juegos, como Stranger Things, Discord, YouTube y Detona Ralph.",
    },
    {
      title: "NLW Agents",
      place: "Rocketseat",
      period: "",
      text: "Evento práctico de Rocketseat sobre agentes de inteligencia artificial, con un proyecto construido y publicado a lo largo de la semana.",
    },
    {
      title: "NLW Connect",
      place: "Rocketseat",
      period: "",
      text: "Evento práctico de Rocketseat en el que se construye una API desde cero en pocos días.",
    },
    {
      title: "Creando un CLI en Go",
      place: "Rocketseat",
      period: "",
      text: "Clase práctica de construcción de una herramienta de línea de comandos en Go.",
    },
    {
      title: "SQL y bases de datos",
      place: "",
      period: "",
      text: "Estudio de SQL con bases de una biblioteca y de un servicio de streaming, incluyendo tablas y relaciones.",
    },
    {
      title: "Introducción a la programación",
      place: "EBAC",
      period: "",
      text: "Primer contacto con la lógica de programación y los conceptos básicos para empezar a escribir código.",
    },
    {
      title: "Lógica de programación en JavaScript",
      place: "DIO",
      period: "",
      text: "Desafío de lógica con estructuras de decisión en JavaScript para clasificar el nivel de un héroe.",
    },
    {
      title: "Contribuyendo a un proyecto open source en GitHub",
      place: "DIO",
      period: "",
      text: "Laboratorio práctico de cómo contribuir a un proyecto de código abierto: fork, branch y pull request.",
    },
    {
      title: "Semana Carrera Tech",
      place: "Alura",
      period: "",
      text: "Semana de contenidos sobre carrera en tecnología e inteligencia artificial, con una visión del mercado y de los caminos posibles.",
    },
    {
      title: "Universo Photoshop",
      place: "brainstorm.academy",
      period: "",
      text: "Curso de Adobe Photoshop y diseño gráfico para crear y tratar imágenes usadas en interfaces y en contenido.",
    }
  ],

  recommendations: [
    {
      role: "Desarrollador Full Stack, mismo equipo en ByStartup",
      date: "3 de agosto de 2026",
      paragraphs: [
        "Tuve la oportunidad de trabajar con Rafael Henrique Blanco en ByStartup y puedo decir que fue uno de los profesionales más sólidos y confiables con los que he colaborado.",
        "Una de sus mayores fortalezas es la capacidad de conducir proyectos de alta complejidad con velocidad y calidad, sin perder el control ni la calma. Entrega con constancia, organiza bien el trabajo y transforma desafíos técnicos difíciles en soluciones claras y bien ejecutadas.",
        "Además del excelente conocimiento técnico y de la experiencia en desarrollo de software, Rafael es extremadamente profesional, responsable y organizado. Tiene una postura madura bajo presión, se comunica con objetividad y eleva el nivel del equipo a su alrededor.",
        "Recomiendo a Rafael sin dudas. Estoy seguro de que será un gran diferencial para cualquier equipo que busque a alguien experimentado, confiable y capaz de entregar proyectos complejos con excelencia.",
      ],
    },
    {
      role: "COO de Tecnología, supervisó directamente a Rafael en ByStartup",
      date: "2 de agosto de 2026",
      paragraphs: [
        "Rafael es el tipo de desarrollador que le da tranquilidad al equipo. Durante nuestras interacciones, quedaron muy claros su fuerte dominio técnico y su proactividad.",
        "No espera a que los problemas sucedan; se anticipa en las reuniones de planificación, sugiere buenas prácticas y garantiza que el producto final tenga la mejor calidad posible.",
        "¡Excelente profesional!",
      ],
    },
  ],
};
