let colorIndex = 0;
let bodyColors = [
    [200, 160, 100], // tan (original)
    [255, 182, 193], // light pink
    [173, 216, 230], // light blue
    [144, 238, 144], // light green
    [255, 218, 185], // peach
    [221, 160, 221], // plum
    [255, 255, 150], // light yellow
    [255, 160, 122], // light coral
    [176, 196, 222], // light steel blue
    [216, 191, 216], // thistle
    [255, 228, 225], // misty rose
    [230, 230, 250], // lavender
    [255, 239, 213], // papaya whip
    [152, 251, 152], // pale green
    [255, 192, 203], // pink
    [255, 228, 181], // moccasin
    [175, 238, 238], // pale turquoise
    [255, 240, 245], // lavender blush
    [240, 230, 140], // khaki
    [255, 250, 205], // lemon chiffon
    [224, 255, 255], // light cyan
    [250, 235, 215], // antique white
    [255, 228, 196], // bisque
    [189, 252, 201], // mint green
    [255, 179, 186]  // light salmon
];

function setup () {
    createCanvas(700, 700);
}

function draw () {
    background(50);
    
    // Center the creature
    translate(width / 2, height / 2);
    
    // Body (rounded triangle/teardrop shape) - wider at bottom with rounded corners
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
    
    // Name above character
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