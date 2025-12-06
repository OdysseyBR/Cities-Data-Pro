const ruas = [
  "do Sertão", "da Caatinga", "do Mandacaru", "do Juazeiro",
  "do Cangaço", "do Lampião", "do Xote", "do Baião",
  "do Forró", "do Milho Verde", "do Açude", "da Vaquejada",

  "da Colônia", "do Imigrante Alemão", "do Enxaimel",
  "do Vale Europeu", "do Tirol", "da Baviera",
  "do Pomerode", "do Blumenau", "do Joinville",
  "do Itajaí", "do Rio Tibaji", "do Vale do Itapocu",

  "do Estancieiro", "do Chimarrão", "do Galpão",
  "do Laçador", "do Tropeiro", "do Pampiano",
  "dos Farrapos", "da Querência", "do Pago",
  "da Campanha", "do Minuano", "do Mate Amargo",

  "do Brasil Novo", "do Brasil Antigo", "do Brasil Central",
  "do Brasil Real", "do Brasil Forte", "do Brasil Livre",

  "de São Leopoldo", "de Santo Ângelo", "de São Borja",
  "de Novo Hamburgo", "de Santa Cruz", "de Criciúma",

  "do Recife Antigo", "de Olinda Velha", "de Caruaru",
  "de Petrolina", "de Juazeiro", "de Mossoró",
  "de Sobral", "de Crato", "de Garanhuns",

  "da Serra Gaúcha", "da Serra Catarinense", "do Planalto",
  "da Campina Alta", "da Baixada Verde",

  "do Colono Novo", "do Colono Velho",
  "do Agricultor", "do Pecuarista", "do Sojicultor",

  "do Arrozal", "do Milharal", "do Trigal",
  "do Vinhedo", "do Parreiral", "do Lúpulo",

  "do Fandango", "do Vanerão", "do Chamamé",
  "do Xaxado", "do Maracatu",

  "do Pescador", "do Saveiro", "do Faroleiro",
  "do Porto Velho", "do Cais Novo",

  "do Engenho", "do Açucareiro", "do Alambique",
  "da Rapadura", "da Cachaça", "do Licor",

  "do Rio Pardo", "do Rio das Antas", "do Rio Uruguai",
  "do Rio Iguaçu", "do Rio São Francisco",

  "do Capão", "do Moinho", "do Sítio Novo",
  "do Sítio Velho", "do Rincão",

  "do Jacarandá", "do Angico", "do Umbuzeiro",
  "do Araucária", "do Pinheiro Bravo",

  "do Casarão", "do Sobrado", "do Trapiche",
  "do Coreto", "do Largo Velho",

  "do Mercado Velho", "do Mercado Novo",
  "da Feira Livre", "da Feira do Povo",

  "do Ciclista", "do Cavaleiro", "do Domador",
  "do Canoeiro", "do Navegante",

  "da Praça do Sol", "da Praça do Povo",
  "da Praça das Missões", "da Praça da Colônia",

  "do Grêmio Velho", "do Inter Novo",
  "do Futebol Raiz", "do Futebol de Campos",

  "da Linha Colonial", "da Linha Imperial",
  "da Linha Nova", "da Linha Antiga",

  "do Horizonte Sul", "do Horizonte Norte",
  "do Horizonte Leste", "do Horizonte Oeste",

  "do Caminho Velho", "do Caminho Novo",
  "do Caminho Real", "do Caminho Colonial",

  "da Ponte Alta", "da Ponte Baixa",
  "da Ponte de Pedra", "da Ponte de Ferro",

  "do Vapor Velho", "do Vapor Novo",
  "do Trem Antigo", "do Trem Novo",

  "do Bairro Novo", "do Bairro Antigo",
  "do Bairro Alto", "do Bairro Baixo"
];


const avenidas = [
  "Brasil", "Paulista", "Atlântica", "Central", "Industrial",
  "das Nações", "Metropolitana", "Dom Pedro II", "Beira-Mar",
  "Beira-Rio", "Marginal", "do Estado", "dos Trabalhadores",
  "da República", "das Américas", "dos Bandeirantes"
];

const bairros = [
"Casanova","Santa Helena","Belo Campos","Seabra","Municípios","Nações","Jardim Aurora","Vila Esperança","Nova Aliança","Monte Verde",
"Jardim das Flores","Vila Imperial","Vale Dourado","Alto Horizonte","Planalto Azul","Jardim Europa","Vila América","Nova Canaã","Campos Belo","Boa Vista",
"Jardim Primavera","Vila Nova","Jardim das Palmeiras","São Cristóvão","Jardim América","Alvorada","Cidade Alta","Jardim Tropical","Estrela do Sul","Nova Vida",
"Santa Clara","Jardim Itália","Vila Real","Sol Nascente","Recanto Verde","Jardim das Nações","Porto Seguro","Morada do Sol","Novo Horizonte","Jardim Paulista",
"Vila Operária","Cidade Jardim","Santa Luzia","Jardim São Marcos","Vila Industrial","Jardim do Lago","Santa Fé","Jardim Planalto","Vila Diamante","Jardim Real",
"Residencial Atlântico","Colinas do Sul","Santa Mônica","Jardim Estrela","Vila Serena","Aurora Boreal","Jardim Paulista II","Nova Esperança","Residencial Bello","Jardim Brasil",
"Jardim dos Ipês","Vila dos Pioneiros","Jardim Primavera II","Bela Vista Sul","Vila São João","Jardim Santa Maria","Vila Nova Esperança","Jardim Horizonte Azul","Distrito Verde","Vila São Pedro",
"Jardim do Vale","Residencial Granada","Jardim São Lucas","Parque das Águas","Vila Santa Rita","Jardim do Cedro","Vila Universitária","Jardim do Sol","Santa Tereza","Jardim Independência",
"Vila Santa Cruz","Residencial Monte Alto","Jardim Vaticano","Vila Nova Itália","Jardim Rio Branco","Santa Cecília","Parque Imperial","Jardim da Serra","Vila Florença","Jardim Esmeralda",
"Recanto do Lago","Jardim Portugal","Vila Santana","Jardim Espanha","Santa Aurora","Jardim Canadá","Vila Mariana","Jardim Holanda","Vila dos Lagos","Alto da Colina",
"Jardim Viena","Vila Madalena","Residencial Solar","Jardim das Oliveiras","Vila do Bosque","Jardim Boa Esperança","Santa Maria do Sul","Jardim Royal","Vila São Luís","Coração do Vale",
"Jardim Estância","Vila do Porto","Residencial Mar Azul","Jardim Pedra Branca","Vila dos Ventos","Residencial Aurora","Jardim Bela Itália","Vila Horizonte","Jardim Nova Era","Residencial dos Nobres",
"Jardim Sereno","Vila das Acácias","Jardim Campos Real","Santa Vitória","Jardim Lago Azul","Vila das Nações Unidas","Residencial das Flores","Jardim dos Pássaros","Vila Recanto Feliz","Jardim Cidade Nova",
"Belo Horizonte Velho","Santa Rosa","Jardim da Paz","Vila Nova União","Residencial Estrela do Norte","Jardim Colina Verde","Vila Santa Isabel","Jardim Monte Sinai","Residencial São Miguel","Vila dos Artistas",
"Jardim Diamante Azul","Santa Felicidade","Jardim Vitória","Vila Bela Itália","Parque dos Sonhos","Residencial Nova Casanova","Jardim Novo Seabra","Residencial Municípios Unidos","Bairro das Nações Livres","Belo Campos Novo",
"Vila Casanova","Jardim Seabra Real","Nova Casanova Sul","Belo Campos Verde","Seabra Norte","Casanova Park","Belo Campos Residencial","Seabra City","Casanova Imperial","Jardim Casanova","Bela Vista Norte", "Vale do Horizonte", "Jardim Imperial", "Parque do Cedro", "Colinas do Luar",
"Vila do Sol", "Recanto das Brisas", "Bosque Real", "Nova Aurora Sul", "Altos do Mirante",
"Jardim Primavera", "Vila Safira", "Monte Sereno", "Estrela Dourada", "Parque das Acácias",
"Vila Esmeralda", "Lago Azul", "Jardim dos Ventos", "Colina Verdejante", "Aurora do Norte",
"Recanto da Serra", "Jardim do Vale", "Vila Horizonte", "Alto das Nuvens", "Residencial Alvorada",
"Parque Imperial", "Jardim dos Ipês", "Vila do Lago", "Vista do Sol", "Bosque das Palmeiras",
"Serras Altas", "Vale Sereno", "Residencial Ventania", "Jardim Monte Azul", "Vila das Estrelas",
"Parque do Horizonte", "Colinas do Sol", "Recanto Dourado", "Jardim Harmonia", "Residencial Horizonte Sul",
"Vila do Cedro", "Parque Verde Claro", "Jardim Solar", "Vale Encantado", "Bosque do Vento",
"Residencial Estância", "Vila Nascente", "Alto do Cruzeiro", "Jardim do Pôr do Sol", "Recanto Azul",
"Parque das Brisas", "Vila das Artes", "Colinas do Vale", "Bosque Sereno", "Jardim Imperial Norte",
"Residencial das Colinas", "Vila Encantada", "Parque do Lago Norte", "Jardim Diamante",
"Recanto das Águas", "Alto da Esperança", "Vila do Farol", "Bosque Real Sul", "Jardim das Ondas",
"Parque das Estrelas", "Residencial Alto Verde", "Vila Horizonte Azul", "Colina do Cruzeiro",
"Jardim dos Pinheiros", "Recanto das Pedras", "Vila do Monte", "Bosque da Aurora", "Parque Vale Dourado",
"Residencial Jardim Novo", "Vila Solar Norte", "Colinas Azuis", "Jardim do Bosque", "Recanto da Harmonia",
"Parque Aurora Clara", "Vila dos Ventos", "Residencial Planalto", "Jardim Vale Azul",
"Bosque Encantado", "Colinas do Leste", "Vila Jardim Real", "Parque do Mirante Sul",
"Residencial Monte Verde", "Jardim Estrela do Sul", "Vila do Vale Norte", "Recanto das Flores Azuis",
"Parque das Colinas Claras", "Residencial do Horizonte", "Jardim do Lago Claro",
"Vila das Colinas Verdes", "Bosque da Lua Nova", "Colinas do Mirante Verde",
"Parque das Brumas", "Residencial Jardim das Brisas", "Vila Aurora Dourada",
"Jardim do Monte Sereno", "Recanto do Vale Azul", "Bosque do Sol Nascente",
"Colinas da Luz", "Parque Alto das Estrelas", "Residencial Vila Clara",
"Jardim do Horizonte Real", "Vila do Campos Azul", "Recanto das Colinas Nobres",
"Bosque Imperial Verde", "Parque do Vale Sereno", "Residencial Jardim do Norte",
"Vila da Aurora Serena", "Colinas do Sol Dourado", "Jardim das Nuvens Claras",
"Recanto do Bosque Azul", "Parque do Monte Real", "Residencial Jardim Solar Norte",
"Vila do Cruzeiro Azul", "Colinas do Vale Verdejante", "Bosque das Brisas Claras",
"Jardim do Horizonte Azul", "Recanto do Lago Sereno", "Parque Vale das Estrelas",
"Residencial do Monte Claro", "Vila Jardim das Colinas", "Colinas da Aurora Azul",
"Bosque da Harmonia Clara", "Jardim do Sol Poente", "Recanto do Mirante Verde",
"Parque das Águas Claras", "Residencial do Vale Novo", "Vila do Horizonte Dourado",
"Colinas da Serra Azul", "Bosque do Vale Encantado", "Jardim do Cruzeiro Claro",
"Recanto das Brisas Douradas", "Parque da Aurora Serena", "Residencial Jardim das Colinas Azuis"

];


const cidades = [
"Nova Aurora", "Porto Azul", "Vale Verde", "Monte Claro",
"Santa Helena", "Santa Marta", "Santain", "Chavaí",
"Rivilândia", "Pedra Branca", "Água Clara", "Estrela do Sul", "Balneário Chavaí", "Nova Esperança", "Santa Vitória", "Boa União", "Vale Dourado", "Porto Real", "Serra Azul", "Monte Belo", "Rio Claro", "Pedra Branca", "Campos Novo",
"Vila Horizonte", "Santa Aurora", "Boa Vista do Sul", "Jardim do Norte", "Lago Sereno", "Nova Aliança", "Sol Nascente", "Vale Verde", "Ponte Alta", "Estrela do Oeste",
"Santa Luzia", "Campo Formoso", "Riacho Doce", "Serra Morena", "Vila Progresso", "Rio Dourado", "Nova Terra", "Monte Verde", "Águas Claras", "Vila Esperança",
"Santa Rita", "Porto Dourado", "Campo Alegre", "Vale do Sol", "Nova Harmonia", "Ribeirão Azul", "Pedra Alta", "Jardim das Palmas", "Serra Branca", "Vila União",
"Santa Felicidade", "Monte das Flores", "Boa Fortuna", "Campo Grande do Norte", "Vila Rica", "Porto das Águas", "Vale Encantado", "Serra do Vale", "Nova Vida", "Rio Sereno",
"Santa Cruz do Norte", "Vila do Lago", "Monte Azul", "Campos Livre", "Vale Novo", "Pedra do Sol", "Águas do Oeste", "Vila Bela", "Santa Clara", "Porto Novo",
"Serra Dourada", "Vale do Cedro", "Rio dos Campos", "Monte Sereno", "Boa Vizinhança", "Jardim Real", "Nova Ponte", "Campo Vivo", "Estrela do Sul", "Vila da Serra",
"Santa Brisa", "Porto do Sol", "Vale dos Ventos", "Serra dos Campos", "Rio Verdejante", "Monte do Norte", "Boa Aurora", "Vila do Progresso", "Santa Harmonia", "Campo do Vale",
"Nova Primavera", "Ribeirão Dourado", "Serra da Esperança", "Vila Estrela", "Rio das Flores", "Monte da União", "Vale do Horizonte", "Pedra Serena", "Santa Vitória do Sul", "Campos Azul",
"Nova Estância", "Porto Claro", "Vale das Palmeiras", "Serra do Lago", "Rio da Serra", "Monte Formoso", "Boa Terra", "Vila do Rio", "Santa Colina", "Campo Dourado",
"Nova Colheita", "Ribeirão Verde", "Serra da Paz", "Vila Nova Esperança", "Rio do Ouro", "Monte das Águas", "Boa Vista dos Campos", "Vila Alegre", "Santa Alvorada", "Campos do Sol",
"Nova União do Norte", "Porto Sereno", "Vale do Progresso", "Serra Nova", "Rio da União", "Monte do Vale", "Boa Estrela", "Vila Real do Norte", "Santa Bonança", "Campos da Serra",
"Nova Aurora do Sul", "Ribeirão da Serra", "Serra do Horizonte", "Vila Nova Formosa", "Rio das Pedras", "Monte da Esperança", "Boa Harmonia", "Vila das Águas", "Santa Prosperidade", "Campos da União",
"Nova Vitória do Oeste", "Porto Alegre do Vale", "Vale da Esperança", "Serra da Vitória", "Rio do Horizonte", "Monte da Boa Vista", "Boa Colina", "Vila do Vale Verde", "Santa Luz do Norte", "Campo Novo do Sul",
"Nova Estrela Dourada", "Ribeirão do Sol", "Serra do Progresso", "Vila Nova das Flores", "Rio da Boa Vista", "Monte do Progresso", "Boa Vista Real", "Vila das Estrelas", "Santa União do Campo", "Campos do Horizonte", "Blumenhof", "Neuhausen", "Sonnenberg", "Friedenstadt", "Kleinburg", "Alpenwald", "Hochfeld", "Wasserstadt", "Grünwald", "Eichenstadt",
"Neudorf", "Bergtal", "Silberbach", "Kupferstadt", "Rosenfeld", "Himmelstadt", "Goldental", "Waldburg", "Falkenhof", "Adlerstadt",
"Steinbruck", "Neustadt", "Lindenau", "Tannenhof", "Hohenwald", "Sternberg", "Mondstadt", "Wintertal", "Sommerfeld", "Frühlingsdorf",
"Herbsttal", "Nordheim", "Südberg", "Ostfeld", "Westdorf", "Wolfsburg", "Bärenstein", "Schneetal", "Regenstadt", "Donnerfeld",
"Blitzdorf", "Kronental", "Kaiserstadt", "Ritterburg", "Burgfeld", "Schlossdorf", "Edelstadt", "Kupfertal", "Steinwald", "Eisenberg",
"Stahlheim", "Feuerfeld", "Windstadt", "Wasserberg", "Eisental", "Sonnental", "Waldheim", "Brunnendorf", "Quellstadt", "Bachfeld",
"Flussburg", "Seeheim", "Wellenstadt", "Uferdorf", "Strandheim", "Kliffstadt", "Felsenburg", "Höhenfeld", "Tiefental", "Talburg",
"Vogelstadt", "Fischdorf", "Hirschfeld", "Pferdeheim", "Bienenstadt", "Blumenstadt", "Kornfeld", "Weinburg", "Bierstadt", "Apfelheim",
"Birnenthal", "Kirschenfeld", "Pflaumenburg", "Nussdorf", "Honigstadt", "Zuckerfeld", "Salzburg", "Kupferbach", "Silbersee", "Goldfluss",
"Platinberg", "Diamantstadt", "Kristalltal", "Glanzdorf", "Lichtstadt", "Schattenfeld", "Dunkelburg", "Nebelstadt", "Sturmfeld",
"Gewitterstadt", "Frosttal", "Glutstadt", "Aschenfeld", "Funkenheim", "Flammenstadt", "Kohlenburg", "Rauchdorf", "Dampfstadt",
"Maschinenfeld", "Werkstadt", "Hammerburg", "Zahnradstadt", "Motorheim", "Schienenfeld", "Bahnstadt", "Drehscheibe", "Stahlstadt",
"Energieheim", "Kraftfeld", "Stromstadt", "Leuchtburg", "Signalstadt", "Funkdorf", "Radarheim", "Satellitenstadt", "Orbitfeld",
"Sternfeld", "Galaxiestadt", "Kosmosburg", "Universumtal", "Raumstadt", "Himmelburg", "Engelsdorf", "Heiligenstadt", "Prophetenfeld",
"Tempelstadt", "Apostelheim", "Pilgerdorf", "Wallfahrtsstadt", "Segensfeld", "Gnadenburg", "Friedensstadt", "Hoffnungstal",
"Treuestadt", "Mutdorf", "Stärkefeld", "Ehrstadt", "Wahrheitsdorf", "Lichtfeld", "Weisheitsburg", "Glaubensstadt", "Sol Dourado", "Pedra do Sertão", "Serra do Mandacaru", "Riacho do Norte", "Vale do Cangaço", "Santa Asa Branca", "Serra do Juazeiro", "Porto do Lampião", "Vila do Carcará", "Lago do Xaxado",
"Monte do Aboio", "Rio do Umbuzeiro", "Pedra da Jurema", "Vila do Baião", "Serra da Rapadura", "Santa Lampareira", "Vale do Mandacaru", "Porto da Asa Branca", "Vila do Sertanejo", "Campos do Caju",
"Serra do Umbu", "Riacho do Baião", "Monte da Caatinga", "Vila da Sanfona", "Pedra do Forró", "Lago da Jangada", "Porto do Pescador", "Santa Redeira", "Vila da Maré", "Vale da Brisa",
"Serra do Farol", "Riacho do Sal", "Monte da Salina", "Vila do Coral", "Pedra do Recanto", "Lago do Coqueiro", "Porto da Lua", "Santa Areia", "Vila do Vento", "Vale das Dunas",
"Serra do Oásis", "Riacho da Esperança", "Monte da Bonança", "Vila da Vitória", "Pedra do Horizonte", "Lago do Nascimento", "Porto da Harmonia", "Santa União", "Vila do Progresso", "Vale da Colheita",
"Serra do Milagre", "Riacho da Alvorada", "Monte da Promessa", "Vila do Caminho", "Pedra da Jornada", "Lago da Fé", "Porto da Benção", "Santa Luz do Sertão", "Vila da Paz", "Vale da Aurora",
"Serra do Destino", "Riacho da Verdade", "Monte da Justiça", "Vila do Perdão", "Pedra da Aliança", "Lago da Esperança", "Porto da Vida", "Santa Gratidão", "Vila da Harmonia", "Vale da Vitória",
"Serra do Espírito", "Riacho da União", "Monte da Força", "Vila da Coragem", "Pedra da Honra", "Lago da Glória", "Porto da Riqueza", "Santa Prosperidade", "Vila da Abundância", "Vale da Fartura",
"Serra do Ouro", "Riacho da Prata", "Monte do Cobre", "Vila do Ferro", "Pedra do Cristal", "Lago do Diamante", "Porto do Tesouro", "Santa Fortuna", "Vila da Sorte", "Vale da Riqueza",
"Serra do Sol", "Riacho da Lua", "Monte das Estrelas", "Vila do Céu", "Pedra do Infinito", "Lago do Universo", "Porto do Destino", "Santa Eternidade", "Vila da Luz", "Vale da Imensidão",
"Serra da Memória", "Riacho da Saudade", "Monte da História", "Vila da Tradição", "Pedra da Cultura", "Lago do Folclore", "Porto da Arte", "Santa Canção", "Vila da Dança", "Vale do Xote",
"Serra do Baião", "Riacho do Forró", "Monte da Sanfona", "Vila do Zabumba", "Pedra do Triângulo", "Lago do Arrasta-pé", "Porto do São João", "Santa Fogueira", "Vila do Balão", "Vale do Milho", "Estância do Sul", "Campo da Tradição", "Santa Querência", "Rio da Fronteira", "Serra dos Farrapos", "Vila do Chimarrão", "Passo do Tropeiro", "Estrela do Pampas", "Santa Campanha", "Rincão do Horizonte",
"Estância do Progresso", "Campo da Harmonia", "Santa Esperança do Sul", "Rio da Vitória", "Serra do Vento", "Vila da Coragem", "Passo da União", "Estrela da Paz", "Santa Vitória dos Campos", "Rincão da Colheita",
"Estância da Serra", "Campos do Ouro", "Santa Bonança", "Rio da Fortuna", "Serra da Promessa", "Vila da Luz do Sul", "Passo do Destino", "Estrela da Prosperidade", "Santa Abundância", "Rincão da Riqueza",
"Estância do Sol", "Campos da Lua", "Santa Aurora dos Pampas", "Rio das Estrelas", "Serra do Infinito", "Vila do Céu Azul", "Passo da Esperança", "Estrela da União", "Santa Harmonia do Sul", "Rincão da Vitória",
"Estância da Tradição", "Campos do Chimarrão", "Santa Querência Nova", "Rio do Mate", "Serra do Tropeiro", "Vila do Laço", "Passo do Cavalo", "Estrela do Galope", "Santa Estância", "Rincão do Rodeio",
"Estância do Peão", "Campos da Espora", "Santa Guaiaca", "Rio do Poncho", "Serra do Chapéu", "Vila do Laçador", "Passo da Bota", "Estrela do Pinheiro", "Santa Cevada", "Rincão da Florada",
"Estância da Seara", "Campo do Trigo", "Santa Uva", "Rio do Vinho", "Serra da Colheita", "Vila da Safra", "Passo do Fruto", "Estrela da Vindima", "Santa Adega", "Rincão do Grão",
"Estância do Charque", "Campo da Carne", "Santa Costela", "Rio do Fogo", "Serra do Assado", "Vila do Espeto", "Passo do Sal", "Estrela do Temperado", "Santa Brasa", "Rincão do Pampa",
"Estância do Horizonte", "Campo do Vento Sul", "Santa Campina", "Rio da Fronteira Velha", "Serra do Marco", "Vila do Limite", "Passo da Fronteira", "Estrela do Sul Profundo", "Santa Linha Divisória", "Rincão do Extremo",
"Estância do Tempo", "Campos da História", "Santa Memória do Sul", "Rio do Passado", "Serra da Tradição Antiga", "Vila do Legado", "Passo da Origem", "Estrela da Raiz", "Santa Herança", "Rincão da Origem"
];

const distritos = [
  "Distrito Central", "Distrito Norte", "Distrito Sul",
  "Distrito Industrial", "Distrito Histórico", "Distrito Portuário"
];
