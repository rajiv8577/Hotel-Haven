const sampleListings = [
  {
    "title": "Cozy Beachfront Cottage",
    "description": "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
    "image": {
      "filename": "Cozy_Beachfront_Cottage_1757344157041",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344169/wanderlust_DEV/Cozy_Beachfront_Cottage_1757344157041.jpg"
    },
    "price": 1500,
    "location": "Malibu",
    "country": "United States"
  },
  {
    "title": "Modern Loft in Downtown",
    "description": "Stay in the heart of the city in this stylish loft apartment. Perfect for urban explorers!",
    "image": {
      "filename": "Modern_Loft_in_Downtown_1757344168842",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344173/wanderlust_DEV/Modern_Loft_in_Downtown_1757344168842.jpg"
    },
    "price": 1200,
    "location": "New York City",
    "country": "United States"
  },
  {
    "title": "Mountain Retreat",
    "description": "Unplug and unwind in this peaceful mountain cabin. Surrounded by nature, it's a perfect place to recharge.",
    "image": {
      "filename": "Mountain_Retreat_1757344172896",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344176/wanderlust_DEV/Mountain_Retreat_1757344172896.jpg"
    },
    "price": 1000,
    "location": "Aspen",
    "country": "United States"
  },
  {
    "title": "Historic Villa in Tuscany",
    "description": "Experience the charm of Tuscany in this beautifully restored villa. Explore the rolling hills and vineyards.",
    "image": {
      "filename": "Historic_Villa_in_Tuscany_1757344175673",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344182/wanderlust_DEV/Historic_Villa_in_Tuscany_1757344175673.jpg"
    },
    "price": 2500,
    "location": "Florence",
    "country": "Italy"
  },
  {
    "title": "Secluded Treehouse Getaway",
    "description": "Live among the treetops in this unique treehouse retreat. A true nature lover's paradise.",
    "image": {
      "filename": "Secluded_Treehouse_Getaway_1757344183682",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344188/wanderlust_DEV/Secluded_Treehouse_Getaway_1757344183682.jpg"
    },
    "price": 800,
    "location": "Portland",
    "country": "United States"
  },
  {
    "title": "Beachfront Paradise",
    "description": "Step out of your door onto the sandy beach. This beachfront condo offers the ultimate relaxation.",
    "image": {
      "filename": "Beachfront_Paradise_1757344187764",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344204/wanderlust_DEV/Beachfront_Paradise_1757344187764.jpg"
    },
    "price": 2000,
    "location": "Cancun",
    "country": "Mexico"
  },
  {
    "title": "Rustic Cabin by the Lake",
    "description": "Spend your days fishing and kayaking on the serene lake. This cozy cabin is perfect for outdoor enthusiasts.",
    "image": {
      "filename": "Rustic_Cabin_by_the_Lake_1757344204461",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344207/wanderlust_DEV/Rustic_Cabin_by_the_Lake_1757344204461.jpg"
    },
    "price": 900,
    "location": "Lake Tahoe",
    "country": "United States"
  },
  {
    "title": "Luxury Penthouse with City Views",
    "description": "Indulge in luxury living with panoramic city views from this stunning penthouse apartment.",
    "image": {
      "filename": "Luxury_Penthouse_with_City_Views_1757344206986",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344209/wanderlust_DEV/Luxury_Penthouse_with_City_Views_1757344206986.jpg"
    },
    "price": 3500,
    "location": "Los Angeles",
    "country": "United States"
  },
  {
    "title": "Ski-In/Ski-Out Chalet",
    "description": "Hit the slopes right from your doorstep in this ski-in/ski-out chalet in the Swiss Alps.",
    "image": {
      "filename": "listingimage",
      "url": "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60"
    },
    "price": 3000,
    "location": "Verbier",
    "country": "Switzerland"
  },
  {
    "title": "Safari Lodge in the Serengeti",
    "description": "Experience the thrill of the wild in a comfortable safari lodge. Witness the Great Migration up close.",
    "image": {
      "filename": "Safari_Lodge_in_the_Serengeti_1757344209090",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344212/wanderlust_DEV/Safari_Lodge_in_the_Serengeti_1757344209090.jpg"
    },
    "price": 4000,
    "location": "Serengeti National Park",
    "country": "Tanzania"
  },
  {
    "title": "Historic Canal House",
    "description": "Stay in a piece of history in this beautifully preserved canal house in Amsterdam's iconic district.",
    "image": {
      "filename": "Historic_Canal_House_1757344212677",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344218/wanderlust_DEV/Historic_Canal_House_1757344212677.jpg"
    },
    "price": 1800,
    "location": "Amsterdam",
    "country": "Netherlands"
  },
  {
    "title": "Private Island Retreat",
    "description": "Have an entire island to yourself for a truly exclusive and unforgettable vacation experience.",
    "image": {
      "filename": "Private_Island_Retreat_1757344218467",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344228/wanderlust_DEV/Private_Island_Retreat_1757344218467.jpg"
    },
    "price": 10000,
    "location": "Fiji",
    "country": "Fiji"
  },
  {
    "title": "Charming Cottage in the Cotswolds",
    "description": "Escape to the picturesque Cotswolds in this quaint and charming cottage with a thatched roof.",
    "image": {
      "filename": "Charming_Cottage_in_the_Cotswolds_1757344228042",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344235/wanderlust_DEV/Charming_Cottage_in_the_Cotswolds_1757344228042.jpg"
    },
    "price": 1200,
    "location": "Cotswolds",
    "country": "United Kingdom"
  },
  {
    "title": "Historic Brownstone in Boston",
    "description": "Step back in time in this elegant historic brownstone located in the heart of Boston.",
    "image": {
      "filename": "Historic_Brownstone_in_Boston_1757344234362",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344239/wanderlust_DEV/Historic_Brownstone_in_Boston_1757344234362.jpg"
    },
    "price": 2200,
    "location": "Boston",
    "country": "United States"
  },
  {
    "title": "Beachfront Bungalow in Bali",
    "description": "Relax on the sandy shores of Bali in this beautiful beachfront bungalow with a private pool.",
    "image": {
      "filename": "Beachfront_Bungalow_in_Bali_1757344238661",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344242/wanderlust_DEV/Beachfront_Bungalow_in_Bali_1757344238661.jpg"
    },
    "price": 1800,
    "location": "Bali",
    "country": "Indonesia"
  },
  {
    "title": "Mountain View Cabin in Banff",
    "description": "Enjoy breathtaking mountain views from this cozy cabin in the Canadian Rockies.",
    "image": {
      "filename": "Mountain_View_Cabin_in_Banff_1757344241895",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344258/wanderlust_DEV/Mountain_View_Cabin_in_Banff_1757344241895.jpg"
    },
    "price": 1500,
    "location": "Banff",
    "country": "Canada"
  },
  {
    "title": "Art Deco Apartment in Miami",
    "description": "Step into the glamour of the 1920s in this stylish Art Deco apartment in South Beach.",
    "image": {
      "filename": "Art_Deco_Apartment_in_Miami_1757344258544",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344262/wanderlust_DEV/Art_Deco_Apartment_in_Miami_1757344258544.jpg"
    },
    "price": 1600,
    "location": "Miami",
    "country": "United States"
  },
  {
    "title": "Tropical Villa in Phuket",
    "description": "Escape to a tropical paradise in this luxurious villa with a private infinity pool in Phuket.",
    "image": {
      "filename": "Tropical_Villa_in_Phuket_1757344262664",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344266/wanderlust_DEV/Tropical_Villa_in_Phuket_1757344262664.jpg"
    },
    "price": 3000,
    "location": "Phuket",
    "country": "Thailand"
  },
  {
    "title": "Historic Castle in Scotland",
    "description": "Live like royalty in this historic castle in the Scottish Highlands. Explore the rugged beauty of the area.",
    "image": {
      "filename": "Historic_Castle_in_Scotland_1757344265874",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344269/wanderlust_DEV/Historic_Castle_in_Scotland_1757344265874.jpg"
    },
    "price": 4000,
    "location": "Scottish Highlands",
    "country": "United Kingdom"
  },
  {
    "title": "Desert Oasis in Dubai",
    "description": "Experience luxury in the middle of the desert in this opulent oasis in Dubai with a private pool.",
    "image": {
      "filename": "Desert_Oasis_in_Dubai_1757344268767",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344274/wanderlust_DEV/Desert_Oasis_in_Dubai_1757344268767.jpg"
    },
    "price": 5000,
    "location": "Dubai",
    "country": "United Arab Emirates"
  },
  {
    "title": "Rustic Log Cabin in Montana",
    "description": "Unplug and unwind in this cozy log cabin surrounded by the natural beauty of Montana.",
    "image": {
      "filename": "Rustic_Log_Cabin_in_Montana_1757344276428",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344288/wanderlust_DEV/Rustic_Log_Cabin_in_Montana_1757344276428.jpg"
    },
    "price": 1100,
    "location": "Montana",
    "country": "United States"
  },
  {
    "title": "Beachfront Villa in Greece",
    "description": "Enjoy the crystal-clear waters of the Mediterranean in this beautiful beachfront villa on a Greek island.",
    "image": {
      "filename": "Beachfront_Villa_in_Greece_1757344287801",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344292/wanderlust_DEV/Beachfront_Villa_in_Greece_1757344287801.jpg"
    },
    "price": 2500,
    "location": "Mykonos",
    "country": "Greece"
  },
  {
    "title": "Eco-Friendly Treehouse Retreat",
    "description": "Stay in an eco-friendly treehouse nestled in the forest. It's the perfect escape for nature lovers.",
    "image": {
      "filename": "Eco-Friendly_Treehouse_Retreat_1757344291428",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344294/wanderlust_DEV/Eco-Friendly_Treehouse_Retreat_1757344291428.jpg"
    },
    "price": 750,
    "location": "Costa Rica",
    "country": "Costa Rica"
  },
  {
    "title": "Historic Cottage in Charleston",
    "description": "Experience the charm of historic Charleston in this beautifully restored cottage with a private garden.",
    "image": {
      "filename": "Historic_Cottage_in_Charleston_1757344293841",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344298/wanderlust_DEV/Historic_Cottage_in_Charleston_1757344293841.jpg"
    },
    "price": 1600,
    "location": "Charleston",
    "country": "United States"
  },
  {
    "title": "Modern Apartment in Tokyo",
    "description": "Explore the vibrant city of Tokyo from this modern and centrally located apartment.",
    "image": {
      "filename": "Modern_Apartment_in_Tokyo_1757344298429",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344310/wanderlust_DEV/Modern_Apartment_in_Tokyo_1757344298429.jpg"
    },
    "price": 2000,
    "location": "Tokyo",
    "country": "Japan"
  },
  {
    "title": "Lakefront Cabin in New Hampshire",
    "description": "Spend your days by the lake in this cozy cabin in the scenic White Mountains of New Hampshire.",
    "image": {
      "filename": "Lakefront_Cabin_in_New_Hampshire_1757344310846",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344331/wanderlust_DEV/Lakefront_Cabin_in_New_Hampshire_1757344310846.jpg"
    },
    "price": 1200,
    "location": "New Hampshire",
    "country": "United States"
  },
  {
    "title": "Luxury Villa in the Maldives",
    "description": "Indulge in luxury in this overwater villa in the Maldives with stunning views of the Indian Ocean.",
    "image": {
      "filename": "Luxury_Villa_in_the_Maldives_1757344331224",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344334/wanderlust_DEV/Luxury_Villa_in_the_Maldives_1757344331224.jpg"
    },
    "price": 6000,
    "location": "Maldives",
    "country": "Maldives"
  },
  {
    "title": "Ski Chalet in Aspen",
    "description": "Hit the slopes in style with this luxurious ski chalet in the world-famous Aspen ski resort.",
    "image": {
      "filename": "Ski_Chalet_in_Aspen_1757344333918",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344337/wanderlust_DEV/Ski_Chalet_in_Aspen_1757344333918.jpg"
    },
    "price": 4000,
    "location": "Aspen",
    "country": "United States"
  },
  {
    "title": "Secluded Beach House in Costa Rica",
    "description": "Escape to a secluded beach house on the Pacific coast of Costa Rica. Surf, relax, and unwind.",
    "image": {
      "filename": "Secluded_Beach_House_in_Costa_Rica_1757344336795",
      "url": "https://res.cloudinary.com/dmexoagab/image/upload/v1757344343/wanderlust_DEV/Secluded_Beach_House_in_Costa_Rica_1757344336795.jpg"
    },
    "price": 1800,
    "location": "Costa Rica",
    "country": "Costa Rica"
  }
];
module.exports = { data: sampleListings };