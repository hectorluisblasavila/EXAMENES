const bancoPreguntas = [

 
{
  id: "examen-final",
  name: "Examen Final",
  questions: [
    {
      id: "ef1",
      text: "¿Cuál es la capa más profunda de la Tierra?",
      options: ["La corteza", "El manto", "El núcleo", "La atmósfera", "La superficie"],
      answer: 2
    },
    {
      id: "ef2",
      text: "¿Qué grosor aproximado tiene el núcleo según los apuntes?",
      options: ["360 km", "1 000 km", "3 600 km", "6 300 km", "500 km"],
      answer: 2
    },
    {
      id: "ef3",
      text: "¿En cuántas partes se divide el núcleo terrestre?",
      options: ["Una", "Dos", "Tres", "Cuatro", "Cinco"],
      answer: 1
    },
    {
      id: "ef4",
      text: "¿En qué estado se encuentra el núcleo externo?",
      options: ["Sólido", "Líquido", "Gaseoso", "Congelado", "Pastoso"],
      answer: 1
    },
    {
      id: "ef5",
      text: "¿En qué estado se encuentra el núcleo interno?",
      options: ["Líquido", "Gaseoso", "Sólido", "Vapor", "Plasma"],
      answer: 2
    },
    {
      id: "ef6",
      text: "¿Qué es una roca?",
      options: ["Un material líquido", "Un material sólido de la corteza terrestre", "Un tipo de planta", "Una capa de aire", "Un ser vivo"],
      answer: 1
    },
    {
      id: "ef7",
      text: "¿En cuántos grupos principales se dividen las rocas según los apuntes?",
      options: ["Dos", "Tres", "Cuatro", "Cinco", "Seis"],
      answer: 0
    },
    {
      id: "ef8",
      text: "¿Cómo se forman las rocas sedimentarias?",
      options: ["Por el enfriamiento del aire", "Por la acumulación y unión de sedimentos", "Por la evaporación de plantas", "Por la luz solar", "Por la congelación del agua"],
      answer: 1
    },
    {
      id: "ef9",
      text: "¿Cuál de estos materiales puede formar sedimentos?",
      options: ["Humo", "Luz", "Arena", "Vapor", "Electricidad"],
      answer: 2
    },
    {
      id: "ef10",
      text: "¿Cómo se forman las rocas magmáticas?",
      options: ["Por la solidificación del magma", "Por la unión de hojas", "Por la acumulación de basura", "Por la evaporación del agua", "Por la descomposición de animales"],
      answer: 0
    },
    {
      id: "ef11",
      text: "¿Qué ocurre cuando la lava se enfría?",
      options: ["Se convierte en aire", "Se transforma en roca", "Se vuelve agua", "Desaparece", "Se convierte en arena inmediatamente"],
      answer: 1
    },
    {
      id: "ef12",
      text: "¿Cuál es un ejemplo de roca magmática?",
      options: ["Carbón", "Arena", "Granito", "Arcilla", "Humus"],
      answer: 2
    },
    {
      id: "ef13",
      text: "¿Cuál es otro ejemplo de roca magmática?",
      options: ["Basalto", "Carbón", "Barro", "Arenisca", "Humus"],
      answer: 0
    },
    {
      id: "ef14",
      text: "¿Cuál es un ejemplo de roca sedimentaria?",
      options: ["Granito", "Basalto", "Arenisca", "Magma", "Lava"],
      answer: 2
    },
    {
      id: "ef15",
      text: "¿Qué otro ejemplo de roca sedimentaria aparece en los apuntes?",
      options: ["Granito", "Carbón", "Basalto", "Mármol", "Obsidiana"],
      answer: 1
    },
    {
      id: "ef16",
      text: "¿Qué es el suelo?",
      options: ["El centro de la Tierra", "La capa superficial de la Tierra donde crecen las plantas", "Una capa de nubes", "Una roca fundida", "Una parte del núcleo"],
      answer: 1
    },
    {
      id: "ef17",
      text: "¿Cómo comienza a formarse el suelo?",
      options: ["Por la fragmentación y desgaste de las rocas", "Por la fabricación de plástico", "Por el ruido de los vehículos", "Por la acumulación de humo", "Por la luz artificial"],
      answer: 0
    },
    {
      id: "ef18",
      text: "¿Qué agentes ayudan a fragmentar las rocas?",
      options: ["Los celulares", "El agua, el viento y los cambios de temperatura", "La música", "Las luces", "Los vehículos solamente"],
      answer: 1
    },
    {
      id: "ef19",
      text: "¿Qué aportan los restos de seres vivos al suelo?",
      options: ["Vidrio", "Metal", "Materia orgánica", "Combustible", "Plástico"],
      answer: 2
    },
    {
      id: "ef20",
      text: "¿Cómo se llama la materia orgánica descompuesta del suelo?",
      options: ["Magma", "Humus", "Granito", "Arenisca", "Basalto"],
      answer: 1
    },
    {
      id: "ef21",
      text: "¿Qué ocurre cuando el suelo se desarrolla durante mucho tiempo?",
      options: ["Se forman capas de suelo", "Se convierte en agua", "Desaparece la roca madre", "Se transforma en aire", "Se convierte en metal"],
      answer: 0
    },
    {
      id: "ef22",
      text: "¿Qué contiene la capa orgánica del suelo?",
      options: ["Solamente piedras", "Restos de hojas y seres vivos", "Solamente agua", "Plástico", "Metales industriales"],
      answer: 1
    },
    {
      id: "ef23",
      text: "¿Qué característica tiene la capa superficial del suelo?",
      options: ["No tiene nutrientes", "Es rica en humus y permite crecer a las plantas", "Está formada solo por roca", "Es la capa más profunda", "No contiene seres vivos"],
      answer: 1
    },
    {
      id: "ef24",
      text: "¿Dónde se encuentra el subsuelo?",
      options: ["Encima de las plantas", "Debajo de la capa superficial", "En la atmósfera", "En el núcleo", "Sobre las nubes"],
      answer: 1
    },
    {
      id: "ef25",
      text: "¿Qué es la roca madre?",
      options: ["La roca de la que proceden los fragmentos que forman el suelo", "Una capa de hojas", "El agua de lluvia", "La parte superior de los árboles", "Una clase de abono"],
      answer: 0
    },
    {
      id: "ef26",
      text: "¿Qué tipo de suelo suele ser adecuado para cultivar?",
      options: ["Estéril", "Desértico", "Fértil", "Pedregoso sin nutrientes", "Contaminado"],
      answer: 2
    },
    {
      id: "ef27",
      text: "¿Qué suelo tiene poca capacidad para favorecer el crecimiento de plantas?",
      options: ["Fértil", "Estéril", "Abonado", "Con humus", "Cultivado"],
      answer: 1
    },
    {
      id: "ef28",
      text: "¿Qué caracteriza a los suelos arenosos?",
      options: ["Tienen abundante arena", "Están formados solo por agua", "Tienen únicamente hojas", "Son de lava", "No contienen partículas"],
      answer: 0
    },
    {
      id: "ef29",
      text: "¿Qué caracteriza a los suelos pantanosos?",
      options: ["Son muy secos", "Presentan mucha humedad o agua", "No tienen agua", "Están hechos de lava", "Son siempre desérticos"],
      answer: 1
    },
    {
      id: "ef30",
      text: "¿Qué caracteriza a los suelos desérticos?",
      options: ["Tienen agua abundante", "Son secos y tienen poca agua", "Están siempre inundados", "Tienen vegetación abundante", "Son siempre pantanosos"],
      answer: 1
    },
    {
      id: "ef31",
      text: "¿Cómo se clasifican los suelos por su utilidad?",
      options: ["Líquidos y gaseosos", "Fértiles y estériles", "Magmáticos y metálicos", "Fríos y calientes", "Arenosos y rocosos"],
      answer: 1
    },
    {
      id: "ef32",
      text: "¿Qué tipos de suelo aparecen en la clasificación por composición?",
      options: ["Externos e internos", "Líquidos y sólidos", "Arenosos, pantanosos y desérticos", "Magmáticos y sedimentarios", "Fértiles y estériles"],
      answer: 2
    },
    {
      id: "ef33",
      text: "¿Por qué es importante el suelo para las plantas?",
      options: ["Les proporciona soporte, agua y nutrientes", "Produce luz solar", "Les da sonido", "Las convierte en rocas", "Produce electricidad"],
      answer: 0
    },
    {
      id: "ef34",
      text: "¿Qué actividad humana puede desgastar el suelo si se realiza sin cuidado?",
      options: ["La siembra de árboles", "La tala de árboles", "El compostaje", "La rotación de cultivos", "El riego adecuado"],
      answer: 1
    },
    {
      id: "ef35",
      text: "¿Qué es la erosión del suelo?",
      options: ["El desgaste y arrastre de sus materiales", "La formación de estrellas", "La congelación del núcleo", "La producción de humus", "El crecimiento de las plantas"],
      answer: 0
    },
    {
      id: "ef36",
      text: "¿Qué puede ocurrir si se talan muchos árboles?",
      options: ["El suelo queda más expuesto a la erosión", "El suelo siempre se vuelve fértil", "Aumenta el humus inmediatamente", "Desaparece la lluvia", "Se forman nuevas rocas"],
      answer: 0
    },
    {
      id: "ef37",
      text: "¿Qué solución ayuda a recuperar zonas donde se talaron árboles?",
      options: ["Reforestar", "Arrojar basura", "Quemar los campos", "Eliminar las plantas", "Construir fábricas"],
      answer: 0
    },
    {
      id: "ef38",
      text: "¿Qué significa rotar los cultivos?",
      options: ["Cambiar el tipo de cultivo en un terreno", "Sembrar siempre la misma planta", "Cortar todas las raíces", "Dejar basura en el campo", "Eliminar todos los cultivos"],
      answer: 0
    },
    {
      id: "ef39",
      text: "¿Por qué conviene no cultivar siempre la misma planta?",
      options: ["Porque puede agotar determinados nutrientes del suelo", "Porque impide que salga el Sol", "Porque transforma el suelo en magma", "Porque elimina todas las rocas", "Porque produce contaminación acústica"],
      answer: 0
    },
    {
      id: "ef40",
      text: "¿Qué práctica ayuda a evitar la erosión en terrenos de montaña?",
      options: ["Talar los árboles", "Cultivar en andenes", "Dejar el suelo desnudo", "Arrojar residuos", "Quemar la vegetación"],
      answer: 1
    },
    {
      id: "ef41",
      text: "¿Qué se recomienda hacer después de una cosecha para recuperar nutrientes?",
      options: ["Quemar los restos", "Abonar con fertilizantes", "Arrojar plástico", "Echar productos tóxicos", "Eliminar la tierra"],
      answer: 1
    },
    {
      id: "ef42",
      text: "¿Qué es el abono orgánico?",
      options: ["Un material natural que aporta nutrientes al suelo", "Un residuo de plástico", "Un gas tóxico", "Un metal pesado", "Una roca fundida"],
      answer: 0
    },
    {
      id: "ef43",
      text: "¿Cuál es un ejemplo de abono natural?",
      options: ["Pintura", "Vidrio", "Estiércol de animales", "Combustible", "Plástico"],
      answer: 2
    },
    {
      id: "ef44",
      text: "¿Cuál de estos materiales puede utilizarse para elaborar abono natural?",
      options: ["Pilas usadas", "Cáscaras de huevo", "Botellas de plástico", "Pintura industrial", "Vidrios rotos"],
      answer: 1
    },
    {
      id: "ef45",
      text: "¿Qué otro material se menciona como abono natural?",
      options: ["Gasolina", "Mercurio", "Pulpa de café", "Detergente", "Pintura"],
      answer: 2
    },
    {
      id: "ef46",
      text: "¿Qué es el compost?",
      options: ["Un tipo de plástico", "Un abono obtenido de la descomposición de residuos orgánicos", "Un metal pesado", "Una roca fundida", "Un gas contaminante"],
      answer: 1
    },
    {
      id: "ef47",
      text: "¿Qué función cumplen las lombrices en el suelo?",
      options: ["Producen humo tóxico", "Ayudan a formar humus y mejorar el suelo", "Impiden el crecimiento de plantas", "Convierten el suelo en vidrio", "Contaminan el agua"],
      answer: 1
    },
    {
      id: "ef48",
      text: "¿Qué significa dejar descansar un terreno?",
      options: ["No cultivarlo durante un tiempo para que recupere nutrientes", "Construir una fábrica encima", "Regarlo con sustancias tóxicas", "Cubrirlo con basura", "Quemar toda la vegetación"],
      answer: 0
    },
    {
      id: "ef49",
      text: "¿Qué es la contaminación del suelo?",
      options: ["La presencia de sustancias extrañas que alteran su composición", "El crecimiento natural de plantas", "La formación de rocas", "La lluvia limpia", "La presencia de humus"],
      answer: 0
    },
    {
      id: "ef50",
      text: "¿Cuál es una fuente principal de contaminación del suelo?",
      options: ["La luz del Sol", "La basura", "El viento limpio", "Las raíces", "Las semillas"],
      answer: 1
    },
    {
      id: "ef51",
      text: "¿Qué residuos domésticos pueden contaminar el suelo?",
      options: ["Plásticos, vidrios y metales", "Hojas que se descomponen naturalmente", "Agua limpia", "Semillas", "Flores"],
      answer: 0
    },
    {
      id: "ef52",
      text: "¿Por qué algunos residuos son especialmente dañinos para el suelo?",
      options: ["Porque tardan muchos años en descomponerse", "Porque se convierten rápidamente en agua", "Porque alimentan a todas las plantas", "Porque desaparecen al contacto con el aire", "Porque producen humus inmediatamente"],
      answer: 0
    },
    {
      id: "ef53",
      text: "¿Qué productos pueden producir las industrias que contaminan el suelo?",
      options: ["Hojas y flores", "Combustibles y pinturas", "Agua limpia", "Semillas naturales", "Frutas"],
      answer: 1
    },
    {
      id: "ef54",
      text: "¿Qué son los relaves mineros?",
      options: ["Restos de frutas", "Desechos que dejan las actividades mineras", "Hojas de árboles", "Agua de lluvia", "Abonos naturales"],
      answer: 1
    },
    {
      id: "ef55",
      text: "¿Qué metales tóxicos pueden encontrarse en los relaves mineros?",
      options: ["Mercurio, arsénico y plomo", "Calcio y vitaminas", "Oxígeno e hidrógeno", "Agua y arena", "Carbono y oxígeno"],
      answer: 0
    },
    {
      id: "ef56",
      text: "¿Qué efecto pueden tener los relaves mineros en el suelo?",
      options: ["Pueden volverlo estéril", "Lo convierten siempre en fértil", "Lo transforman en humus", "Hacen crecer más árboles", "Lo convierten en agua"],
      answer: 0
    },
    {
      id: "ef57",
      text: "¿Por qué los insecticidas pueden contaminar el suelo?",
      options: ["Porque se acumulan y pueden permanecer mucho tiempo", "Porque siempre son agua limpia", "Porque se transforman en semillas", "Porque eliminan todos los residuos", "Porque producen oxígeno"],
      answer: 0
    },
    {
      id: "ef58",
      text: "¿A quiénes puede perjudicar la contaminación del suelo?",
      options: ["Solo a las piedras", "A los seres vivos que habitan en él", "Únicamente a los vehículos", "A nadie", "Solo a las nubes"],
      answer: 1
    },
    {
      id: "ef59",
      text: "¿Cómo puede afectar la contaminación del suelo a la economía?",
      options: ["Aumenta siempre las cosechas", "Perjudica a agricultores y ganaderos", "No afecta ninguna actividad", "Mejora todos los pastos", "Aumenta la producción de agua"],
      answer: 1
    },
    {
      id: "ef60",
      text: "¿Qué problema de salud puede relacionarse con la basura acumulada?",
      options: ["La aparición de ratas, moscas y microorganismos que causan enfermedades", "La desaparición de microbios", "La mejora de la respiración", "El aumento de agua potable", "El crecimiento de árboles"],
      answer: 0
    },
    {
      id: "ef61",
      text: "¿Qué acción ayuda a evitar la contaminación del suelo?",
      options: ["Arrojar residuos al campo", "Depositar la basura en lugares adecuados", "Derramar aceite en la tierra", "Abandonar pilas en el jardín", "Quemar plástico"],
      answer: 1
    },
    {
      id: "ef62",
      text: "¿Qué debemos hacer con los productos químicos usados en casa?",
      options: ["Arrojarlos directamente al suelo", "Verterlos en jardines", "Desecharlos adecuadamente", "Mezclarlos con la tierra", "Dejarlos en cualquier terreno"],
      answer: 2
    },
    {
      id: "ef63",
      text: "¿Qué tipo de contaminación se produce por humo y gases tóxicos?",
      options: ["Contaminación acústica", "Contaminación del aire", "Contaminación lumínica", "Contaminación térmica", "Contaminación del suelo"],
      answer: 1
    },
    {
      id: "ef64",
      text: "¿Cuál es una fuente de contaminación del aire?",
      options: ["Las plantas", "El humo de las fábricas", "La arena limpia", "La lluvia", "Las flores"],
      answer: 1
    },
    {
      id: "ef65",
      text: "¿Qué otra fuente puede contaminar el aire?",
      options: ["El compost", "Los gases de los vehículos", "El agua limpia", "Las semillas", "Las raíces"],
      answer: 1
    },
    {
      id: "ef66",
      text: "¿Qué tipo de contaminación ocurre cuando se arrojan vertidos y basura al agua?",
      options: ["Contaminación del agua", "Contaminación acústica", "Contaminación lumínica", "Contaminación térmica", "Contaminación del aire"],
      answer: 0
    },
    {
      id: "ef67",
      text: "¿Qué puede contaminar el agua?",
      options: ["Las luces de las calles", "Los ruidos fuertes", "Los vertidos y la basura", "Las raíces de árboles", "La luz solar"],
      answer: 2
    },
    {
      id: "ef68",
      text: "¿Qué tipo de contaminación se produce por desechos químicos en la tierra?",
      options: ["Contaminación acústica", "Contaminación del suelo", "Contaminación lumínica", "Contaminación térmica", "Contaminación del aire"],
      answer: 1
    },
    {
      id: "ef69",
      text: "¿Qué tipo de contaminación está relacionada con los ruidos fuertes?",
      options: ["Contaminación del agua", "Contaminación acústica", "Contaminación del suelo", "Contaminación térmica", "Contaminación lumínica"],
      answer: 1
    },
    {
      id: "ef70",
      text: "¿Cuál es un ejemplo de contaminación acústica?",
      options: ["El humo de una chimenea", "La basura en un río", "El ruido fuerte de parlantes y vehículos", "Las luces de una avenida", "Los desechos químicos"],
      answer: 2
    },
    {
      id: "ef71",
      text: "¿Qué tipo de contaminación se relaciona con luces excesivas?",
      options: ["Contaminación térmica", "Contaminación lumínica", "Contaminación acústica", "Contaminación del suelo", "Contaminación del agua"],
      answer: 1
    },
    {
      id: "ef72",
      text: "¿Dónde puede observarse contaminación lumínica?",
      options: ["En un bosque sin luces", "En ciudades con demasiadas luces durante la noche", "En una roca bajo tierra", "En una parcela sin iluminación", "En un río limpio"],
      answer: 1
    },
    {
      id: "ef73",
      text: "¿Qué tipo de contaminación se produce cuando aumenta el calor del agua?",
      options: ["Contaminación acústica", "Contaminación lumínica", "Contaminación térmica", "Contaminación del suelo", "Contaminación del aire"],
      answer: 2
    },
    {
      id: "ef74",
      text: "¿Qué puede causar contaminación térmica del agua?",
      options: ["El sonido de una radio", "Las luces de una casa", "El vertido de agua caliente de algunas industrias", "Las hojas secas", "El ruido de los vehículos"],
      answer: 2
    },
    {
      id: "ef75",
      text: "¿Qué significa contaminación ambiental?",
      options: ["La alteración del ambiente por sustancias o acciones perjudiciales", "El cuidado de los recursos naturales", "La siembra de árboles", "La limpieza de los ríos", "La protección de los animales"],
      answer: 0
    },
    {
      id: "ef76",
      text: "¿Qué es un contaminante natural del aire?",
      options: ["El ruido de un parlante", "Una botella de plástico", "Cenizas de una erupción volcánica", "Una luz de neón", "El humo de un automóvil"],
      answer: 2
    },
    {
      id: "ef77",
      text: "¿Qué es un contaminante artificial del aire?",
      options: ["El polen de las flores", "El humo de los vehículos", "El polvo natural del viento", "El vapor de una nube", "La brisa marina"],
      answer: 1
    },
    {
      id: "ef78",
      text: "¿Cuál de estos es un gas contaminante mencionado en el texto?",
      options: ["Oxígeno", "Hidrógeno", "Monóxido de carbono", "Helio", "Vapor de agua"],
      answer: 2
    },
    {
      id: "ef79",
      text: "¿Qué gas contaminante se identifica con la fórmula SO2?",
      options: ["Oxígeno", "Dióxido de azufre", "Hidrógeno", "Helio", "Nitrógeno"],
      answer: 1
    },
    {
      id: "ef80",
      text: "¿Qué gas se identifica con la fórmula CO?",
      options: ["Dióxido de carbono", "Oxígeno", "Monóxido de carbono", "Ozono", "Hidrógeno"],
      answer: 2
    },
    {
      id: "ef81",
      text: "¿Qué práctica ayuda a conservar el aire?",
      options: ["Quemar basura", "Usar menos el vehículo y caminar o usar bicicleta", "Talar árboles", "Mantener motores encendidos", "Quemar plásticos"],
      answer: 1
    },
    {
      id: "ef82",
      text: "¿Qué otra acción ayuda a cuidar el aire?",
      options: ["Quemar hojas", "Aumentar el humo de fábricas", "Evitar la quema de basura", "Usar más combustibles", "Talar bosques"],
      answer: 2
    },
    {
      id: "ef83",
      text: "¿Qué alternativa energética ayuda a disminuir la contaminación del aire?",
      options: ["Quemar más petróleo", "Usar energías renovables", "Quemar más gasolina", "Usar carbón en todos los hogares", "Quemar plástico"],
      answer: 1
    },
    {
      id: "ef84",
      text: "¿Qué es la contaminación del agua?",
      options: ["El movimiento natural de las olas", "La alteración del agua por residuos o sustancias perjudiciales", "La evaporación del agua limpia", "La formación de nubes", "La lluvia natural"],
      answer: 1
    },
    {
      id: "ef85",
      text: "¿Cuál puede ser un contaminante biológico del agua?",
      options: ["Arena limpia", "Luz solar", "Bacterias y virus", "Oxígeno disuelto", "Piedras"],
      answer: 2
    },
    {
      id: "ef86",
      text: "¿Cuál es un ejemplo de sustancia química inorgánica contaminante del agua?",
      options: ["Restos de frutas", "Hojas secas", "Mercurio", "Cáscaras de huevo", "Pulpa de café"],
      answer: 2
    },
    {
      id: "ef87",
      text: "¿Cuál puede ser una sustancia química orgánica contaminante del agua?",
      options: ["Arena", "Piedras", "Oxígeno", "Gasolina", "Luz solar"],
      answer: 3
    },
    {
      id: "ef88",
      text: "¿Qué acción ayuda a evitar la contaminación del agua?",
      options: ["Arrojar desechos a los ríos", "No arrojar desechos ni sustancias químicas a ríos y mares", "Arrojar aceite por el desagüe", "Dejar basura en las playas", "Lavar envases en los ríos"],
      answer: 1
    },
    {
      id: "ef89",
      text: "¿Qué debemos hacer para ahorrar agua?",
      options: ["Dejar el caño abierto", "Jugar con mangueras", "Cerrar el caño cuando no se utiliza", "Lavar veredas continuamente", "Desperdiciar agua"],
      answer: 2
    },
    {
      id: "ef90",
      text: "¿Qué práctica permite cuidar el agua en casa?",
      options: ["Dejar fugas sin reparar", "Arrojar pintura al desagüe", "Reparar los caños que gotean", "Vaciar aceite en el lavadero", "Mantener los caños abiertos"],
      answer: 2
    },
    {
      id: "ef91",
      text: "¿Qué debemos hacer con el aceite usado?",
      options: ["Verterlo en el río", "Echarlo al jardín", "Arrojarlo al desagüe", "Guardarlo y llevarlo a un punto de recolección adecuado", "Mezclarlo con agua potable"],
      answer: 3
    },
    {
      id: "ef92",
      text: "¿Por qué debemos cuidar los recursos naturales?",
      options: ["Porque no tienen utilidad", "Porque son importantes para la vida de los seres vivos", "Porque son ilimitados", "Porque pueden desperdiciarse", "Porque no forman parte del ambiente"],
      answer: 1
    },
    {
      id: "ef93",
      text: "¿Qué acción contribuye a cuidar el planeta?",
      options: ["Arrojar basura", "Desperdiciar agua", "Reducir, reutilizar y reciclar los residuos", "Quemar plásticos", "Talar árboles"],
      answer: 2
    },
    {
      id: "ef94",
      text: "¿Qué debemos hacer para proteger los suelos?",
      options: ["Eliminar toda la vegetación", "Arrojar relaves mineros", "Evitar la tala indiscriminada y mantener la vegetación", "Usar insecticidas sin control", "Quemar los terrenos"],
      answer: 2
    },
    {
      id: "ef95",
      text: "¿Qué relación existe entre las raíces de las plantas y el suelo?",
      options: ["Las raíces sujetan el suelo", "Las raíces convierten el suelo en plástico", "Las raíces producen ruido", "Las raíces eliminan todas las rocas", "Las raíces contaminan el aire"],
      answer: 0
    },
    {
      id: "ef96",
      text: "Si un campo pierde sus árboles por la tala, ¿qué acción sería más adecuada?",
      options: ["Construir un basurero", "Quemar los restos", "Reforestar la zona", "Echar productos químicos", "Eliminar las plantas restantes"],
      answer: 2
    },
    {
      id: "ef97",
      text: "Si un agricultor siembra el mismo cultivo durante muchos años, ¿qué práctica puede ayudar?",
      options: ["Talar los árboles", "Rotar los cultivos", "Arrojar basura", "Dejar de abonar para siempre", "Quemar el terreno"],
      answer: 1
    },
    {
      id: "ef98",
      text: "Si una pendiente se erosiona por las lluvias, ¿qué medida puede ayudar?",
      options: ["Dejar el terreno sin plantas", "Retirar toda la vegetación", "Arrojar residuos", "Cultivar en andenes", "Quemar la vegetación"],
      answer: 3
    },
    {
      id: "ef99",
      text: "Después de varias cosechas, el suelo tiene menos nutrientes. ¿Qué se puede hacer?",
      options: ["Arrojar pilas usadas", "Cubrirlo con plástico", "Abonar con fertilizantes naturales", "Verter detergente", "Quemar la tierra"],
      answer: 2
    },
    {
      id: "ef100",
      text: "¿Cuál es el principal objetivo de cuidar el suelo, el agua y el aire?",
      options: ["Aumentar la contaminación", "Proteger el ambiente y la vida de los seres vivos", "Destruir los recursos naturales", "Producir más basura", "Eliminar la vegetación"],
      answer: 1
    }
  ]
}
];