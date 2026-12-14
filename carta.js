// Carta de Cerveceria New Castle. Los importes estan en euros.
// Cada pareja contiene el nombre del producto y su precio.
const carta = [
  {
    nombre: "Para compartir",
    dibujos: ["arte/espiga.webp", "arte/pinta.webp"],
    grupos: [
      { titulo: "Para compartir", platos: [
        ["Alitas fritas", 12],
        ["Braviolis", 7],
        ["Croquetas", 8],
        ["Gachas", 6],
        ["Huevos rotos con jamón", 11],
        ["Lágrimas de pollo", 12],
        ["Oreja a la plancha", 11],
        ["Patatas con cheddar y bacon", 11],
        ["Pincho de tortilla", 2],
        ["Pollo a la Broaster", 12],
        ["Salchipapa", 11],
        ["Torreznos", 11]
      ]},
      { titulo: "Paellas", platos: [
        ["Paella", 8],
        ["Paella de mariscos", 12],
        ["Paella mixta", 10]
      ]}
    ]
  },
  {
    nombre: "De la cocina",
    dibujos: ["arte/esparragos.webp", "arte/plato.webp"],
    grupos: [
      { titulo: "Ensaladas y verduras", platos: [
        ["Ensalada César", 12],
        ["Parrillada de verduras", 10],
        ["Salmón, aguacate y mango", 12],
        ["Tomates y ventresca", 12]
      ]},
      { titulo: "Carnes", platos: [
        ["Brocheta de carne", 16],
        ["Brocheta de pollo", 15],
        ["Chuleta de ternera", 18],
        ["Parrillada de carne", 33]
      ]},
      { titulo: "Pescados", platos: [
        ["Anillos de calamar con alioli", 15],
        ["Chopitos en fritura", 15],
        ["Fritura de pescado", 20],
        ["Gambón a la plancha", 15],
        ["Pulpo a la parrilla", 21],
        ["Rejos de calamar fritos", 16]
      ]}
    ]
  },
  {
    nombre: "Menús",
    dibujos: ["arte/fresas.webp", "arte/esparragos.webp"],
    grupos: [
      { titulo: "Menús y platos combinados", platos: [
        ["Cocido", 11],
        ["Menú diario", 12],
        ["Menú especial", 25],
        ["Menú de fin de semana", 22]
      ]}
    ]
  },
  {
    nombre: "Desayunos",
    dibujos: ["arte/fresas.webp", "arte/cafe.webp"],
    grupos: [
      { titulo: "Combinaciones de desayuno", platos: [
        ["Café + pincho de tortilla", 4],
        ["Café + tostada de jamón", 4.5],
        ["Café + tostada de tomate", 3]
      ]},
      { titulo: "Cafés y chocolate", platos: [
        ["Café", 1.7],
        ["Café bombón", 2.2],
        ["ColaCao", 2.2],
        ["Chocolate", 2.5]
      ]},
      { titulo: "Tostadas", platos: [
        ["Media tostada", 1],
        ["Tostada de jamón", 2],
        ["Tostada de tomate", 1.5]
      ]}
    ]
  },
  {
    nombre: "Cervezas",
    dibujos: ["arte/espiga.webp", "arte/cubos.webp"],
    grupos: [
      { titulo: "Cubos", platos: [
        ["Cubo normal o mixto", 5],
        ["Cubo de tercios", 14]
      ]},
      { titulo: "Cervezas", platos: [
        ["Botellín", 1.5],
        ["Botellín sin alcohol", 1.8],
        ["Caña de cerveza", 2],
        ["Doble de cerveza", 3],
        ["Jarra de cerveza", 4],
        ["Mini jarra de cerveza", 2],
        ["Mini botellín Alhambra", 1.8],
        ["Tercio", 3],
        ["Tercio sin alcohol", 3.3],
        ["Alhambra", 3.3],
        ["1906", 3.6],
        ["Voll-Damm", 3.5]
      ]}
    ]
  },
  {
    nombre: "Otras bebidas",
    dibujos: ["arte/uvas.webp", "arte/copas.webp"],
    grupos: [
      { titulo: "Vinos y aperitivos", platos: [
        ["Protos", 3],
        ["Botella de Protos", 20],
        ["Vino", 2.5],
        ["Botella de vino", 15],
        ["Tinto de verano", 4],
        ["Vermú", 3]
      ]},
      { titulo: "Aguas y refrescos", platos: [
        ["Agua pequeña", 2],
        ["Agua grande", 4],
        ["Agua con gas", 2.8],
        ["Refresco", 3],
        ["Red Bull", 3.1]
      ]},
      { titulo: "Chupitos y licores", platos: [
        ["Chupito normal", 1.2],
        ["Chupito de ron o whisky", 2],
        ["Chupito Ruavieja", 2],
        ["Licor", 2.5],
        ["Magno", 2.5]
      ]}
    ]
  }
];
