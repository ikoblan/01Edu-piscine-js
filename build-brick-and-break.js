let brickCount = 0;
let buildInterval = null;

export const build = (totalBricks) => {
  buildInterval = setInterval(() => {
    brickCount++;
    
    const brick = document.createElement('div');
    brick.id = `brick-${brickCount}`;

    if (brickCount % 3 === 2) {
      brick.dataset.foundation = "true";
    }

    document.body.append(brick);

    if (brickCount === totalBricks) {
      clearInterval(buildInterval);
    }
  }, 100);
};

export const repair = (...ids) => {
  ids.forEach((id) => {
    const brick = document.getElementById(id);
    if (!brick) return;

    if (brick.dataset.foundation === "true") {
      brick.dataset.repaired = "in progress";
    } else {
      brick.dataset.repaired = "true";
    }
  });
};

export const destroy = () => {
  const bricks = document.querySelectorAll('div[id^="brick-"]');
  if (bricks.length > 0) {
    const lastBrick = bricks[bricks.length - 1];
    lastBrick.remove();
    brickCount--; 
  }
};