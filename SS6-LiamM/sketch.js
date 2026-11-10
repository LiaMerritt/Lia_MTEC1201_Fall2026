/*
Liam M.
"Cafe Project" (name subject to change)
This project marks a new starting point after my Midterm, I want to tackle a new theme for the second half the semester, that being a resturant management sim game.
At the moment no gameplay elements have been created, only the basic concect and primitive art for the "game" state.

**Instructions**
No instructions as of now.
*/

let state = "kitchen";
let diameter = 15;
let itemVal = ["Empty", "Empty Cup", "Coffee", "Matcha Latte", "Hot Chocolate"];
let whatItem = 0;
let drinkType = ["Coffee", "Matcha", "Hot Chocolate"];
let whatDType = 0;

let menuSlot = 0;
let slotVal = [itemVal[0], itemVal[0], itemVal[0], itemVal[0], itemVal[0], itemVal[0], itemVal[0], itemVal[0]];

let imgkitchen;
let imgoven;
let imgtrash;
let imgdrinkmachine;
let imgdrinkbutton;
let imgcupstack;
let imgitem = [];
let imgslot = [0, 0, 0, 0, 0, 0, 0, 0];
let imgdrinkMSet = [];

async function setup() {
    createCanvas(800, 600);
    rectMode(CENTER);
    textAlign(CENTER);
    imageMode(CENTER);

    imgkitchen = await loadImage("assets/KitchenBackround.png");
    imgoven = await loadImage("assets/Oven.png");
    imgtrash = await loadImage("assets/Trash.png");
    imgdrinkmachine = await loadImage("assets/DrinkMFrame.png");
    imgcupstack = await loadImage("assets/CupStack.png");
    imgdrinkbutton = await loadImage("assets/DrinkMButton.png");
    imgdrinkMSet [0] = await loadImage("assets/DrinkM0Coffee.png");
    imgdrinkMSet [1] = await loadImage("assets/DrinkM1Matcha.png");
    imgdrinkMSet [2] = await loadImage("assets/DrinkM2Chocolate.png");

    //item img
    imgitem [0] = await loadImage("assets/Item0.png");
    imgitem [1] = await loadImage("assets/Item1.png");
    imgitem [2] = await loadImage("assets/Item2.png");
    imgitem [3] = await loadImage("assets/Item3.png");
    imgitem [4] = await loadImage("assets/Item4.png");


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
    }else if (state == "kitchen")
    {
        kitchen();
    }
}

function title()
{
    background(67);
    strokeWeight(1);
    stroke(200)
    fill(77, 66, 63);
    textSize(16)
    text("Click the mouse or press any button to start.", width/2, height * 0.75);
    //image(imgtitle, width/2, height * 0.40, imgtitle.width * 1.85, imgtitle.height * 1.85)

    //temptitle
    textSize(72);
    text("Café Project", width/2, height * 0.40);


    if(mouseIsPressed)
    {state = "game";}
    else if(keyIsPressed)
    {state = "game";}   
}

function keyPressed()
{
    if(state == "game" || state == "kitchen")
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

    }

    if(state == "kitchen")
    {
        //return button
        if(mouseX > 730 - 125/2 && mouseX < 730 + 125/2 && mouseY > 565 - 60/2 && mouseY < 565 + 60/2)
        {
            state = "game";
        }

        //trash can to remove items
        if(mouseX > 500 - 150/2 && mouseX < 500 + 150/2 && mouseY > 500 - 200/2 && mouseY < 500 + 200/2)
        {
            if(menuSlot > 0 && slotVal[menuSlot - 1] !== itemVal[0])
            {
            slotVal[menuSlot - 1] = itemVal[0];
            imgslot[menuSlot - 1] = imgitem[0];
            }
            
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
            }

        }
    }
}

function game() 
{
    background(220);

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
    }

    if(mouseX > 400 - 80 && mouseX < 400 + 80 && mouseY > height * 0.535 - 80 && mouseY < height * 0.535 + 80)
    {
      tableSelect(400);  
    }

    if(mouseX > 675 - 80 && mouseX < 675 + 80 && mouseY > height * 0.535 - 80 && mouseY < height * 0.535 + 80)
    {
      tableSelect(675);   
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
    }
    
    //draw menu
    createMenu(height - 60);

}

function kitchen()
{
    background(0);
    image(imgkitchen, width/2, height/2);
    image(imgoven, 125, 450);

    //Draw menu
    createMenu(60);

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
    }

    //Trash
    image(imgtrash, 500, 500);
    if(mouseX > 500 - 150/2 && mouseX < 500 + 150/2 && mouseY > 500 - 200/2 && mouseY < 500 + 200/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(500, 500, 150, 200);
    }
    
    //Cup Stack
    image(imgcupstack, 600, 250);
    if(mouseX > 600 - 50/2 && mouseX < 600 + 50/2 && mouseY > 250 - 200/2 && mouseY < 250 + 200/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(600, 250, 60, 205);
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
    }
    if(mouseX > 700 - 105/2 && mouseX < 700 + 105/2 && mouseY > 311 - 55/2 && mouseY < 311 + 55/2)
    {
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(700, 311, 105, 55);
    }



}

function tableSelect(x)
{
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(x, height * 0.535, 170, 170);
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
          fill(245); 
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
        textSize(15);
        text(slotVal[menuNum - 2], i, y + 50);
    }
}
