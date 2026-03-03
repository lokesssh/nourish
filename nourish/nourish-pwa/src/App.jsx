import { useState, useEffect } from "react";
import { BottomBannerAd, RecipeInFeedAd, ShoppingBannerAd } from "./AdUnit.jsx";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MEAL_SLOTS = ["Breakfast", "Morning Snack", "Lunch", "Afternoon Snack", "Dinner", "Dessert"];

const ALL_RECIPES = {
  India: [
    { id:"i1",  name:"Masala Dosa",          cal:340, time:"20m", tag:"Breakfast",       diet:["veg","vegan"],        emoji:"🫓", desc:"Crispy rice crepe with spiced potato filling" },
    { id:"i2",  name:"Poha",                 cal:250, time:"15m", tag:"Breakfast",       diet:["veg","vegan"],        emoji:"🍚", desc:"Flattened rice with mustard seeds & veggies" },
    { id:"i3",  name:"Idli Sambar",          cal:280, time:"10m", tag:"Breakfast",       diet:["veg","vegan"],        emoji:"🫔", desc:"Steamed rice cakes with lentil soup" },
    { id:"i4",  name:"Mango Lassi Bowl",     cal:310, time:"10m", tag:"Breakfast",       diet:["veg"],                emoji:"🥭", desc:"Thick yogurt blended with fresh mango" },
    { id:"i5",  name:"Upma",                 cal:300, time:"20m", tag:"Breakfast",       diet:["veg","vegan"],        emoji:"🥣", desc:"Semolina porridge with curry leaves" },
    { id:"i6",  name:"Banana Sheera",        cal:380, time:"15m", tag:"Breakfast",       diet:["veg"],                emoji:"🍌", desc:"Semolina pudding with banana & ghee" },
    { id:"i7",  name:"Methi Paratha",        cal:360, time:"25m", tag:"Breakfast",       diet:["veg"],                emoji:"🫓", desc:"Whole wheat flatbread with fenugreek" },
    { id:"i8",  name:"Dal Tadka & Rice",     cal:520, time:"30m", tag:"Lunch",           diet:["veg","vegan"],        emoji:"🍛", desc:"Yellow lentils tempered with cumin & garlic" },
    { id:"i9",  name:"Paneer Butter Masala", cal:580, time:"35m", tag:"Lunch",           diet:["veg"],                emoji:"🧀", desc:"Cottage cheese in rich tomato-butter gravy" },
    { id:"i10", name:"Chole Bhature",        cal:620, time:"40m", tag:"Lunch",           diet:["veg","vegan"],        emoji:"🥙", desc:"Spiced chickpeas with fried bread" },
    { id:"i11", name:"Rajma Chawal",         cal:540, time:"35m", tag:"Lunch",           diet:["veg","vegan"],        emoji:"🫘", desc:"Kidney bean curry over steamed rice" },
    { id:"i12", name:"Samosa Chaat",         cal:420, time:"20m", tag:"Lunch",           diet:["veg","vegan"],        emoji:"🥟", desc:"Crispy pastry over yogurt & chutneys" },
    { id:"i13", name:"Aloo Tikki Burger",    cal:450, time:"25m", tag:"Lunch",           diet:["veg"],                emoji:"🍔", desc:"Spiced potato patty with mint chutney" },
    { id:"i14", name:"Tandoori Chicken",     cal:480, time:"40m", tag:"Lunch",           diet:["nonveg"],             emoji:"🍗", desc:"Charred chicken in yogurt-spice marinade" },
    { id:"i15", name:"Butter Chicken",       cal:640, time:"40m", tag:"Dinner",          diet:["nonveg"],             emoji:"🍗", desc:"Chicken in velvety tomato-cream sauce" },
    { id:"i16", name:"Palak Paneer",         cal:480, time:"30m", tag:"Dinner",          diet:["veg"],                emoji:"🥬", desc:"Cottage cheese in spinach gravy" },
    { id:"i17", name:"Hyderabadi Biryani",   cal:720, time:"60m", tag:"Dinner",          diet:["nonveg"],             emoji:"🍲", desc:"Fragrant basmati with marinated meat" },
    { id:"i18", name:"Aloo Gobi",            cal:380, time:"25m", tag:"Dinner",          diet:["veg","vegan"],        emoji:"🥦", desc:"Potato & cauliflower stir fry with spices" },
    { id:"i19", name:"Kadai Chicken",        cal:560, time:"35m", tag:"Dinner",          diet:["nonveg"],             emoji:"🍖", desc:"Chicken with capsicum in kadai masala" },
    { id:"i20", name:"Prawn Masala",         cal:420, time:"30m", tag:"Dinner",          diet:["nonveg"],             emoji:"🦐", desc:"Juicy prawns in coastal masala" },
    { id:"i21", name:"Gulab Jamun",          cal:280, time:"30m", tag:"Dessert",         diet:["veg"],                emoji:"🍮", desc:"Soft milk-solid dumplings in rose syrup" },
    { id:"i22", name:"Kheer",               cal:320, time:"35m", tag:"Dessert",         diet:["veg"],                emoji:"🍚", desc:"Creamy rice pudding with cardamom" },
    { id:"i23", name:"Chai & Biscuits",      cal:180, time:"5m",  tag:"Morning Snack",   diet:["veg"],                emoji:"☕", desc:"Spiced milk tea with crunchy biscuits" },
    { id:"i24", name:"Bhel Puri",            cal:200, time:"10m", tag:"Afternoon Snack", diet:["veg","vegan"],        emoji:"🥗", desc:"Puffed rice chaat with tamarind chutney" },
    { id:"i25", name:"Fruit Chaat",          cal:160, time:"8m",  tag:"Afternoon Snack", diet:["veg","vegan","keto"], emoji:"🍎", desc:"Seasonal fruits with chaat masala" },
    { id:"i26", name:"Vada Pav",             cal:350, time:"20m", tag:"Morning Snack",   diet:["veg","vegan"],        emoji:"🥪", desc:"Mumbai's iconic potato fritter burger" },
    { id:"i27", name:"Vegetable Biryani",    cal:580, time:"50m", tag:"Dinner",          diet:["veg","vegan"],        emoji:"🍲", desc:"Fragrant basmati with mixed vegetables" },
    { id:"i28", name:"Paneer Tikka",         cal:380, time:"30m", tag:"Lunch",           diet:["veg","keto"],         emoji:"🔥", desc:"Grilled spiced cottage cheese skewers" },
    { id:"i29", name:"Dal Makhani",          cal:540, time:"45m", tag:"Dinner",          diet:["veg"],                emoji:"🫘", desc:"Black lentils slow-cooked in butter" },
    { id:"i30", name:"Coconut Fish Curry",   cal:520, time:"30m", tag:"Dinner",          diet:["nonveg"],             emoji:"🐟", desc:"Tender fish in Kerala coconut gravy" },
  ],
  Japan: [
    { id:"j1",  name:"Tamago Gohan",         cal:320, time:"5m",  tag:"Breakfast",       diet:["nonveg"],             emoji:"🍳", desc:"Raw egg stirred into hot rice" },
    { id:"j2",  name:"Miso Soup & Rice",     cal:280, time:"10m", tag:"Breakfast",       diet:["veg"],                emoji:"🍜", desc:"Classic fermented soybean soup" },
    { id:"j3",  name:"Tamagoyaki Roll",      cal:260, time:"15m", tag:"Breakfast",       diet:["veg"],                emoji:"🥚", desc:"Sweet layered Japanese omelette" },
    { id:"j4",  name:"Matcha Oatmeal",       cal:290, time:"10m", tag:"Breakfast",       diet:["veg","vegan"],        emoji:"🍵", desc:"Creamy oats with ceremonial matcha" },
    { id:"j5",  name:"Onigiri & Pickles",    cal:300, time:"10m", tag:"Breakfast",       diet:["veg"],                emoji:"🍙", desc:"Rice balls with umeboshi filling" },
    { id:"j6",  name:"Ramen",               cal:580, time:"30m", tag:"Lunch",           diet:["nonveg"],             emoji:"🍜", desc:"Rich pork broth with noodles & egg" },
    { id:"j7",  name:"Sushi Bowl",           cal:480, time:"20m", tag:"Lunch",           diet:["nonveg"],             emoji:"🍣", desc:"Sashimi-grade fish over seasoned rice" },
    { id:"j8",  name:"Tonkatsu Don",         cal:650, time:"30m", tag:"Lunch",           diet:["nonveg"],             emoji:"🍱", desc:"Breaded pork cutlet on rice" },
    { id:"j9",  name:"Udon Noodles",         cal:520, time:"20m", tag:"Lunch",           diet:["veg"],                emoji:"🥡", desc:"Thick wheat noodles in dashi broth" },
    { id:"j10", name:"Edamame Tofu Bowl",    cal:380, time:"15m", tag:"Lunch",           diet:["veg","vegan","keto"], emoji:"🥗", desc:"Chilled tofu with edamame & soy" },
    { id:"j11", name:"Yakitori & Rice",      cal:540, time:"25m", tag:"Dinner",          diet:["nonveg"],             emoji:"🍢", desc:"Charcoal-grilled chicken skewers" },
    { id:"j12", name:"Salmon Teriyaki",      cal:580, time:"25m", tag:"Dinner",          diet:["nonveg","keto"],      emoji:"🐟", desc:"Glazed salmon fillet with ginger" },
    { id:"j13", name:"Shabu Shabu",          cal:520, time:"30m", tag:"Dinner",          diet:["nonveg"],             emoji:"🥩", desc:"Thinly sliced beef in hot broth" },
    { id:"j14", name:"Oyakodon",             cal:620, time:"20m", tag:"Dinner",          diet:["nonveg"],             emoji:"🍗", desc:"Chicken & egg simmered over rice" },
    { id:"j15", name:"Mochi Ice Cream",      cal:220, time:"0m",  tag:"Dessert",         diet:["veg"],                emoji:"🍡", desc:"Chewy rice cake filled with ice cream" },
    { id:"j16", name:"Matcha Latte",         cal:120, time:"5m",  tag:"Morning Snack",   diet:["veg"],                emoji:"🍵", desc:"Frothy ceremonial-grade matcha" },
    { id:"j17", name:"Edamame",             cal:150, time:"10m", tag:"Afternoon Snack", diet:["veg","vegan","keto"], emoji:"🫘", desc:"Steamed soybeans with sea salt" },
    { id:"j18", name:"Karaage Bento",        cal:580, time:"30m", tag:"Lunch",           diet:["nonveg"],             emoji:"🍱", desc:"Japanese fried chicken lunch box" },
    { id:"j19", name:"Vegetable Tempura",    cal:420, time:"25m", tag:"Lunch",           diet:["veg"],                emoji:"🥦", desc:"Light-battered seasonal vegetables" },
    { id:"j20", name:"Gyudon Beef Bowl",     cal:640, time:"25m", tag:"Dinner",          diet:["nonveg"],             emoji:"🥣", desc:"Tender beef & onion on steamed rice" },
  ],
  Global: [
    { id:"g1",  name:"Avocado Toast",        cal:320, time:"10m", tag:"Breakfast",       diet:["veg","vegan"],        emoji:"🥑", desc:"Smashed avocado on sourdough" },
    { id:"g2",  name:"Greek Yogurt Bowl",    cal:280, time:"5m",  tag:"Breakfast",       diet:["veg","keto"],         emoji:"🫐", desc:"Thick yogurt with honey & granola" },
    { id:"g3",  name:"Shakshuka",            cal:420, time:"25m", tag:"Breakfast",       diet:["veg"],                emoji:"🍳", desc:"Eggs poached in spiced tomato sauce" },
    { id:"g4",  name:"Oatmeal & Berries",    cal:350, time:"15m", tag:"Breakfast",       diet:["veg","vegan"],        emoji:"🍓", desc:"Rolled oats with seasonal berries" },
    { id:"g5",  name:"Grilled Chicken Salad",cal:480, time:"20m", tag:"Lunch",           diet:["nonveg","keto"],      emoji:"🥗", desc:"Charred chicken over mixed greens" },
    { id:"g6",  name:"Lentil Soup",          cal:390, time:"30m", tag:"Lunch",           diet:["veg","vegan"],        emoji:"🍲", desc:"Hearty red lentils with cumin" },
    { id:"g7",  name:"Quinoa Bowl",          cal:520, time:"25m", tag:"Lunch",           diet:["veg","vegan"],        emoji:"🥙", desc:"Quinoa with roasted veg & tahini" },
    { id:"g8",  name:"Pasta Primavera",      cal:580, time:"30m", tag:"Dinner",          diet:["veg"],                emoji:"🍝", desc:"Penne with seasonal vegetables" },
    { id:"g9",  name:"Salmon & Veggies",     cal:620, time:"25m", tag:"Dinner",          diet:["nonveg","keto"],      emoji:"🐟", desc:"Pan-seared salmon with roasted veg" },
    { id:"g10", name:"Vegetable Curry",      cal:540, time:"40m", tag:"Dinner",          diet:["veg","vegan"],        emoji:"🍛", desc:"Coconut curry with seasonal veg" },
    { id:"g11", name:"Banana Pancakes",      cal:410, time:"20m", tag:"Breakfast",       diet:["veg"],                emoji:"🥞", desc:"Two-ingredient banana pancakes" },
    { id:"g12", name:"Energy Balls",         cal:180, time:"15m", tag:"Afternoon Snack", diet:["veg","vegan"],        emoji:"⚽", desc:"Dates, oats & peanut butter bites" },
    { id:"g13", name:"Smoothie Bowl",        cal:340, time:"10m", tag:"Breakfast",       diet:["veg","vegan"],        emoji:"🍓", desc:"Blended frozen fruit topped with seeds" },
    { id:"g14", name:"Hummus & Veggies",     cal:200, time:"5m",  tag:"Morning Snack",   diet:["veg","vegan","keto"], emoji:"🥕", desc:"Creamy hummus with crunchy crudités" },
    { id:"g15", name:"Steak & Potatoes",     cal:780, time:"35m", tag:"Dinner",          diet:["nonveg","keto"],      emoji:"🥩", desc:"Pan-seared steak with roasted potatoes" },
    { id:"g16", name:"Chocolate Mousse",     cal:290, time:"20m", tag:"Dessert",         diet:["veg"],                emoji:"🍫", desc:"Silky dark chocolate mousse" },
    { id:"g17", name:"Overnight Oats",       cal:380, time:"5m",  tag:"Breakfast",       diet:["veg","vegan"],        emoji:"🫙", desc:"Oats soaked overnight with chia" },
    { id:"g18", name:"Caesar Wrap",          cal:480, time:"10m", tag:"Lunch",           diet:["nonveg"],             emoji:"🌯", desc:"Chicken caesar in a flour tortilla" },
    { id:"g19", name:"Caprese Sandwich",     cal:440, time:"10m", tag:"Lunch",           diet:["veg"],                emoji:"🥪", desc:"Mozzarella, tomato & basil on ciabatta" },
    { id:"g20", name:"Fruit Salad",          cal:150, time:"8m",  tag:"Dessert",         diet:["veg","vegan","keto"], emoji:"🍉", desc:"Seasonal fruits with mint dressing" },
  ],
  USA: [
    { id:"u1",  name:"Avocado Toast",        cal:320, time:"10m", tag:"Breakfast",       diet:["veg","vegan"],        emoji:"🥑", desc:"Smashed avo on artisan sourdough" },
    { id:"u2",  name:"Pancake Stack",        cal:480, time:"20m", tag:"Breakfast",       diet:["veg"],                emoji:"🥞", desc:"Fluffy buttermilk pancakes with maple" },
    { id:"u3",  name:"Acai Bowl",            cal:380, time:"10m", tag:"Breakfast",       diet:["veg","vegan"],        emoji:"🫐", desc:"Frozen acai with granola & fresh fruit" },
    { id:"u4",  name:"Eggs & Bacon",         cal:520, time:"15m", tag:"Breakfast",       diet:["nonveg","keto"],      emoji:"🍳", desc:"Classic American diner breakfast" },
    { id:"u5",  name:"Breakfast Burrito",    cal:560, time:"20m", tag:"Breakfast",       diet:["nonveg"],             emoji:"🌯", desc:"Scrambled eggs, chorizo & cheese" },
    { id:"u6",  name:"Cobb Salad",           cal:560, time:"15m", tag:"Lunch",           diet:["nonveg","keto"],      emoji:"🥗", desc:"Classic with chicken, bacon & blue cheese" },
    { id:"u7",  name:"Clam Chowder",         cal:480, time:"30m", tag:"Lunch",           diet:["nonveg"],             emoji:"🦪", desc:"New England creamy clam soup" },
    { id:"u8",  name:"BLT Sandwich",         cal:440, time:"10m", tag:"Lunch",           diet:["nonveg"],             emoji:"🥪", desc:"Bacon, lettuce & tomato on brioche" },
    { id:"u9",  name:"Mac & Cheese",         cal:620, time:"25m", tag:"Lunch",           diet:["veg"],                emoji:"🧀", desc:"Creamy baked macaroni & cheese" },
    { id:"u10", name:"Lobster Roll",         cal:580, time:"15m", tag:"Lunch",           diet:["nonveg"],             emoji:"🦞", desc:"Maine-style warm butter lobster" },
    { id:"u11", name:"BBQ Ribs",             cal:780, time:"120m",tag:"Dinner",          diet:["nonveg","keto"],      emoji:"🥩", desc:"Slow-smoked baby back ribs" },
    { id:"u12", name:"Grilled Salmon",       cal:540, time:"20m", tag:"Dinner",          diet:["nonveg","keto"],      emoji:"🐟", desc:"Cedar-plank salmon with dill" },
    { id:"u13", name:"Chicken Pot Pie",      cal:640, time:"50m", tag:"Dinner",          diet:["nonveg"],             emoji:"🥧", desc:"Flaky pastry over creamy chicken" },
    { id:"u14", name:"Beef Burger",          cal:720, time:"25m", tag:"Dinner",          diet:["nonveg"],             emoji:"🍔", desc:"Smash burger with special sauce" },
    { id:"u15", name:"NY Cheesecake",        cal:420, time:"0m",  tag:"Dessert",         diet:["veg"],                emoji:"🍰", desc:"Dense, creamy New York-style cheesecake" },
    { id:"u16", name:"Trail Mix",            cal:220, time:"2m",  tag:"Afternoon Snack", diet:["veg","vegan","keto"], emoji:"🥜", desc:"Nuts, seeds & dark chocolate" },
    { id:"u17", name:"Buffalo Wings",        cal:520, time:"30m", tag:"Afternoon Snack", diet:["nonveg","keto"],      emoji:"🍗", desc:"Crispy wings in hot buffalo sauce" },
    { id:"u18", name:"Caesar Wrap",          cal:480, time:"10m", tag:"Lunch",           diet:["nonveg"],             emoji:"🌯", desc:"Chicken caesar in a flour tortilla" },
    { id:"u19", name:"French Toast",         cal:440, time:"15m", tag:"Breakfast",       diet:["veg"],                emoji:"🍞", desc:"Thick-cut brioche with cinnamon" },
    { id:"u20", name:"Choc Chip Cookies",    cal:280, time:"25m", tag:"Dessert",         diet:["veg"],                emoji:"🍪", desc:"Gooey brown butter cookies" },
  ],
  Italy: [
    { id:"it1", name:"Cornetto & Cappuccino",cal:310, time:"5m",  tag:"Breakfast",       diet:["veg"],                emoji:"🥐", desc:"Flaky pastry with Italian espresso" },
    { id:"it2", name:"Bruschetta",           cal:280, time:"10m", tag:"Breakfast",       diet:["veg","vegan"],        emoji:"🍅", desc:"Grilled bread with heirloom tomatoes" },
    { id:"it3", name:"Frittata",             cal:360, time:"20m", tag:"Breakfast",       diet:["veg","keto"],         emoji:"🍳", desc:"Baked egg omelette with vegetables" },
    { id:"it4", name:"Tiramisu Oats",        cal:390, time:"5m",  tag:"Breakfast",       diet:["veg"],                emoji:"☕", desc:"Coffee-soaked overnight oats" },
    { id:"it5", name:"Pasta e Fagioli",      cal:520, time:"30m", tag:"Lunch",           diet:["veg","vegan"],        emoji:"🫘", desc:"Rustic pasta and bean soup" },
    { id:"it6", name:"Caprese Salad",        cal:380, time:"10m", tag:"Lunch",           diet:["veg","keto"],         emoji:"🧀", desc:"Buffalo mozzarella & tomato" },
    { id:"it7", name:"Ribollita",            cal:420, time:"35m", tag:"Lunch",           diet:["veg","vegan"],        emoji:"🥗", desc:"Tuscan bread and vegetable stew" },
    { id:"it8", name:"Focaccia & Burrata",   cal:480, time:"15m", tag:"Lunch",           diet:["veg"],                emoji:"🫓", desc:"Rosemary focaccia with fresh burrata" },
    { id:"it9", name:"Spaghetti Carbonara",  cal:620, time:"25m", tag:"Dinner",          diet:["nonveg"],             emoji:"🍝", desc:"Classic guanciale & egg pasta" },
    { id:"it10",name:"Risotto ai Funghi",    cal:580, time:"35m", tag:"Dinner",          diet:["veg"],                emoji:"🍄", desc:"Creamy Arborio with porcini mushrooms" },
    { id:"it11",name:"Saltimbocca",          cal:560, time:"25m", tag:"Dinner",          diet:["nonveg","keto"],      emoji:"🥩", desc:"Veal wrapped in prosciutto & sage" },
    { id:"it12",name:"Osso Buco",            cal:680, time:"90m", tag:"Dinner",          diet:["nonveg"],             emoji:"🦴", desc:"Braised veal shanks with gremolata" },
    { id:"it13",name:"Pizza Margherita",     cal:700, time:"30m", tag:"Dinner",          diet:["veg"],                emoji:"🍕", desc:"Neapolitan pizza with fior di latte" },
    { id:"it14",name:"Tiramisu",             cal:380, time:"30m", tag:"Dessert",         diet:["veg"],                emoji:"☕", desc:"Coffee-soaked ladyfingers & mascarpone" },
    { id:"it15",name:"Panna Cotta",          cal:320, time:"20m", tag:"Dessert",         diet:["veg"],                emoji:"🍮", desc:"Silky vanilla cream with berry coulis" },
    { id:"it16",name:"Gelato",               cal:250, time:"0m",  tag:"Dessert",         diet:["veg"],                emoji:"🍨", desc:"Artisan pistachio gelato" },
    { id:"it17",name:"Espresso & Cantuccini",cal:160, time:"5m",  tag:"Morning Snack",   diet:["veg"],                emoji:"☕", desc:"Double espresso with almond biscotti" },
    { id:"it18",name:"Pasta alla Norma",     cal:540, time:"25m", tag:"Dinner",          diet:["veg"],                emoji:"🍆", desc:"Pasta with roasted aubergine & ricotta" },
    { id:"it19",name:"Panzanella",           cal:340, time:"15m", tag:"Lunch",           diet:["veg","vegan"],        emoji:"🥙", desc:"Tuscan bread salad with vegetables" },
    { id:"it20",name:"Bruschetta Snack",     cal:180, time:"5m",  tag:"Afternoon Snack", diet:["veg","vegan"],        emoji:"🍅", desc:"Mini toasts with olive oil & tomato" },
  ],
  Mexico: [
    { id:"m1",  name:"Chilaquiles",          cal:420, time:"20m", tag:"Breakfast",       diet:["veg"],                emoji:"🫔", desc:"Tortilla chips in green salsa & crema" },
    { id:"m2",  name:"Huevos Rancheros",     cal:380, time:"15m", tag:"Breakfast",       diet:["veg"],                emoji:"🍳", desc:"Fried eggs on tortillas with ranchero" },
    { id:"m3",  name:"Tamales",              cal:350, time:"45m", tag:"Breakfast",       diet:["veg","vegan"],        emoji:"🌽", desc:"Masa dough with filling steamed in husk" },
    { id:"m4",  name:"Atole & Pan Dulce",    cal:420, time:"10m", tag:"Breakfast",       diet:["veg"],                emoji:"🥐", desc:"Warm corn drink with sweet bread" },
    { id:"m5",  name:"Tacos al Pastor",      cal:580, time:"25m", tag:"Lunch",           diet:["nonveg"],             emoji:"🌮", desc:"Achiote-marinated pork with pineapple" },
    { id:"m6",  name:"Torta Ahogada",        cal:620, time:"20m", tag:"Lunch",           diet:["nonveg"],             emoji:"🥖", desc:"Pork sandwich drowned in chile sauce" },
    { id:"m7",  name:"Sopa de Lima",         cal:380, time:"30m", tag:"Lunch",           diet:["nonveg"],             emoji:"🍲", desc:"Yucatan lime chicken soup" },
    { id:"m8",  name:"Tostadas Ceviche",     cal:440, time:"20m", tag:"Lunch",           diet:["nonveg"],             emoji:"🦐", desc:"Shrimp ceviche on crispy tostadas" },
    { id:"m9",  name:"Guacamole & Chips",    cal:320, time:"10m", tag:"Morning Snack",   diet:["veg","vegan","keto"], emoji:"🥑", desc:"Fresh guacamole with tortilla chips" },
    { id:"m10", name:"Mole Poblano",         cal:680, time:"60m", tag:"Dinner",          diet:["nonveg"],             emoji:"🍗", desc:"Chicken in complex chocolate-chili mole" },
    { id:"m11", name:"Enchiladas Verdes",    cal:580, time:"35m", tag:"Dinner",          diet:["nonveg"],             emoji:"🫙", desc:"Rolled tortillas in green tomatillo" },
    { id:"m12", name:"Pozole Rojo",          cal:520, time:"50m", tag:"Dinner",          diet:["nonveg"],             emoji:"🥣", desc:"Hominy corn soup with shredded pork" },
    { id:"m13", name:"Birria Tacos",         cal:660, time:"40m", tag:"Dinner",          diet:["nonveg"],             emoji:"🌮", desc:"Braised beef tacos with consommé" },
    { id:"m14", name:"Churros & Chocolate",  cal:380, time:"20m", tag:"Dessert",         diet:["veg"],                emoji:"🍩", desc:"Fried dough with thick hot chocolate" },
    { id:"m15", name:"Tres Leches Cake",     cal:420, time:"0m",  tag:"Dessert",         diet:["veg"],                emoji:"🍰", desc:"Sponge cake soaked in three milks" },
    { id:"m16", name:"Agua Fresca",          cal:80,  time:"5m",  tag:"Afternoon Snack", diet:["veg","vegan"],        emoji:"🍹", desc:"Refreshing fruit water with hibiscus" },
    { id:"m17", name:"Elote",                cal:240, time:"10m", tag:"Afternoon Snack", diet:["veg"],                emoji:"🌽", desc:"Street corn with chili, lime & cotija" },
    { id:"m18", name:"Quesadillas",          cal:480, time:"15m", tag:"Lunch",           diet:["veg"],                emoji:"🫓", desc:"Crispy flour tortillas with melted cheese" },
    { id:"m19", name:"Veggie Tacos",         cal:420, time:"20m", tag:"Dinner",          diet:["veg","vegan"],        emoji:"🌮", desc:"Grilled vegetable tacos with salsa verde" },
    { id:"m20", name:"Chiles en Nogada",     cal:640, time:"45m", tag:"Dinner",          diet:["nonveg"],             emoji:"🫑", desc:"Poblano stuffed with meat & walnut cream" },
  ],
};

const REGION_META = {
  India:  { flag:"🇮🇳", label:"Indian" },
  Japan:  { flag:"🇯🇵", label:"Japanese" },
  Mexico: { flag:"🇲🇽", label:"Mexican" },
  Italy:  { flag:"🇮🇹", label:"Italian" },
  USA:    { flag:"🇺🇸", label:"American" },
  Global: { flag:"🌍",  label:"Global" },
};

const DIETS = [
  { id:"all",    label:"All",     emoji:"✨" },
  { id:"veg",    label:"Veg",     emoji:"🥦" },
  { id:"vegan",  label:"Vegan",   emoji:"🌱" },
  { id:"nonveg", label:"Non-Veg", emoji:"🍗" },
  { id:"keto",   label:"Keto",    emoji:"⚡" },
];

const EMOJI_OPTIONS = ["🍳","🥗","🍲","🍛","🍜","🍝","🌮","🥙","🥪","🍔","🍕","🐟","🥩","🍗","🥦","🥑","🍚","🍣","🥘","🍰","☕","🧀","🫘","🌽","🦐","🍱","🥞","🍩","🧆","🥣"];

const SHOPPING_ITEMS = {
  "Produce":  [{name:"Tomatoes",qty:"500g"},{name:"Onions",qty:"4 pcs"},{name:"Garlic",qty:"1 bulb"},{name:"Spinach",qty:"200g"},{name:"Lemons",qty:"4 pcs"},{name:"Ginger",qty:"100g"}],
  "Protein":  [{name:"Chicken Breast",qty:"600g"},{name:"Eggs",qty:"12 pcs"},{name:"Paneer / Tofu",qty:"400g"},{name:"Lentils",qty:"300g"},{name:"Salmon",qty:"400g"}],
  "Pantry":   [{name:"Basmati Rice",qty:"1kg"},{name:"Olive Oil",qty:"1 bottle"},{name:"Spice Mix",qty:"assorted"},{name:"Bread / Roti",qty:"1 loaf"},{name:"Oats",qty:"500g"}],
  "Dairy":    [{name:"Yogurt",qty:"500g"},{name:"Butter",qty:"250g"},{name:"Cheese",qty:"200g"},{name:"Milk",qty:"1L"}],
};

function detectRegion() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const locale = navigator.language || "";
    if (tz.includes("Asia/Kolkata") || tz.includes("Asia/Calcutta") || /^(hi|te|ta|kn|ml|mr|bn)/.test(locale)) return "India";
    if (tz.includes("Asia/Tokyo") || locale.startsWith("ja")) return "Japan";
    if (tz.includes("America/Mexico") || locale.startsWith("es-MX")) return "Mexico";
    if (/Europe\/(Rome|Milan|Vatican)/.test(tz) || locale.startsWith("it")) return "Italy";
    if (/America\/(New_York|Los_Angeles|Chicago|Denver|Phoenix)/.test(tz) || locale.startsWith("en-US")) return "USA";
    return "Global";
  } catch { return "Global"; }
}

const tagBg = t => ({Breakfast:"bgB",Lunch:"bgL",Dinner:"bgD","Morning Snack":"bgS","Afternoon Snack":"bgA",Dessert:"bgDe"}[t]||"bgB");
const tagShort = t => t.replace("Morning Snack","AM Snack").replace("Afternoon Snack","PM Snack");

const STYLE = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,600;1,9..144,400&family=Manrope:wght@300;400;500;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{--c:#faf8f4;--w:#f2ece0;--card:#fffdf9;--b:#e4d9c8;--dark:#1a130a;--mid:#5a4632;--lt:#9a8268;--acc:#c96b3e;--sage:#6e9e74;}
body{background:var(--c);font-family:'Manrope',sans-serif;color:var(--dark);min-height:100vh;}

.ob{min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0f0905;position:relative;overflow:hidden;padding:40px 20px;}
.ob-rays{position:absolute;inset:0;background:conic-gradient(from 180deg at 50% 60%,transparent 0deg,rgba(201,107,62,.07) 40deg,transparent 80deg,rgba(110,158,116,.05) 120deg,transparent 160deg);pointer-events:none;}
.ob-wrap{position:relative;z-index:1;text-align:center;max-width:680px;width:100%;}
.ob-pill{display:inline-flex;align-items:center;gap:6px;background:rgba(201,107,62,.15);border:1px solid rgba(201,107,62,.3);border-radius:30px;padding:5px 14px;font-size:11px;color:#c96b3e;letter-spacing:2px;text-transform:uppercase;font-weight:600;margin-bottom:22px;}
.ob-title{font-family:'Fraunces',serif;font-size:clamp(36px,5vw,60px);color:#f5f0e8;line-height:1.08;margin-bottom:13px;}
.ob-title em{font-style:italic;color:#e8a87c;}
.ob-sub{color:#4a3020;font-size:13px;line-height:1.8;margin-bottom:44px;font-weight:300;}
.spin{width:36px;height:36px;border:2px solid #2a1a0a;border-top-color:#c96b3e;border-radius:50%;animation:spin .8s linear infinite;margin:0 auto 12px;}
@keyframes spin{to{transform:rotate(360deg);}}
.spin-lbl{color:#4a2e18;font-size:12px;}
.rg{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%;margin-bottom:16px;}
.rc{background:rgba(255,255,255,.03);border:1.5px solid rgba(255,255,255,.06);border-radius:14px;padding:20px 12px 16px;cursor:pointer;text-align:center;transition:all .2s;}
.rc:hover{background:rgba(255,255,255,.07);border-color:rgba(201,107,62,.4);transform:translateY(-3px);box-shadow:0 12px 30px rgba(0,0,0,.4);}
.rc.sug{border-color:#c96b3e;background:rgba(201,107,62,.1);}
.rc-flag{font-size:28px;margin-bottom:7px;}
.rc-key{font-size:13px;color:#cfc0aa;font-weight:500;}
.rc-lbl{font-size:10px;color:#4a3020;margin-top:2px;}
.sug-tag{display:inline-block;background:#c96b3e;color:white;font-size:9px;letter-spacing:1.5px;text-transform:uppercase;padding:2px 9px;border-radius:20px;margin-top:7px;font-weight:600;}
.ob-hint{color:#2e1e0e;font-size:11px;letter-spacing:2px;text-transform:uppercase;}

.hdr{background:var(--dark);padding:13px 28px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:60;border-bottom:2px solid #28180a;}
.logo{display:flex;align-items:center;gap:10px;}
.logo-ico{width:32px;height:32px;background:var(--acc);border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:15px;}
.logo-txt{font-family:'Fraunces',serif;font-size:20px;color:#f5f0e8;}
.logo-txt em{font-style:italic;color:#e8a87c;}
.nav-pills{display:flex;gap:2px;}
.np{padding:6px 15px;border:1.5px solid transparent;border-radius:30px;background:transparent;color:#5a4030;font-family:'Manrope',sans-serif;font-size:12px;font-weight:500;cursor:pointer;transition:all .2s;}
.np:hover{color:#a08060;}
.np.on{background:var(--acc);color:white;}
.loc-btn{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:30px;padding:5px 12px 5px 9px;cursor:pointer;transition:all .2s;}
.loc-btn:hover{background:rgba(255,255,255,.08);}
.loc-flag{font-size:14px;}
.loc-name{font-size:12px;color:#9a8060;}
.loc-ch{font-size:10px;color:#3a2818;margin-left:2px;}

.plan{padding:24px 28px;}
.plan-top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:18px;gap:14px;flex-wrap:wrap;}
.plan-title{font-family:'Fraunces',serif;font-size:30px;line-height:1;}
.plan-title em{font-style:italic;color:var(--acc);}
.plan-chips{display:flex;gap:6px;margin-top:9px;flex-wrap:wrap;}
.chip{display:flex;align-items:center;gap:4px;padding:4px 11px;border-radius:20px;border:1.5px solid var(--b);background:var(--card);font-size:11px;color:var(--mid);font-weight:500;cursor:pointer;transition:all .2s;white-space:nowrap;}
.chip:hover{border-color:var(--acc);}
.chip.on{background:var(--acc);color:white;border-color:var(--acc);}
.chip.dv.on{background:#2e7d32;border-color:#2e7d32;}
.chip.dvn.on{background:#1b5e20;border-color:#1b5e20;}
.chip.dn.on{background:#b71c1c;border-color:#b71c1c;}
.chip.dk.on{background:#e65100;border-color:#e65100;}
.plan-stats{display:flex;gap:14px;flex-shrink:0;}
.stat{text-align:right;}
.stat-v{font-family:'Fraunces',serif;font-size:22px;color:var(--acc);font-weight:600;}
.stat-l{font-size:9px;color:var(--lt);text-transform:uppercase;letter-spacing:1.5px;}

.cal-bar{margin-bottom:16px;background:var(--card);border:1.5px solid var(--b);border-radius:11px;padding:11px 15px;}
.cg-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;}
.cg-lbl{font-size:10px;font-weight:600;color:var(--mid);text-transform:uppercase;letter-spacing:1px;}
.cg-val{font-size:11px;color:var(--lt);}
.cg-track{height:5px;background:#f0e8dc;border-radius:6px;overflow:hidden;}
.cg-fill{height:100%;border-radius:6px;transition:width .4s ease;background:linear-gradient(90deg,var(--sage),var(--acc));}
.cg-fill.over{background:linear-gradient(90deg,var(--acc),#c0392b);}
.cg-edit{display:flex;align-items:center;gap:7px;margin-top:7px;}
.cg-inp{width:75px;padding:4px 9px;border:1.5px solid var(--b);border-radius:20px;font-family:'Manrope',sans-serif;font-size:12px;color:var(--dark);background:var(--w);outline:none;text-align:center;}
.cg-inp:focus{border-color:var(--acc);}
.cg-lbl2{font-size:11px;color:var(--lt);}

.slots-bar{display:flex;gap:5px;margin-bottom:14px;flex-wrap:wrap;align-items:center;}
.slot-lbl{font-size:10px;color:var(--lt);text-transform:uppercase;letter-spacing:1px;margin-right:4px;}
.slot-tog{padding:4px 11px;border-radius:20px;border:1.5px solid var(--b);background:var(--card);font-size:11px;color:var(--mid);font-weight:500;cursor:pointer;transition:all .2s;}
.slot-tog:hover{border-color:var(--acc);color:var(--acc);}
.slot-tog.on{background:var(--dark);color:#e8d8c8;border-color:var(--dark);}

.grid{display:grid;gap:1px;background:var(--b);border:1.5px solid var(--b);border-radius:13px;overflow:hidden;}
.chd{background:var(--dark);padding:10px 6px;text-align:center;}
.chd.corner{background:#1e1008;}
.chd-d{font-family:'Fraunces',serif;font-size:12px;color:#d8c8b8;}
.rlbl{background:var(--w);display:flex;align-items:center;justify-content:center;padding:5px 3px;}
.rlbl-t{font-size:8px;font-weight:600;text-transform:uppercase;letter-spacing:1.5px;color:var(--lt);writing-mode:vertical-rl;transform:rotate(180deg);white-space:nowrap;}
.cell{background:var(--card);padding:5px;min-height:74px;cursor:pointer;transition:background .12s;}
.cell:hover{background:#fff9f2;}
.mc{background:linear-gradient(145deg,#fff8f2,#fef0e6);border:1.5px solid #ede0d0;border-radius:8px;padding:5px 7px;min-height:62px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden;transition:box-shadow .15s;}
.mc:hover{box-shadow:0 3px 12px rgba(201,107,62,.14);}
.mc-bar{position:absolute;top:0;left:0;right:0;height:2px;background:var(--acc);opacity:.7;border-radius:8px 8px 0 0;}
.mc-e{font-size:16px;}
.mc-n{font-size:10px;font-weight:600;color:var(--dark);margin-top:2px;line-height:1.3;}
.mc-f{display:flex;justify-content:space-between;margin-top:3px;}
.mc-cal{font-size:9px;color:var(--acc);font-weight:700;}
.mc-t{font-size:9px;color:var(--lt);}
.rm{position:absolute;top:3px;right:3px;width:13px;height:13px;background:var(--acc);border:none;border-radius:50%;color:white;font-size:9px;line-height:13px;text-align:center;cursor:pointer;opacity:0;transition:opacity .15s;padding:0;}
.mc:hover .rm{opacity:1;}
.add-c{width:100%;min-height:62px;border:1.5px dashed var(--b);border-radius:8px;background:transparent;color:#d4c4b0;font-size:17px;cursor:pointer;transition:all .2s;display:flex;align-items:center;justify-content:center;}
.add-c:hover{border-color:var(--acc);color:var(--acc);background:#fff8f2;}

.overlay{position:fixed;inset:0;background:rgba(12,7,3,.75);backdrop-filter:blur(7px);z-index:100;display:flex;align-items:center;justify-content:center;padding:16px;}
.modal{background:var(--card);border-radius:20px;width:660px;max-height:90vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 40px 100px rgba(12,7,3,.5);}
.mhd{padding:16px 22px 13px;background:var(--dark);display:flex;justify-content:space-between;align-items:flex-start;flex-shrink:0;}
.m-tit{font-family:'Fraunces',serif;font-size:19px;color:#f5f0e8;}
.m-sub{font-size:10px;color:var(--acc);margin-top:2px;letter-spacing:1px;text-transform:uppercase;}
.m-x{background:none;border:none;color:#4a2e18;font-size:20px;cursor:pointer;line-height:1;}
.m-x:hover{color:#f5f0e8;}
.m-tabs{display:flex;border-bottom:1px solid var(--b);flex-shrink:0;}
.m-tab{flex:1;padding:10px;text-align:center;font-size:12px;color:var(--lt);cursor:pointer;border-bottom:2px solid transparent;transition:all .15s;font-weight:500;background:none;border-left:none;border-right:none;border-top:none;font-family:'Manrope',sans-serif;}
.m-tab:hover{color:var(--mid);}
.m-tab.on{color:var(--acc);border-bottom-color:var(--acc);}

.m-top{padding:11px 22px 10px;border-bottom:1px solid var(--b);flex-shrink:0;}
.s-row{display:flex;gap:7px;margin-bottom:9px;}
.s-inp{flex:1;padding:7px 13px;border:1.5px solid var(--b);border-radius:30px;background:var(--w);font-family:'Manrope',sans-serif;font-size:13px;color:var(--dark);outline:none;}
.s-inp:focus{border-color:var(--acc);}
.ai-btn{padding:7px 13px;border-radius:30px;background:linear-gradient(135deg,#c96b3e,#a84e25);border:none;color:white;font-size:11px;font-weight:600;cursor:pointer;white-space:nowrap;transition:opacity .2s;font-family:'Manrope',sans-serif;}
.ai-btn:hover{opacity:.88;}
.ai-btn:disabled{opacity:.45;cursor:not-allowed;}
.filters-row{display:flex;gap:5px;flex-wrap:wrap;align-items:center;}
.fc{padding:3px 10px;border-radius:20px;border:1.5px solid var(--b);background:transparent;font-size:11px;color:var(--mid);cursor:pointer;transition:all .15s;font-family:'Manrope',sans-serif;white-space:nowrap;}
.fc:hover{border-color:var(--acc);color:var(--acc);}
.fc.on{background:var(--acc);color:white;border-color:var(--acc);}
.fc.fv.on{background:#2e7d32;border-color:#2e7d32;}
.fc.fvn.on{background:#1b5e20;border-color:#1b5e20;}
.fc.fn.on{background:#b71c1c;border-color:#b71c1c;}
.fc.fk.on{background:#e65100;border-color:#e65100;}
.flbl{font-size:9px;color:var(--lt);text-transform:uppercase;letter-spacing:1px;margin:0 3px;}

.ai-strip{padding:9px 22px;border-bottom:1px solid var(--b);flex-shrink:0;background:linear-gradient(90deg,#1a0d06,#100805);}
.ai-thinking{display:flex;align-items:center;gap:7px;color:#7a5030;font-size:12px;}
.ai-dot{width:5px;height:5px;border-radius:50%;background:#c96b3e;animation:pulse 1.2s ease-in-out infinite;}
.ai-dot:nth-child(2){animation-delay:.2s;}
.ai-dot:nth-child(3){animation-delay:.4s;}
@keyframes pulse{0%,100%{opacity:.3;transform:scale(.8);}50%{opacity:1;transform:scale(1.2);}}
.ai-result{display:flex;align-items:center;gap:9px;}
.ai-rc{display:flex;align-items:center;gap:8px;padding:7px 12px;background:rgba(201,107,62,.1);border:1px solid rgba(201,107,62,.25);border-radius:10px;cursor:pointer;transition:all .15s;flex:1;}
.ai-rc:hover{background:rgba(201,107,62,.18);}
.ai-rc-e{font-size:19px;}
.ai-rc-n{font-size:12px;font-weight:600;color:#f0e0d0;}
.ai-rc-s{font-size:10px;color:#6a4020;margin-top:1px;}
.ai-add{padding:6px 13px;background:var(--acc);border:none;border-radius:9px;color:white;font-size:11px;font-weight:600;cursor:pointer;white-space:nowrap;font-family:'Manrope',sans-serif;}
.ai-refresh{padding:6px 10px;background:transparent;border:1px solid #3a2010;border-radius:9px;color:#5a3020;font-size:11px;cursor:pointer;font-family:'Manrope',sans-serif;}
.ai-lbl{font-size:9px;color:#4a2e18;letter-spacing:1px;text-transform:uppercase;flex-shrink:0;}

.r-list{overflow-y:auto;padding:10px 22px 16px;display:flex;flex-direction:column;gap:5px;}
.ri{display:flex;align-items:center;gap:10px;padding:8px 11px;border:1.5px solid var(--b);border-radius:10px;cursor:pointer;transition:all .15s;background:var(--c);}
.ri:hover{border-color:var(--acc);background:#fff8f2;transform:translateX(3px);}
.ri-ico{font-size:22px;width:34px;text-align:center;flex-shrink:0;}
.ri-inf{flex:1;min-width:0;}
.ri-n{font-weight:600;font-size:13px;}
.ri-d{font-size:10px;color:var(--lt);margin-top:1px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.ri-r{display:flex;flex-direction:column;align-items:flex-end;gap:2px;flex-shrink:0;}
.ri-cal{font-size:11px;font-weight:700;color:var(--acc);}
.ri-time{font-size:10px;color:var(--lt);}
.dtagrow{display:flex;gap:2px;flex-wrap:wrap;justify-content:flex-end;}
.dtag{padding:2px 6px;border-radius:8px;font-size:9px;font-weight:600;}
.dtag-veg{background:#e8f5e9;color:#2e7d32;}
.dtag-vegan{background:#f1f8e9;color:#33691e;}
.dtag-nonveg{background:#fce4ec;color:#c62828;}
.dtag-keto{background:#fff3e0;color:#e65100;}

.custom-form{padding:14px 22px 20px;display:flex;flex-direction:column;gap:11px;overflow-y:auto;}
.cf-row{display:grid;grid-template-columns:1fr 1fr;gap:9px;}
.cf-field{display:flex;flex-direction:column;gap:4px;}
.cf-field.full{grid-column:1/-1;}
.cf-lbl{font-size:10px;font-weight:600;color:var(--mid);text-transform:uppercase;letter-spacing:1px;}
.cf-inp{padding:8px 12px;border:1.5px solid var(--b);border-radius:9px;background:var(--w);font-family:'Manrope',sans-serif;font-size:13px;color:var(--dark);outline:none;}
.cf-inp:focus{border-color:var(--acc);}
.cf-sel{padding:8px 12px;border:1.5px solid var(--b);border-radius:9px;background:var(--w);font-family:'Manrope',sans-serif;font-size:13px;color:var(--dark);outline:none;}
.emoji-grid{display:flex;gap:5px;flex-wrap:wrap;}
.emo-btn{width:34px;height:34px;border:1.5px solid var(--b);border-radius:7px;background:transparent;font-size:16px;cursor:pointer;transition:all .15s;display:flex;align-items:center;justify-content:center;}
.emo-btn:hover{border-color:var(--acc);background:#fff8f2;}
.emo-btn.on{border-color:var(--acc);background:rgba(201,107,62,.14);}
.diet-row{display:flex;gap:5px;flex-wrap:wrap;}
.diet-chk{padding:4px 10px;border-radius:20px;border:1.5px solid var(--b);background:transparent;font-size:11px;color:var(--mid);cursor:pointer;transition:all .15s;font-family:'Manrope',sans-serif;}
.diet-chk.on{background:var(--acc);color:white;border-color:var(--acc);}
.save-btn{padding:10px;border-radius:11px;background:var(--dark);border:none;color:#f5f0e8;font-family:'Manrope',sans-serif;font-size:14px;font-weight:600;cursor:pointer;transition:opacity .2s;}
.save-btn:hover{opacity:.85;}
.save-btn:disabled{opacity:.45;cursor:not-allowed;}

.rp{padding:24px 28px;}
.pg-hd{display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:20px;flex-wrap:wrap;gap:10px;}
.pg-t{font-family:'Fraunces',serif;font-size:30px;}
.pg-t em{font-style:italic;color:var(--acc);}
.pg-s{font-size:12px;color:var(--lt);margin-top:3px;font-weight:300;}
.rg2{display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:13px;}
.rc2{background:var(--card);border-radius:12px;overflow:hidden;border:1.5px solid var(--b);transition:transform .2s,box-shadow .2s;}
.rc2:hover{transform:translateY(-4px);box-shadow:0 10px 28px rgba(26,19,10,.1);}
.rc2-t{height:80px;display:flex;align-items:center;justify-content:center;font-size:36px;}
.bgB{background:linear-gradient(135deg,#fff8e1,#ffecb3);}
.bgL{background:linear-gradient(135deg,#e8f5e9,#c8e6c9);}
.bgD{background:linear-gradient(135deg,#fce4ec,#f8bbd0);}
.bgS{background:linear-gradient(135deg,#e3f2fd,#bbdefb);}
.bgA{background:linear-gradient(135deg,#f3e5f5,#e1bee7);}
.bgDe{background:linear-gradient(135deg,#fff9c4,#fff176);}
.rc2-b{padding:10px 12px;}
.rc2-n{font-family:'Fraunces',serif;font-size:13px;font-weight:600;}
.rc2-d{font-size:10px;color:var(--lt);margin-top:2px;line-height:1.4;}
.rc2-f{display:flex;justify-content:space-between;align-items:center;margin-top:7px;flex-wrap:wrap;gap:3px;}
.rc2-cal{font-size:11px;font-weight:700;color:var(--acc);}
.rc2-time{font-size:10px;color:var(--lt);}

.sp{padding:24px 28px;}
.sg{display:grid;grid-template-columns:1fr 1fr;gap:15px;}
.ss{background:var(--card);border-radius:12px;border:1.5px solid var(--b);overflow:hidden;}
.ss-hd{padding:11px 15px;background:var(--w);border-bottom:1px solid var(--b);font-family:'Fraunces',serif;font-size:15px;display:flex;justify-content:space-between;align-items:center;}
.ss-cnt{font-family:'Manrope',sans-serif;font-size:10px;color:var(--lt);}
.si{display:flex;align-items:center;gap:10px;padding:8px 15px;border-bottom:1px solid #f0e8dc;cursor:pointer;transition:background .12s;}
.si:last-child{border-bottom:none;}
.si:hover{background:#fef8f2;}
.si.ck{opacity:.38;}
.si.ck .si-n{text-decoration:line-through;}
.chkbox{width:15px;height:15px;border:2px solid var(--b);border-radius:4px;display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:9px;transition:all .15s;}
.chkbox.y{background:var(--sage);border-color:var(--sage);color:white;}
.si-n{font-size:12px;}
.si-q{margin-left:auto;font-size:11px;color:var(--lt);}

.empty-msg{text-align:center;padding:28px;color:#b09070;font-size:13px;}
@keyframes fu{from{opacity:0;transform:translateY(12px);}to{opacity:1;transform:translateY(0);}}
.fu{animation:fu .3s ease forwards;}
`;

export default function App() {
  const [screen, setScreen] = useState("onboard");
  const [region, setRegion] = useState(null);
  const [detected, setDetected] = useState(null);
  const [detecting, setDetecting] = useState(true);
  const [view, setView] = useState("planner");

  const [plan, setPlan] = useState({});
  const [activeSlots, setActiveSlots] = useState(["Breakfast", "Lunch", "Dinner"]);
  const [activeDiet, setActiveDiet] = useState("all");
  const [calorieGoal, setCalorieGoal] = useState(2000);

  const [modal, setModal] = useState(null);
  const [mSearch, setMSearch] = useState("");
  const [mDiet, setMDiet] = useState("all");
  const [mSlot, setMSlot] = useState("All");
  const [mTab, setMTab] = useState("browse");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiSug, setAiSug] = useState(null);

  const [cf, setCf] = useState({ name:"", cal:"", time:"", desc:"", emoji:"🍳", tag:"Breakfast", diets:[] });
  const [customRecipes, setCustomRecipes] = useState([]);
  const [checked, setChecked] = useState({});

  useEffect(() => {
    const t = setTimeout(() => { const d = detectRegion(); setDetected(d); setDetecting(false); }, 1200);
    return () => clearTimeout(t);
  }, []);

  const RECIPES = [...(ALL_RECIPES[region] || ALL_RECIPES.Global), ...customRecipes];
  const meta = REGION_META[region || "Global"];

  const totalCals = Object.values(plan).reduce((s, r) => s + r.cal, 0);
  const totalMeals = Object.values(plan).length;
  const calPct = Math.min((totalCals / (calorieGoal * 7)) * 100, 100);
  const calOver = totalCals > calorieGoal * 7;

  const toggleSlot = s => setActiveSlots(p => p.includes(s) ? (p.length > 1 ? p.filter(x => x !== s) : p) : [...p, s]);

  const openModal = (day, slot) => {
    setMSearch(""); setMDiet("all"); setMSlot(slot); setMTab("browse");
    setAiSug(null); setAiLoading(false);
    setCf({ name:"", cal:"", time:"", desc:"", emoji:"🍳", tag:slot, diets:[] });
    setModal({ day, slot });
  };

  const pickRecipe = r => { setPlan(p => ({...p, [`${modal.day}-${modal.slot}`]:r})); setModal(null); };
  const removeRecipe = (day, slot, e) => { e.stopPropagation(); setPlan(p => { const n={...p}; delete n[`${day}-${slot}`]; return n; }); };

  const filtered = RECIPES.filter(r =>
    (mSlot === "All" || r.tag === mSlot) &&
    (mDiet === "all" || r.diet?.includes(mDiet)) &&
    (r.name.toLowerCase().includes(mSearch.toLowerCase()) || r.desc?.toLowerCase().includes(mSearch.toLowerCase()))
  );

  const getAiSug = async () => {
    if (!modal) return;
    setAiLoading(true); setAiSug(null);
    const prompt = `Suggest ONE creative ${modal.slot.toLowerCase()} meal for ${meta.label} cuisine. Diet: ${mDiet==="all"?"any":mDiet}. Respond ONLY with valid JSON, no markdown: {"name":"","cal":300,"time":"20m","emoji":"🍛","desc":"one sentence","diet":["veg"]}`;
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:200, messages:[{role:"user",content:prompt}] })
      });
      const data = await res.json();
      const text = data.content?.map(c=>c.text||"").join("").trim().replace(/```json|```/g,"").trim();
      const parsed = JSON.parse(text);
      setAiSug({ ...parsed, id:`ai-${Date.now()}`, tag:modal.slot });
    } catch { setAiSug(null); }
    setAiLoading(false);
  };

  const saveCustom = () => {
    if (!cf.name.trim()) return;
    const meal = { ...cf, id:`c-${Date.now()}`, cal:parseInt(cf.cal)||300, diet:cf.diets.length?cf.diets:["all"] };
    setCustomRecipes(p => [...p, meal]);
    pickRecipe(meal);
  };

  // ONBOARD
  if (screen === "onboard") return (
    <>
      <style>{STYLE}</style>
      <div className="ob">
        <div className="ob-rays"/>
        <div className="ob-wrap fu">
          <div className="ob-pill">✦ Smart Meal Planning</div>
          <div className="ob-title">Plan meals that feel<br/>like <em>home</em></div>
          <div className="ob-sub">Adapts to your cuisine, diet, and daily routine.</div>
          {detecting ? (
            <div style={{padding:"24px 0"}}><div className="spin"/><div className="spin-lbl">Detecting your region…</div></div>
          ) : (
            <>
              <div className="rg">
                {Object.entries(REGION_META).map(([k,m]) => (
                  <div key={k} className={`rc${k===detected?" sug":""}`} onClick={()=>{ setRegion(k); setScreen("app"); }}>
                    <div className="rc-flag">{m.flag}</div>
                    <div className="rc-key">{k}</div>
                    <div className="rc-lbl">{m.label} Cuisine</div>
                    {k===detected && <div className="sug-tag">Suggested ✦</div>}
                  </div>
                ))}
              </div>
              <div className="ob-hint">select your cuisine to begin</div>
            </>
          )}
        </div>
      </div>
    </>
  );

  return (
    <>
      <style>{STYLE}</style>
      <div>
        <header className="hdr">
          <div className="logo">
            <div className="logo-ico">🍽</div>
            <div className="logo-txt">Nour<em>ish</em></div>
          </div>
          <nav className="nav-pills">
            {["planner","recipes","shopping"].map(v => (
              <button key={v} className={`np${view===v?" on":""}`} onClick={()=>setView(v)}>
                {v.charAt(0).toUpperCase()+v.slice(1)}
              </button>
            ))}
          </nav>
          <div className="loc-btn" onClick={()=>setScreen("onboard")}>
            <span className="loc-flag">{meta.flag}</span>
            <span className="loc-name">{meta.label}</span>
            <span className="loc-ch">switch</span>
          </div>
        </header>

        {/* ── PLANNER ── */}
        {view==="planner" && (
          <div className="plan fu">
            <div className="plan-top">
              <div>
                <div className="plan-title">This <em>Week</em></div>
                <div className="plan-chips">
                  {DIETS.map(d => (
                    <div key={d.id} className={`chip${d.id==="veg"?" dv":d.id==="vegan"?" dvn":d.id==="nonveg"?" dn":d.id==="keto"?" dk":""}${activeDiet===d.id?" on":""}`}
                      onClick={()=>setActiveDiet(d.id)}>
                      {d.emoji} {d.label}
                    </div>
                  ))}
                </div>
              </div>
              <div className="plan-stats">
                <div className="stat"><div className="stat-v">{totalMeals}</div><div className="stat-l">Meals</div></div>
                <div className="stat"><div className="stat-v">{Math.round(totalCals/7)||0}</div><div className="stat-l">Cal/day</div></div>
                <div className="stat"><div className="stat-v">{totalCals.toLocaleString()}</div><div className="stat-l">Total</div></div>
              </div>
            </div>

            <div className="cal-bar">
              <div className="cg-top">
                <span className="cg-lbl">Weekly Calorie Tracker</span>
                <span className="cg-val">{totalCals.toLocaleString()} / {(calorieGoal*7).toLocaleString()} kcal{calOver ? " ⚠ over goal" : ""}</span>
              </div>
              <div className="cg-track"><div className={`cg-fill${calOver?" over":""}`} style={{width:`${calPct}%`}}/></div>
              <div className="cg-edit">
                <span className="cg-lbl2">Daily goal:</span>
                <input className="cg-inp" type="number" value={calorieGoal} onChange={e=>setCalorieGoal(Math.max(500,parseInt(e.target.value)||2000))}/>
                <span className="cg-lbl2">kcal</span>
              </div>
            </div>

            <div className="slots-bar">
              <span className="slot-lbl">Meal slots:</span>
              {MEAL_SLOTS.map(s => (
                <button key={s} className={`slot-tog${activeSlots.includes(s)?" on":""}`} onClick={()=>toggleSlot(s)}>
                  {tagShort(s)}
                </button>
              ))}
            </div>

            <div className="grid" style={{gridTemplateColumns:`84px repeat(7,1fr)`}}>
              <div className="chd corner"/>
              {DAYS.map(d => <div key={d} className="chd"><div className="chd-d">{d}</div></div>)}
              {activeSlots.map(slot => (
                <>
                  <div key={`l-${slot}`} className="rlbl"><span className="rlbl-t">{tagShort(slot)}</span></div>
                  {DAYS.map(day => {
                    const key = `${day}-${slot}`;
                    const r = plan[key];
                    const dimmed = r && activeDiet !== "all" && !r.diet?.includes(activeDiet);
                    return (
                      <div key={key} className="cell" onClick={()=>!r&&openModal(day,slot)}>
                        {r ? (
                          <div className="mc" style={dimmed?{opacity:.4}:{}}>
                            <div className="mc-bar"/>
                            <button className="rm" onClick={e=>removeRecipe(day,slot,e)}>×</button>
                            <div className="mc-e">{r.emoji}</div>
                            <div className="mc-n">{r.name}</div>
                            <div className="mc-f"><span className="mc-cal">{r.cal}</span><span className="mc-t">{r.time}</span></div>
                          </div>
                        ) : (
                          <button className="add-c">+</button>
                        )}
                      </div>
                    );
                  })}
                </>
              ))}
            </div>
          </div>
        )}

        {/* ── RECIPES ── */}
        {view==="recipes" && (
          <div className="rp fu">
            <div className="pg-hd">
              <div>
                <div className="pg-t"><em>{region}</em> Recipes</div>
                <div className="pg-s">{RECIPES.filter(r=>activeDiet==="all"||r.diet?.includes(activeDiet)).length} recipes{customRecipes.length?` · ${customRecipes.length} custom`:""}</div>
              </div>
              <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                {DIETS.map(d => (
                  <div key={d.id} className={`chip${d.id==="veg"?" dv":d.id==="vegan"?" dvn":d.id==="nonveg"?" dn":d.id==="keto"?" dk":""}${activeDiet===d.id?" on":""}`}
                    onClick={()=>setActiveDiet(d.id)}>{d.emoji} {d.label}</div>
                ))}
              </div>
            </div>
            <div className="rg2">
              {RECIPES.filter(r=>activeDiet==="all"||r.diet?.includes(activeDiet)).map((r, idx) => (
                <>
                  <div key={r.id} className="rc2">
                    <div className={`rc2-t ${tagBg(r.tag)}`}>{r.emoji}</div>
                    <div className="rc2-b">
                      <div className="rc2-n">{r.name}</div>
                      <div className="rc2-d">{r.desc}</div>
                      <div className="rc2-f">
                        <span className="rc2-cal">{r.cal} kcal</span>
                        <span className="rc2-time">⏱ {r.time}</span>
                        <div className="dtagrow">{r.diet?.slice(0,2).map(d=><span key={d} className={`dtag dtag-${d}`}>{d}</span>)}</div>
                      </div>
                    </div>
                  </div>
                  {/* In-feed ad after every 6th recipe */}
                  {(idx + 1) % 6 === 0 && (
                    <div key={`ad-${idx}`} style={{gridColumn: "1 / -1"}}>
                      <RecipeInFeedAd />
                    </div>
                  )}
                </>
              ))}
            </div>
          </div>
        )}

        {/* ── SHOPPING ── */}
        {view==="shopping" && (
          <div className="sp fu">
            <div className="pg-t" style={{marginBottom:5}}><em>Shopping</em> List</div>
            <div className="pg-s" style={{marginBottom:16}}>Everything you need for the week</div>

            {/* Shopping page ad banner */}
            <ShoppingBannerAd />

            <div className="sg">
              {Object.entries(SHOPPING_ITEMS).map(([cat,items]) => (
                <div key={cat} className="ss">
                  <div className="ss-hd">{cat}<span className="ss-cnt">{items.length} items</span></div>
                  <div>
                    {items.map(item => {
                      const id = `${cat}-${item.name}`;
                      return (
                        <div key={id} className={`si${checked[id]?" ck":""}`} onClick={()=>setChecked(c=>({...c,[id]:!c[id]}))}>
                          <div className={`chkbox${checked[id]?" y":""}`}>{checked[id]&&"✓"}</div>
                          <span className="si-n">{item.name}</span>
                          <span className="si-q">{item.qty}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── BOTTOM BANNER AD (sticky, all pages) ── */}
        <BottomBannerAd />

        {/* ── MODAL ── */}
        {modal && (
          <div className="overlay" onClick={()=>setModal(null)}>
            <div className="modal" onClick={e=>e.stopPropagation()}>
              <div className="mhd">
                <div>
                  <div className="m-tit">Add a Meal</div>
                  <div className="m-sub">{modal.day} · {modal.slot} · {meta.flag} {region}</div>
                </div>
                <button className="m-x" onClick={()=>setModal(null)}>×</button>
              </div>

              <div className="m-tabs">
                <button className={`m-tab${mTab==="browse"?" on":""}`} onClick={()=>setMTab("browse")}>Browse {RECIPES.length} Recipes</button>
                <button className={`m-tab${mTab==="custom"?" on":""}`} onClick={()=>setMTab("custom")}>✏ Create Custom Meal</button>
              </div>

              {mTab==="browse" && (<>
                <div className="m-top">
                  <div className="s-row">
                    <input className="s-inp" placeholder="Search by name or description…" value={mSearch} onChange={e=>setMSearch(e.target.value)} autoFocus/>
                    <button className="ai-btn" onClick={getAiSug} disabled={aiLoading}>
                      {aiLoading ? "…" : "✦ AI Suggest"}
                    </button>
                  </div>
                  <div className="filters-row">
                    <span className="flbl">Slot:</span>
                    {["All",...MEAL_SLOTS].map(f => (
                      <button key={f} className={`fc${mSlot===f?" on":""}`} onClick={()=>setMSlot(f)}>{tagShort(f)}</button>
                    ))}
                    <span className="flbl" style={{marginLeft:6}}>Diet:</span>
                    {DIETS.map(d => (
                      <button key={d.id} className={`fc${d.id==="veg"?" fv":d.id==="vegan"?" fvn":d.id==="nonveg"?" fn":d.id==="keto"?" fk":""}${mDiet===d.id?" on":""}`}
                        onClick={()=>setMDiet(d.id)}>{d.emoji} {d.label}</button>
                    ))}
                  </div>
                </div>

                {(aiLoading || aiSug) && (
                  <div className="ai-strip">
                    {aiLoading && (
                      <div className="ai-thinking">
                        <div className="ai-dot"/><div className="ai-dot"/><div className="ai-dot"/>
                        <span>Claude is crafting a suggestion…</span>
                      </div>
                    )}
                    {aiSug && !aiLoading && (
                      <div className="ai-result">
                        <span className="ai-lbl">✦ AI</span>
                        <div className="ai-rc" onClick={()=>pickRecipe(aiSug)}>
                          <span className="ai-rc-e">{aiSug.emoji}</span>
                          <div>
                            <div className="ai-rc-n">{aiSug.name}</div>
                            <div className="ai-rc-s">{aiSug.desc} · {aiSug.cal} cal</div>
                          </div>
                        </div>
                        <button className="ai-add" onClick={()=>pickRecipe(aiSug)}>Add →</button>
                        <button className="ai-refresh" onClick={getAiSug}>↺</button>
                      </div>
                    )}
                  </div>
                )}

                <div className="r-list">
                  {filtered.length===0 && <div className="empty-msg">No recipes match — try adjusting filters or create a custom meal</div>}
                  {filtered.map(r => (
                    <div key={r.id} className="ri" onClick={()=>pickRecipe(r)}>
                      <div className="ri-ico">{r.emoji}</div>
                      <div className="ri-inf">
                        <div className="ri-n">{r.name}</div>
                        <div className="ri-d">{r.desc}</div>
                      </div>
                      <div className="ri-r">
                        <span className="ri-cal">{r.cal} cal</span>
                        <span className="ri-time">{r.time}</span>
                        <div className="dtagrow">{r.diet?.slice(0,2).map(d=><span key={d} className={`dtag dtag-${d}`}>{d}</span>)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </>)}

              {mTab==="custom" && (
                <div className="custom-form">
                  <div className="cf-field full">
                    <label className="cf-lbl">Meal Name *</label>
                    <input className="cf-inp" placeholder="e.g. Mom's Dal, My Protein Shake…" value={cf.name} onChange={e=>setCf(p=>({...p,name:e.target.value}))} autoFocus/>
                  </div>
                  <div className="cf-row">
                    <div className="cf-field">
                      <label className="cf-lbl">Calories (kcal)</label>
                      <input className="cf-inp" type="number" placeholder="e.g. 450" value={cf.cal} onChange={e=>setCf(p=>({...p,cal:e.target.value}))}/>
                    </div>
                    <div className="cf-field">
                      <label className="cf-lbl">Prep Time</label>
                      <input className="cf-inp" placeholder="e.g. 30m" value={cf.time} onChange={e=>setCf(p=>({...p,time:e.target.value}))}/>
                    </div>
                  </div>
                  <div className="cf-field">
                    <label className="cf-lbl">Short Description</label>
                    <input className="cf-inp" placeholder="One line about this meal" value={cf.desc} onChange={e=>setCf(p=>({...p,desc:e.target.value}))}/>
                  </div>
                  <div className="cf-field">
                    <label className="cf-lbl">Meal Slot</label>
                    <select className="cf-sel" value={cf.tag} onChange={e=>setCf(p=>({...p,tag:e.target.value}))}>
                      {MEAL_SLOTS.map(s=><option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="cf-field">
                    <label className="cf-lbl">Choose Emoji</label>
                    <div className="emoji-grid">
                      {EMOJI_OPTIONS.map(em => (
                        <button key={em} className={`emo-btn${cf.emoji===em?" on":""}`} onClick={()=>setCf(p=>({...p,emoji:em}))}>{em}</button>
                      ))}
                    </div>
                  </div>
                  <div className="cf-field">
                    <label className="cf-lbl">Dietary Tags</label>
                    <div className="diet-row">
                      {["veg","vegan","nonveg","keto"].map(d => (
                        <button key={d} className={`diet-chk${cf.diets.includes(d)?" on":""}`}
                          onClick={()=>setCf(p=>({...p,diets:p.diets.includes(d)?p.diets.filter(x=>x!==d):[...p.diets,d]}))}>
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button className="save-btn" onClick={saveCustom} disabled={!cf.name.trim()}>
                    Save & Add to Plan →
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
