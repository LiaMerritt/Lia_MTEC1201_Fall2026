/*
Liam M.
"Cafe Project" (name subject to change)
This project marks a new starting point after my Midterm, I want to tackle a new theme for the second half the semester, that being a resturant management sim game.
At the moment no gameplay elements have been created, only the basic concect and primitive art for the "game" state.

**Instructions**
No instructions as of now.
*/

let state = "title";
let diameter = 15;

function setup() {
    createCanvas(800, 600);
    rectMode(CENTER);
    textAlign(CENTER);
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
    {state = "game"}
    else if(keyIsPressed)
    {state = "game"}   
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
    stroke(128, 120, 96);
    strokeWeight(1);
    fill(255);
    rect(width/2, height - 60, 800, 120);

}

function tableSelect(x)
{
    stroke(65, 250, 219);
    strokeWeight(2);
    noFill();
    rect(x, height * 0.535, 170, 170);
}
