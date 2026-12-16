/*
Liam M.
"Cafe Clover"
This project marks a new starting point after my Midterm, I want to tackle a new theme for the second half the semester, that being a resturant management sim game.
This version has all functionally and assets.

**Instructions**
Use mouse to navigate the game, hoveer over differnt objects and check the description text to see what they do.  
*/

let state = "title";
let diameter = 15;
let money = 0;
let price = [];
let itemVal = ["Empty", "Empty Cup", "Coffee", "Matcha Latte", "Hot Chocolate","Lemonade","Vegetable Juice","Batter","Flour", "Sugar", "Salt", "Tomato", "Egg", 
"Milk", "Cheese", "Strawberry", "Blueberry", "Mushroom", "Lemon", "Banana", "Pizza", "Omelete", "Quiche", "Spaghetti", "Sea Salt Ice Cream", "Coffee Cake", "Mushroom Omelete",
"Mushroom Pasta", "Strawberry Cake", "Blueberry Pie", "Berry Tart", "Lemon Cake", "Lemon Pasta", "Banana Pudding", "Banana Bread", "Failed Dish"];
let whatItem = 0;
let drinkType = ["Coffee", "Matcha", "Hot Chocolate", "Lemonade", "Vegetable Juice"];
let whatDType = 0;

let menuSlot = 0;
let slotVal = [itemVal[0], itemVal[0], itemVal[0], itemVal[0], itemVal[0], itemVal[0], itemVal[0], itemVal[0]];
let ingredientCount = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] 

//oven variables
let ovenState = "off"
let ovenText = "Off"
let ovenContents = [0, 0 ,0];
let ovenOutput = 0;
let ovenTimer = 0;

//bowl variables
let bowlState = "off"
let bowlText = ""
let bowlContents = [0, 0 ,0];
let bowlOutput = 0;
let bowlTimer = 0;

let kitchenText = "";
let desText = "";

let plant = [];
let cow;

//shop
let shoptext = "This is a test text. (same as last time)"
let shopType = "choose";
let shopstates = ["Ingredients", "Keys", "Leave Shop", "choose"]
let shopItemI = [];
let key1 = false;
let key2 = false;

//customer variables
let sweet = [itemVal[3], itemVal[4], itemVal[5], itemVal[24], itemVal[25],  itemVal[28],  itemVal[29], itemVal[30], itemVal[31], itemVal[33],  itemVal[34]];
let savory = [itemVal[6],  itemVal[20],  itemVal[21],  itemVal[22],  itemVal[23], itemVal[26], itemVal[27], itemVal[32]];
let salty = [ itemVal[6], itemVal[21], itemVal[23], itemVal[24]];
let bitter = [ itemVal[2],  itemVal[3],  itemVal[25]];
let sour = [ itemVal[5],  itemVal[28],  itemVal[29],  itemVal[30], itemVal[31],  itemVal[32]];
let trash = [ itemVal[1],  itemVal[7],  itemVal[35]];

let customer = [];
customer.length = 100;
let customerNum1 = 0;
let customerNum2 = 1;
let customerNum3 = 2;
let cafeState = "closed";

//timer variables
let openTimerVar = 0;
let clockNum = 0;
let clockText = "Store Closed";
let clockTextHeight = 0.15;
let clockTextSize = 15;

let imgtilte;
let imgcafe;
let imgcustomer = [];
let imgclock;
let imgworld;
let imgshopw;
let imgshop;
let imgshopkeep;
let imgkey = [];
let imgsoldout;
let imgfarm;
let imgbarn;
let imgcow;
let imgchicken;
let imgmilkjug;
let imgcheesemaker;
let imgforest;
let imgforestbackground;
let imgbush = [];
let imglog;
let imgisland;
let imgislandbackground;
let imgtree = [];
let imgkitchen;
let imgoven;
let imgmixingbowl;
let imgtrash;
let imgdrinkmachine;
let imgdrinkbutton;
let imgcupstack;
let imgitem = [];
let imgslot = [0, 0, 0, 0, 0, 0, 0, 0];
let imgdrinkMSet = [];
let imgbook = [];
let imgbookicon;

let bookpg = 0;



async function setup() {
    createCanvas(800, 600);
    rectMode(CENTER);
    textAlign(CENTER);
    imageMode(CENTER);

    imgtilte = await loadImage("assets/Title.png");
    imgcafe = await loadImage("assets/Cafe.png");
    imgcustomer[0] = await loadImage("assets/Customer.png");
    imgcustomer[1] = await loadImage("assets/Customer1.png");
    imgcustomer[2] = await loadImage("assets/Customer2.png");
    imgclock = await loadImage("assets/Clock.png");
    imgworld = await loadImage("assets/World.png");
    imgshopw = await loadImage("assets/ShopW.png");
    imgshop = await loadImage("assets/Shop.png");
    imgshopkeep = await loadImage("assets/Shopkeep.png");
    imgkey[0] = await loadImage("assets/Key0.png");
    imgkey[1] = await loadImage("assets/Key1.png");
    imgsoldout = await loadImage("assets/SoldOut.png");
    imgfarm = await loadImage("assets/Farm.png");
    imgbarn = await loadImage("assets/Barn.png");
    imgcow = await loadImage("assets/Cow.png");
    imgchicken = await loadImage("assets/Chicken.png");
    imgmilkjug = await loadImage("assets/MilkJug.png");
    imgcheesemaker = await loadImage("assets/CheeseMaker.png");
    imgforest = await loadImage("assets/Forest.png");
    imgforestbackground = await loadImage("assets/ForestBackground.png");
    imgbush[0] = await loadImage("assets/Bush1.png");
    imgbush[1] = await loadImage("assets/Bush2.png");
    imglog = await loadImage("assets/Log.png");
    imgtree[0] = await loadImage("assets/Tree1.png");
    imgtree[1] = await loadImage("assets/Tree2.png");
    imgisland = await loadImage("assets/Island.png");
    imgislandbackground = await loadImage("assets/IslandBackground.png")
    imgkitchen = await loadImage("assets/KitchenBackround.png");
    imgoven = await loadImage("assets/Oven.png");
    imgmixingbowl = await loadImage("assets/MixingBowl.png");
    imgtrash = await loadImage("assets/Trash.png");
    imgdrinkmachine = await loadImage("assets/DrinkMFrame.png");
    imgcupstack = await loadImage("assets/CupStack.png");
    imgdrinkbutton = await loadImage("assets/DrinkMButton.png");
    imgdrinkMSet [0] = await loadImage("assets/DrinkM0Coffee.png");
    imgdrinkMSet [1] = await loadImage("assets/DrinkM1Matcha.png");
    imgdrinkMSet [2] = await loadImage("assets/DrinkM2Chocolate.png");
    imgdrinkMSet [3] = await loadImage("assets/DrinkM3Lemonade.png");
    imgdrinkMSet [4] = await loadImage("assets/DrinkM4VegJuice.png");
    imgbookicon = await loadImage("assets/BookIcon.png");

    //item img
    imgitem [0] = await loadImage("assets/Item0.png");
    imgitem [1] = await loadImage("assets/Item1.png");
    imgitem [2] = await loadImage("assets/Item2.png");
    imgitem [3] = await loadImage("assets/Item3.png");
    imgitem [4] = await loadImage("assets/Item4.png");
    imgitem [5] = await loadImage("assets/Item5.png");
    imgitem [6] = await loadImage("assets/Item6.png");
    imgitem [7] = await loadImage("assets/Item7.png");
    imgitem [8] = await loadImage("assets/Item8.png");
    imgitem [9] = await loadImage("assets/Item9.png");
    imgitem [10] = await loadImage("assets/Item10.png");
    imgitem [11] = await loadImage("assets/Item11.png");
    imgitem [12] = await loadImage("assets/Item12.png");
    imgitem [13] = await loadImage("assets/Item13.png");
    imgitem [14] = await loadImage("assets/Item14.png");
    imgitem [15] = await loadImage("assets/Item15.png");
    imgitem [16] = await loadImage("assets/Item16.png");
    imgitem [17] = await loadImage("assets/Item17.png");
    imgitem [18] = await loadImage("assets/Item18.png");
    imgitem [19] = await loadImage("assets/Item19.png");
    imgitem [20] = await loadImage("assets/Item20.png");
    imgitem [21] = await loadImage("assets/Item21.png");
    imgitem [22] = await loadImage("assets/Item22.png");
    imgitem [23] = await loadImage("assets/Item23.png");
    imgitem [24] = await loadImage("assets/Item24.png");
    imgitem [25] = await loadImage("assets/Item25.png");
    imgitem [26] = await loadImage("assets/Item26.png");
    imgitem [27] = await loadImage("assets/Item27.png");
    imgitem [28] = await loadImage("assets/Item28.png");
    imgitem [29] = await loadImage("assets/Item29.png");
    imgitem [30] = await loadImage("assets/Item30.png");
    imgitem [31] = await loadImage("assets/Item31.png");
    imgitem [32] = await loadImage("assets/Item32.png");
    imgitem [33] = await loadImage("assets/Item33.png");
    imgitem [34] = await loadImage("assets/Item34.png");
    imgitem [35] = await loadImage("assets/Item35.png");

    //book img
    imgbook [0] = await loadImage("assets/BookFront.png");
    imgbook [1] = await loadImage("assets/Book1.png");
    imgbook [2] = await loadImage("assets/Book2.png");
    imgbook [3] = await loadImage("assets/Book3.png");
    imgbook [4] = await loadImage("assets/Book4.png");
    imgbook [5] = await loadImage("assets/Book5.png");
    imgbook [6] = await loadImage("assets/Book6.png");
    imgbook [7] = await loadImage("assets/Book7.png");
    imgbook [8] = await loadImage("assets/Book8.png");
    imgbook [9] = await loadImage("assets/BookBack.png");


    //Plants
    plant[0] = new Plant(width * 0.7, height * 0.15)
    plant[1] = new Plant(width * 0.7, height * 0.40)
    plant[2] = new Plant(width * 0.7, height * 0.65)

    priceSet();

}


function draw()
{

    if (state == "title")
    {
        title();
    }
    else if (state == "game")
    {
        game();
    }
    
    else if (state == "kitchen")
    {
        kitchen();
    }
    else if (state == "cabinet")
    {
        cabinet();
    }
    else if (state == "book")
    {
        book();
    }
    else if (state == "world")
    {
        world();
    }
    else if (state == "shop")
    {
        shop();
    }
    else if (state == "farm")
    {
        farm();
    }
    else if (state == "barn")
    {
        barn();
    }
    else if (state == "forest")
    {
        forest();
    }
    else if (state == "island")
    {
        island();
    }
    else if (state == "reset")
    {
        reset();
    }

    openTimer();
}

function title()
{
    background(200);
    image(imgtilte, width/2, height/2);
    strokeWeight(1);
    stroke(200)
    fill(0);
    textSize(16)
    text("Click the mouse or press any button to start.", width/2, height * 0.75);
    //image(imgtitle, width/2, height * 0.40, imgtitle.width * 1.85, imgtitle.height * 1.85)
    //text("This is a update demo of my project. Currenlty most assests are still only placeholders.", width/2, height * 0.52);
    text("Use the mouse to navigate the game and to change inventory slot (or use  number keys, arrow keys, or WASD) .", width/2, height * 0.80);
    //text("Now if you click the clock in the cafe to open it to customers.", width/2, height * 0.60);
    //text("Hover over the customers to see their orders, click the tables with a meal to give them their order.", width/2, height * 0.64);

    
    

    //temptitle
    //textSize(72);
    //text("Café Project", width/2, height * 0.40);

    if(mouseIsPressed)
    {state = "game";}
    else if(keyIsPressed)
    {state = "game";}   
}

function keyPressed()
{
    if(state == "game" || state == "kitchen" || state == "farm" || state == "barn"|| state == "forest"|| state == "island" || state == "cabinet")
    {
    if(key == 1)
    {menuSlot = 1;}
    else if(key == 2)
    {menuSlot = 2;}
    else if(key == 3)
    {menuSlot = 3;}
    else if(key == 4)
    {menuSlot = 4;}
    else if(key == 5)
    {menuSlot = 5;}
    else if(key == 6)
    {menuSlot = 6;}
    else if(key == 7)
    {menuSlot = 7;}
    else if(key == 8)
    {menuSlot = 8;}
    else if(key == 0)
    {menuSlot = 0;}
    

    if(key === 'a' || key === 'A' || key === "ArrowLeft")
    {
       menuSlot--; 
    }
    else if(key === 'd' || key === 'D' || key === "ArrowRight")
    {
        menuSlot++;
    }
}
}

function mousePressed()
{
    if(state == "game")
    {
        if(mouseX > 700 - 70 && mouseX < 700 + 70 && mouseY > 90 - 80 && mouseY < 90 + 80)
        {
            state = "kitchen";
        }

        if(cafeState == "closed")
        {
        if(mouseX > 100 - 70 && mouseX < 100 + 70 && mouseY > 90 - 80 && mouseY < 90 + 80)
        {
            state = "world";
        }
        }

        if(mouseX > width/2 - 50/2 && mouseX < width/2 + 50/2 && mouseY > height * 0.08 - 50/2 && mouseY < height * 0.08 + 50/2)
        {
            if(cafeState == "closed")
            {
                for(let i = 0; i < customer.length; i++)
                {
                    customer [i] = new Customer;

                }
                customerNum1 = 0;
                customerNum2 = 1;
                customerNum3 = 2;
                cafeState = "open"
                clockNum = 120;
                openTimerVar = millis();

            }
            else if(cafeState == "open")
            {
                clockNum = 0
            }
            
        }

        if(cafeState == "open")
        {
            customer[customerNum1].click();
            customer[customerNum2].click();
            customer[customerNum3].click();
        }

    }

    if(state == "shop")
    {
        if(shopType == "Ingredients")
        {
          let shopItemNum = 8; 
          for(let i = 100 ; i <= 665 - 270/2; i += 160)
          {
            if(mouseX > i - 75/2 && mouseX < i + 75/2 && mouseY > height * 0.88 - 75/2 && mouseY < height * 0.88 + 75/2)
            {   
                if(shopItemNum == 8 && money >= 5)
                {
                    money -= 5;
                    ingredientCount[0] ++;
                }
                if(shopItemNum == 9 && money >= 10)
                {
                    money -= 10;
                    ingredientCount[1] ++;
                }
                if(shopItemNum == 10 && money >= 15)
                {
                    money -= 15;
                    ingredientCount[2] ++;
                }
            }

            shopItemNum ++;
            
            }
        }
        if(shopType == "Keys")
        {
            let shopItemNum = 0;

                
          for(let i = 160 ; i <= 665 - 270/2; i += 200)
          {
            if(mouseX > i - 75/2 && mouseX < i + 75/2 && mouseY > height * 0.88 - 75/2 && mouseY < height * 0.88 + 75/2)
            {
                if(shopItemNum == 0 && money >= 200 && key1 == false)
                {
                    money -= 200;
                    key1 = true;
                }
                if(shopItemNum == 1 && money >= 500 && key2 == false)
                {
                    money -= 500;
                    key2 = true;
                }
            
            }

            shopItemNum ++;

            }
        }
    }   

    if(state == "kitchen")
    {
        //ovencode
        if(mouseX > 125 - 230/2 && mouseX < 230 + 105/2 && mouseY > 485 - 140/2 && mouseY < 485 + 140/2)
        {
            if(ovenState == "off")
            {
                if(slotVal[menuSlot - 1] !== itemVal[0])
                {
                    if(ovenContents[0] == 0)
                    {
                    ovenContents[0] = slotVal[menuSlot - 1];
                    slotVal[menuSlot - 1] = itemVal[0];
                    imgslot[menuSlot - 1] = imgitem[0];
                    }
                    else if(ovenContents[1] == 0)
                    {
                    ovenContents[1] = slotVal[menuSlot - 1];
                    slotVal[menuSlot - 1] = itemVal[0];
                    imgslot[menuSlot - 1] = imgitem[0];
                    }
                    else if(ovenContents[2] == 0)
                    {
                    ovenContents[2] = slotVal[menuSlot - 1];
                    slotVal[menuSlot - 1] = itemVal[0];
                    imgslot[menuSlot - 1] = imgitem[0];
                    }
                }
                if(ovenContents[2] !== 0)
                {
                    ovenState = "cooking";
                    ovenText = "Cooking...";
                    ovenTimer = millis();
                    
                    if(ovenContents.includes(itemVal[8]) && ovenContents.includes(itemVal[14]) && ovenContents.includes(itemVal[11]))
                    {ovenOutput = 20;}//Pizza
                    else if(ovenContents.includes(itemVal[12]) && ovenContents.includes(itemVal[14]) && ovenContents.includes(itemVal[10]))
                    {ovenOutput = 21;}//Omalate
                    else if(ovenContents.includes(itemVal[7]) && ovenContents.includes(itemVal[12]) && ovenContents.includes(itemVal[14]))
                    {ovenOutput = 22;}//Quiche
                    else if(ovenContents.includes(itemVal[8]) && ovenContents.includes(itemVal[10]) && ovenContents.includes(itemVal[11]))
                    {ovenOutput = 23;}//Spaghetti
                    else if(ovenContents.includes(itemVal[2]) && ovenContents.includes(itemVal[7]) && ovenContents.includes(itemVal[9]))
                    {ovenOutput = 25;}//Coffee Cake
                    else if(ovenContents.includes(itemVal[12]) && ovenContents.includes(itemVal[14]) && ovenContents.includes(itemVal[17]))
                    {ovenOutput = 26;}//Mushroom Omalate
                    else if(ovenContents.includes(itemVal[8]) && ovenContents.includes(itemVal[10]) && ovenContents.includes(itemVal[17]))
                    {ovenOutput = 27;}//Mushroom Pasta
                    else if(ovenContents.includes(itemVal[7]) && ovenContents.includes(itemVal[15]) && ovenContents.includes(itemVal[9]))
                    {ovenOutput = 28;}//Strawberry Cake
                    else if(ovenContents.includes(itemVal[7]) && ovenContents.includes(itemVal[16]) && ovenContents.includes(itemVal[9]))
                    {ovenOutput = 29;}//Blueberry Pie
                    else if(ovenContents.includes(itemVal[7]) && ovenContents.includes(itemVal[15]) && ovenContents.includes(itemVal[16]))
                    {ovenOutput = 30;}//Berry Tart
                    else if(ovenContents.includes(itemVal[7]) && ovenContents.includes(itemVal[18]) && ovenContents.includes(itemVal[9]))
                    {ovenOutput = 31;}//Lemon Cake
                    else if(ovenContents.includes(itemVal[8]) && ovenContents.includes(itemVal[10]) && ovenContents.includes(itemVal[18]))
                    {ovenOutput = 32;}//Lemon Pasta
                    else if(ovenContents.includes(itemVal[7]) && ovenContents.includes(itemVal[19]) && ovenContents.includes(itemVal[9]))
                    {ovenOutput = 34;}//Banana Bread
                    else
                    {ovenOutput = 35;}//Failed

                    ovenContents[0] = 0;
                    ovenContents[1] = 0;
                    ovenContents[2] = 0;

                }
            }
            if(ovenState == "done")
            {
                if(menuSlot > 0 && slotVal[menuSlot - 1] == itemVal[0])
                {
                    slotVal[menuSlot - 1] = itemVal[ovenOutput];
                    imgslot[menuSlot - 1] = imgitem[ovenOutput];
                    ovenOutput = 0;

                    ovenState = "off";
                    ovenText = "Off";



                }
            }

        }
        
        //mixing bowl
        if(mouseX > 375 - 75/2 && mouseX < 375 + 75/2 && mouseY > 314 - 75/2 && mouseY < 314 + 75/2)
        {
            if(bowlState == "off")
            {
                if(slotVal[menuSlot - 1] !== itemVal[0])
                {
                    if(bowlContents[0] == 0)
                    {
                    bowlContents[0] = slotVal[menuSlot - 1];
                    slotVal[menuSlot - 1] = itemVal[0];
                    imgslot[menuSlot - 1] = imgitem[0];
                    }
                    else if(bowlContents[1] == 0)
                    {
                    bowlContents[1] = slotVal[menuSlot - 1];
                    slotVal[menuSlot - 1] = itemVal[0];
                    imgslot[menuSlot - 1] = imgitem[0];
                    }
                    else if(bowlContents[2] == 0)
                    {
                    bowlContents[2] = slotVal[menuSlot - 1];
                    slotVal[menuSlot - 1] = itemVal[0];
                    imgslot[menuSlot - 1] = imgitem[0];
                    }
                }
                if(bowlContents[2] !== 0)
                {
                    bowlState = "mixing";
                    bowlText = "Mixing...";
                    bowlTimer = millis();
                    
                    if(bowlContents.includes(itemVal[8]) && bowlContents.includes(itemVal[13]) && bowlContents.includes(itemVal[12]))
                    {bowlOutput = 7;}//Batter
                    else if(bowlContents.includes(itemVal[13]) && bowlContents.includes(itemVal[9]) && bowlContents.includes(itemVal[10]))
                    {bowlOutput = 24;}//Sea Salt Ice Cream
                    else if(bowlContents.includes(itemVal[7]) && bowlContents.includes(itemVal[19]) && bowlContents.includes(itemVal[9]))
                    {bowlOutput = 33;}//Banana Pudding
                    else
                    {bowlOutput = 35;}//Failed

                    bowlContents[0] = 0;
                    bowlContents[1] = 0;
                    bowlContents[2] = 0;

                }
            }
            if(bowlState == "done")
            {
                if(menuSlot > 0 && slotVal[menuSlot - 1] == itemVal[0])
                {
                    slotVal[menuSlot - 1] = itemVal[bowlOutput];
                    imgslot[menuSlot - 1] = imgitem[bowlOutput];
                    bowlOutput = 0;

                    bowlState = "off";
                    bowlText = "";
                }
            }

        }

        //cookbook
        if(mouseX > 475 - 75/2 && mouseX < 475 + 75/2 && mouseY > 314 - 75/2 && mouseY < 314 + 75/2)
        {
            state = "book";
        }

        //return button
        if(mouseX > 730 - 125/2 && mouseX < 730 + 125/2 && mouseY > 565 - 60/2 && mouseY < 565 + 60/2)
        {
            state = "game";
        }

        //trash can to remove items
        if(mouseX > 350 - 150/2 && mouseX < 350 + 150/2 && mouseY > 500 - 200/2 && mouseY < 500 + 200/2)
        {
            if(menuSlot > 0 && slotVal[menuSlot - 1] !== itemVal[0])
            {
            slotVal[menuSlot - 1] = itemVal[0];
            imgslot[menuSlot - 1] = imgitem[0];
            }
            
        }

        if(mouseX > 550 - 150/2 && mouseX < 550 + 150/2 && mouseY > 490 - 200/2 && mouseY < 490 + 200/2)
        {
            state = "cabinet";
        }

        //pick up cup
        if(mouseX > 600 - 50/2 && mouseX < 600 + 50/2 && mouseY > 250 - 200/2 && mouseY < 250 + 200/2)
        {1
            if(menuSlot > 0 && slotVal[menuSlot - 1] == itemVal[0])
            {
            slotVal[menuSlot - 1] = itemVal[1];
            imgslot[menuSlot - 1] = imgitem[1];
            }
        }

        //change drink type
        if(mouseX > 700 - 115/2 && mouseX < 700 + 115/2 && mouseY > 215 - 115/2 && mouseY < 215 + 115/2)
        {
            if(whatDType == drinkType.length - 1)
            {whatDType = 0;}
            else
            {whatDType++;}

            print(whatDType)
        }

        //use drink machine
        if(mouseX > 700 - 105/2 && mouseX < 700 + 105/2 && mouseY > 311 - 55/2 && mouseY < 311 + 55/2)
        {
            if(slotVal[menuSlot - 1] == itemVal[1])
            {
                if(whatDType == 0)
                {
                    slotVal[menuSlot - 1] = itemVal[2];
                    imgslot[menuSlot - 1] = imgitem[2];
                }
                else if(whatDType == 1)
                {
                    slotVal[menuSlot - 1] = itemVal[3];
                    imgslot[menuSlot - 1] = imgitem[3]; 
                }
                else if(whatDType == 2)
                {
                    slotVal[menuSlot - 1] = itemVal[4];
                    imgslot[menuSlot - 1] = imgitem[4]; 
                }
                else if(whatDType == 3)
                {
                    slotVal[menuSlot - 1] = itemVal[5];
                    imgslot[menuSlot - 1] = imgitem[5]; 
                }
                else if(whatDType == 4)
                {
                    slotVal[menuSlot - 1] = itemVal[6];
                    imgslot[menuSlot - 1] = imgitem[6]; 
                }
            }

        }
    }

    if(state == "cabinet")
    {

    if(mouseX > width/2 - 125/2 && mouseX < width/2 + 125/2 && mouseY > height * 0.35 - 60/2 && mouseY < height * 0.35 + 60/2)
    {
        state = "kitchen";
    }
    
    let readitem = 8
    let readNum = 0
    for(let i = 100; i < width; i += 120)
    {
    if(mouseX > i - 75/2 && mouseX < i + 75/2 && mouseY > height * 0.50 - 75/2 && mouseY < height * 0.50 + 75/2)
        {
            if(ingredientCount[readNum] !== 0 && menuSlot !== 0  && slotVal[menuSlot - 1] == itemVal[0])
            {
            slotVal[menuSlot - 1] = itemVal[readitem];
            imgslot[menuSlot - 1] = imgitem[readitem];
            ingredientCount[readNum] --;
            }
            else if(slotVal[menuSlot - 1] == itemVal[readitem])
            {
            ingredientCount[readNum] ++;
            slotVal[menuSlot - 1] = itemVal[0];
            imgslot[menuSlot - 1] = imgitem[0];
            }
        }
     readitem ++;
     readNum++;
    }
    
    readitem = 14
    for(let i = 100; i < width; i += 120)
    {
    if(mouseX > i - 75/2 && mouseX < i + 75/2 && mouseY > height * 0.75 - 75/2 && mouseY < height * 0.75 + 75/2)
        {
            if(ingredientCount[readNum] !== 0 && menuSlot !== 0  && slotVal[menuSlot - 1] == itemVal[0])
            {
            slotVal[menuSlot - 1] = itemVal[readitem];
            imgslot[menuSlot - 1] = imgitem[readitem];
            ingredientCount[readNum] --;
            }
            else if(slotVal[menuSlot - 1] == itemVal[readitem])
            {
            ingredientCount[readNum] ++;
            slotVal[menuSlot - 1] = itemVal[0];
            imgslot[menuSlot - 1] = imgitem[0];
            }
        }
     readitem ++;
     readNum++;
    }   
    }

    if(state == "world")
    {
    if(mouseX > width * 0.33 - 200/2 && mouseX < width * 0.33 + 200/2 && mouseY > height * 0.25 - 200 /2 && mouseY < height * 0.25 + 200/2)
    {
        state = "game"
    }

    if(mouseX > width * 0.66 - 200/2 && mouseX < width * 0.66 + 200/2 && mouseY > height * 0.25 - 200 /2 && mouseY < height * 0.25 + 200/2)
    {
       state = "shop"
       shopType = "choose"
    }

    if(key2 == true)
    {
    if(mouseX > width * 0.20 - 200/2 && mouseX < width * 0.20 + 200/2 && mouseY > height * 0.70 - 200 /2 && mouseY < height * 0.70 + 200/2)
    {
       state = "island"
    }
    }

    if(key1 == true)
    {
    if(mouseX > width * 0.50 - 200/2 && mouseX < width * 0.50 + 200/2 && mouseY > height * 0.70 - 200 /2 && mouseY < height * 0.70 + 200/2)
    {
       state = "forest"
    }
    }

    if(mouseX > width * 0.80 - 200/2 && mouseX < width * 0.80 + 200/2 && mouseY > height * 0.70 - 200 /2 && mouseY < height * 0.70 + 200/2)
    {
       state = "farm"
    }

    if(mouseX > 70 - 125/2 && mouseX < 70 + 125/2 && mouseY > 565 - 60/2 && mouseY < 565 + 60/2)
    {
        state = "reset"
    }
    }

    if(state == "book")
    {
    if(mouseX > width/2 - 125/2 && mouseX < width/2 + 125/2 && mouseY > height * 0.94 - 60/2 && mouseY < height * 0.94 + 60/2)
    {
        state = "kitchen" 
    }
    if(mouseX > width * 0.1 - 125/2 && mouseX < width * 0.1 + 125/2 && mouseY > height * 0.94 - 60/2 && mouseY < height * 0.94 + 60/2)
    {
        bookpg --
    }
    if(mouseX > width * 0.9 - 125/2 && mouseX < width * 0.9 + 125/2 && mouseY > height * 0.94 - 60/2 && mouseY < height * 0.94 + 60/2)
    {
        bookpg ++
    }
    }

    if(state == "farm")
    {
        plant[0].click();
        plant[1].click();
        plant[2].click();

        if(mouseX > 730 - 125/2 && mouseX < 730 + 125/2 && mouseY > 65 - 60/2 && mouseY < 65 + 60/2)
        {
            state = "world";
        }
        if(mouseX > 250 - 450/2 && mouseX < 250 + 450/2 && mouseY > 250 - 450/2 && mouseY < 250 + 450/2)
        {
            state = "barn";
            cow = new Cow;
        }
    }

    if(state == "barn")
    {
        if(mouseX > 730 - 125/2 && mouseX < 730 + 125/2 && mouseY > 445 - 60/2 && mouseY < 445 + 60/2)
        {
            state = "farm";
        }

        cow.click()

        //milk grabber
        if(mouseX > 50 - 80/2 && mouseX < 50 + 80/2 && mouseY > 210 - 80/2 && mouseY < 210 + 80/2)
        {
            if(ingredientCount[5] !== 0 && menuSlot !== 0  && slotVal[menuSlot - 1] == itemVal[0])
            {
            slotVal[menuSlot - 1] = itemVal[13];
            imgslot[menuSlot - 1] = imgitem[13];
            ingredientCount[5] --;
            }
            else if(slotVal[menuSlot - 1] == itemVal[13])
            {
            ingredientCount[5] ++;
            slotVal[menuSlot - 1] = itemVal[0];
            imgslot[menuSlot - 1] = imgitem[0];
            }

        }

        //cheese
        if(mouseX > 50 - 80/2 && mouseX < 50 + 80/2 && mouseY > 310 - 80/2 && mouseY < 310 + 80/2)
        {
            if(menuSlot !== 0  && slotVal[menuSlot - 1] == itemVal[13])
            {
                slotVal[menuSlot - 1] = itemVal[0];
                imgslot[menuSlot - 1] = imgitem[0];
                ingredientCount[6] ++;
            }

            
        }

        //eggs
        if(mouseX > 50 - 80/2 && mouseX < 50 + 80/2 && mouseY > 410 - 80/2 && mouseY < 410 + 80/2)
        {
            ingredientCount[4] ++;
        }
    }

    if(state == "forest")
    {
    //exit
    if(mouseX > 730 - 125/2 && mouseX < 730 + 125/2 && mouseY > 65 - 60/2 && mouseY < 65 + 60/2)
    {
        state = "world"
    }

    //strawberry
    if(mouseX > 200 - 100/2 && mouseX < 200 + 100/2 && mouseY > 300 - 100/2 && mouseY < 300 + 100/2)
    {
        ingredientCount[7] ++;
    }

    if(mouseX > 150 - 100/2 && mouseX < 150 + 100/2 && mouseY > 420 - 100/2 && mouseY < 420 + 100/2)
    {
        ingredientCount[7] ++;
    }
;
    if(mouseX > 300 - 100/2 && mouseX < 300 + 100/2 && mouseY > 370 - 100/2 && mouseY < 370 + 100/2)
    {
        ingredientCount[7] ++;
    }

    //blueberry
    if(mouseX > 430 - 100/2 && mouseX < 430 + 100/2 && mouseY > 280 - 100/2 && mouseY < 280 + 100/2)
    {
        ingredientCount[8] ++;
    }

    
    if(mouseX > 550 - 100/2 && mouseX < 550 + 100/2 && mouseY > 400 - 100/2 && mouseY < 400 + 100/2)
    {
        ingredientCount[8] ++;
    }

    //log
    if(mouseX > 600 - 100/2 && mouseX < 600 + 100/2 && mouseY > 225 - 100/2 && mouseY < 225 + 100/2)
    {
        ingredientCount[9] ++;
    }

    }

    if(state == "island")
    {
    if(mouseX > 730 - 125/2 && mouseX < 730 + 125/2 && mouseY > 65 - 60/2 && mouseY < 65 + 60/2)
    {
        state = "world"
    }

    if(mouseX > 150 - 200/2 && mouseX < 150 + 200/2 && mouseY > 320 - 200/2 && mouseY < 320 + 200/2)
    {
        ingredientCount[10] ++;
    }

    if(mouseX > 400 - 200/2 && mouseX < 400 + 200/2 && mouseY > 175 - 200/2 && mouseY < 175 + 200/2)
    {
        ingredientCount[11] ++;
    }


        
    }
    
}

function game() 
{
    background(220);

    
    if(desText !== "")
    {desText = ""}

    //draw floor bottom layer
    for ( let y = 20; y < height + 100; y += 40)
    {
        for ( let x = 0; x < width + 100; x += 120)
            {
                for(let d = 100; d > 0; d -= 15)
                {
                    fill(201, 189, 153);
                    stroke(194, 173, 140);
                    strokeWeight(2)
                    ellipse(x, y, d * 2.5, d);
                }
            }
    }

    
    for(let i = 0; i <= height; i += 80)
    {
        stroke(128, 120, 96);
        strokeWeight(3);
        line(0, i, width, i);
        line(0, i - 40, width, i - 40);

        for(let j = 0; j <= width; j += 200)
        {
            line(j, i, j, i -40);
            line(j - 100, i + 40, j - 100, i);
        }
    }

    //draw tables
    for(let  i = 125; i < width; i += 275)
    {
        fill(166, 157, 131);
        rect(i, height * 0.535, 160, 160);
    }

    //draw selector
    if(mouseX > 125 - 80 && mouseX < 125 + 80 && mouseY > height * 0.535 - 80 && mouseY < height * 0.535 + 80)
    {
      tableSelect(125);
      desText = "Table: When cafe is opened, click with item seclected to serve it to a customer."
    }

    if(mouseX > 400 - 80 && mouseX < 400 + 80 && mouseY > height * 0.535 - 80 && mouseY < height * 0.535 + 80)
    {
      tableSelect(400);
      desText = "Table: When cafe is opened, click with item seclected to serve it to a customer."  
    }

    if(mouseX > 675 - 80 && mouseX < 675 + 80 && mouseY > height * 0.535 - 80 && mouseY < height * 0.535 + 80)
    {
      tableSelect(675);
      desText = "Table: When cafe is opened, click with item seclected to serve it to a customer."   
    }

    //shows customers when store is opened
    if(cafeState == "open")
    {
    customer[customerNum1].display(125);
    customer[customerNum2].display(400);
    customer[customerNum3].display(675);

    }

    
    //draw wall
    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255, 249, 232)
    rect(width/2, 80, 800, 160);

    //draw windows
    for( i= 100; i < width - 200; i += 200)
    {
        //window background
        strokeWeight(0);
        fill(182, 252, 248);
        rect(i, 80, 75 ,75);

        //window frame
        strokeWeight(3);
        line(i + 75/2, 80, i - 75/2, 80);
        line(i, 80 + 75/2, i, 80 - 75/2);
        noFill();
        rect(i, 80, 75 ,75);
    }
    
    //draw door
    fill(166, 157, 131);
    rect(700, 90, 100, 140);
    fill(255, 223, 133);
    circle(660, 95, 12);
    fill(255);
    textSize(16);
    text("Kitchen",700, 60);

    if(mouseX > 700 - 70 && mouseX < 700 + 70 && mouseY > 90 - 80 && mouseY < 90 + 80)
    {
        stroke(65, 250, 219);
        strokeWeight(2);
        noFill();
        rect(700, 90, 110, 150);
        desText = "Click to exit cafe and go to Kitchen."    
    }

    //draw exit door
    stroke(128, 120, 96);
    strokeWeight(3);
    fill(182, 252, 248);
    rect(100, 90, 100, 140);
    fill(255, 223, 133);
    circle(60, 95, 12);
    fill(255);
    textSize(16);
    text("Exit",100, 60);
    if(cafeState == "closed")
    {
    if(mouseX > 100 - 70 && mouseX < 100 + 70 && mouseY > 90 - 80 && mouseY < 90 + 80)
    {
        stroke(65, 250, 219);
        strokeWeight(2);
        noFill();
        rect(100, 90, 110, 150);
        desText = "Click to exit cafe and go to World Map."
    }
    }

    //clock
    image(imgclock, width/2, height * 0.08);
    strokeWeight(1);
    stroke(255);
    fill(0);
    textSize(clockTextSize);
    text(clockText, width/2, height * clockTextHeight);
    if(mouseX > width/2 - 50/2 && mouseX < width/2 + 50/2 && mouseY > height * 0.08 - 50/2 && mouseY < height * 0.08 + 50/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(width /2, height * 0.08, 55, 55)
    desText = "When cafe is closed, click to open for 120 seconds. If it's opened click to close early."
    }

    textSet();
    text(desText, width/2, 460);

    //draw menu
    createMenu(height - 60);

}

function world()
{
    if(desText !== "")
    {desText = ""}

    background(203, 255, 190);
    image(imgworld, width/2, height/2);
    
    //cafe
    image(imgcafe, width * 0.33, height * 0.25);
    if(mouseX > width * 0.33 - 200/2 && mouseX < width * 0.33 + 200/2 && mouseY > height * 0.25 - 200 /2 && mouseY < height * 0.25 + 200/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(width * 0.33, height * 0.25, 200, 200);
    desText = "Cafe"
    }

    //shop
    image(imgshopw, width * 0.66, height * 0.25);
    if(mouseX > width * 0.66 - 200/2 && mouseX < width * 0.66 + 200/2 && mouseY > height * 0.25 - 200 /2 && mouseY < height * 0.25 + 200/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(width * 0.66, height * 0.25, 200, 200);
    desText = "Shop"
    }

    //island
    image(imgisland, width * 0.20, height * 0.70);
    if(mouseX > width * 0.20 - 200/2 && mouseX < width * 0.20 + 200/2 && mouseY > height * 0.70 - 200 /2 && mouseY < height * 0.70 + 200/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(width * 0.20, height * 0.70, 200, 200);
    if(key2 == true)
    {
        desText = "Island"
    }
    else
    {
       desText = "Locked" 
    }

    }
    

    //forest
    image(imgforest, width * 0.50, height * 0.70);
    if(mouseX > width * 0.50 - 200/2 && mouseX < width * 0.50 + 200/2 && mouseY > height * 0.70 - 200 /2 && mouseY < height * 0.70 + 200/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(width * 0.50, height * 0.70, 200, 200);
    if(key1 == true)
    {
        desText = "Forest"
    }
    else
    {
       desText = "Locked" 
    }
    }

    //farm
    image(imgfarm, width * 0.80, height * 0.70);
    if(mouseX > width * 0.80 - 200/2 && mouseX < width * 0.80 + 200/2 && mouseY > height * 0.70 - 200 /2 && mouseY < height * 0.70 + 200/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(width * 0.80, height * 0.70, 200, 200);
    desText = "Farm" 
    }

         //Exit button
    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(70, 565, 125, 60);
    

    textSize(22);
    fill(255, 0, 0);
    text("Reset", 70, 570);
    
    if(mouseX > 70 - 125/2 && mouseX < 70 + 125/2 && mouseY > 565 - 60/2 && mouseY < 565 + 60/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(70, 565, 130, 65);
    desText = "Click to go to the game reset screen."
    }

    textSet();
    textSize(20);
    text(desText, width/2, 550);
}

function shop()
{
    background(255)
    image(imgshop, width/2, height/2);
    image(imgshopkeep, width/2, height/2);
    
    stroke(128, 120, 96);
    strokeWeight(3);
    fill(255);
    rectMode(CENTER);
    rect(width *0.1, height * 0.08, 150, 75);
    shoptextsettings()
    textSize(19)
    text("Money: " + money, width * 0.1, height * 0.09);
    if(shopType == "choose")
    {
        stroke(128, 120, 96);
        strokeWeight(3);
        fill(255);
        rectMode(CENTER);
        rect(665, height * 0.88, 270, height * 0.25);
        //shoptextsettings();
        //text(shoptext, width * 0.832 , height * 0.88, 230, 140);
        //shoptext = "Congratulations, you bought everything I had for sell! Thank you for supporting my shop!"
        statetext = 0;
        for(let i = height * 0.66; i <= height; i += 82)
        {
    
            if(mouseX > 655 - 270/2 && mouseX < 655 + 270/2 && mouseY > i - 60/2 && mouseY < i + 60/2)
            {
                if(mouseIsPressed)
                {
                    
                    shopType = shopstates[statetext];
                }
                fill(220)
            }
            else
            {
                fill(255)
            }
            stroke(128, 120, 96);
            strokeWeight(3);
            rect(665, i, 270, 82);
            shoptextsettings()
            text(shopstates[statetext],665, i)
             statetext ++;
        
        }
    }
    else if(shopType == "Ingredients" || shopType == "Keys")
    {
    
        stroke(128, 120, 96);
        strokeWeight(3);
        fill(255);
        rectMode(CENTER);
        rect(265, height * 0.88, 530, height * 0.25);
        rect(665 , height * 0.88, 270, height * 0.25);

        rect(55, 400 ,100, 100);


        shoptextsettings();
        text(shoptext, width * 0.832 , height * 0.88, 230, 140);

        textSize(72);
        text("↵", 55, 430);
        if(mouseX > 55 - 100/2 && mouseX < 55 + 100/2 && mouseY > 400 - 100/2 && mouseY < 400 + 100/2)
        {
            stroke(65, 250, 219);
            strokeWeight(2);
            noFill();
            rect(55, 400, 105, 105);
            if(mouseIsPressed)
            {
                shopType = "choose";
            }
        }
        

        if(shopType == "Ingredients")
        {
          shoptextsettings();
          let shopItemNum = 8;
          let price = 5;
          shoptext = "Looking for ingredients, huh? We only carry the basics, but it's importent to have a good supply of them. Most recipes need them after all."
          for(let i = 100 ; i <= 665 - 270/2; i += 160)
          {
            image(imgitem[shopItemNum], i, height * 0.88);
            text("Price: " + price, i, height * 0.80);
            text(itemVal[shopItemNum], i, height * 0.97);
            if(mouseX > i - 75/2 && mouseX < i + 75/2 && mouseY > height * 0.88 - 75/2 && mouseY < height * 0.88 + 75/2)
            {
            stroke(65, 250, 219);
            strokeWeight(2);
            noFill();
            rect(i, height * 0.88, 75, 75);

                if(shopItemNum == 8)
                {
                    shoptext = "This is flour, it can be used for a large varity of dishes in your cafe. Having a good stock of it is essential. **(You currently have " + ingredientCount[0] + " in stock.)**"
                }
                if(shopItemNum == 9)
                {
                    shoptext = "This is sugar, it's mostly used in different sweet dishes. You're gonna need this if you want to make any cakes or pies. **(You currently have " + ingredientCount[1] + " in stock.)**"
                }
                if(shopItemNum == 10)
                {
                    shoptext = "This is salt, it's great for any salty dishes and some savory dishes. It's good to keep a good amount of it in stock. **(You currently have " + ingredientCount[2] + " in stock.)**"
                }
            }
            shoptextsettings();
            shopItemNum ++;
            price += 5;
        }
          
        }
        if(shopType == "Keys")
        {
          shoptextsettings();
          let shopItemNum = 0;
          let price = 200;
          let keyname = ["Wooden Key","Sandy Key"];
          shoptext = "I found these odd keys... maybe they'll unlock places where you can find some new ingredients.";
              if(key1 == true)
                {
                    imgkey[0]= imgsoldout;
                    keyname[0]= "Sold Out"
                }
              if(key2 == true)
                {
                    imgkey[1]= imgsoldout;
                    keyname[1]= "Sold Out"
                }
          for(let i = 160 ; i <= 665 - 270/2; i += 200)
          {
            image(imgkey[shopItemNum], i, height * 0.88);
            text("Price: " + price, i, height * 0.80);
            text(keyname[shopItemNum], i, height * 0.97);
            if(mouseX > i - 75/2 && mouseX < i + 75/2 && mouseY > height * 0.88 - 75/2 && mouseY < height * 0.88 + 75/2)
            {
            stroke(65, 250, 219);
            strokeWeight(2);
            noFill();
            rect(i, height * 0.88, 75, 75);
                if(key1 == false)
                {
                if(shopItemNum == 0)
                {
                    shoptext = "This key is made of wood, it kind of reminds me of the forest not far from here. That place was filled with berries and mushrooms.";
                }
                }
                else
                {
                    shoptext = "You already bought this key";
                }
                if(key2 == false)
                {
                if(shopItemNum == 1)
                {
                    shoptext = "For some reason this key is always covered in sand. It makes me think of an island I went on a trip to that had lemon and banana trees.";
                }
                }
                else
                {
                    shoptext = "You already bought this key";
                }   
            }
            shoptextsettings();
            shopItemNum ++;
            price *= 2.5;
            }
        }

        
    }
    else if(shopType == "Leave Shop")
    {
        state = "world"
    }
}

function shoptextsettings()
{
    noStroke();
    fill(90, 76, 64);
    textSize (17);  
}

function farm()
{
    
    background(203, 255, 190);
    if(desText !== "")
    {desText = ""}

    //this is used to run the code in the display section of the Plant class.
    plant[0].display();
    plant[1].display();
    plant[2].display();

    //shows menu
    createMenu(height - 60);


    
    //temp sign for SS7 to show how many tomatoes player has
    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(730, 150, 125, 60);
    textSize(20);
    fill(0);
    text("Tomatoes " + ingredientCount [3], 730, 155);
    

    image(imgbarn, 250, 250);
    if(mouseX > 250 - 450/2 && mouseX < 250 + 450/2 && mouseY > 250 - 450/2 && mouseY < 250 + 450/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(250, 250, 450, 450);
    desText = "Click to go to Barn."
    }

    //Exit button
    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(730, 65, 125, 60);
    textSize(22);
    fill(0);
    text("Return", 730, 70);

    if(mouseX > 730 - 125/2 && mouseX < 730 + 125/2 && mouseY > 65 - 60/2 && mouseY < 65 + 60/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(730, 65, 130, 65);
    desText = "Click to return to World Map."
    }

    textSet();
    text(desText, width/2, 460);
}

function barn()
{
    background(255)

    if(desText !== "")
    {desText = ""}

    //draw floor bottom layer
    for ( let y = 20; y < height + 100; y += 40)
    {
        for ( let x = 0; x < width + 100; x += 120)
            {
                for(let d = 100; d > 0; d -= 15)
                {
                    fill(201, 189, 153);
                    stroke(194, 173, 140);
                    strokeWeight(2)
                    ellipse(x, y, d * 2.5, d);
                }
            }
    }

    
    for(let i = 0; i <= height; i += 80)
    {
        stroke(128, 120, 96);
        strokeWeight(3);
        line(0, i, width, i);
        line(0, i - 40, width, i - 40);

        for(let j = 0; j <= width; j += 200)
        {
            line(j, i, j, i -40);
            line(j - 100, i + 40, j - 100, i);
        }
    }
    
    //draw wall
    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255, 100, 100)
    rect(width/2, 80, 800, 160);

    //draw windows
    for( i= 100; i < width ; i += 200)
    {
        //window background
        strokeWeight(0);
        fill(182, 252, 248);
        rect(i, 80, 75 ,75);

        //window frame
        strokeWeight(3);
        line(i + 75/2, 80, i - 75/2, 80);
        line(i, 80 + 75/2, i, 80 - 75/2);
        noFill();
        rect(i, 80, 75 ,75);
    }

    //shows menu
    createMenu(height - 60);

    image(imgmilkjug, 50, 210);
    if(mouseX > 50 - 80/2 && mouseX < 50 + 80/2 && mouseY > 210 - 80/2 && mouseY < 210 + 80/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(50, 210, 80, 80);
    desText = "Click with an empty inventory slot to pick up Milk."
    }

    image(imgcheesemaker, 50, 310);
    if(mouseX > 50 - 80/2 && mouseX < 50 + 80/2 && mouseY > 310 - 80/2 && mouseY < 310 + 80/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(50, 310, 80, 80);
    desText = "Click with Milk selected to add one Cheese to Stock."
    }

    image(imgchicken, 50, 410);
    if(mouseX > 50 - 80/2 && mouseX < 50 + 80/2 && mouseY > 410 - 80/2 && mouseY < 410 + 80/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(50, 410, 80, 80);
    desText = "Click to add one Egg to Stock."
    }

    //Exit button
    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(730, 445, 125, 60);
    textSize(22);
    fill(0);
    text("Return", 730, 450);

    if(mouseX > 730 - 125/2 && mouseX < 730 + 125/2 && mouseY > 445 - 60/2 && mouseY < 445 + 60/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(730, 445, 130, 65);
    desText = "Click to Return to Farm."
    }

    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(730, 370, 125, 60);
    rect(730, 290, 125, 60);
    rect(730, 210, 125, 60);
    textSize(20);
    fill(0);
    text("Cheese " + ingredientCount [6], 730, 375);
    text("Milk " + ingredientCount [5], 730, 295);
    text("Eggs " + ingredientCount [4], 730, 215);

    cow.display();

    textSet();
    text(desText, width/2, 460);
}

function forest()
{
    if(desText !== "")
    {desText = ""}

    image(imgforestbackground, width/2, height/2);

    createMenu(height - 60);

    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(730, 65, 125, 60);
    textSize(22);
    fill(0);
    text("Return", 730, 70);

    if(mouseX > 730 - 125/2 && mouseX < 730 + 125/2 && mouseY > 65 - 60/2 && mouseY < 65 + 60/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(730, 65, 130, 65);
    desText = "Click to return to World Map."
    }

    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(730, 300, 125, 60);
    rect(730, 370, 125, 60);
    rect(730, 440, 125, 60);
    textSize(20);
    fill(0);
    text("Strawberry " + ingredientCount [7], 730, 305);
    text("Blueberry " + ingredientCount [8], 730, 375);
    text("Mushroom " + ingredientCount [9], 730, 445);


    //strawberry
    image(imgbush[0], 200, 300);
    if(mouseX > 200 - 100/2 && mouseX < 200 + 100/2 && mouseY > 300 - 100/2 && mouseY < 300 + 100/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(200, 300, 100, 100);
    desText = "Click to add one Strawberry to Stock."

    }

    image(imgbush[0], 150, 420);
    if(mouseX > 150 - 100/2 && mouseX < 150 + 100/2 && mouseY > 420 - 100/2 && mouseY < 420 + 100/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(150, 420, 100, 100);
    desText = "Click to add one Strawberry to Stock."
    }

    image(imgbush[0], 300, 370);
    if(mouseX > 300 - 100/2 && mouseX < 300 + 100/2 && mouseY > 370 - 100/2 && mouseY < 370 + 100/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(300, 370, 100, 100);
    desText = "Click to add one Strawberry to Stock."
    }

    //blueberry
    image(imgbush[1], 430, 280);
    if(mouseX > 430 - 100/2 && mouseX < 430 + 100/2 && mouseY > 280 - 100/2 && mouseY < 280 + 100/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(430, 280, 100, 100);
    desText = "Click to add one Blueberry to Stock."
    }

    image(imgbush[1], 550, 400);
    if(mouseX > 550 - 100/2 && mouseX < 550 + 100/2 && mouseY > 400 - 100/2 && mouseY < 400 + 100/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(550, 400, 100, 100);
    desText = "Click to add one Blueberry to Stock."
    }

    //log
    image(imglog, 600, 225);
    if(mouseX > 600 - 100/2 && mouseX < 600 + 100/2 && mouseY > 225 - 100/2 && mouseY < 225 + 100/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(600, 225, 100, 100);
    desText = "Click to add one Mushroom to Stock."
    }

    textSet();
    text(desText, width/2, 460);

}

function island()
{
    if(desText !== "")
    {desText = ""}
    image(imgislandbackground, width/2, height/2);

    createMenu(height - 60);

    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(730, 65, 125, 60);
    textSize(22);
    fill(0);
    text("Return", 730, 70);

    if(mouseX > 730 - 125/2 && mouseX < 730 + 125/2 && mouseY > 65 - 60/2 && mouseY < 65 + 60/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(730, 65, 130, 65);
    desText = "Click to return to World Map."
    }

    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(730, 370, 125, 60);
    rect(730, 440, 125, 60);
    textSize(20);
    fill(0);
    text("Lemon " + ingredientCount [10], 730, 375);
    text("Banana " + ingredientCount [11], 730, 445);

    image(imgtree[1], 150, 320)
    if(mouseX > 150 - 200/2 && mouseX < 150 + 200/2 && mouseY > 320 - 200/2 && mouseY < 320 + 200/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(150, 320, 200, 200);
    desText = "Click to add one Lemon to Stock."
    }

    image(imgtree[0], 400, 175)
    if(mouseX > 400 - 200/2 && mouseX < 400 + 200/2 && mouseY > 175 - 200/2 && mouseY < 175 + 200/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(400, 175, 200, 200);
    desText = "Click to add one Banana to Stock."
    }


    textSet();
    text(desText, width/2, 460);
}

function kitchen()
{
    background(0);
    image(imgkitchen, width/2, height/2);

    //Draw menu
    createMenu(60);

    text(kitchenText, width/2, 140)
    if(kitchenText !== "")
    {kitchenText = ""}

    stroke(128, 120, 96);
    strokeWeight(3);
    fill(255);
    rectMode(CENTER);
    rect(width *0.15, height * 0.38, 150, 75);
    shoptextsettings()
    textSize(19)
    text("Money: " + money, width * 0.15, height * 0.39);

    TimerFun();
    
    //Draw Oven
    image(imgoven, 125, 450);
    textSize(18);
    fill(0,255,0);
    strokeWeight(0);
    text(ovenText, 125, 353 )
    if(mouseX > 125 - 230/2 && mouseX < 230 + 105/2 && mouseY > 485 - 140/2 && mouseY < 485 + 140/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(125, 485, 230, 140);
    kitchenText = "Oven: Click to put an item in the Oven. When 3 are put in click once to cook, and then once more when it is done to take out."
    }

    //Mixing Bowl
    image(imgmixingbowl, 375, 314)
    textSize(18);
    fill(0);
    strokeWeight(0);
    text(bowlText, 375, 270)
    if(mouseX > 375 - 75/2 && mouseX < 375 + 75/2 && mouseY > 314 - 75/2 && mouseY < 314 + 75/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(375, 314, 80, 80);
    kitchenText = "Mixing Bowl: Click to put an item in the bowl. When 3 are put in click once to mix, and then once more when it is done to take out."
    }

    //Cook book
    image(imgbookicon, 475, 315)
    if(mouseX > 475 - 75/2 && mouseX < 475 + 75/2 && mouseY > 314 - 75/2 && mouseY < 314 + 75/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(475, 314, 80, 80);
    kitchenText = "Cook Book: Click to open the Cook Book, the Cook Book shows how to cook different recipes."
    }

    //Exit button
    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(730, 565, 125, 60);
    

    textSize(22);
    fill(0);
    text("Return", 730, 570);
    
    if(mouseX > 730 - 125/2 && mouseX < 730 + 125/2 && mouseY > 565 - 60/2 && mouseY < 565 + 60/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(730, 565, 130, 65);
    kitchenText = "Click to return to Cafe."
    }

    //Trash
    image(imgtrash, 350, 500);
    if(mouseX > 350 - 150/2 && mouseX < 350 + 150/2 && mouseY > 500 - 200/2 && mouseY < 500 + 200/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(350, 500, 150, 200);
    kitchenText = "Trash Can: Click to delete selected item, it can not be recovered."
    }

    //Cabinet
    stroke(0);
    strokeWeight(3);
    fill(225);
    rect(550, 490, 150, 200);
    ellipse(490, 490, 15, 15);
    if(mouseX > 550 - 150/2 && mouseX < 550 + 150/2 && mouseY > 490 - 200/2 && mouseY < 490 + 200/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(550, 490, 160, 210);
    kitchenText = "Cabinet: Click to open Cabinet, the Cabinet shows your stock of items and allows you to add them to your inventory."
    }
    
    //Cup Stack
    image(imgcupstack, 600, 250);
    if(mouseX > 600 - 50/2 && mouseX < 600 + 50/2 && mouseY > 250 - 200/2 && mouseY < 250 + 200/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(600, 250, 60, 205);
    kitchenText = "Cup Stack: Click to pick up Empty Cup."
    }

    //Drink Machine 
    image(imgdrinkmachine, 700, 250);
    image(imgdrinkMSet [whatDType], 700, 250)
    if(mouseX > 700 - 115/2 && mouseX < 700 + 115/2 && mouseY > 215 - 115/2 && mouseY < 215 + 115/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(700, 215, 115, 115);
    kitchenText = "Drink Machine Setting: Click to switch the drink in the machine."
    }
    if(mouseX > 700 - 105/2 && mouseX < 700 + 105/2 && mouseY > 311 - 55/2 && mouseY < 311 + 55/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(700, 311, 105, 55);
    kitchenText = "Drink Machine Dispenser: Click with Empty Cup selected to fill it with the drink the machine is set to."
    }

}

function TimerFun()
{
    if(ovenState == "cooking")
    {
        if(millis() >= ovenTimer + 1500)
        {
            ovenState = "done";
            ovenText = "Done!!!";
        }
    }
    if(bowlState == "mixing")
    {
        if(millis() >= bowlTimer + 500)
        {
            bowlState = "done";
            bowlText = "Done!!!";
        }
    }
}

function cabinet()
{
    if(desText !== "")
    {desText = ""}
    background(200);

    //Draw menu
    createMenu(60);



    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(width/2, height * 0.35, 125, 60);

    textSize(22);
    fill(0);
    text("Return", width/2, height * 0.36);
    
    if(mouseX > width/2 - 125/2 && mouseX < width/2 + 125/2 && mouseY > height * 0.35 - 60/2 && mouseY < height * 0.35 + 60/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(width/2, height * 0.35, 130, 65);
    desText = "Click to return to Kitchen."
    }

    let shownitem = 8
    let shownNum = 0
    for(let i = 100; i < width; i += 120)
    {
    image(imgitem[shownitem], i, height * 0.50);
    textSize(18);
    strokeWeight(0);
    fill(0);  
     text(itemVal[shownitem] + ": " + ingredientCount[shownNum], i, height * 0.60);
     shownitem ++;
     shownNum++;

    if(mouseX > i - 75/2 && mouseX < i + 75/2 && mouseY > height * 0.50 - 75/2 && mouseY < height * 0.50 + 75/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(i, height * 0.50, 75, 75);
    desText = desText = "Click with an empty inventory slot to pick up " + itemVal[shownitem] + "."
    }
    }
    
    shownitem = 14
    for(let i = 100; i < width; i += 120)
    {
     image(imgitem[shownitem], i, height * 0.75);
    textSize(18);
    strokeWeight(0);
    fill(0);  
     text(itemVal[shownitem] + ": " + ingredientCount[shownNum], i, height * 0.85);
     shownitem ++;
     shownNum++;

    if(mouseX > i - 75/2 && mouseX < i + 75/2 && mouseY > height * 0.75 - 75/2 && mouseY < height * 0.75 + 75/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(i, height * 0.75, 75, 75);
    desText = desText = "Click with an empty inventory slot to pick up " + itemVal[shownitem - 1] + "."
    }
    }

    textSet();
    text(desText, width/2, 550);
}

function book()
{
    background(140,115,50);

    if(bookpg > 9)
    {
       bookpg = 9
    }
    else
    if(bookpg < 0)
    {
       bookpg = 0
    }
    image(imgbook[bookpg], width/2, height/2);

    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(width/2, height * 0.94, 125, 60);
    rect(width * 0.1, height * 0.94, 125, 60);
    rect(width * 0.9, height * 0.94, 125, 60);

    textSize(22);
    fill(0);
    text("Return", width/2, height * 0.95);
    text("←", width * 0.1, height * 0.95);
    text("→", width * 0.9, height * 0.95);
    
    if(mouseX > width/2 - 125/2 && mouseX < width/2 + 125/2 && mouseY > height * 0.94 - 60/2 && mouseY < height * 0.94 + 60/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(width/2, height * 0.94, 130, 65);
    }
    if(mouseX > width * 0.1 - 125/2 && mouseX < width * 0.1 + 125/2 && mouseY > height * 0.94 - 60/2 && mouseY < height * 0.94 + 60/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(width * 0.1, height * 0.94, 130, 65);
    }
    if(mouseX > width * 0.9 - 125/2 && mouseX < width * 0.9 + 125/2 && mouseY > height * 0.94 - 60/2 && mouseY < height * 0.94 + 60/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(width * 0.9, height * 0.94, 130, 65);
    }

}

function reset()
{
    background(60);

    textSize(20);
    stroke(0);
    fill(255);
    strokeWeight(1);
    text("Click the reset button to reset all game data.", width/2, height * 0.2);
    text("This data can not be recovered.", width/2, height * 0.25);
    text("If you do no want to reset, click the return button.", width/2, height * 0.3)

    //Exit button
    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(730, 565, 125, 60);
    

    textSize(22);
    fill(0);
    text("Return", 730, 570);
    
    if(mouseX > 730 - 125/2 && mouseX < 730 + 125/2 && mouseY > 565 - 60/2 && mouseY < 565 + 60/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(730, 565, 130, 65);
    if(mouseIsPressed)
    {
        state = "world"
    }
    }

        //Exit button
    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(width/2, height/2, 125, 60);
    

    textSize(22);
    fill(255, 0, 0);
    text("Reset",width/2, height/2 + 5);
    
    if(mouseX > width/2 - 125/2 && mouseX < 730 + 125/2 && mouseY > height/2 - 60/2 && mouseY < height/2 + 60/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(width/2, height/2, 130, 65);
    if(mouseIsPressed)
    {
    state = "title"
    money = 0;
    whatDType = 0;
    menuSlot = 0;
    slotVal = [itemVal[0], itemVal[0], itemVal[0], itemVal[0], itemVal[0], itemVal[0], itemVal[0], itemVal[0]];
    ingredientCount = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    ovenContents = [0, 0 ,0];
    bowlContents = [0, 0 ,0];
    key1 = false;
    key2 = false;
    imgslot = [0, 0, 0, 0, 0, 0, 0, 0];
    bookpg = 0;
    }
    }

}

function tableSelect(x)
{
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(x, height * 0.535, 170, 170);
}

function textSet()
{
        fill(0);
        textSize(14);
        strokeWeight(1);
        stroke(128, 120, 96);
}

function createMenu(y)
{
    if(menuSlot > 8)
    {menuSlot = 0}
    else if(menuSlot < 0)
    {menuSlot = 8}

    let menuNum = 1;
    for(let i = 50; i < width; i += 100)
    {
        if(menuNum == menuSlot)
        {
          stroke(65, 250, 219); 
          fill(235); 
        }
        else
        {
            stroke(128, 120, 96);
            fill(255);
        }
        
        strokeWeight(1);
        rect(i, y, 100, 120);

        fill(0);
        textSize(16);
        stroke(128, 120, 96);
        text(menuNum, i - 40, y - 40);
        menuNum++;

        if(imgslot[menuNum - 2] == 0)
        {
        
        }
        else
        {
            image(imgslot[menuNum - 2], i, y);
        }
        if(slotVal[menuNum - 2] == itemVal[6] || slotVal[menuNum - 2] == itemVal[24] || slotVal[menuNum - 2] == itemVal[26] || slotVal[menuNum - 2] == itemVal[27] || slotVal[menuNum - 2] == itemVal[28] || slotVal[menuNum - 2] == itemVal[33])
        {textSize(11)}
        else
        {textSize(14)}
        text(slotVal[menuNum - 2], i, y + 50);

        if(mouseIsPressed)
        {
            if(mouseX > i - 100/2 && mouseX < i + 100/2 && mouseY > y - 120/2 && mouseY < y + 120/2)
            {
                menuSlot = menuNum - 1;
            }
        }
    }
}

function priceSet()
{
    //sets the price for each item value
    price[itemVal[0]] = 0;
    price[itemVal[1]] = 0;
    price[itemVal[2]] = 8;
    price[itemVal[3]] = 12;
    price[itemVal[4]] = 10;
    price[itemVal[5]] = 8;
    price[itemVal[6]] = 11;
    price[itemVal[7]] = 0;
    price[itemVal[8]] = 0;
    price[itemVal[9]] = 0;
    price[itemVal[10]] = 0;
    price[itemVal[11]] = 0;
    price[itemVal[12]] = 0;
    price[itemVal[13]] = 0;
    price[itemVal[14]] = 0;
    price[itemVal[15]] = 0;
    price[itemVal[16]] = 0;
    price[itemVal[17]] = 0;
    price[itemVal[18]] = 0;
    price[itemVal[19]] = 0;
    price[itemVal[20]] = 30;
    price[itemVal[21]] = 40;
    price[itemVal[22]] = 60;
    price[itemVal[23]] = 50;
    price[itemVal[24]] = 45;
    price[itemVal[25]] = 40;
    price[itemVal[26]] = 65;
    price[itemVal[27]] = 75;
    price[itemVal[28]] = 100;
    price[itemVal[29]] = 100;
    price[itemVal[30]] = 120;
    price[itemVal[31]] = 230;
    price[itemVal[32]] = 200;
    price[itemVal[33]] = 190;
    price[itemVal[34]] = 230;
    price[itemVal[35]] = 0;

}

function openTimer()
{
    //Timer for the cafe open event
    if(cafeState == "open")
    {
        clockText = clockNum;
        clockTextHeight = 0.085;
        clockTextSize = 20;

        if(millis() - openTimerVar > 1000)
        {
           clockNum--;
           openTimerVar = millis();
        }

        if(clockNum <= 0)
        {
            cafeState = "closed";
            clockText = "Store Closed";
            clockTextHeight = 0.15;
            clockTextSize = 15;
        }

    }

}

class Cow
{
    //The cow is named Doorknob
    constructor()
    {
        this.x = int(random(210, 560));
        this.y = int(random(260, 400));
    }

    display()
    {
        image(imgcow, this.x, this.y);
        if(mouseX > this.x - 150/2 && mouseX < this.x + 150/2 && mouseY > this.y - 150/2 && mouseY < this.y + 150/2)
        {
        stroke(65, 250, 219);
        strokeWeight(2);
        noFill();
        rect(this.x, this.y, 150, 150);
        desText = "Click to add one Milk to Stock."
        }

    }

    click()
    {
        if(mouseX > this.x - 150/2 && mouseX < this.x + 150/2 && mouseY > this.y - 150/2 && mouseY < this.y + 150/2)
        {
            ingredientCount[5] += 1;
        }

    }
}

class Plant
{
    //this is used to esablish the variables used in this object.
    constructor(tempX, tempY)
    {
        this.x = tempX;
        this.y = tempY;
        this.stage = 0;
        this.size = 0;
        this.r = 0;
        this.g = 0;
        this.b = 0;

    }

    //this is used to draw the tomato plant's with varying size and colors of tomatoes based on the this.stage variable. 
    display()
    {
    fill(208, 187, 158);
    strokeWeight(3);
    stroke(188,169,143)
    rect(this.x, this.y, 110, 110, 30);
    strokeWeight(3);
    stroke(147, 255, 146);
    line(this.x, this.y - 50, this.x, this.y + 50);
    line(this.x, this.y - 20, this.x -10, this.y - 10);
    line(this.x, this.y + 20, this.x + 10, this.y + 30);

    if(mouseX > this.x - 100/2 && mouseX < this.x + 100/2 && mouseY > this.y - 100/2 && mouseY < this.y + 100/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(this.x, this.y, 120, 120);
    desText = "Click until fully grown to add two Tomatoes to Stock."
    }

    noStroke();
    if (this.stage == 0)
    {
        this.r = 199;
        this.g = 255;
        this.b = 160;
        this.size = 0; 
    }
    if (this.stage  >= 25 && this.stage <= 50) 
    {
        this.r = 199;
        this.g = 255;
        this.b = 160;
        this.size = 6;
    }
    if (this.stage >= 50 && this.stage <= 75)
    {
        this.r = 228;
        this.g = 255;
        this.b = 151;
        this.size = 9;
    }
    if (this.stage >= 75 && this.stage <= 100)
    {
        this.r = 255;
        this.g = 193;
        this.b = 141;
        this.size = 12;

    }
        if (this.stage == 100)
    {
        this.r = 255;
        this.g = 114;
        this.b = 104;
        this.size = 15;
    }
    if (this.stage > 100)
    {
        this.stage = 100;

    }
    fill(this.r, this.g, this.b);
    ellipse(this.x - 10, this.y  - 10, this.size, this.size);
    ellipse(this.x  + 10, this.y  + 30, this.size, this.size);
    }
    
    // This is used to change the growth of tomatoes based on mouseclicks and increase the tomato ingredient (ingredientCount[0]) if the this. stage variable is 100.
    click()
    {  
        if(mouseX > this.x - 100/2 && mouseX < this.x + 100/2 && mouseY > this.y - 100/2 && mouseY < this.y + 100/2)
        {
            if(this.stage == 100)
            {
                    
               this.stage = 0;
               ingredientCount[3] += 2;
            }
            else
            {
               this.stage +=15;
            }
        }
    }
}

class Customer
{
    constructor()
    {
        //sets y location
        this.y = height * 0.65;

        //randomizes way the customer looks 
        this.skin = int(random (0,3));
        if(this.skin == 3)
        {
          this.skin = 2;
        }
        this.state = "ordering"
        this.correctVal;
        this.given;
        this.itemGiven;
        this.eatingTimer;
        this.doneTimer;
        
        //randomizes customer's order
        this.mealTypeVal = int(random(1, 100));
        if(this.mealTypeVal > 0 && this.mealTypeVal <= 5)
        {
            this.mealType = "bitter";
        }
        else if(this.mealTypeVal >= 6 && this.mealTypeVal <= 15)
        {
            this.mealType = "salty";
        }
        else if(this.mealTypeVal >= 16 && this.mealTypeVal <= 30)
        {
            this.mealType = "sour";
        }
        else if(this.mealTypeVal >= 31 && this.mealTypeVal <= 65)
        {
            this.mealType = "savory";
        }
        else if(this.mealTypeVal >= 66 && this.mealTypeVal <= 100)
        {
            this.mealType = "sweet";
        }

    }

    display(positon)
    {
        this.location = positon;

        //puts food down after giving it to customer
        if(this.state == "eating")
        {
            image(this.given, positon, this.y - 80, this.given.width * 0.75, this.given.height * 0.75);
        }

        //shows the customer if the are ordering or eating but hides them if they aren't
        if(this.state !== "done")
        {
        image(imgcustomer[this.skin], positon, this.y);
        
        if(mouseX > positon - 50/2 && mouseX < positon + 50/2 && mouseY > this.y - 100/2 && mouseY < this.y + 100/2)
        {
        stroke(255);
        strokeWeight(2);
        noFill();
        rect(positon, this.y, 50, 100);
            
            //allows player to see what is being ordered with a thought bubble
            if(this.state == "ordering")
            {
            stroke(0);
            fill(255);
            ellipse(positon - 55, this.y - 50, 25, 25);
            ellipse(positon - 40, this.y - 30, 10, 10);
            ellipse(positon, this.y - 120, 200, 110);

            strokeWeight(0);
            fill(0);
            textSize(19);
            text("I'd like to order something " + this.mealType + ".", positon, this.y - 90, 200, 110);
            }

            desText = "Hovering over customer shows their order, click Table to serve."
        }
        }

        if(this.state == "eating")
        {
            //shows player if they got the order correct
            if(this.correctVal == "correct")
            {
                strokeWeight(0);
                fill(0);
                textSize(19);
                text("Correct!", positon, this.y - 120);
            }
            else if(this.correctVal == "incorrect")
            {
                strokeWeight(0);
                fill(0);
                textSize(19);
                text("Incorrect!", positon, this.y - 120);
            }
            else if(this.correctVal == "trash")
            {
                strokeWeight(0);
                fill(0);
                textSize(19);
                text("This is trash?!", positon, this.y - 120);
            }
            //adds a buffer to make it look like the customer is eating
            if(millis() - this.eatingTimer > 1500)
            {
                this.doneTimer = millis();
                this.state = "done";
            }
            
                    
                
        }
        if(this.state == "done")
        {
            //changes to a different customer object, differs based on what table they are to to prevent repeats
            if(millis() - this.doneTimer > 500)
            {
                if(this.location == 125)
                {  
                    customerNum1 +=3
                }
                if(this.location == 400)
                {  
                    customerNum2 +=3
                }
                if(this.location == 675)
                {  
                    customerNum3 +=3
                }
            }

        }

    }

    click()
    {
        if(mouseX > this.location - 80 && mouseX < this.location + 80 && mouseY > height * 0.535 - 80 && mouseY < height * 0.535 + 80)
        {
            //records item given and determines if it meets the order requirements
            if(this.state == "ordering")
            {
                this.given = imgslot[menuSlot - 1];
                this.itemGiven = slotVal[menuSlot - 1]

                if(slotVal[menuSlot - 1] !== itemVal[0] && menuSlot !== 0)
                {
                if(this.mealType == "bitter")
                {
                    if(bitter.includes(slotVal[menuSlot - 1]))
                    {
                        this.correctVal = "correct";
                    }
                    else if(trash.includes(slotVal[menuSlot - 1]))
                    {
                        this.correctVal = "trash";
                    }
                    else
                    {
                        this.correctVal = "incorrect";
                    }
                }
                if(this.mealType == "salty")
                {
                    if(salty.includes(slotVal[menuSlot - 1]))
                    {
                        this.correctVal = "correct";
                    }
                    else if(trash.includes(slotVal[menuSlot - 1]))
                    {
                        this.correctVal = "trash";
                    }
                    else
                    {
                        this.correctVal = "incorrect";
                    }
                }
                if(this.mealType == "sour")
                {
                    if(sour.includes(slotVal[menuSlot - 1]))
                    {
                        this.correctVal = "correct";
                    }
                    else if(trash.includes(slotVal[menuSlot - 1]))
                    {
                        this.correctVal = "trash";
                    }
                    else
                    {
                        this.correctVal = "incorrect";
                    }
                }
                if(this.mealType == "savory")
                {
                    if(savory.includes(slotVal[menuSlot - 1]))
                    {
                        this.correctVal = "correct";
                    }
                    else if(trash.includes(slotVal[menuSlot - 1]))
                    {
                        this.correctVal = "trash";
                    }
                    else
                    {
                        this.correctVal = "incorrect";
                    }
                }
                if(this.mealType == "sweet")
                {
                    if(sweet.includes(slotVal[menuSlot - 1]))
                    {
                        this.correctVal = "correct";
                    }
                    else if(trash.includes(slotVal[menuSlot - 1]))
                    {
                        this.correctVal = "trash";
                    }
                    else
                    {
                        this.correctVal = "incorrect";
                    }
                }

                //gives diffent amounts money based on weather the order was correct or not.
                if(this.correctVal == "correct")
                {
                    money += price[this.itemGiven];
                }
                else if(this.correctVal == "incorrect")
                {
                    money += int(price[this.itemGiven] * 0.25);
                }
                else if(this.correctVal == "trash")
                {
                    money += 0;
                }
                this.eatingTimer = millis();
                this.state = "eating";
                slotVal[menuSlot - 1] = itemVal[0];
                imgslot[menuSlot - 1] = imgitem[0];
                }
            }
   
        }
    }
}