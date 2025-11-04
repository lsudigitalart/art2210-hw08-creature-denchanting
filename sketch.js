let colorIndex = 0;
let bodyColors = [
    [200, 160, 100], // original color
    [255, 182, 193], 
    [173, 216, 230], 
    [144, 238, 144], 
    [255, 218, 185],
    [221, 160, 221], 
    [255, 255, 150],
    [255, 160, 122],
    [176, 196, 222],
    [216, 191, 216],
    [255, 228, 225],
    [230, 230, 250],
    [255, 239, 213],
    [152, 251, 152],
    [255, 192, 203],
    [255, 228, 181],
    [175, 238, 238],
    [255, 240, 245],
    [240, 230, 140],
    [255, 250, 205],
    [224, 255, 255],
    [250, 235, 215],
    [255, 228, 196], 
    [189, 252, 201], 
    [255, 179, 186] 
];

function setup () {
    createCanvas(700, 700);
}

function draw () {
    background(50);
    
    // Center Pou
    translate(width / 2, height / 2);
    
    // Body 
    fill(bodyColors[colorIndex]);
    stroke(0);
    strokeWeight(8);
    beginShape();
    vertex(0, -100);
    bezierVertex(-180, -20, -200, 100, -150, 180);
    bezierVertex(-120, 210, -80, 220, 0, 220);
    bezierVertex(80, 220, 120, 210, 150, 180);
    bezierVertex(200, 100, 180, -20, 0, -100);
    endShape(CLOSE);
    
    // Left eye outer circle
    fill(255);
    circle(-70, -80, 120);
    
    // Right eye outer circle
    circle(70, -80, 120);
    
    // Left eye middle circle
    fill(0);
    circle(-70, -80, 90);
    
    // Right eye middle circle
    circle(70, -80, 90);
    
    // Left eye highlight (large)
    fill(255);
    noStroke();
    circle(-55, -95, 30);
    
    // Left eye highlight (small)
    circle(-65, -65, 12);
    
    // Right eye highlight (large)
    circle(85, -95, 30);
    
    // Right eye highlight (small)
    circle(75, -65, 12);
    
    // Mouth
    stroke(0);
    strokeWeight(6);
    line(-30, 20, 30, 20);
    
    // Name
    fill(255);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(48);
    textFont('Arial');
    text("Pou.", 0, -180);
}

function mousePressed() {
    colorIndex = (colorIndex + 1) % bodyColors.length;
}