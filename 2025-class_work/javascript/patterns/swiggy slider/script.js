const food=[
    {
        image:"https://cgs-cdn.sgp1.digitaloceanspaces.com/dairy-day/wp-content/uploads/2023/03/30044610/8906010911706-red-velvet-ice-cream-cake-2-e1681522469655-600x470.png",
        name:"pizza"
    },
    {
        image:"https://cgs-cdn.sgp1.digitaloceanspaces.com/dairy-day/wp-content/uploads/2023/03/30044610/8906010911706-red-velvet-ice-cream-cake-2-e1681522469655-600x470.png",
        name:"pizza"
    },
    {
        image:"https://cgs-cdn.sgp1.digitaloceanspaces.com/dairy-day/wp-content/uploads/2023/03/30044610/8906010911706-red-velvet-ice-cream-cake-2-e1681522469655-600x470.png",
        name:"pizza"
    },
    {
        image:"https://cgs-cdn.sgp1.digitaloceanspaces.com/dairy-day/wp-content/uploads/2023/03/30044610/8906010911706-red-velvet-ice-cream-cake-2-e1681522469655-600x470.png",
        name:"pizza"
    },
 {
        image:"https://cgs-cdn.sgp1.digitaloceanspaces.com/dairy-day/wp-content/uploads/2023/03/30044610/8906010911706-red-velvet-ice-cream-cake-2-e1681522469655-600x470.png",
        name:"pizza"
    },
     {
        image:"https://cgs-cdn.sgp1.digitaloceanspaces.com/dairy-day/wp-content/uploads/2023/03/30044610/8906010911706-red-velvet-ice-cream-cake-2-e1681522469655-600x470.png",
        name:"pizza"
    },
     {
        image:"https://cgs-cdn.sgp1.digitaloceanspaces.com/dairy-day/wp-content/uploads/2023/03/30044610/8906010911706-red-velvet-ice-cream-cake-2-e1681522469655-600x470.png",
        name:"pizza"
    }
    , {
        image:"https://cgs-cdn.sgp1.digitaloceanspaces.com/dairy-day/wp-content/uploads/2023/03/30044610/8906010911706-red-velvet-ice-cream-cake-2-e1681522469655-600x470.png",
        name:"pizza"
    }
    , {
        image:"https://cgs-cdn.sgp1.digitaloceanspaces.com/dairy-day/wp-content/uploads/2023/03/30044610/8906010911706-red-velvet-ice-cream-cake-2-e1681522469655-600x470.png",
        name:"pizza"
    }
    , {
        image:"https://cgs-cdn.sgp1.digitaloceanspaces.com/dairy-day/wp-content/uploads/2023/03/30044610/8906010911706-red-velvet-ice-cream-cake-2-e1681522469655-600x470.png",
        name:"pizza"
    }
];
const slider=document.getElementById("slider");
food.forEach(e => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
    <img src="${e.img}" alt="${e.name}">
    <h4>${e.name}</h4>
  `;
  slider.appendChild(card);
});


const leftBtn= document.getElementById("leftBtn");
const rightBtn= document.getElementById("rightBtn");
leftBtn.addEventListener(click=>{
    slider.scrollBy
        ({left:200 , behaviour: smooth})
    ;
})
// document.getElementById=rightBtn;
rightBtn.addEventListener()
