// Lo que enseña el juego. Cada respuesta correcta sale de una guía oficial enlazada en `src`.
const R = 'https://www.ready.gov/', N = 'https://www.weather.gov/safety/';
export const SRC = { quake: ['Ready.gov, Earthquakes', R + 'earthquakes'], quake5: ['Earthquake Country Alliance, Step 5', 'https://www.earthquakecountry.org/step5/'], idiger: ['Alcaldía de Bogotá / IDIGER', 'https://bogota.gov.co/mi-ciudad/ambiente/antes-durante-y-despues-de-terremoto-o-sismo-medidas-seguridad-bogota'], flood: ['Ready.gov, Floods', R + 'floods'], slide: ['Ready.gov, Landslides', R + 'landslides-debris-flow'], volcano: ['Ready.gov, Volcanoes', R + 'volcanoes'], tsunami: ['Ready.gov, Tsunamis', R + 'tsunamis'], tsu2: ['National Weather Service, Tsunami safety', N + 'tsunami-during'] };
// q: pregunta · o: opciones, la primera es la correcta (se barajan al mostrarlas) · w: por qué
export const Z = {
  quake: { n: ['Earthquake', 'Terremoto'], p: ['A second-floor apartment, late afternoon', 'Un apartamento en un segundo piso, por la tarde'], c: '#e2603c',
    b: [
      { src: 'quake', go: ['Check the bookshelf', 'Revisa la biblioteca'], q: ['It is a quiet afternoon. This tall bookshelf is loose. What do you do with it?', 'Es una tarde tranquila. Esta biblioteca alta está suelta. ¿Qué haces con ella?'], o: [
        [['Fix it to the wall', 'La fijo a la pared'], ['Tall furniture can fall on people in a strong quake. Two brackets hold it to the wall.', 'Un mueble alto puede caerle encima a alguien en un sismo fuerte. Dos soportes lo sostienen a la pared.']],
        [['Move the heavy books to the top', 'Subo los libros pesados arriba'], ['Weight at the top makes it easier to tip over. Heavy things go on the lowest shelves.', 'Con el peso arriba se vuelca más fácil. Lo pesado va en los estantes de abajo.']],
        [['Leave it, it has never moved', 'La dejo así, nunca se ha movido'], ['It has never been in a strong quake either. This is a job for a quiet day.', 'Tampoco ha pasado por un sismo fuerte. Esto se arregla en un día tranquilo.']]] },
      { src: 'quake5', q: ['The floor is shaking hard. Where do you go?', 'El piso se mueve con fuerza. ¿A dónde vas?'], o: [
        [['Under the sturdy table, and hold on', 'Bajo la mesa firme, y me agarro'], ['Drop, cover and hold on. Stay there until the shaking stops.', 'Agáchate, cúbrete y agárrate. Quédate ahí hasta que pare el movimiento.']],
        [['To the doorway', 'Al marco de la puerta'], ['A doorway does not protect you from what falls or flies. The table does.', 'El marco no te protege de lo que cae o sale volando. La mesa sí.']],
        [['Down the stairs, fast', 'Por las escaleras, rápido'], ['Most injuries happen when people move during the shaking. Wait for it to stop.', 'Muchas heridas ocurren al moverse durante el sismo. Espera a que pare.']]] },
      { src: 'idiger', go: ['Leave the apartment', 'Sal del apartamento'], q: ['The shaking stopped. How do you leave the building?', 'El movimiento paró. ¿Cómo sales del edificio?'], o: [
        [['By the stairs, to the meeting point', 'Por las escaleras, al punto de encuentro'], ['Walk, look for damage and expect aftershocks. The meeting point is where your people will look for you.', 'Camina, mira si hay daños y espera réplicas. En el punto de encuentro te van a buscar los tuyos.']],
        [['In the elevator', 'Por el ascensor'], ['The power can fail or an aftershock can trap you inside.', 'Se puede ir la luz o una réplica te puede dejar atrapado.']],
        [['I go back for my laptop first', 'Primero vuelvo por el computador'], ['Aftershocks can bring down what the first quake loosened. Things can wait.', 'Una réplica puede tumbar lo que quedó flojo. Las cosas pueden esperar.']]] }],
    r: [['Radio: it is a calm afternoon in the neighbourhood.', 'Radio: tarde tranquila en el barrio.'], ['Radio: strong quake. Stay covered until it stops.', 'Radio: sismo fuerte. Sigan cubiertos hasta que pare.'], ['Radio: neighbours, we are gathering at the plaza.', 'Radio: vecinos, nos estamos reuniendo en la plaza.']] },
  flood: { n: ['Flood', 'Inundación'], p: ['A street by the river, at night', 'Una calle junto al río, de noche'], c: '#3d8bd4',
    b: [
      { src: 'flood', go: ['Walk down the street', 'Camina por la calle'], q: ['The radio says the river is about to overflow. The street is still dry enough to walk. What now?', 'La radio avisa que el río está por desbordarse. Todavía se puede caminar por la calle. ¿Qué haces?'], o: [
        [['Go to higher ground now', 'Subo a un lugar alto ya'], ['Flash floods can arrive in minutes. Leave while the way is still open.', 'Una creciente puede llegar en minutos. Sal mientras el camino esté libre.']],
        [['Wait and watch the river', 'Espero y miro el río'], ['By the time you see the water, the way out may be under it.', 'Cuando veas el agua, la salida ya puede estar debajo.']],
        [['Move the car first', 'Primero muevo el carro'], ['A car is one of the most dangerous places to be in a flood.', 'El carro es uno de los lugares más peligrosos en una inundación.']]] },
      { src: 'flood', go: ['Head for the stairs', 'Ve hacia la escalera'], q: ['Water now covers the street. Your house is on the other side. Do you cross?', 'El agua ya cubre la calle. Tu casa queda al otro lado. ¿Cruzas?'], o: [
        [['No. I turn around and climb', 'No. Doy la vuelta y subo'], ['Six inches (15 cm) of moving water can knock you down.', 'Quince centímetros de agua en movimiento te pueden tumbar.']],
        [['Yes, it is only ankle deep', 'Sí, apenas llega al tobillo'], ['You cannot see the bottom, and ankle-deep moving water is enough to knock you down.', 'No ves el fondo, y esa agua en movimiento basta para tumbarte.']],
        [['Yes, but in the car', 'Sí, pero en el carro'], ['One foot (30 cm) of moving water can sweep a vehicle away.', 'Treinta centímetros de agua en movimiento se pueden llevar un carro.']]] },
      { src: 'flood', go: ['Climb to the lookout', 'Sube al mirador'], q: ['The rain is easing and the street looks calm. When do you go down?', 'La lluvia afloja y la calle se ve quieta. ¿Cuándo bajas?'], o: [
        [['When authorities say it is safe', 'Cuando las autoridades digan que es seguro'], ['Wear boots and gloves to clean up, and never touch wet electrical equipment.', 'Usa botas y guantes para limpiar, y nunca toques equipos eléctricos mojados.']],
        [['Now, to save my things', 'Ya, a salvar mis cosas'], ['Flood water can hide open drains and be electrically charged by fallen lines.', 'El agua puede tapar alcantarillas abiertas y tener corriente por cables caídos.']],
        [['As soon as the rain stops', 'Apenas pare de llover'], ['The river can keep rising after the rain ends.', 'El río puede seguir subiendo aunque ya no llueva.']]] }],
    r: [['Radio: the river is rising. If you live on the lower street, move up now.', 'Radio: el río está creciendo. Si viven en la calle de abajo, suban ya.'], ['Radio: the lower street is under water. Do not cross.', 'Radio: la calle de abajo está inundada. No crucen.'], ['Radio: stay up there. We will tell you when it is safe.', 'Radio: quédense arriba. Les avisamos cuando sea seguro.']] },
  slide: { n: ['Landslide', 'Deslizamiento'], p: ['A dirt road on a hillside, after days of rain', 'Una vía destapada en la ladera, tras días de lluvia'], c: '#a5713c',
    b: [
      { src: 'slide', go: ['Walk up the road', 'Camina por la vía'], q: ['Cracks in the road, leaning poles, muddy water. What are they telling you?', 'Grietas en la vía, postes inclinados, agua con barro. ¿Qué te están diciendo?'], o: [
        [['The hillside may be moving', 'La ladera se puede estar moviendo'], ['New cracks, tilting trees or poles and doors that start to stick are warning signs. Leave and report them.', 'Grietas nuevas, árboles o postes que se inclinan y puertas que se traban son señales. Sal y avisa.']],
        [['The road needs maintenance', 'A la vía le falta mantenimiento'], ['One old crack, maybe. Several new signs after days of rain mean danger.', 'Una grieta vieja, tal vez. Varias señales nuevas tras días de lluvia son peligro.']],
        [['Nothing, it always rains here', 'Nada, aquí siempre llueve'], ['Long rain is exactly what loosens a slope.', 'La lluvia de varios días es justo lo que afloja una ladera.']]] },
      { src: 'slide', q: ['You hear a rumble that keeps growing. Which way?', 'Oyes un rugido que crece. ¿Hacia dónde?'], o: [
        [['Out of its path and uphill, fast', 'Fuera de su camino y hacia arriba, rápido'], ['Get out of the path of the slide. Avoid valleys and low areas.', 'Sal del camino del deslizamiento. Evita cauces y zonas bajas.']],
        [['Straight down the valley', 'Derecho por el cauce, hacia abajo'], ['Mud and rocks follow the valley too, and faster than you.', 'El barro y las piedras bajan por el mismo cauce, y más rápido que tú.']],
        [['I stay to film it', 'Me quedo a grabarlo'], ['There may be only seconds between the sound and the mud.', 'Entre el ruido y el barro puede haber apenas segundos.']]] },
      { src: 'slide', go: ['Climb to the community house', 'Sube a la caseta comunal'], q: ['The slide has stopped and blocked the road. What now?', 'El deslizamiento paró y tapó la vía. ¿Ahora qué?'], o: [
        [['Stay away and call for help', 'Me mantengo lejos y pido ayuda'], ['More slides can follow. Tell rescuers where people may be, without going into the area.', 'Puede haber más deslizamientos. Di a los rescatistas dónde puede haber gente, sin entrar a la zona.']],
        [['Climb over the mud to cross', 'Paso por encima del barro'], ['The ground is still loose and more can come down.', 'El terreno sigue flojo y puede bajar más.']],
        [['Go back to the house below', 'Vuelvo a la casa de abajo'], ['Do not return until experts have checked the area.', 'No vuelvas hasta que expertos revisen la zona.']]] }],
    r: [['Radio: four days of rain. Watch the hillside.', 'Radio: cuatro días de lluvia. Ojo con la ladera.'], ['Radio: the hill is moving! Get out of the way!', 'Radio: ¡la ladera se está moviendo! ¡Salgan de ahí!'], ['Radio: we can see you at the community house. Stay there.', 'Radio: los vemos en la caseta. Quédense ahí.']] },
  volcano: { n: ['Volcano', 'Volcán'], p: ['A coffee farm at dusk', 'Una finca cafetera al atardecer'], c: '#e08a2c',
    b: [
      { src: 'volcano', go: ['Go to the evacuation sign', 'Ve al letrero de evacuación'], q: ['The volcano is on alert. Your farm has not been told to leave yet. How do you use the time?', 'El volcán está en alerta. A tu finca aún no le ordenan salir. ¿Cómo usas el tiempo?'], o: [
        [['Pack, and learn a route away from rivers', 'Empaco y aprendo una ruta lejos de los ríos'], ['Mudflows run down river valleys. Have masks, water and a radio ready, and leave early if you are told to.', 'Las avalanchas de lodo bajan por los ríos. Ten listos tapabocas, agua y radio, y sal pronto si te lo ordenan.']],
        [['Drive closer to see it', 'Me acerco en carro a verlo'], ['Stay out of the restricted zone. Hot gas and rock move faster than a car.', 'No entres a la zona restringida. El gas y la roca caliente van más rápido que un carro.']],
        [['Plan to follow the river down', 'Planeo bajar por el río'], ['River valleys are the path mudflows take.', 'Los valles de los ríos son el camino de las avalanchas de lodo.']]] },
      { src: 'volcano', q: ['Ash is falling on the farm and you have not been told to evacuate. What do you do?', 'Cae ceniza sobre la finca y no hay orden de evacuar. ¿Qué haces?'], o: [
        [['Go inside and seal the house', 'Entro y sello la casa'], ['Close doors, windows and vents. If you must go out, wear an N95 mask and goggles.', 'Cierra puertas, ventanas y rejillas. Si tienes que salir, usa tapabocas N95 y gafas.']],
        [['Drive away through the ash', 'Me voy en carro entre la ceniza'], ['Ash hides the road, makes it slippery and clogs engines.', 'La ceniza tapa la vía, la vuelve resbalosa y daña el motor.']],
        [['Stay out, it is like snow', 'Me quedo afuera, es como nieve'], ['It is ground rock and glass. It hurts lungs and eyes.', 'Es roca y vidrio molidos. Daña los pulmones y los ojos.']]] },
      { src: 'volcano', q: ['Hours later, ash covers the roof. What about it?', 'Horas después, la ceniza cubre el techo. ¿Qué haces con ella?'], o: [
        [['Wait for guidance before climbing up', 'Espero instrucciones antes de subirme'], ['Ash is heavy and slippery, and a roof can collapse. Wait until authorities say it is safe.', 'La ceniza pesa y resbala, y un techo se puede caer. Espera a que las autoridades digan que es seguro.']],
        [['Climb up and sweep it now', 'Me subo a barrerla ya'], ['Your weight plus the ash can bring the roof down.', 'Tu peso más el de la ceniza puede tumbar el techo.']],
        [['Hose it down', 'La lavo con manguera'], ['Wet ash is much heavier than dry ash.', 'La ceniza mojada pesa mucho más que la seca.']]] }],
    r: [['Radio: the volcano is on alert. Get your things ready.', 'Radio: el volcán está en alerta. Tengan todo listo.'], ['Radio: ash on the way. Everybody inside.', 'Radio: viene ceniza. Todos adentro.'], ['Radio: the ash has thinned. Do not climb on the roofs.', 'Radio: bajó la ceniza. No se suban a los techos.']] },
  tsunami: { n: ['Tsunami', 'Tsunami'], p: ['A fishing beach at sunset', 'Una playa de pescadores al atardecer'], c: '#1f9a97',
    b: [
      { src: 'tsu2', go: ['Walk to the shore', 'Camina a la orilla'], q: ['The sea pulls back and leaves the rocks bare. There is no siren. What do you do?', 'El mar se recoge y deja las piedras al aire. No suena ninguna sirena. ¿Qué haces?'], o: [
        [['Go up to high ground now, on foot', 'Subo a un lugar alto ya, a pie'], ['A sea that suddenly drains is a warning in itself. Do not wait for an official one.', 'Que el mar se recoja de golpe ya es un aviso. No esperes uno oficial.']],
        [['Walk out to see the rocks', 'Me acerco a ver las piedras'], ['The water comes back, and faster than you can run.', 'El agua vuelve, y más rápido de lo que puedes correr.']],
        [['Wait for the official alert', 'Espero la alerta oficial'], ['A tsunami born nearby can arrive before any alert.', 'Un tsunami que nace cerca puede llegar antes que cualquier alerta.']]] },
      { src: 'tsunami', go: ['Follow the tsunami sign', 'Sigue el letrero de tsunami'], q: ['How far do you need to get?', '¿Hasta dónde hay que llegar?'], o: [
        [['100 ft (30 m) up, or a mile inland', 'A 30 m de altura, o a kilómetro y medio de la costa'], ['If you cannot get that far, go as high as you can. This hill is shortened for the game.', 'Si no alcanzas, sube lo más alto que puedas. Esta loma está acortada para el juego.']],
        [['To the houses behind the beach', 'A las casas detrás de la playa'], ['Low houses near the beach are in its path.', 'Las casas bajas junto a la playa están en su camino.']],
        [['To the boats', 'A las canoas'], ['Near the shore, a small boat is at the mercy of the wave.', 'Cerca de la orilla, una canoa queda a merced de la ola.']]] },
      { src: 'tsu2', go: ['Climb to the lookout', 'Sube al mirador'], q: ['The first wave has passed. Do you go down?', 'Ya pasó la primera ola. ¿Bajas?'], o: [
        [['Not until officials say it is safe', 'No, hasta que las autoridades digan'], ['The first wave may not be the last or the largest. The danger can last hours or days.', 'La primera ola puede no ser la última ni la más grande. El peligro puede durar horas o días.']],
        [['Yes, it is over', 'Sí, ya pasó'], ['A tsunami is a series of waves. There may be a long wait between them.', 'Un tsunami es una serie de olas. Entre una y otra puede pasar mucho tiempo.']],
        [['Just for a minute, to look', 'Solo un minuto, a mirar'], ['A minute on the beach is enough for the next wave.', 'Un minuto en la playa le basta a la siguiente ola.']]] }],
    r: [['Radio: did anyone else see the water go out?', 'Radio: ¿alguien más vio que el agua se fue?'], ['Radio: everybody up! Leave the boats!', 'Radio: ¡todos arriba! ¡Dejen las canoas!'], ['Radio: more waves may come. Nobody goes down.', 'Radio: pueden venir más olas. Que nadie baje.']] },
};
export const ORDER = ['quake', 'flood', 'slide', 'volcano', 'tsunami'];
export const T = {
  start: ['Start', 'Empezar'], study: ['Study cards', 'Tarjetas de estudio'], plan: ['Family plan', 'Plan familiar'], tag: ['Five emergencies in first person. When it is time to decide, time stops.', 'Cinco emergencias en primera persona. Cuando toca decidir, el tiempo se detiene.'],
  pick: ['Choose an emergency', 'Elige una emergencia'], plaza: ['The meeting point', 'El punto de encuentro'], plazaP: ['Where everyone who made it is counted', 'Donde se cuenta a todos los que llegaron'], done: ['Done', 'Hecho'], back: ['Back', 'Volver'], menu: ['Menu', 'Menú'], resume: ['Keep playing', 'Seguir jugando'], snd: ['Sound', 'Sonido'], shake: ['Camera shake', 'Temblor de cámara'], on: ['On', 'Sí'], off: ['Off', 'No'],
  load: ['Preparing the place', 'Preparando el lugar'], next: ['Continue', 'Continuar'], rewind: ['Rewind and choose again', 'Retroceder y elegir otra vez'], ok: ['That is it', 'Así es'], no: ['Not that way', 'Por ahí no'], source: ['Source', 'Fuente'], walk: ['Walk for me', 'Camina por mí'], hours: ['Six hours later', 'Seis horas después'],
  key: ['WASD or arrows to walk, mouse to look, 1 2 3 to choose, F to walk on its own', 'WASD o flechas para caminar, ratón para mirar, 1 2 3 para elegir, F para caminar solo'], touch: ['Left thumb walks, right thumb looks', 'Pulgar izquierdo camina, derecho mira'], click: ['Click to look around', 'Haz clic para mirar'],
  end: ['You are safe', 'Estás a salvo'], first: ['right on the first try', 'a la primera'], nextz: ['Next emergency', 'Siguiente emergencia'], toplaza: ['Go to the meeting point', 'Ir al punto de encuentro'], again: ['Play again', 'Repetir'],
  exit: ['Take the stairs to the exit', 'Baja por las escaleras a la salida'], inside: ['Get inside the house', 'Entra a la casa'], table: ['Go to the table', 'Ve a la mesa'], roll: ['Radio: everyone is here. What about your family, do they know where to meet?', 'Radio: ya estamos todos. ¿Y tu familia sabe dónde encontrarse?'],
  no3d: ['This device cannot show the 3D places, but the study cards and the family plan work here.', 'Este dispositivo no puede mostrar los lugares en 3D, pero las tarjetas y el plan familiar sí funcionan.'], vr: ['Play in VR', 'Jugar en VR'], note: ['A learning game, not official training. In an emergency, follow your local authorities.', 'Es un juego para aprender, no un entrenamiento oficial. En una emergencia, sigue a tus autoridades locales.'],
  st1: ['Fifteen decisions, no 3D needed. Good for a class or a family night.', 'Quince decisiones, sin 3D. Sirve para una clase o una noche en familia.'], score: ['first-try answers', 'respuestas a la primera'], reset: ['Start over', 'Empezar de nuevo'],
  pt: ['Our family plan', 'Nuestro plan familiar'], pi: ['Fill it in together. It stays on this device.', 'Llénenlo juntos. Se queda en este dispositivo.'],
  f: [['name', 'Family name', 'Apellido de la familia'], ['near', 'Meeting point near home', 'Punto de encuentro cerca de casa'], ['far', 'Meeting point outside the neighbourhood', 'Punto de encuentro fuera del barrio'], ['who', 'Out-of-town person everyone calls', 'Persona de otra ciudad a la que todos llaman'], ['kids', 'Who picks up the children', 'Quién recoge a los niños'], ['help', 'Who needs extra help', 'Quién necesita más ayuda'], ['num', 'Emergency number', 'Número de emergencias']],
  bag: ['Go-bag', 'Maletín de emergencia'], bg: [['Water', 'Agua'], ['Food that keeps', 'Comida no perecedera'], ['Radio and batteries', 'Radio y pilas'], ['Flashlight', 'Linterna'], ['First-aid kit', 'Botiquín'], ['Medicines', 'Medicinas'], ['Copies of documents', 'Copias de documentos'], ['Masks', 'Tapabocas'], ['Whistle', 'Pito'], ['Phone charger', 'Cargador']], dl: ['Save as image', 'Guardar como imagen'], sh: ['Share', 'Compartir'],
};
// Qué hacer, paso a paso, después de cada respuesta correcta: [inglés, español] por decisión.
export const DO = {
  quake: [
    ['Also today: put heavy and breakable things on the low shelves, and agree on where to meet.', 'También hoy: pon lo pesado y lo que se quiebra en los estantes bajos, y acuerden dónde encontrarse.'],
    ['No table? Kneel by an inside wall, away from windows, and cover your head and neck. In a wheelchair, lock the wheels, bend over and cover up.', '¿No hay mesa? Arrodíllate junto a una pared interior, lejos de las ventanas, y cúbrete la cabeza y el cuello. En silla de ruedas: frénala, inclínate y cúbrete.'],
    ['If you feel an aftershock, drop, cover and hold on again. Once you leave a damaged building, do not go back in.', 'Si sientes una réplica, agáchate, cúbrete y agárrate otra vez. Si el edificio quedó dañado, no vuelvas a entrar.']],
  flood: [
    ['Go on foot, uphill, away from the river. Take only what is already packed.', 'Ve a pie, cuesta arriba, lejos del río. Lleva solo lo que ya esté empacado.'],
    ['Look for another way up. If there is none, get to the highest level of the building you are in.', 'Busca otra subida. Si no hay, sube al nivel más alto del edificio donde estés.'],
    ['Stay high and dry, keep the radio on and let your family know where you are.', 'Quédate en lo alto, con la radio prendida, y avísale a tu familia dónde estás.']],
  slide: [
    ['Leave before it moves, warn the neighbours and call your local emergency number.', 'Sal antes de que se mueva, avisa a los vecinos y llama a tu número local de emergencias.'],
    ['Go sideways, out of the path, and then up. Leave everything behind.', 'Muévete hacia un lado, fuera del camino, y luego sube. Deja todo.'],
    ['Wait on firm ground, away from the slope and the stream.', 'Espera en terreno firme, lejos de la ladera y de la quebrada.']],
  volcano: [
    ['Know two ways out. If you are told to leave, go at once.', 'Conoce dos salidas. Si te ordenan salir, sal de inmediato.'],
    ['Cover the water and bring the animals in. People with asthma or lung problems should avoid any contact with ash.', 'Tapa el agua y entra a los animales. Quien tenga asma o problemas de pulmón debe evitar todo contacto con la ceniza.'],
    ['Until then, stay inside and keep listening to the radio.', 'Mientras tanto, quédate adentro y sigue oyendo la radio.']],
  tsunami: [
    ['Three natural warnings: a strong or long earthquake, a sea that acts strangely, and a loud roar. One is enough to leave.', 'Hay tres avisos naturales: un sismo fuerte o largo, un mar que se comporta raro y un rugido fuerte. Con uno basta para irse.'],
    ['Follow the evacuation signs and keep going up. If you just felt a quake, move as soon as the shaking stops.', 'Sigue los letreros de evacuación y no pares de subir. Si acaba de temblar, muévete apenas pare.'],
    ['Stay out of the area until officials open it.', 'No entres a la zona hasta que las autoridades la abran.']],
};
// Lo que cambia según el piso. Fuentes: IDIGER (sismo), Ready.gov (inundación), National Weather Service (tsunami).
SRC.piso = ['IDIGER, ¿Quedarse o evacuar?', 'https://bogota.gov.co/en/node/309464'];
export const FL = {
  'quake1': [['Take cover too. Do not run outside: glass and pieces of the wall can fall on you.', 'Cúbrete también. No corras hacia afuera: te pueden caer vidrios y pedazos de fachada.'], ['Stay where you are and take cover. Do not go down while it shakes.', 'Quédate donde estás y cúbrete. No bajes mientras tiembla.'], 'piso'],
  'quake2': [['Leave when the shaking stops, with care. Do not wait next to the building.', 'Sal cuando pare, con cuidado. No te quedes al lado del edificio.'], ['Now you do go down: by the stairs, never the elevator, without running.', 'Ahora sí baja: por las escaleras, nunca por el ascensor, sin correr.'], 'piso'],
  'flood1': [['Leave early for higher ground. If the water traps you, go up to the highest level.', 'Sal temprano hacia un lugar alto. Si el agua te encierra, sube al nivel más alto.'], ['If the street is already flooded, stay up there. Do not go down to look.', 'Si la calle ya se inundó, quédate arriba. No bajes a mirar.'], 'flood'],
  'tsunami1': [['Get out and climb to high ground. Do not stay down there.', 'Sal y sube a un terreno alto. No te quedes abajo.'], ['High ground is better. If there is no time to reach it, go as high as you can.', 'Es mejor un terreno alto. Si no alcanzas a llegar, sube lo más que puedas.'], 'tsu2'],
};
Object.assign(T, { low: ['On a low floor', 'En un piso bajo'], high: ['On a high floor', 'En un piso alto'], doit: ['What to do', 'Qué hacer'], fl: ['Go down or stay up?', '¿Bajar o quedarse arriba?'], flp: ['It depends on the emergency, and on whether the danger has passed.', 'Depende de la emergencia, y de si el peligro ya pasó.'], w1: ['While it shakes', 'Mientras tiembla'], w2: ['When it stops', 'Cuando pare'] });
