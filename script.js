/**
 * Animalia Explorer - JavaScript Interactive Logic
 * Handles category menu navigation, filtering, search, modal popups, favorites, and Web Audio API sounds.
 */

// Animal Database - 36 Species across 6 Main Categories
const animalsData = [
    // --- MAMÍFEROS (Mammals) ---
    {
        id: "mam-1",
        name: "León Africano",
        scientificName: "Panthera leo",
        category: "mamiferos",
        categoryLabel: "Mamífero",
        habitat: "Terrestre",
        diet: "Carnívoro",
        status: "Vulnerable",
        lifespan: "10 - 14 años",
        weight: "190 kg",
        speed: "80 km/h",
        image: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=800&q=80",
        description: "El 'Rey de la Selva' es uno de los felinos más grandes e imponentes del mundo. Son animales altamente sociales que viven en manadas encabezadas por hembras cazadoras.",
        funFact: "El rugido de un león macho puede escucharse a una distancia de hasta 8 kilómetros."
    },
    {
        id: "mam-2",
        name: "Ballena Azul",
        scientificName: "Balaenoptera musculus",
        category: "mamiferos",
        categoryLabel: "Mamífero",
        habitat: "Acuático",
        diet: "Carnívoro",
        status: "En Peligro",
        lifespan: "80 - 90 años",
        weight: "150,000 kg",
        speed: "50 km/h",
        image: "https://tse3.mm.bing.net/th/id/OIP.7ILhIi14b2smtTETywt1_AHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "El animal más grande que jamás ha existido en la Tierra, superando incluso a los dinosaurios más gigantescos.",
        funFact: "Solo el corazón de una ballena azul tiene el tamaño de un automóvil pequeño."
    },
    {
        id: "mam-3",
        name: "Oso Panda Gigante",
        scientificName: "Ailuropoda melanoleuca",
        category: "mamiferos",
        categoryLabel: "Mamífero",
        habitat: "Terrestre",
        diet: "Herbívoro",
        status: "Vulnerable",
        lifespan: "20 años",
        weight: "100 kg",
        speed: "32 km/h",
        image: "https://images.unsplash.com/photo-1527118732049-c88155f2107c?auto=format&fit=crop&w=800&q=80",
        description: "Famoso por su distintivo pelaje blanco y negro, este pacífico mamífero pasa hasta 12 horas al día comiendo cañas de bambú.",
        funFact: "Los pandas tienen un sexto dedo adaptado en la muñeca llamado 'falso pulgar' para agarrar los brotes de bambú."
    },
    {
        id: "mam-4",
        name: "Elefante Africano",
        scientificName: "Loxodonta africana",
        category: "mamiferos",
        categoryLabel: "Mamífero",
        habitat: "Terrestre",
        diet: "Herbívoro",
        status: "En Peligro Crítico",
        lifespan: "60 - 70 años",
        weight: "6,000 kg",
        speed: "40 km/h",
        image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=800&q=80",
        description: "El mamífero terrestre más grande. Sus trompas contienen más de 40,000 músculos y se usan para respirar, beber y comunicarse.",
        funFact: "Los elefantes se saludan envolviendo sus trompas y pueden comunicarse mediante infrasonidos que viajan por el suelo."
    },
    {
        id: "mam-5",
        name: "Lobo Gris",
        scientificName: "Canis lupus",
        category: "mamiferos",
        categoryLabel: "Mamífero",
        habitat: "Terrestre",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "8 - 13 años",
        weight: "45 kg",
        speed: "60 km/h",
        image: "https://tse2.mm.bing.net/th/id/OIP.yFbfzhCLDgRacBW6iAiw3AHaFj?r=0&w=808&h=606&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "Depredador alfa legendario con estructuras sociales complejas y un aullido icónico usado para marcar territorio.",
        funFact: "El olfato del lobo gris es aproximadamente 100 veces más potente que el de un ser humano."
    },
    {
        id: "mam-6",
        name: "Gorila de Montaña",
        scientificName: "Gorilla beringei beringei",
        category: "mamiferos",
        categoryLabel: "Mamífero",
        habitat: "Terrestre",
        diet: "Herbívoro",
        status: "En Peligro",
        lifespan: "35 - 40 años",
        weight: "180 kg",
        speed: "40 km/h",
        image: "https://tse1.mm.bing.net/th/id/OIP.kaBk5PJ4zDi7_b5PeOzebwAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "Majestuoso primate de los bosques nubosos de África central. Comparte más del 98% del ADN con los humanos.",
        funFact: "Las huellas de la nariz de cada gorila son completamente únicas, igual que las huellas dactilares humanas."
    },

    // --- AVES (Birds) ---
    {
        id: "ave-1",
        name: "Águila Real",
        scientificName: "Aquila chrysaetos",
        category: "aves",
        categoryLabel: "Ave",
        habitat: "Aéreo",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "30 años",
        weight: "4.5 kg",
        speed: "320 km/h",
        image: "https://images.unsplash.com/photo-1611689342806-0863700ce1e4?auto=format&fit=crop&w=800&q=80",
        description: "Una de las aves de presa más impresionantes y veloces del planeta, famosa por su tremenda agudeza visual.",
        funFact: "Un águila real puede divisar a una liebre a más de 3 kilómetros de distancia mientras vuela alto."
    },
    {
        id: "ave-2",
        name: "Colibrí Esmeralda",
        scientificName: "Chlorostilbon canivetii",
        category: "aves",
        categoryLabel: "Ave",
        habitat: "Aéreo",
        diet: "Herbívoro",
        status: "Preocupación Menor",
        lifespan: "3 - 5 años",
        weight: "0.003 kg",
        speed: "54 km/h",
        image: "https://tse1.mm.bing.net/th/id/OIP.RRiwl_HEzk8fL-ebVM05BgHaH7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "Pequeña gema alada capaz de aletear hasta 80 veces por segundo y volar hacia atrás y bocabajo.",
        funFact: "El corazón del colibrí late hasta 1,260 veces por minuto durante el vuelo activo."
    },
    {
        id: "ave-3",
        name: "Pingüino Emperador",
        scientificName: "Aptenodytes forsteri",
        category: "aves",
        categoryLabel: "Ave",
        habitat: "Acuático",
        diet: "Carnívoro",
        status: "Casi Amenazado",
        lifespan: "20 años",
        weight: "38 kg",
        speed: "24 km/h",
        image: "https://images.unsplash.com/photo-1598439210625-5067c578f3f6?auto=format&fit=crop&w=800&q=80",
        description: "La especie de pingüino más grande del mundo, adaptada para sobrevivir en las condiciones extremas de la Antártida.",
        funFact: "Los machos incuban el huevo sobre sus patas durante 2 meses invernales a -40°C sin comer nada."
    },
    {
        id: "ave-4",
        name: "Guacamaya Roja",
        scientificName: "Ara macao",
        category: "aves",
        categoryLabel: "Ave",
        habitat: "Aéreo",
        diet: "Herbívoro",
        status: "Preocupación Menor",
        lifespan: "50 - 75 años",
        weight: "1.2 kg",
        speed: "56 km/h",
        image: "https://tse1.mm.bing.net/th/id/OIP.S3keryjuDfuTAFkX2gJLVAHaFh?r=0&rs=1&pid=ImgDetMain&o=7&rm=30",
        description: "Ave neotropical icónica por sus vívidos colores rojo, azul y amarillo y su marcada inteligencia.",
        funFact: "Las guacamayas eligen a una pareja para toda la vida y vuelan juntas en pareja en los bosques."
    },
    {
        id: "ave-5",
        name: "Búho Real",
        scientificName: "Bubo bubo",
        category: "aves",
        categoryLabel: "Ave",
        habitat: "Aéreo",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "20 años",
        weight: "3 kg",
        speed: "80 km/h",
        image: "https://tse2.mm.bing.net/th/id/OIP.uDgv6SG0lulI_bPAsUPCLwHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "El cazador nocturno silencioso con garras sumamente potentes y penetrantes ojos dorados.",
        funFact: "Un búho real puede girar su cuello hasta 270 grados en ambas direcciones sin mover los hombros."
    },
    {
        id: "ave-6",
        name: "Flamenco Caribeño",
        scientificName: "Phoenicopterus ruber",
        category: "aves",
        categoryLabel: "Ave",
        habitat: "Acuático",
        diet: "Omnívoro",
        status: "Preocupación Menor",
        lifespan: "40 años",
        weight: "2.8 kg",
        speed: "60 km/h",
        image: "https://tse2.mm.bing.net/th/id/OIP.dWTAqb8R4ydIlwbkGzWIjQHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "Hermosa ave de humedales famosa por su tono rosa intenso y su costumbre de sostenerse sobre una sola pata.",
        funFact: "Su característico color rosado proviene de los pigmentos carotenoides presentes en los pequeños camarones que consume."
    },

    // --- REPTILES ---
    {
        id: "rep-1",
        name: "Cocodrilo del Nilo",
        scientificName: "Crocodylus niloticus",
        category: "reptiles",
        categoryLabel: "Reptil",
        habitat: "Dulceacuícola",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "70 - 100 años",
        weight: "750 kg",
        speed: "35 km/h",
        image: "https://www.diversidadyunpocodetodo.com/wp-content/uploads/2023/01/Cocodrilo-del-Nilo-Nile-Crocodile-Crocodylus-niloticus-UG-4982.jpg",
        description: "Uno de los reptiles depredadores de agua dulce más grandes y feroces de África.",
        funFact: "Posee una de las mordeduras más potentes del planeta, alcanzando más de 2,200 kg de presión."
    },
    {
        id: "rep-2",
        name: "Camaleón Pantera",
        scientificName: "Furcifer pardalis",
        category: "reptiles",
        categoryLabel: "Reptil",
        habitat: "Terrestre",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "5 - 7 años",
        weight: "0.18 kg",
        speed: "5 km/h",
        image: "https://tse2.mm.bing.net/th/id/OIP.Xt7O7HAfEfUtYYYm-LRkbwHaFq?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "Reptil de Madagascar célebre por su capacidad de cambiar de color y proyectar su lengua a gran velocidad.",
        funFact: "Sus ojos se mueven independientemente, permitiéndole observar dos objetos distintos a la vez en 360°."
    },
    {
        id: "rep-3",
        name: "Cobra Real",
        scientificName: "Ophiophagus hannah",
        category: "reptiles",
        categoryLabel: "Reptil",
        habitat: "Terrestre",
        diet: "Carnívoro",
        status: "Vulnerable",
        lifespan: "20 años",
        weight: "9 kg",
        speed: "19 km/h",
        image: "https://images.unsplash.com/photo-1531386151447-fd76ad50012f?auto=format&fit=crop&w=800&q=80",
        description: "La serpiente venenosa más larga del mundo, capaz de erguirse a la altura del pecho de una persona adulta.",
        funFact: "Su veneno en una sola mordedura es suficiente para derribar a un elefante africano adulto."
    },
    {
        id: "rep-4",
        name: "Tortuga Laúd",
        scientificName: "Dermochelys coriacea",
        category: "reptiles",
        categoryLabel: "Reptil",
        habitat: "Acuático",
        diet: "Carnívoro",
        status: "Vulnerable",
        lifespan: "50 - 80 años",
        weight: "700 kg",
        speed: "35 km/h",
        image: "https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=800&q=80",
        description: "La tortuga marina más grande, caracterizada por un caparazón de cuero flexible en lugar de placas óseas.",
        funFact: "Puede sumergirse a profundidades marinas de más de 1,200 metros buscando medusas."
    },
    {
        id: "rep-5",
        name: "Dragón de Komodo",
        scientificName: "Varanus komodoensis",
        category: "reptiles",
        categoryLabel: "Reptil",
        habitat: "Terrestre",
        diet: "Carnívoro",
        status: "En Peligro",
        lifespan: "30 años",
        weight: "135 kg",
        speed: "20 km/h",
        image: "https://www.gratistodo.com/wp-content/uploads/2017/03/Komodo-Wallpapers-2.jpg",
        description: "El lagarto viviente más grande del planeta, endémico de las islas de Indonesia.",
        funFact: "Combina una saliva cargada de toxinas anticoagulantes con dientes aserrados para debilitar a sus presas."
    },
    {
        id: "rep-6",
        name: "Iguana Marina",
        scientificName: "Amblyrhynchus cristatus",
        category: "reptiles",
        categoryLabel: "Reptil",
        habitat: "Acuático",
        diet: "Herbívoro",
        status: "Vulnerable",
        lifespan: "12 años",
        weight: "12 kg",
        speed: "10 km/h",
        image: "https://media.istockphoto.com/id/618644330/es/foto/iguana-marina-de-gal%C3%A1pagos-descansando-sobre-rocas-de-lava.jpg?s=170667a&w=0&k=20&c=EjFXe0hsze458Xs3QBFg75480fMsLsrMs4sAgcaf4Qg=",
        description: "La única iguana marina del mundo, autóctona de las Islas Galápagos.",
        funFact: "Expulsa el exceso de sal marina estornudando a través de glándulas especializadas en sus fosas nasales."
    },

    // --- ANFIBIOS ---
    {
        id: "anf-1",
        name: "Axolote Mexicano",
        scientificName: "Ambystoma mexicanum",
        category: "anfibios",
        categoryLabel: "Anfibio",
        habitat: "Dulceacuícola",
        diet: "Carnívoro",
        status: "En Peligro Crítico",
        lifespan: "10 - 15 años",
        weight: "0.25 kg",
        speed: "15 km/h",
        image: "https://static.wixstatic.com/media/c1e442_da5ab850de724a2aad9d40c770aa94be~mv2.png/v1/fill/w_980,h_781,al_c,q_90,usm_0.66_1.00_0.01,enc_auto/c1e442_da5ab850de724a2aad9d40c770aa94be~mv2.png",
        description: "Fascinante salamandra neoténica originaria del lago de Xochimilco en México.",
        funFact: "Tiene la asombrosa capacidad biológica de regenerar extremidades completas, cola, corazón e incluso partes del cerebro."
    },
    {
        id: "anf-2",
        name: "Rana Dardo Dorada",
        scientificName: "Phyllobates terribilis",
        category: "anfibios",
        categoryLabel: "Anfibio",
        habitat: "Terrestre",
        diet: "Carnívoro",
        status: "En Peligro",
        lifespan: "10 años",
        weight: "0.03 kg",
        speed: "8 km/h",
        image: "https://tse4.mm.bing.net/th/id/OIP.cdFDS_82B6-2YD02vw_D0wHaEO?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "Considerada una de las criaturas más tóxicas de todo el reino animal.",
        funFact: "La toxina de una sola ranita de 5 cm de largo contiene suficiente veneno para matar a 10 hombres adultos."
    },
    {
        id: "anf-3",
        name: "Salamandra de Fuego",
        scientificName: "Salamandra salamandra",
        category: "anfibios",
        categoryLabel: "Anfibio",
        habitat: "Terrestre",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "20 - 50 años",
        weight: "0.04 kg",
        speed: "6 km/h",
        image: "https://th.bing.com/th/id/R.c4b7968f4e464e86ab9afdaad93880fc?rik=6Wx4ak8TVW6Eww&pid=ImgRaw&r=0",
        description: "Anfibio terrestre con un vivo patrón de manchas amarillas y negras que advierten su toxicidad a depredadores.",
        funFact: "En la antigüedad se creía mitológicamente que este anfibio nacía de las llamas del fuego."
    },
    {
        id: "anf-4",
        name: "Rana de Ojos Rojos",
        scientificName: "Agalychnis callidryas",
        category: "anfibios",
        categoryLabel: "Anfibio",
        habitat: "Terrestre",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "5 años",
        weight: "0.015 kg",
        speed: "10 km/h",
        image: "https://www.lareserva.com/sites/default/files/styles/article_image/public/field/image/ojorojof.jpg?itok=365rPvnc",
        description: "Rana arbórea neotropical de vívidos tonos verdes con deslumbrantes ojos abultados de color rojo brillante.",
        funFact: "Abre de golpe sus intensos ojos rojos para desorientar y asustar a los depredadores durante un ataque."
    },
    {
        id: "anf-5",
        name: "Tritón Alpino",
        scientificName: "Ichthyosaura alpestris",
        category: "anfibios",
        categoryLabel: "Anfibio",
        habitat: "Dulceacuícola",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "15 - 20 años",
        weight: "0.02 kg",
        speed: "7 km/h",
        image: "https://www.autopista.es/uploads/s1/97/36/48/9/triton-alpino-ichthyosaura-alpestris-amphibian-orange-belly-delante-de-un-estanque-de-agua-en-la-roca_1_1000x575.jpeg",
        description: "Tritón de vientre anaranjado brillante que habita en lagos de montaña y bosques de Europa.",
        funFact: "Pasa parte del año en tierra y luego migra al agua para adquirir su cresta de reproducción."
    },
    {
        id: "anf-6",
        name: "Sapo Común",
        scientificName: "Bufo bufo",
        category: "anfibios",
        categoryLabel: "Anfibio",
        habitat: "Terrestre",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "10 - 40 años",
        weight: "0.08 kg",
        speed: "5 km/h",
        image: "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEja2or4JCWvYu-xlt2me7dfZcc-1LnaeZ6Sy3iYsBZxISDR0TGV66RSv9sybDHvvczkrSJlaUJGMG-bi6q4h1X38hYa5zG4WJcUO_TikDn1JYFcq7Lacwg2IitLccHuiRGYectThBlO/s1600/Bufo+spinosus+Spinny+toad+Iberian+common+toad+Bufonidae+sapo+com%25C3%25BAn+ib%25C3%25A9rico+gripau+com%25C3%25BA+ib%25C3%25A8ric+femella+hembra+female+%25281%2529.JPG",
        description: "Anfibio de piel verrugosa resistente que ayuda a controlar plagas de insectos en ecosistemas agrícolas.",
        funFact: "Secreta una sustancia amarga llamada bufotoxina a través de las glándulas detrás de sus ojos."
    },

    // --- PECES ---
    {
        id: "pec-1",
        name: "Tiburón Blanco",
        scientificName: "Carcharodon carcharias",
        category: "peces",
        categoryLabel: "Pez",
        habitat: "Acuático",
        diet: "Carnívoro",
        status: "Vulnerable",
        lifespan: "70 años",
        weight: "1,100 kg",
        speed: "56 km/h",
        image: "https://images.unsplash.com/photo-1560275619-4662e36fa65c?auto=format&fit=crop&w=800&q=80",
        description: "El pez depredador dominante de los océanos, dotado de múltiples filas de dientes triangulares aserrados.",
        funFact: "Puede detectar una sola gota de sangre disuelta en 100 litros de agua de mar a varios kilómetros."
    },
    {
        id: "pec-2",
        name: "Pez Payaso",
        scientificName: "Amphiprion ocellaris",
        category: "peces",
        categoryLabel: "Pez",
        habitat: "Acuático",
        diet: "Omnívoro",
        status: "Preocupación Menor",
        lifespan: "6 - 10 años",
        weight: "0.25 kg",
        speed: "12 km/h",
        image: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=800&q=80",
        description: "Popular pez de arrecife que vive en una simbiosis perfecta con las anémonas de mar venenosas.",
        funFact: "Todos los peces payaso nacen machos y tienen la capacidad de cambiar de sexo si la hembra dominante muere."
    },
    {
        id: "pec-3",
        name: "Mantarraya Gigante",
        scientificName: "Mobula birostris",
        category: "peces",
        categoryLabel: "Pez",
        habitat: "Acuático",
        diet: "Carnívoro",
        status: "En Peligro",
        lifespan: "40 años",
        weight: "1,350 kg",
        speed: "24 km/h",
        image: "https://angari.org/wp-content/uploads/2022/03/PC_Magnus-Larsson.jpg",
        description: "Majestuoso pez cartilaginoso con aletas pectorales como alas que se deslizan por el océano.",
        funFact: "Tiene la proporción de cerebro por peso corporal más grande de todos los peces conocidos."
    },
    {
        id: "pec-4",
        name: "Pez León",
        scientificName: "Pterois volitans",
        category: "peces",
        categoryLabel: "Pez",
        habitat: "Acuático",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "15 años",
        weight: "1.2 kg",
        speed: "15 km/h",
        image: "https://mundomarinoacuario.com.co/wp-content/uploads/2022/09/pez-leon-2.jpg",
        description: "Exótico pez tropical equipado con llamativas espinas dorsales venenosas en forma de abanico.",
        funFact: "Acorrala a sus presas extendiendo lentamente sus amplias aletas como si fuera una red."
    },
    {
        id: "pec-5",
        name: "Pez Cirujano Azul",
        scientificName: "Paracanthurus hepatus",
        category: "peces",
        categoryLabel: "Pez",
        habitat: "Acuático",
        diet: "Herbívoro",
        status: "Preocupación Menor",
        lifespan: "30 años",
        weight: "0.6 kg",
        speed: "20 km/h",
        image: "https://i0.wp.com/www.clubanimal.net/wp-content/uploads/2020/03/cirujano-azul.jpg?fit=800%2C530",
        description: "Vibrante pez azul de arrecifes de coral con aleta caudal amarilla y afiladas espinas cerca de la cola.",
        funFact: "Recibe el nombre de 'cirujano' por las espinas filosas en su cola que recuerdan a un bisturí."
    },
    {
        id: "pec-6",
        name: "Pez Espada",
        scientificName: "Xiphias gladius",
        category: "peces",
        categoryLabel: "Pez",
        habitat: "Acuático",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "15 años",
        weight: "450 kg",
        speed: "97 km/h",
        image: "https://3.bp.blogspot.com/-EDQ9KpPAPwA/Tt5_5pbVzAI/AAAAAAAACfY/kOYXM9E0N7c/s1600/pez+espada+2.jpg",
        description: "Pez depredador veloz armado con un pico alargado y aplanado en forma de espada.",
        funFact: "Usa su espada para aturdir e incidir sobre bancos de peces en lugar de empalarlos directamente."
    },

    // --- INVERTEBRADOS ---
    {
        id: "inv-1",
        name: "Pulpo de Anillos Azules",
        scientificName: "Hapalochlaena maculosa",
        category: "invertebrados",
        categoryLabel: "Invertebrado",
        habitat: "Acuático",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "2 años",
        weight: "0.08 kg",
        speed: "25 km/h",
        image: "https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?auto=format&fit=crop&w=800&q=80",
        description: "Pequeño molusco marino que al sentirse amenazado enciende anillos de un azul fluorescente brillante.",
        funFact: "A pesar de su tamaño diminuto (12 cm), su veneno paralizante no tiene antídoto conocido."
    },
    {
        id: "inv-2",
        name: "Mariposa Monarca",
        scientificName: "Danaus plexippus",
        category: "invertebrados",
        categoryLabel: "Invertebrado",
        habitat: "Aéreo",
        diet: "Herbívoro",
        status: "En Peligro",
        lifespan: "9 meses",
        weight: "0.0005 kg",
        speed: "18 km/h",
        image: "https://tse2.mm.bing.net/th/id/OIP.UuLBMlRFcHzip9XCys9JLgHaE8?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        description: "Famosa mariposa conocida por su épica migración anual de más de 4,000 kilómetros a través de Norteamérica.",
        funFact: "Se orientan utilizando una combinación de brújula solar y campos magnéticos terrestres."
    },
    {
        id: "inv-3",
        name: "Medusa Melena de León",
        scientificName: "Cyanea capillata",
        category: "invertebrados",
        categoryLabel: "Invertebrado",
        habitat: "Acuático",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "1 año",
        weight: "200 kg",
        speed: "8 km/h",
        image: "https://inaturalist-open-data.s3.amazonaws.com/photos/112465681/medium.jpeg",
        description: "La especie de medusa más grande registrada, con tentáculos flotantes que pueden superar los 30 metros.",
        funFact: "Sus tentáculos pueden llegar a ser más largos que el cuerpo entero de una ballena azul."
    },
    {
        id: "inv-4",
        name: "Escorpión Emperador",
        scientificName: "Pandinus imperator",
        category: "invertebrados",
        categoryLabel: "Invertebrado",
        habitat: "Terrestre",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "8 años",
        weight: "0.03 kg",
        speed: "12 km/h",
        image: "https://www.reptilmadrid.com/wp-content/uploads/2023/03/Escorpion-emperador.jpg",
        description: "Arácnido robusto de las selvas tropicales africanas con tenazas potentes y cuerpo oscuro.",
        funFact: "Brilla con un deslumbrante color verde azulado fluorescente cuando se le expone a luz ultravioleta."
    },
    {
        id: "inv-5",
        name: "Estrella de Mar Girasol",
        scientificName: "Pycnopodia helianthoides",
        category: "invertebrados",
        categoryLabel: "Invertebrado",
        habitat: "Acuático",
        diet: "Carnívoro",
        status: "En Peligro Crítico",
        lifespan: "5 - 10 años",
        weight: "5 kg",
        speed: "1 km/h",
        image: "https://media.istockphoto.com/id/1132171024/es/foto/estrella-del-girasol.jpg?s=612x612&w=0&k=20&c=qmEJOFPq67-ow6E2wsm-6gg5e8Evw2CGbYrlxm-ObJE=",
        description: "Una de las estrellas de mar más grandes y rápidas del fondo marino del Océano Pacífico.",
        funFact: "Puede llegar a desarrollar hasta 24 brazos radiating y más de 15,000 pies ambulacrales."
    },
    {
        id: "inv-6",
        name: "Calamar Gigante",
        scientificName: "Architeuthis dux",
        category: "invertebrados",
        categoryLabel: "Invertebrado",
        habitat: "Acuático",
        diet: "Carnívoro",
        status: "Preocupación Menor",
        lifespan: "5 años",
        weight: "275 kg",
        speed: "40 km/h",
        image: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Architeuthissanctipauli.JPG",
        description: "Misterioso e inmenso cefalópodo de las profundidades abisales de los océanos.",
        funFact: "Posee los ojos más grandes de todo el reino animal, midiendo hasta 27 cm de diámetro (tamaño de un balón de fútbol)."
    }
];

// Fun Facts Array for Banner Widget
const dailyFacts = [
    "Los pulpos tienen tres corazones y sangre de color azul basada en cobre.",
    "Las huellas dactilares de un koala son tan idénticas a las humanas que han confundido a la policía en escenas del crimen.",
    "Los flamencos nacen de color gris o blanco y obtienen su tono rosa al alimentarse de pequeños crustáceos ricos en carotenoides.",
    "El camaleón puede mover sus ojos independientemente en dos direcciones simultáneas.",
    "Los delfines duermen manteniendo un hemisferio cerebral despierto para continuar respirando y vigilar posibles depredadores.",
    "Una abeja reina puede poner hasta 2,000 huevos en un solo día durante la primavera.",
    "Las ranas no beben agua por la boca; la absorben directamente a través de su piel sensible.",
    "El rugido de un león se puede escuchar hasta a 8 kilómetros de distancia."
];

// State Management
let activeCategory = "all";
let activeView = "grid"; // "grid" or "list"
let favorites = JSON.parse(localStorage.getItem("animalia_favs")) || [];

// DOM References
const animalsGrid = document.getElementById("animalsGrid");
const categoryMenu = document.querySelector(".category-menu");
const categoryMenuItems = document.querySelectorAll(".menu-item");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearch");
const habitatFilter = document.getElementById("habitatFilter");
const dietFilter = document.getElementById("dietFilter");
const resetFiltersBtn = document.getElementById("resetFiltersBtn");
const clearFiltersBtn = document.getElementById("clearFiltersBtn");
const emptyState = document.getElementById("emptyState");
const activeCategoryTitle = document.getElementById("activeCategoryTitle");
const activeCategoryDesc = document.getElementById("activeCategoryDesc");
const countFavorites = document.getElementById("count-favoritos");
const gridViewBtn = document.getElementById("gridViewBtn");
const listViewBtn = document.getElementById("listViewBtn");
const themeToggle = document.getElementById("themeToggle");
const animalModal = document.getElementById("animalModal");
const modalBody = document.getElementById("modalBody");
const modalClose = document.getElementById("modalClose");
const factText = document.getElementById("factText");
const newFactBtn = document.getElementById("newFactBtn");

// Category Titles & Descriptions Mapping
const categoryDetails = {
    all: { title: "Todas las Especies", desc: "Explora la colección completa de biodiversidad animal." },
    mamiferos: { title: "Categoría: Mamíferos", desc: "Vertebrados de sangre caliente caracterizados por pelaje y glándulas mamarias." },
    aves: { title: "Categoría: Aves", desc: "Vertebrados ovíparos cubiertos de plumas, adaptados al vuelo y al canto." },
    reptiles: { title: "Categoría: Reptiles", desc: "Criaturas escamosas ectotérmicas de gran resistencia adaptativas." },
    anfibios: { title: "Categoría: Anfibios", desc: "Organismos de doble vida acuática y terrestre con piel permeable." },
    peces: { title: "Categoría: Peces", desc: "Habitantes marinos y dulceacuícolas adaptados a la respiración por branquias." },
    invertebrados: { title: "Categoría: Invertebrados", desc: "La fauna más abundante del planeta, carente de columna vertebral." },
    favoritos: { title: "Mis Animales Favoritos", desc: "Colección personalizada de las especies que has marcado con estrella." }
};

// Initialize App
document.addEventListener("DOMContentLoaded", () => {
    updateCategoryCounts();
    renderAnimals();
    setRandomFact();
    initTheme();

    // Event Listeners for Menu Navigation Tabs
    categoryMenuItems.forEach(item => {
        item.addEventListener("click", () => {
            const cat = item.getAttribute("data-category");
            selectCategoryNav(cat);
        });
    });

    // Search and Filters
    searchInput.addEventListener("input", () => {
        toggleClearSearch();
        renderAnimals();
    });

    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        toggleClearSearch();
        renderAnimals();
    });

    habitatFilter.addEventListener("change", renderAnimals);
    dietFilter.addEventListener("change", renderAnimals);

    resetFiltersBtn.addEventListener("click", resetAllFilters);
    clearFiltersBtn.addEventListener("click", resetAllFilters);

    // View Switchers
    gridViewBtn.addEventListener("click", () => setViewMode("grid"));
    listViewBtn.addEventListener("click", () => setViewMode("list"));

    // Theme Toggle
    themeToggle.addEventListener("click", toggleTheme);

    // Random Fact Button
    newFactBtn.addEventListener("click", setRandomFact);

    // Modal Close Events
    modalClose.addEventListener("click", closeModal);
    animalModal.addEventListener("click", (e) => {
        if (e.target === animalModal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && animalModal.classList.contains("active")) {
            closeModal();
        }
    });
});

// Category Switch Logic
function selectCategoryNav(category) {
    activeCategory = category;
    
    // Update Active Menu UI
    categoryMenuItems.forEach(btn => {
        if (btn.getAttribute("data-category") === category) {
            btn.classList.add("active");
            btn.setAttribute("aria-selected", "true");
        } else {
            btn.classList.remove("active");
            btn.setAttribute("aria-selected", "false");
        }
    });

    // Update Header Titles
    const detail = categoryDetails[category] || categoryDetails.all;
    activeCategoryTitle.textContent = detail.title;
    activeCategoryDesc.textContent = detail.desc;

    renderAnimals();
}

// Render Filtered Animals Card Grid
function renderAnimals() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedHabitat = habitatFilter.value;
    const selectedDiet = dietFilter.value;

    const filtered = animalsData.filter(animal => {
        // Category Filter
        if (activeCategory === "favoritos") {
            if (!favorites.includes(animal.id)) return false;
        } else if (activeCategory !== "all" && animal.category !== activeCategory) {
            return false;
        }

        // Search Term Filter
        if (searchTerm) {
            const matchesName = animal.name.toLowerCase().includes(searchTerm);
            const matchesSci = animal.scientificName.toLowerCase().includes(searchTerm);
            const matchesDesc = animal.description.toLowerCase().includes(searchTerm);
            const matchesHab = animal.habitat.toLowerCase().includes(searchTerm);
            if (!matchesName && !matchesSci && !matchesDesc && !matchesHab) return false;
        }

        // Habitat Filter
        if (selectedHabitat !== "all" && animal.habitat !== selectedHabitat) {
            return false;
        }

        // Diet Filter
        if (selectedDiet !== "all" && animal.diet !== selectedDiet) {
            return false;
        }

        return true;
    });

    // Handle Empty State
    if (filtered.length === 0) {
        animalsGrid.style.display = "none";
        emptyState.style.display = "block";
    } else {
        animalsGrid.style.display = "grid";
        emptyState.style.display = "none";
        
        animalsGrid.innerHTML = filtered.map(animal => createAnimalCardHTML(animal)).join("");

        // Attach Card Button Listeners
        attachCardListeners();
    }
}

// Fallback Image Handler with dynamic Category SVG vector illustration
function handleImageError(imgElem, category) {
    imgElem.onerror = null;
    const categoryColors = {
        mamiferos: { bg1: "#f59e0b", bg2: "#d97706", icon: "🐾" },
        aves: { bg1: "#38bdf8", bg2: "#0284c7", icon: "🦅" },
        reptiles: { bg1: "#4ade80", bg2: "#16a34a", icon: "🦎" },
        anfibios: { bg1: "#c084fc", bg2: "#9333ea", icon: "🐸" },
        peces: { bg1: "#22d3ee", bg2: "#0891b2", icon: "🐠" },
        invertebrados: { bg1: "#fb7185", bg2: "#e11d48", icon: "🦋" }
    };
    const conf = categoryColors[category] || { bg1: "#10b981", bg2: "#059669", icon: "🌿" };
    
    const svgString = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250" viewBox="0 0 400 250">
        <defs>
            <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${conf.bg1}"/>
                <stop offset="100%" stop-color="${conf.bg2}"/>
            </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#g)"/>
        <circle cx="200" cy="125" r="50" fill="rgba(255,255,255,0.25)"/>
        <text x="200" y="140" font-size="48" text-anchor="middle" dominant-baseline="middle">${conf.icon}</text>
    </svg>`;
    
    imgElem.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgString);
}

// HTML Card Generator
function createAnimalCardHTML(animal) {
    const isFav = favorites.includes(animal.id);
    const isListView = activeView === "list";
    const cardClass = isListView ? "animal-card list-view-card" : "animal-card";

    return `
        <article class="${cardClass}" data-id="${animal.id}">
            <div class="card-image-wrap">
                <span class="card-category-badge badge-${animal.category}">
                    ${animal.categoryLabel}
                </span>
                <button class="fav-btn ${isFav ? 'is-fav' : ''}" data-id="${animal.id}" title="${isFav ? 'Quitar de favoritos' : 'Agregar a favoritos'}">
                    <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
                <img src="${animal.image}" alt="${animal.name}" class="card-img" loading="lazy" referrerpolicy="no-referrer" onError="handleImageError(this, '${animal.category}')">
            </div>
            
            <div class="card-content">
                <div class="card-header-info">
                    <h3 class="animal-name">${animal.name}</h3>
                    <span class="scientific-name">${animal.scientificName}</span>
                </div>

                <div class="animal-tags">
                    <span class="tag"><i class="fa-solid fa-tree"></i> ${animal.habitat}</span>
                    <span class="tag"><i class="fa-solid fa-utensils"></i> ${animal.diet}</span>
                    <span class="tag"><i class="fa-solid fa-shield-halved"></i> ${animal.status}</span>
                </div>

                <p class="card-desc">${animal.description}</p>

                <div class="card-footer">
                    <button class="btn-details" onclick="openModal('${animal.id}')">
                        <i class="fa-solid fa-circle-info"></i> Ver Detalles
                    </button>
                </div>
            </div>
        </article>
    `;
}

// Card Event Listeners (Favorites)
function attachCardListeners() {
    document.querySelectorAll(".fav-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const id = btn.getAttribute("data-id");
            toggleFavorite(id);
        });
    });
}

// Toggle Favorite Status
function toggleFavorite(id) {
    if (favorites.includes(id)) {
        favorites = favorites.filter(favId => favId !== id);
    } else {
        favorites.push(id);
    }
    localStorage.setItem("animalia_favs", JSON.stringify(favorites));
    updateCategoryCounts();
    renderAnimals();
}

// Update Badges Count in Menu Sidebar
function updateCategoryCounts() {
    countFavorites.textContent = favorites.length;
    
    // Category Counts
    const counts = {
        all: animalsData.length,
        mamiferos: animalsData.filter(a => a.category === "mamiferos").length,
        aves: animalsData.filter(a => a.category === "aves").length,
        reptiles: animalsData.filter(a => a.category === "reptiles").length,
        anfibios: animalsData.filter(a => a.category === "anfibios").length,
        peces: animalsData.filter(a => a.category === "peces").length,
        invertebrados: animalsData.filter(a => a.category === "invertebrados").length,
    };

    for (const key in counts) {
        const badge = document.getElementById(`count-${key}`);
        if (badge) badge.textContent = counts[key];
    }
}

// Reset Filters
function resetAllFilters() {
    searchInput.value = "";
    habitatFilter.value = "all";
    dietFilter.value = "all";
    toggleClearSearch();
    selectCategoryNav("all");
}

// Toggle Search Clear Button
function toggleClearSearch() {
    clearSearchBtn.style.display = searchInput.value.trim() ? "flex" : "none";
}

// View Mode (Grid / List)
function setViewMode(mode) {
    activeView = mode;
    if (mode === "grid") {
        gridViewBtn.classList.add("active");
        listViewBtn.classList.remove("active");
        animalsGrid.classList.add("grid-view");
        animalsGrid.classList.remove("list-view");
    } else {
        listViewBtn.classList.add("active");
        gridViewBtn.classList.remove("active");
        animalsGrid.classList.add("list-view");
        animalsGrid.classList.remove("grid-view");
    }
    renderAnimals();
}

// Open Animal Detailed Modal
function openModal(id) {
    const animal = animalsData.find(a => a.id === id);
    if (!animal) return;

    modalBody.innerHTML = `
        <div class="modal-hero">
            <img src="${animal.image}" alt="${animal.name}" referrerpolicy="no-referrer" onError="handleImageError(this, '${animal.category}')">
            <div class="modal-hero-overlay">
                <div class="modal-title-wrap">
                    <h2>${animal.name}</h2>
                    <div class="modal-scientific">${animal.scientificName} &bull; ${animal.categoryLabel}</div>
                </div>
            </div>
        </div>

        <div class="modal-content-padding">
            <div class="modal-grid-stats">
                <div class="stat-box">
                    <div class="stat-label"><i class="fa-solid fa-hourglass-half"></i> Longevidad</div>
                    <div class="stat-value">${animal.lifespan}</div>
                </div>
                <div class="stat-box">
                    <div class="stat-label"><i class="fa-solid fa-weight-scale"></i> Peso Promedio</div>
                    <div class="stat-value">${animal.weight}</div>
                </div>
                <div class="stat-box">
                    <div class="stat-label"><i class="fa-solid fa-gauge-high"></i> Velocidad Máx.</div>
                    <div class="stat-value">${animal.speed}</div>
                </div>
            </div>

            <div class="modal-section">
                <h4><i class="fa-solid fa-book-open"></i> Descripción General</h4>
                <p>${animal.description}</p>
            </div>

            <div class="modal-section">
                <h4><i class="fa-solid fa-earth-americas"></i> Datos de Conservación</h4>
                <p><strong>Estado de Conservación:</strong> ${animal.status}<br>
                <strong>Hábitat Primario:</strong> ${animal.habitat}<br>
                <strong>Régimen Alimenticio:</strong> ${animal.diet}</p>
            </div>

            <div class="fun-fact-box">
                <strong><i class="fa-solid fa-star"></i> Dato Curioso:</strong>
                <p style="margin-top: 0.3rem; color: var(--text-main);">${animal.funFact}</p>
            </div>

            <button class="audio-btn" onclick="playAnimalAudio('${animal.category}')">
                <i class="fa-solid fa-volume-high"></i> Simular Sonido de ${animal.name}
            </button>
        </div>
    `;

    animalModal.classList.add("active");
    animalModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
    animalModal.classList.remove("active");
    animalModal.setAttribute("aria-hidden", "true");
}

// Web Audio API Sound Synthesizer for Animal Categories
function playAnimalAudio(category) {
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        const now = ctx.currentTime;

        if (category === "mamiferos") {
            // Low roar / growl frequency pitch drop
            osc.type = "sawtooth";
            osc.frequency.setValueAtTime(160, now);
            osc.frequency.exponentialRampToValueAtTime(40, now + 0.8);
            gain.gain.setValueAtTime(0.3, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.8);
            osc.start(now);
            osc.stop(now + 0.8);
        } else if (category === "aves") {
            // High frequency bird chirp modulation
            osc.type = "sine";
            osc.frequency.setValueAtTime(1200, now);
            osc.frequency.exponentialRampToValueAtTime(2400, now + 0.15);
            osc.frequency.exponentialRampToValueAtTime(1500, now + 0.3);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
            osc.start(now);
            osc.stop(now + 0.3);
        } else if (category === "reptiles") {
            // Hiss sound simulation
            osc.type = "triangle";
            osc.frequency.setValueAtTime(800, now);
            osc.frequency.linearRampToValueAtTime(200, now + 0.6);
            gain.gain.setValueAtTime(0.15, now);
            gain.gain.linearRampToValueAtTime(0.01, now + 0.6);
            osc.start(now);
            osc.stop(now + 0.6);
        } else {
            // Watery pulse tone
            osc.type = "sine";
            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.4);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
            osc.start(now);
            osc.stop(now + 0.4);
        }
    } catch (err) {
        console.log("Audio play error:", err);
    }
}

// Random Fact Logic
function setRandomFact() {
    const randomIndex = Math.floor(Math.random() * dailyFacts.length);
    factText.textContent = dailyFacts[randomIndex];
}

// Theme Switcher Logic (Default: White Background)
function toggleTheme() {
    document.body.classList.toggle("dark-theme");
    const isDark = document.body.classList.contains("dark-theme");
    themeToggle.innerHTML = isDark ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    localStorage.setItem("animalia_theme", isDark ? "dark" : "light");
}

function initTheme() {
    const savedTheme = localStorage.getItem("animalia_theme");
    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
}
