// VARIABLES
var warrior, warAni, warSw, warKick;
var bgImg,startBg, ost;

var slashAni, slash, swSound, dgSound, kickSlash ;
var kickSl, kickSo;

var dragon1,fireDragon, bfire, bball,ffire,fire, fireSd ;
var wall1, wall2, wall3, wall4, edge;

var smwin,slos,mlos;
var count = 0;

var score = 0;
var score_ = 0;

var gameState = 1;

function preload(){
    bgImg = loadImage ("fighting_stage.jpg");
    ost = loadSound("BGM.mp3"); 
    startBg= loadImage("start3.PNG");
  
  
  //warrior's animation and sound
  
    warAni = loadAnimation("man0.png", "man1.png", "man2.png","man3.png");

    warSw = loadAnimation("sw0.png","sw1.png", "sw2.png", "sw3.png", "sw4.png", 
    "sw5.png", "sw6.png","sw7.png", "sw8.png", "sw9.png", "sw10.png", "sw11.png", 
    "sw12.png","sw13.png", "sw14.png", "sw15.png", "sw16.png" );

    //sword sound 
    swSound = loadSound("sw-slash.mp3");

    warKick = loadAnimation("sw2.0.png", "sw2.1.png", "sw2.2.png", "sw2.3.png", "sw2.4.png", "sw2.5.png", "sw2.6.png",
    "sw2.7.png", "sw2.8.png", "sw2.9.png", "sw2.10.png", "sw2.11.png", "sw2.12.png", "sw2.13.png", "sw2.14.png", "sw2.15.png",
    "sw2.16.png", "sw2.17.png");
    
    kickSl = loadImage("kickbash.png");
    kickSo = loadSound("kick.mp3");


    //dragon's animation and sound

    fireDragon = loadAnimation("fd0_adobespark.png", "fd1_adobespark.png", "fd2_adobespark.png", "fd3_adobespark.png",
        "fd4_adobespark.png", "fd5_adobespark.png", "fd6_adobespark.png", "fd7_adobespark.png", "fd8_adobespark.png", 
        "fd9_adobespark.png", "fd10_adobespark.png", "fd11_adobespark.png", "fd12_adobespark.png","fd13_adobespark.png",
        "fd14_adobespark.png", "fd15_adobespark.png", "fd16_adobespark.png", "fd17_adobespark.png", 
        "fd18_adobespark.png", "fd19_adobespark.png", "fd20_adobespark.png", "fd21_adobespark.png", "fd22_adobespark.png",
        "fd23_adobespark.png", "fd24_adobespark.png", "fd25_adobespark.png", "fd26_adobespark.png", "fd27_adobespark.png", 
        "fd28_adobespark.png", "fd29_adobespark.png", "fd30_adobespark.png", "fd31_adobespark.png", "fd32_adobespark.png",
        "fd33_adobespark.png", "fd34_adobespark.png", "fd35_adobespark.png", "fd36_adobespark.png", "fd37_adobespark.png",
        "fd38_adobespark.png","fd39_adobespark.png");
    
    //dragon attack sound 

    dgSound = loadSound("dgsound.wav");
  
  
    // fire animation
    bfire = loadAnimation("bb28 (15).png", "bb28 (14).png", "bb28 (13).png", "bb28 (12).png", "bb28 (11).png", "bb28 (10).png","bb28 (9).png", "bb28 (8).png", "bb28 (7).png", "bb28 (6).png", "bb28 (5).png", "bb28 (4).png", "bb28 (3).png",
     "bb28 (2).png", "bb28 (1).png");
    
    ffire = loadImage("fire-removebg-preview.png");
    fireSd = loadSound("fireSo.wav");
  
    // sword slash
    slashAni = loadAnimation("slash-0-removebg-preview.png","slash-1-removebg-preview.png","slash-2-removebg-preview.png","slash-3-removebg-preview.png","slash-4-removebg-preview.png","slash-5-removebg-preview.png","slash-6-removebg-preview.png","slash-7-removebg-preview.png","slash-8-removebg-preview.png");

  
  
    // winning and losing
    smwin = loadImage("dgwin.PNG");
    slos = loadImage("sidgwin.PNG")
    
    mlos = loadImage("dg.PNG")
   
}

function setup() {
    createCanvas(1200, 700);
    //invisible
    //ground
    invisibleGround = createSprite(600 , 470, 1200, 20);
    invisibleGround.visible = false;
 
    //wall
    wall1 = createSprite(300, 300 , 10, 800);
    wall1.visible = false;
    wall2 = createSprite(850,  300 , 10, 800);
    wall2.visible = false;
    //edges
    edges = createEdgeSprites();

    
    //warrior
    warrior = createSprite(700, 450, 20, 50);
    warrior.addAnimation("standing", warAni);
    warrior.addAnimation("fighting", warSw);
    warrior.addAnimation("kicking", warKick);
    warrior.scale = 0.3;
  
 
    warrior.setCollider("rectangle",0,0,warrior.width,warrior.height);
    // warrior.debug = true

    //dragon1
    dragon1 = createSprite(400, 200, 40,40)
    dragon1.addAnimation("flying", fireDragon);
    dragon1.scale=0.6;
  
  
  
}

function draw() {
  
  //gameStates
  
  if (gameState ==1){
    startMenu();
     
  
  }
  if (gameState == 2){
     instructions();
  }
 
  
  if (gameState == 3){
     background(bgImg);
     multiPlayer();
  }
  
  if (gameState == 4){
    background(bgImg);
    singlePlayer();
  }
  
  if (gameState ==5){
    warWin();
  }
  
  if(gameState ==6){
    multiWarLos();
  }
  
  if(gameState ==7){
     dgWin();
  }
  
  
  
  
  
  //KEY CONTROLS
  
  if(keyDown("1")) {
  
    //single player
    gameState = 4;
    dragon1.x = 400;
    dragon1.y = 200;

    warrior.x = 700;
    warrior.y = 450;
  } 

  if (keyDown("2")){
    
    //multi player
    gameState = 3;

    dragon1.x = 400;
    dragon1.y = 200;

    warrior.x = 700;
    warrior.y = 450;
  }
  
  
  if (keyDown("space")){
    
    //instructions
    gameState =2;
  }

  if (keyDown("r")){

    //RESTART
    gameState = 1;
    score = 0;
    score_ = 0;

    dragon1.x = 400;
    dragon1.y = 200;

    warrior.x = 700;
    warrior.y = 450;

  }
  
  
}


//FUNCTION OF START MENU

function startMenu(){
  background(startBg);
  
    // other fonts
    fill("white");
    textFont("Comic Sans")
    textSize(25);
    text('designed and coded by -', 500, 280);
    
    textSize(45);
    textFont("vivaldi")
    text('Sanjoli Kujur', 650,320);
    
    fill("yellow")
    textFont("New Times Romans")
    textSize(70);
    text('Press "SPACE" to start.',300, 450);
    
  
  
  
  

} 


//FUNCTION OF INSTRUCTIONS

function instructions(){

    //single player instructions
    background("black");
    fill("pink");
    textFont("Lucida Handwriting")
    textSize(60);
    text('INSTRUCTIONS',350,80);

   
    fill("lightBlue");
    textSize(40);
    textFont("Comic Sans")
    text('For SINGLE PLAYER', 300, 150);
    
    
    fill("red");
    textSize(20);
    text('You are WARRIOR',250,180);
    
    fill("orange");
    textSize(25);
    text('press "l" for sword movement;  press "k" for kick; ', 250, 210);
    
    text('press "up arrow" to jump.', 250, 240);
    text('press"left  & right" arrows for moving right and left', 250, 270);
    
    // two player instructions
    fill("lightBlue");
    textSize(40);
    text('For TWO PLAYERS', 300, 330);
    
    fill("red");
    textSize(20);
    text('Player 1 - WARRIOR',250, 360)
    
    
    fill("orange");
    textSize(25);
    text('press "l" for sword movement;  press "k" for kick; ', 250,390);
    text('press "up arrow" to jump.', 250, 420);
    text('press"left  & right" arrows for moving right and left', 250, 450);
    
    fill("red");
    textSize(20);
    text('Player 2 - DRAGON',250,490);
        
    fill("orange");
    textSize(25);
    text('press "w" for up;    press "s" for down; ', 250, 520);
    
    text('press"a"  & "d" arrows for moving right and left.', 250, 550);

    text('press"e" for fire launch;  press"f" for electrodes.', 250, 580);

    
    
    //   CHOICE....
    
    fill("#F9B7FF");
    textFont("New Times Romans");
    textSize(38);
    text('for SINGLE PLAYER press " 1 "      OR       for TWO PLAYERS press " 2 "', 50, 630);
  
    fill("#69FF33");
    textSize(35);
    text('NOTE -',995, 310);
    
    textSize(20);
    text('The player which will', 950, 335);
    text('score 100 points first', 955, 360);
    text('will win. ', 1000, 385);
   
}









//MUTIPLAYER CONTROL
  function multiPlayer(){
    
    //score board 
    fill("yellow");
    textSize(25);
    text("DRAGON : " + score_,  50, 50);
    fill("cyan")
    text("WARRIOR : " + score, 1000, 50 );
    
   
    
    
  
   //add gravity
    warrior.velocityY += 0.5;

    //dragon
    if(keyDown("A")){
        dragon1.velocityX= -2;
    }

    if(keyDown("D")){
        dragon1.velocityX = 2;
    }

    if(keyDown("W")){
        dragon1.velocityY = -2;
    }

    if(keyDown("S")){
        dragon1.velocityY = 2;
    }



    //blue fire ball
   if(keyDown("F")){
        bball = createSprite(dragon1.x +60, dragon1.y +20, 20,20);
        bball.addAnimation("launching", bfire);
        bball.scale = 0.15;

        bball.velocityX = 10;
        bball.velocityY = 10;
        bball.lifetime = 200;

        dgSound.play();

    }
  
    //fire lauching
   if(keyDown("E")){
        fire = createSprite(dragon1.x +160, dragon1.y-10, 50,20);
        fire.addImage("launching", ffire);
        fire.scale= 0.3;
        fire.lifetime = 200;

        fire.velocityX = 60;
        

        fireSd.play();

    }


   //warrior 
    if(keyDown("up")){

        warrior.velocityY = -10;
    }

    if(keyDown("right")){
        warrior.x = warrior.x + 2;
    }

    if(keyDown("left")){
        warrior.x = warrior.x -2;
    }


    //different warrior animation
 
   if(keyDown("K")){
        warrior.changeAnimation("kicking", warKick);
        kickSlash = createSprite(warrior.x, warrior.y, 30,30);
        kickSlash.addAnimation("kickSlash", kickSl);
        kickSlash.scale= 0.2;
        kickSlash.velocityX = -30;
        kickSo.play();
   }

   else{
        warrior.changeAnimation("standing", warAni);
     }
   

   if(keyDown("L")){
        warrior.changeAnimation("fighting", warSw);
        slash = createSprite(warrior.x, warrior.y, 30,30);
        slash.addAnimation("slash", slashAni);
        slash.scale = 0.2;
        slash.velocityX = -20;
        slash.velocityY = -20;
        swSound.play();

   }
  



    //bounceOff the walls and ground
    
    dragon1.collide(invisibleGround);
    dragon1.bounceOff(wall1);
    dragon1.bounceOff(wall2);
    dragon1.collide(edges);
    dragon1.bounceOff(warrior);
        
    warrior.collide(invisibleGround);
    warrior.collide(wall1);
    warrior.collide(wall2);
    warrior.collide(edges);
    
    
    
    

      //isTouching function
    
     if (dragon1.isTouching(slash)){
         score += 1;
     }
    
    
     if (dragon1.isTouching(slash)){
        score += 1;
     }
    
     if(warrior.isTouching(fire)){
        score_ += 1;
     }
    
     if(warrior.isTouching(bball)){
        score_ += 1;
     }

     
    

      //changing of gameStates
    
    if (score_ >= 100){
        gameState = 6;
    }
    
    if(score >= 100){
        gameState = 5;
    }
    
    
    
    

 
    
  drawSprites();
  }
  




 //SINGLE PLAYER CONTROL

function singlePlayer(){
  

    //scoring display
    fill("yellow");
    textSize(25);
    text("DRAGON : " + score_,  50, 50);
    fill("cyan")
    text("WARRIOR : " + score, 1000, 50 );
  
    //add gravity
    warrior.velocityY += 0.5;

  
    //random actions of dragon
    if (frameCount % Math.round(random(1, 10)) === 0){
      var rand = Math.round(random(1,6));
    switch(rand) {
      case 1: bball = createSprite(dragon1.x +60, dragon1.y +20, 20,20);    
              bball.addAnimation("launching", bfire);
              bball.scale = 0.15;
              bball.lifetime = 200;
   
              bball.velocityX = 10;
              bball.velocityY = 10;

              dgSound.play();
              break;
              
              
      case 2: fire = createSprite(dragon1.x +160, dragon1.y-10, 50,20);
              fire.addImage("launching", ffire);
              fire.scale= 0.3;
              fire.lifetime = 200;

              fire.velocityX = 60;


              fireSd.play();
              break;
              
      case 3: dragon1.velocityX = -2;
              break;
              
      case 4: dragon1.velocityX = 2;
              break;
              
      case 5: dragon1.velocityY = -2;
              break;
              
      case 6: dragon1.velocityY = 2;
              break;
              
      default: break;
    }
   
  }
        
  
  
  //warrior 
   if(keyDown("up")){

        warrior.velocityY = -10;
   }

   if(keyDown("right")){
        warrior.x = warrior.x + 2;
   }

   if(keyDown("left")){
        warrior.x = warrior.x -2;
   }


    //different warrior animation
 
   if(keyDown("K")){
        warrior.changeAnimation("kicking", warKick);
        kickSlash = createSprite(warrior.x, warrior.y, 30,30);
        kickSlash.addAnimation("kickSlash", kickSl);
        kickSlash.scale= 0.2;
        kickSlash.velocityX = -30;
        kickSlash.lifeTime = 200;
        kickSo.play();
   }

   else{
        warrior.changeAnimation("standing", warAni);
   }
   

   if(keyDown("L")){
        warrior.changeAnimation("fighting", warSw);
        slash = createSprite(warrior.x, warrior.y, 30,30);
        slash.addAnimation("slash", slashAni);
        slash.scale = 0.2;
        slash.velocityX = -20;
        slash.velocityY = -20;
        slash.lifeTime = 200;
        
        swSound.play();

   }
  
  


//bounceOff the walls and ground
  
    dragon1.collide(invisibleGround);
    dragon1.bounceOff(wall1);
    dragon1.bounceOff(wall2);
    dragon1.collide(edges);
    dragon1.bounceOff(warrior);
        
    warrior.collide(invisibleGround);
    warrior.collide(wall1);
    warrior.collide(wall2);
    warrior.collide(edges);

  
 
    //isTouching function
    if (dragon1.isTouching(kickSlash)){
        score += 1;
    }
    
    if (dragon1.isTouching(slash)){
        score += 2;
    }
    
  
  
    if(warrior.isTouching(fire)){
        score_ += 1;
    }
    
    if(warrior.isTouching(bball)){
        score_ += 1;
    }
   

    
   //changing of gameStates
    if (score_ >= 100){
        gameState = 7;
    }
    
    if(score >= 100){
        gameState = 5;
    }
    
  
    drawSprites();
 
  
  
}



function warWin (){
  
    //when warrior wins
    background(smwin);
    fill("red");
    textFont("vivaldi")
    textSize(80);
    text('Warrior',200,100);
    text('You Won!' , 140, 180);

    textSize(80);
    text('Press " r " to restart', 80, 520);
  
}


function multiWarLos(){
  
    // when dragon wins in multiPlayer
    background(mlos);
    fill("blue");
    textFont("vivaldi")
    textSize(100);
    text(' Dragon',600,100);
    text('You Won!',550,200 )

    
    textSize(80);
    text('Press " r " to restart', 550, 550);
  
}

function dgWin(){

  //when dragon wins in singlePlayer
    background(slos);
    fill("black");
    textFont("vivaldi")
    textSize(130);
    text('Warrior',600,150);
    text('You Lost!', 550, 300)

    textSize(80);
    fill("black")
    text('Press " r " to restart', 620, 550);
  
}


// CODE OF ISTOUCHING FUNCTION
function isTouching(item){
    if (dragon1.x - item.x < item.width/2 + dragon1.width/2 
        && item.x - dragon1.x < item.width/2 + dragon1.width/2
        && dragon1.y - item.y < item.height/2 + dragon1.height/2 
        && item.y - dragon1.y < item.height/2 + dragon1.height/2) {
           
            score += 1;
        } 
  
    
}        
    







