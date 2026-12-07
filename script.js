const TRIPADVISOR_URL =
  'https://www.tripadvisor.pt/Restaurant_Review-g189137-d7058933-Reviews-Tasca_Das_Tias-Angra_do_Heroismo_Terceira_Azores.html';

const REVIEWS_DATA = [
  {
    author: 'vscorreia',
    location: {
      pt: 'Santiago do Cacém, Portugal',
      it: 'Santiago do Cacém, Portogallo',
      en: 'Santiago do Cacém, Portugal'
    },
    date: '11/2026',
    tripType: { pt: 'Casal', it: 'Coppia', en: 'Couples' },
    url: 'https://www.tripadvisor.pt/ShowUserReviews-g189137-d7058933-r1087167847-Tasca_Das_Tias-Angra_do_Heroismo_Terceira_Azores.html',
    title: {
      pt: 'Excelente',
      it: 'Eccellente',
      en: 'Excellent'
    },
    text: {
      pt: 'Excelente refeição, bem confecionada com uma boa apresentação. Atendimento impecável, num espaço bonito e acolhedor. Repitam este restaurante.',
      it: 'Ottimo pasto, preparato con cura e ben presentato. Servizio impeccabile, in un locale bello e accogliente. Da ripetere.',
      en: 'Excellent meal, well cooked with great presentation. Impeccable service in a beautiful and welcoming space.'
    }
  },
  {
    author: 'kartonv',
    location: {
      pt: 'Onanole, Canadá',
      it: 'Onanole, Canada',
      en: 'Onanole, Canada'
    },
    date: '11/2026',
    tripType: { pt: 'Casal', it: 'Coppia', en: 'Couples' },
    url: TRIPADVISOR_URL,
    title: {
      pt: 'Comida ótima na Tasca das Tias',
      it: 'Ottimo cibo alla Tasca das Tias',
      en: 'Great food at Tasca das Tias'
    },
    text: {
      pt: 'A comida na Tasca das Tias é ótima. Um restaurante incrível com bom serviço e boas opções de menu. Comi a Massa de Camarão e o meu marido escolheu filé mignon — ambas as refeições foram excelentes. Ambiente agradável e paragem obrigatória em Angra.',
      it: 'Il cibo alla Tasca das Tias è ottimo. Ristorante fantastico con buon servizio e ottime scelte nel menu. Ho preso la pasta ai gamberi e mio marito il filet mignon: entrambi i piatti erano eccellenti. Atmosfera piacevole, tappa obbligata ad Angra.',
      en: 'The food at Tasca das Tias is great. An incredible restaurant with good service and great menu options. I had the shrimp pasta and my husband chose filet mignon — both meals were excellent. Pleasant atmosphere, a must-stop in Angra.'
    }
  },
  {
    author: 'Heather H',
    location: {
      pt: 'Camarillo, Califórnia',
      it: 'Camarillo, California',
      en: 'Camarillo, California'
    },
    date: '05/2026',
    tripType: { pt: 'Casal', it: 'Coppia', en: 'Couples' },
    url: TRIPADVISOR_URL,
    title: {
      pt: 'Ótimo almoço sem glúten',
      it: 'Ottimo pranzo senza glutine',
      en: 'Great gluten-free lunch'
    },
    text: {
      pt: 'Chegámos para um almoço tardio depois de observar baleias. A funcionária indicou-nos as opções sem glúten. Ambos optámos pelo filé, cozinhado na perfeição, com batatas fritas de fritadeira dedicada sem glúten e salada de tomate bem temperada.',
      it: 'Siamo arrivati per un pranzo tardo dopo l’avvistamento delle balene. La cameriera ci ha guidato tra le opzioni senza glutine. Entrambi abbiamo scelto il filetto, cotto alla perfezione, con patatine da friggitrice dedicata senza glutine e insalata di pomodoro ben condita.',
      en: 'Arrived for a late lunch after whale watching. The waitress guided us to the gluten-free options. We both had the steak, cooked to perfection, served with fries from a dedicated gluten-free fryer and a well-seasoned tomato salad.'
    }
  },
  {
    author: 'Filipe D',
    location: {
      pt: 'Almada, Portugal',
      it: 'Almada, Portogallo',
      en: 'Almada, Portugal'
    },
    date: '09/2025',
    tripType: { pt: 'Casal', it: 'Coppia', en: 'Couples' },
    url: 'https://www.tripadvisor.pt/ShowUserReviews-g189137-d7058933-r1032197773-Tasca_Das_Tias-Angra_do_Heroismo_Terceira_Azores.html',
    title: {
      pt: 'Excelente surpresa',
      it: 'Ottima sorpresa',
      en: 'Excellent surprise'
    },
    text: {
      pt: 'Ótimo e agradável jantar: provámos o bife com batatas fritas — as melhores da ilha e o bife super tenro. O bife de atum com batata-doce também estava ótimo, e o melhor bolo Dona Amélia que comemos. Sítio a voltar!',
      it: 'Ottima e piacevole cena: abbiamo provato la bistecca con patatine — le migliori dell’isola, carne tenerissima. Anche la bistecca di tonno con patata dolce era ottima, e la migliore torta Dona Amélia mai provata. Posto dove tornare!',
      en: 'Great, pleasant dinner: we tried the steak with fries — the best fries on the island and super tender steak. The tuna steak with sweet potatoes was also great, plus the best Dona Amélia cake we had. A place to return to!'
    }
  },
  {
    author: 'Delfina a',
    location: {
      pt: 'Alcochete, Portugal',
      it: 'Alcochete, Portogallo',
      en: 'Alcochete, Portugal'
    },
    date: '07/2025',
    tripType: { pt: 'Família', it: 'Famiglia', en: 'Family' },
    url: 'https://www.tripadvisor.pt/ShowUserReviews-g189137-d7058933-r1020256949-Tasca_Das_Tias-Angra_do_Heroismo_Terceira_Azores.html',
    title: {
      pt: 'Tasca das Tias, uma tasca dos nossos dias',
      it: 'Tasca das Tias, una tasca moderna',
      en: 'Tasca das Tias, a modern-day tasca'
    },
    text: {
      pt: 'Uma tasca maravilhosa com boa comida: a alcatra estava no ponto, os filetes de abrótea uma maravilha e o lombo de vitela do melhor! O dono e a equipa muito simpáticos. Excelente!',
      it: 'Una tasca meravigliosa con ottimo cibo: l’alcatra era cotta a puntino, i filetti di pesce una meraviglia e il lombatello di vitello tra i migliori! Proprietario e staff molto cordiali. Eccellente!',
      en: 'A wonderful tasca with great food: the alcatra was spot on, the fish fillets were wonderful, and the veal loin top-notch! The owner and staff were very friendly. Excellent!'
    }
  },
  {
    author: 'João Pedro Alme... M',
    location: {
      pt: 'Porto de Mós, Portugal',
      it: 'Porto de Mós, Portogallo',
      en: 'Porto de Mós, Portugal'
    },
    date: '11/2026',
    tripType: { pt: 'Individual', it: 'Viaggiatore singolo', en: 'Solo' },
    url: 'https://www.tripadvisor.pt/ShowUserReviews-g189137-d7058933-r1084616962-Tasca_Das_Tias-Angra_do_Heroismo_Terceira_Azores.html',
    title: {
      pt: 'Excelente',
      it: 'Eccellente',
      en: 'Excellent'
    },
    text: {
      pt: 'Grande atum braseado e uma sopa de tomate irrepreensível, bom serviço!',
      it: 'Ottimo tonno scottato e una zuppa di pomodoro impeccabile, buon servizio!',
      en: 'Great seared tuna and an impeccable tomato soup, good service!'
    }
  },
  {
    author: 'Camper18165867782',
    location: { pt: 'TripAdvisor', it: 'TripAdvisor', en: 'TripAdvisor' },
    date: '11/2025',
    tripType: { pt: 'Família', it: 'Famiglia', en: 'Family' },
    url: 'https://www.tripadvisor.pt/ShowUserReviews-g189137-d7058933-r1038865988-Tasca_Das_Tias-Angra_do_Heroismo_Terceira_Azores.html',
    title: {
      pt: 'Carnes excelentes',
      it: 'Carni eccellenti',
      en: 'Excellent meats'
    },
    text: {
      pt: 'Excelente restaurante para experimentar carnes. Bom ambiente e atendimento. Altamente recomendado para quem aprecia carne de vaca e molhos variados. Apreciem as entradas de camarão.',
      it: 'Ottimo ristorante per gustare ottime carni. Buona atmosfera e servizio. Altamente consigliato per chi ama la carne di manzo e varie salse. Provate gli antipasti di gamberi.',
      en: 'Excellent restaurant to try meat dishes. Good atmosphere and service. Highly recommended for beef lovers and great sauces. Enjoy the shrimp starters.'
    }
  },
  {
    author: 'Compass53019542549',
    location: { pt: 'TripAdvisor', it: 'TripAdvisor', en: 'TripAdvisor' },
    date: '10/2025',
    tripType: { pt: 'Amigos', it: 'Amici', en: 'Friends' },
    url: 'https://www.tripadvisor.pt/ShowUserReviews-g189137-d7058933-r1035897883-Tasca_Das_Tias-Angra_do_Heroismo_Terceira_Azores.html',
    title: {
      pt: 'Jantar Tasca das Tias',
      it: 'Cena alla Tasca das Tias',
      en: 'Dinner at Tasca das Tias'
    },
    text: {
      pt: 'Ambiente espetacular e agradável. Decoração muito gira. Não esperámos muito tempo pelo serviço e foram atenciosos. Tudo muito gostoso.',
      it: 'Atmosfera spettacolare e piacevole. Arredamento molto curato. Servizio rapido e attento. Tutto davvero delizioso.',
      en: 'Spectacular and pleasant atmosphere. Lovely decor. We didn’t wait long for service and the staff were attentive. Everything was delicious.'
    }
  },
  {
    author: 'Rafael Tavares',
    location: {
      pt: 'Rio de Janeiro, Brasil',
      it: 'Rio de Janeiro, Brasile',
      en: 'Rio de Janeiro, Brazil'
    },
    date: '09/2025',
    tripType: { pt: 'Casal', it: 'Coppia', en: 'Couples' },
    url: 'https://www.tripadvisor.pt/ShowUserReviews-g189137-d7058933-r1032058705-Tasca_Das_Tias-Angra_do_Heroismo_Terceira_Azores.html',
    title: {
      pt: 'Restaurante tradicional da ilha',
      it: 'Ristorante tradizionale dell’isola',
      en: 'Traditional island restaurant'
    },
    text: {
      pt: 'Os pratos de carne que comemos foram maravilhosos! O molho era o típico da casa e era uma delícia. Batata frita muito saborosa. Super recomendo!',
      it: 'I piatti di carne che abbiamo ordinato erano meravigliosi! La salsa tipica della casa era squisita e le patatine molto saporite. Super consigliato!',
      en: 'The meat dishes we had were wonderful! The signature house sauce was delicious and the fries very tasty. Highly recommend!'
    }
  },
  {
    author: 'BrewsMom',
    location: {
      pt: 'Northampton, Massachusetts',
      it: 'Northampton, Massachusetts',
      en: 'Northampton, Massachusetts'
    },
    date: '03/2026',
    tripType: { pt: 'Amigos', it: 'Amici', en: 'Friends' },
    url: TRIPADVISOR_URL,
    title: {
      pt: 'Ótimo local no centro de Angra',
      it: 'Ottimo locale nel centro di Angra',
      en: 'Great spot in central Angra'
    },
    text: {
      pt: 'Peixe fabuloso na nossa primeira noite em Angra. Equipa de sala paciente e com bom inglês. 100 $ pelo jantar para 3 pessoas com vinho.',
      it: 'Pesce favoloso nella nostra prima serata ad Angra. Personale paziente e con un buon inglese. 100 $ per una cena per 3 persone con vino.',
      en: 'Fabulous fish on our first night in Angra. Patient waitstaff with good English. $100 for dinner for 3 with wine.'
    }
  },
  {
    author: 'GrandTour49138944236',
    location: { pt: 'TripAdvisor', it: 'TripAdvisor', en: 'TripAdvisor' },
    date: '04/2026',
    tripType: { pt: 'Casal', it: 'Coppia', en: 'Couples' },
    url: 'https://www.tripadvisor.pt/ShowUserReviews-g189137-d7058933-r1055630612-Tasca_Das_Tias-Angra_do_Heroismo_Terceira_Azores.html',
    title: {
      pt: 'Queria comer...',
      it: 'Volevo mangiare...',
      en: 'Wanted to eat...'
    },
    text: {
      pt: 'Espaço decorado de uma forma peculiar. Bom atendimento. Comida boa e de conforto. Recomendo.',
      it: 'Locale arredato in modo originale. Buon servizio. Cucina buona e confortevole. Lo consiglio.',
      en: 'Uniquely decorated space. Good service. Great comfort food. Recommended.'
    }
  },
  {
    author: 'Carla',
    location: { pt: 'TripAdvisor', it: 'TripAdvisor', en: 'TripAdvisor' },
    date: '05/2026',
    tripType: { pt: 'Família', it: 'Famiglia', en: 'Family' },
    url: 'https://www.tripadvisor.pt/ShowUserReviews-g189137-d7058933-r1058855595-Tasca_Das_Tias-Angra_do_Heroismo_Terceira_Azores.html',
    title: {
      pt: 'Carne ótima',
      it: 'Carne ottima',
      en: 'Great meat'
    },
    text: {
      pt: 'Comida saborosa, principalmente a carne. A carne muito boa.',
      it: 'Cibo gustoso, soprattutto la carne. Carne davvero ottima.',
      en: 'Tasty food, especially the meat. Very good meat.'
    }
  }
];

const MENU_DATA = {
  petiscos: [
    {
      name: 'Sopa de Tomate com Azeite de Hortelã',
      price: '€4,00',
      desc: {
        pt: 'Legumes, tomate, hortelã, azeite e croutons.',
        it: 'Verdure, pomodoro, menta, olio d’oliva e crostini.',
        en: 'Vegetables, tomato, olive oil, mint, and croutons.'
      }
    },
    {
      name: 'Croquete de Alcatra',
      price: '€3,00',
      desc: {
        pt: 'Carne e queijo de São Jorge.',
        it: 'Carne e formaggio di São Jorge.',
        en: 'Rump meat and São Jorge cheese.'
      }
    },
    {
      name: 'Calamares',
      price: '€10,00',
      desc: {
        pt: 'Lula frita panada.',
        it: 'Calamari fritti impanati.',
        en: 'Breaded fried squid.'
      }
    },
    {
      name: 'Camarão às Tias',
      price: '€12,50',
      desc: {
        pt: 'Camarão, manteiga, alho, massa malagueta e piri-piri.',
        it: 'Gamberi, burro, aglio, pasta di peperoncino delle Azzorre e piri-piri.',
        en: 'Shrimp, butter, garlic, Azorean chilli sauce, and piri-piri.'
      }
    },
    {
      name: 'Lascas de Batata',
      price: '€3,80',
      desc: {
        pt: 'Cascas de batata frita com maionese e alho.',
        it: 'Bucce di patata fritte con maionese e aglio.',
        en: 'Fried potato skins with mayonnaise and garlic.'
      }
    },
    {
      name: 'Tábua de Queijo dos Açores',
      price: '€12,50',
      desc: {
        pt: 'Queijo Castelinho (Terceira), Topo S. Jorge, Canada S. Jorge e Queijo do Pico.',
        it: 'Formaggi Castelinho (Terceira), Topo S. Jorge, Canada S. Jorge e Pico.',
        en: 'Terceira Island cheese, Topo S. Jorge, Canada S. Jorge, and Pico cheese.'
      }
    },
    {
      name: 'Tábua Mista',
      price: '€14,50',
      desc: {
        pt: 'Queijos dos Açores, morcela, linguiça e alheira.',
        it: 'Formaggi delle Azzorre, morcela, linguiça e alheira.',
        en: 'Azorean cheese, blood sausage, sausage, and alheira.'
      }
    },
    {
      name: 'Morcela / Azeitonas / Salada de Tomate',
      price: '€4,50 / €2,00 / €3,50',
      desc: {
        pt: 'Entradas tradicionais para acompanhar.',
        it: 'Antipasti tradizionali per accompagnare.',
        en: 'Traditional starters to share.'
      }
    }
  ],
  mar: [
    {
      name: 'Atum Braseado',
      price: '€21,50',
      desc: {
        pt: 'Azeite, sal, ervas aromáticas, batata-doce e salada de tomate.',
        it: 'Tonno delle Azzorre con olio, sale, erbe, patata dolce e insalata di pomodoro.',
        en: 'Azorean tuna with olive oil, salt, herbs, sweet potatoes, and tomato salad.'
      }
    },
    {
      name: 'Filetes de Peixe',
      price: '€21,50',
      desc: {
        pt: 'Peixe em farinha de milho, arroz de legumes e salada de tomate.',
        it: 'Filetti di pesce impanati in farina di mais con riso alle verdure e pomodoro.',
        en: 'Breaded hake fillets with vegetable rice and tomato salad.'
      }
    },
    {
      name: 'Massa de Camarão',
      price: '€19,50',
      desc: {
        pt: 'Esparguete, camarão, alho, manteiga, vinho branco, tomate seco e salsa.',
        it: 'Spaghetti con gamberi, aglio, burro, vino bianco, pomodori secchi e prezzemolo.',
        en: 'Spaghetti, shrimp, garlic, butter, white wine, sun-dried tomatoes, and parsley.'
      }
    },
    {
      name: 'Prato Vegetariano (sob consulta)',
      price: '€18,50',
      desc: {
        pt: 'Preparado na hora com produtos frescos da ilha.',
        it: 'Piatto vegetariano preparato al momento con prodotti freschi dell’isola.',
        en: 'Vegetarian dish prepared upon request with fresh island produce.'
      }
    }
  ],
  terra: [
    {
      name: 'Alcatra Regional (2 pessoas)',
      price: '€39,50',
      desc: {
        pt: 'Tradicional da Terceira: costela, chambão, pimenta da Jamaica, vinho, alho, toucinho e batata frita.',
        it: 'Tradizionale di Terceira per 2: manzo stufato con spezie, vino, lardo e patatine.',
        en: 'Traditional from Terceira for 2: slow-braised beef with allspice, wine, lard, and fries.'
      }
    },
    {
      name: 'Rosbife da Tasca',
      price: '€27,50',
      desc: {
        pt: 'Lombo de novilho, ervas aromáticas, molho holandês e batata frita.',
        it: 'Roast beef di filetto, erbe aromatiche, salsa olandese e patatine.',
        en: 'Beef loin, herbs, hollandaise sauce, and French fries.'
      }
    },
    {
      name: 'Bife à Tasqueiro / Filet Mignon',
      price: '€23,50 / €27,50',
      desc: {
        pt: 'Alcatra ou lombo de novilho com molho de natas, queijo, mostarda e café, com batata frita.',
        it: 'Bistecca o filetto con salsa di panna, formaggio, senape e caffè, con patatine.',
        en: 'Eye of rump or filet mignon with cream, cheese, mustard & coffee sauce, and fries.'
      }
    },
    {
      name: 'Filet Mignon / Miolo de Alcatra com Batata às Tias',
      price: '€24,50 / €21,50',
      desc: {
        pt: 'Com batata frita, cebola, manteiga, salsa e salada de tomate e pimentos.',
        it: 'Con patatine fritte, cipolla, burro, prezzemolo e insalata di pomodoro e peperoni.',
        en: 'With French fries, onion, butter, parsley, tomato and pepper salad.'
      }
    },
    {
      name: 'Chuletón / T-Bone Maturado (+/- 1Kg c/ osso)',
      price: '€34,50',
      desc: {
        pt: 'Carne dos Açores maturada com sal e batata frita.',
        it: 'Carne delle Azzorre frollata (+/- 1Kg con osso), sale e patatine.',
        en: 'Aged Azorean beef (+/- 1Kg with bone), salt and French fries.'
      }
    }
  ],
  vinhos: [
    {
      name: 'Dona Amélia (Tradicional da Terceira)',
      price: '€4,50',
      desc: {
        pt: 'Farinha de milho, manteiga, canela, noz-moscada, mel de cana e passas.',
        it: 'Dolce tipico di Terceira con farina di mais, cannella, noce moscata, miele di canna e uvetta.',
        en: 'Corn flour, butter, cinnamon, nutmeg, cane honey, sugar, and raisins.'
      }
    },
    {
      name: 'Doce de Vinagre / Tarte de Amêndoa / Queijo c/ Goiabada',
      price: '€4,50',
      desc: {
        pt: 'Sobremesas tradicionais da casa (inclui Mousse de Chocolate, Leite Creme e Ananás).',
        it: 'Dolci della casa (inclusi Mousse al Cioccolato, Leite Creme e Ananas).',
        en: 'Traditional homemade desserts (also Chocolate Mousse, Cream Milk & Pineapple).'
      }
    },
    {
      name: 'Vinhos dos Açores (Terceira, Pico, S. Miguel, Graciosa)',
      price: '€21,00 – €60,00',
      desc: {
        pt: 'Incerteza, Lágrima do Atlântico, Magma, Moledo, Terras de Lava, Frei Gigante, Verdelho do Pico, Pedras Brancas.',
        it: 'Vini vulcanici delle Azzorre (Terceira, Pico, S. Miguel, Graciosa) e grandi classici portoghesi.',
        en: 'Volcanic Azorean wines alongside Douro, Alentejo, Dão, and Vinho Verde.'
      }
    },
    {
      name: 'Vinho ao Copo (200ml) & Sangria',
      price: '€4,00 – €6,50 / €3,00–€17,00',
      desc: {
        pt: 'Branco, Tinto e Rosé ao copo; Sangria a copo, caneca ou jarro.',
        it: 'Vini al calice (200ml) e Sangria al bicchiere, boccale o caraffa.',
        en: 'White, Red & Rosé by the glass; Sangria by glass, mug, or jug.'
      }
    }
  ]
};

const I18N = {
  pt: {
    nav_about: 'Sobre',
    nav_menu: 'Carta',
    nav_vibe: 'Ambiente',
    nav_reserve: 'Reservas',
    nav_reviews: 'Avaliações',
    nav_contact: 'Contactos',
    nav_cta: 'Reservar Mesa',
    hero_eyebrow: 'Rua de São João, 117 · Angra do Heroísmo · Est. 2014',
    hero_title: 'Sabores dos Açores num ambiente de tasca moderna',
    hero_subtitle: 'Há 10 anos a oferecer uma verdadeira experiência gastronómica açoriana, onde as tradições da Terceira se encontram com o carinho de quem cozinha em família.',
    hero_btn_menu: 'Explorar a Carta',
    hero_btn_reserve: 'Reservar Mesa',
    hero_hours: 'Aberto todos os dias: 12:00 – 00:00',
    about_tag: 'A Nossa História',
    about_title: 'Bem-vindos à Tasca das Tias!',
    about_p1: 'Há 10 anos, começava a nossa jornada com o sonho de oferecer a todos os que nos visitam uma verdadeira experiência gastronómica Açoreana. O Manjerico, que nasceu como uma tasca para as Sanjoaninas, em Angra do Heroísmo, deu lugar à Tasca das Tias, um lugar que pretende ser acolhedor, onde as tradições culinárias da nossa ilha se encontram com o carinho de quem prepara cada prato com amor.',
    about_p2: 'Ao longo dos anos, tivemos o prazer de ver o nosso pequeno restaurante crescer, mas nunca perdemos a nossa essência: a de ser uma casa com história onde todos se sentem em família.',
    about_p3: 'Cada prato que servimos é uma homenagem às receitas familiares que marcaram gerações e que continuam a ser passadas de tia para sobrinha, de mãe para filha. As paredes são marcadas pela visão de um fotógrafo Terceirense de homens e mulheres locais, tios e tias, conhecidos de quem andava pelas ruas da nossa cidade: como o Ti’ Bailhão, que era o guarda do Jardim de Angra, ou o Leoncio, que era um Filósofo da vida. O nosso mobiliário foi pensado e concretizado com todo o detalhe necessário por um carpinteiro Terceirense, utilizando madeiras da nossa terra. O antigo palco para as nossas noites de Fado imortalizou-se com o xaile na parede.',
    about_p4: 'Aqui, tudo tem um pouco de história. Obrigado por fazer parte dela!',
    about_h1: 'Est. 2014',
    about_h2: 'Todos os dias',
    about_h3: 'Produto Regional',
    about_caption: 'Centro Histórico de Angra do Heroísmo — Património Mundial UNESCO',
    menu_tag: 'A Carta',
    menu_title: 'Sugestões & Carta Completa',
    menu_desc: 'Consulte a carta completa em PDF ou explore algumas das nossas sugestões.',
    menu_pdf_pt: 'Carta Completa (PT · PDF)',
    menu_pdf_en: 'Full Menu (EN · PDF)',
    tab_petiscos: 'Petiscos',
    tab_mar: 'Peixe dos Açores',
    tab_terra: 'Carne dos Açores',
    tab_vinhos: 'Sobremesas & Vinhos',
    vibe_tag: 'Ambiente',
    vibe_title: 'Aqui, tudo tem um pouco de história',
    reviews_tag: 'Avaliações',
    reviews_title: 'O que dizem os nossos visitantes',
    reviews_desc: 'Experiências reais de clientes que visitaram a Tasca das Tias, retiradas da nossa página oficial no TripAdvisor.',
    reviews_score: '4,5+',
    reviews_note: 'As opiniões completas e atualizadas estão disponíveis na página oficial do TripAdvisor.',
    reviews_button: 'Ler avaliações no TripAdvisor',
    reviews_show_more: 'Mostrar todas as avaliações',
    reviews_show_less: 'Mostrar menos avaliações',
    reviews_read_on_ta: 'Ver no TripAdvisor',
    res_tag: 'Reservas',
    res_title: 'Garanta a sua mesa',
    res_desc: 'Preencha o formulário para pedir a sua reserva ou ligue diretamente para +351 295 628 062.',
    form_name: 'Nome',
    form_phone: 'Telefone',
    form_date: 'Data',
    form_time: 'Hora',
    form_guests: 'Pessoas',
    form_notes: 'Notas (opcional)',
    form_submit: 'Enviar Pedido de Reserva',
    form_ok: 'A abrir o seu cliente de email para enviar a reserva para geral@boutiquehotelteatro.net!'
  },
  it: {
    nav_about: 'La Storia',
    nav_menu: 'Menu',
    nav_vibe: 'Atmosfera',
    nav_reserve: 'Prenotazioni',
    nav_reviews: 'Recensioni',
    nav_contact: 'Contatti',
    nav_cta: 'Prenota un Tavolo',
    hero_eyebrow: 'Rua de São João, 117 · Angra do Heroísmo · Est. 2014',
    hero_title: 'Sapori delle Azzorre in una tasca moderna',
    hero_subtitle: 'Da 10 anni offriamo un’autentica esperienza gastronomica delle Azzorre, dove le tradizioni di Terceira incontrano la cura della cucina di famiglia.',
    hero_btn_menu: 'Scopri il Menu',
    hero_btn_reserve: 'Prenota un Tavolo',
    hero_hours: 'Aperto tutti i giorni: 12:00 – 00:00',
    about_tag: 'La Nostra Storia',
    about_title: 'Benvenuti alla Tasca das Tias!',
    about_p1: 'Dieci anni fa è iniziato il nostro viaggio con il sogno di offrire a tutti coloro che ci visitano una vera esperienza gastronomica delle Azzorre. O Manjerico, nato come taverna per le feste Sanjoaninas ad Angra do Heroísmo, ha lasciato il posto a Tasca das Tias, un luogo accogliente dove le tradizioni culinarie della nostra isola incontrano la cura di chi prepara ogni piatto con amore.',
    about_p2: 'Nel corso degli anni abbiamo avuto il piacere di veder crescere il nostro piccolo ristorante, ma non abbiamo mai perso la nostra essenza: essere una casa piena di storia dove tutti si sentono in famiglia.',
    about_p3: 'Ogni piatto che serviamo è un omaggio alle ricette di famiglia che hanno segnato generazioni e che continuano a essere tramandate da zia a nipote, da madre a figlia. Le pareti portano lo sguardo di un fotografo di Terceira su uomini e donne locali, zii e zie conosciuti da chi passeggiava per le strade della nostra città: come "Ti’ Bailhão", che era il custode del Giardino di Angra, o "Leoncio", che era un filosofo della vita. I nostri mobili sono stati progettati e realizzati con ogni dettaglio da un falegname di Terceira, utilizzando legno della nostra terra. L’antico palco delle nostre serate di Fado è stato immortalato con lo scialle appeso alla parete.',
    about_p4: 'Qui tutto ha un po’ di storia. Grazie per farne parte!',
    about_h1: 'Est. 2014',
    about_h2: 'Tutti i giorni',
    about_h3: 'Prodotti Locali',
    about_caption: 'Centro Storico di Angra do Heroísmo — Patrimonio UNESCO',
    menu_tag: 'Il Menu',
    menu_title: 'Consigli & Menu Completo',
    menu_desc: 'Consulta il menu completo in PDF oppure scopri alcuni dei nostri piatti consigliati.',
    menu_pdf_pt: 'Menu Completo (PT · PDF)',
    menu_pdf_en: 'Full Menu (EN · PDF)',
    tab_petiscos: 'Petiscos',
    tab_mar: 'Pesce delle Azzorre',
    tab_terra: 'Carni delle Azzorre',
    tab_vinhos: 'Dolci & Vini',
    vibe_tag: 'Atmosfera',
    vibe_title: 'Qui ogni dettaglio ha una storia',
    reviews_tag: 'Recensioni',
    reviews_title: 'Le opinioni dei nostri ospiti',
    reviews_desc: 'Esperienze reali degli ospiti che hanno visitato la Tasca das Tias, tratte dalla nostra pagina ufficiale su TripAdvisor.',
    reviews_score: '4,5+',
    reviews_note: 'Le recensioni complete e aggiornate sono disponibili sulla pagina ufficiale di TripAdvisor.',
    reviews_button: 'Leggi le recensioni su TripAdvisor',
    reviews_show_more: 'Mostra tutte le recensioni',
    reviews_show_less: 'Mostra meno recensioni',
    reviews_read_on_ta: 'Vedi su TripAdvisor',
    res_tag: 'Prenotazioni',
    res_title: 'Prenota il tuo tavolo',
    res_desc: 'Compila il modulo per richiedere la prenotazione oppure chiama direttamente il +351 295 628 062.',
    form_name: 'Nome',
    form_phone: 'Telefono',
    form_date: 'Data',
    form_time: 'Ora',
    form_guests: 'Persone',
    form_notes: 'Note (opzionale)',
    form_submit: 'Invia Richiesta di Prenotazione',
    form_ok: 'Apertura del client email per inviare la prenotazione a geral@boutiquehotelteatro.net!'
  },
  en: {
    nav_about: 'Story',
    nav_menu: 'Menu',
    nav_vibe: 'Atmosphere',
    nav_reserve: 'Reservations',
    nav_reviews: 'Reviews',
    nav_contact: 'Contact',
    nav_cta: 'Book a Table',
    hero_eyebrow: 'Rua de São João, 117 · Angra do Heroísmo · Est. 2014',
    hero_title: 'Azorean flavors in a modern tasca',
    hero_subtitle: 'Ten years offering a true Azorean gastronomic experience, where Terceira’s culinary traditions meet family recipes prepared with love.',
    hero_btn_menu: 'Explore Menu',
    hero_btn_reserve: 'Book a Table',
    hero_hours: 'Open daily: 12:00 – 00:00',
    about_tag: 'Our Story',
    about_title: 'Welcome to Tasca das Tias!',
    about_p1: 'Ten years ago, our journey began with the dream of offering everyone who visits us a true Azorean gastronomic experience. O Manjerico, which was born as a tavern for the Sanjoaninas festivals in Angra do Heroísmo, made way for Tasca das Tias, a place that intends to be welcoming, where our island’s culinary traditions meet the care of those who prepare every dish with love.',
    about_p2: 'Over the years, we have had the pleasure of seeing our small restaurant grow, but we have never lost our essence: that of being a home with history where everyone feels like family.',
    about_p3: 'Each dish we serve is a tribute to family recipes that have marked generations and continue to be passed down from aunt to niece, from mother to daughter. The walls are marked by the vision of a photographer from Terceira, featuring local men and women, “uncles” and “aunts”, known to those who walked the streets of our city: like “Ti’ Bailhão”, who was the guard of the Angra Garden, or “Leoncio”, who was a “Philosopher of life.” Our furniture was designed and crafted with all the necessary detail by a Terceira carpenter, using wood from our land. The old stage for our Fado nights has been immortalized by the shawl on the wall.',
    about_p4: 'Here, everything has a bit of history. Thank you for being part of it!',
    about_h1: 'Est. 2014',
    about_h2: 'Open Daily',
    about_h3: 'Azorean Produce',
    about_caption: 'Historic Center of Angra do Heroísmo — UNESCO World Heritage',
    menu_tag: 'The Menu',
    menu_title: 'Suggestions & Full Menu',
    menu_desc: 'View the full menu in PDF or browse some of our house suggestions below.',
    menu_pdf_pt: 'Full Menu (PT · PDF)',
    menu_pdf_en: 'Full Menu (EN · PDF)',
    tab_petiscos: 'Snacks',
    tab_mar: 'Azores Fish',
    tab_terra: 'Azores Meat',
    tab_vinhos: 'Desserts & Wines',
    vibe_tag: 'Atmosphere',
    vibe_title: 'Here, everything has a bit of history',
    reviews_tag: 'Guest reviews',
    reviews_title: 'What our visitors say',
    reviews_desc: 'Real experiences from guests who visited Tasca das Tias, taken from our official TripAdvisor page.',
    reviews_score: '4.5+',
    reviews_note: 'Full and up-to-date reviews are available on the official TripAdvisor page.',
    reviews_button: 'Read reviews on TripAdvisor',
    reviews_show_more: 'Show all reviews',
    reviews_show_less: 'Show fewer reviews',
    reviews_read_on_ta: 'View on TripAdvisor',
    res_tag: 'Reservations',
    res_title: 'Reserve your table',
    res_desc: 'Fill out the form to request your booking or call us directly at +351 295 628 062.',
    form_name: 'Name',
    form_phone: 'Phone',
    form_date: 'Date',
    form_time: 'Time',
    form_guests: 'Guests',
    form_notes: 'Notes (optional)',
    form_submit: 'Send Booking Request',
    form_ok: 'Opening your email client to send the booking to geral@boutiquehotelteatro.net!'
  }
};

let currentLang = 'pt';
let currentCategory = 'petiscos';
let showAllReviews = false;
const INITIAL_REVIEWS_COUNT = 6;

const menuGrid = document.getElementById('menu-grid');
const reviewsGrid = document.getElementById('reviews-grid');
const reviewsToggleBtn = document.getElementById('reviews-toggle');
const tabButtons = document.querySelectorAll('.tab-btn');
const langButtons = document.querySelectorAll('.lang-btn');
const form = document.getElementById('reservation-form');
const feedback = document.getElementById('form-feedback');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderMenu() {
  const items = MENU_DATA[currentCategory] || [];
  menuGrid.innerHTML = items
    .map(
      (item) => `
      <article class="menu-item">
        <div class="menu-item-head">
          <h3>${escapeHtml(item.name)}</h3>
        </div>
        <p>${escapeHtml(item.desc[currentLang])}</p>
      </article>
    `
    )
    .join('');
}

function renderReviews() {
  if (!reviewsGrid) return;
  const visibleReviews = showAllReviews ? REVIEWS_DATA : REVIEWS_DATA.slice(0, INITIAL_REVIEWS_COUNT);
  const dict = I18N[currentLang];

  reviewsGrid.innerHTML = visibleReviews
    .map((review) => {
      const metaParts = [review.location[currentLang], review.date, review.tripType[currentLang]].filter(Boolean);
      return `
      <article class="review-card">
        <div class="review-card-top">
          <span class="review-source-badge">TripAdvisor</span>
          <span class="review-date">${escapeHtml(review.date)}</span>
        </div>
        <h3 class="review-card-title">“${escapeHtml(review.title[currentLang])}”</h3>
        <p class="review-card-text">${escapeHtml(review.text[currentLang])}</p>
        <div class="review-card-footer">
          <div>
            <strong class="review-author">${escapeHtml(review.author)}</strong>
            <span class="review-meta">${escapeHtml(metaParts.join(' · '))}</span>
          </div>
          <a href="${escapeHtml(review.url)}" target="_blank" rel="noopener noreferrer" class="review-link">${escapeHtml(dict.reviews_read_on_ta)} ↗</a>
        </div>
      </article>
    `;
    })
    .join('');

  if (reviewsToggleBtn) {
    if (REVIEWS_DATA.length <= INITIAL_REVIEWS_COUNT) {
      reviewsToggleBtn.style.display = 'none';
    } else {
      reviewsToggleBtn.style.display = '';
      reviewsToggleBtn.textContent = showAllReviews
        ? dict.reviews_show_less
        : `${dict.reviews_show_more} (${REVIEWS_DATA.length})`;
    }
  }
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const dict = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) el.textContent = dict[key];
  });
  renderMenu();
  renderReviews();
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentCategory = btn.dataset.category;
    renderMenu();
  });
});

langButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    langButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    applyLanguage(btn.dataset.lang);
  });
});

if (reviewsToggleBtn) {
  reviewsToggleBtn.addEventListener('click', () => {
    showAllReviews = !showAllReviews;
    renderReviews();
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const subject = encodeURIComponent(`Reserva Tasca das Tias - ${data.get('name')} (${data.get('date')})`);
  const body = encodeURIComponent(
    `Nome: ${data.get('name')}\nTelefone: ${data.get('phone')}\nData: ${data.get('date')}\nHora: ${data.get('time')}\nPessoas: ${data.get('guests')}\nNotas: ${data.get('notes') || '-'}`
  );
  window.location.href = `mailto:geral@boutiquehotelteatro.net?subject=${subject}&body=${body}`;
  feedback.textContent = I18N[currentLang].form_ok;
  form.reset();
});

renderMenu();
renderReviews();
