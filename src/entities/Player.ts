import Phaser from 'phaser';

export class Player extends Phaser.GameObjects.Rectangle {
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys;
  private readonly speed = 220;

  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 40, 40, 0x2563eb);

    scene.add.existing(this);

    // Pobieramy klawisze strzałek ze sceny Phaser.
    this.cursors = scene.input.keyboard!.createCursorKeys();
  }

  update(delta: number) {
    let directionX = 0;
    let directionY = 0;

    if (this.cursors.left.isDown) directionX -= 1;
    if (this.cursors.right.isDown) directionX += 1;
    if (this.cursors.up.isDown) directionY -= 1;
    if (this.cursors.down.isDown) directionY += 1;

    // Normalizacja sprawia, że ruch po skosie nie jest szybszy.
    const length = Math.hypot(directionX, directionY);

    if (length > 0) {
      const distance = (this.speed * delta) / 1000;
      this.x += (directionX / length) * distance;
      this.y += (directionY / length) * distance;
    }

    // Gracz pozostaje w granicach planszy 1000 × 600.
    this.x = Phaser.Math.Clamp(this.x, 20, 980);
    this.y = Phaser.Math.Clamp(this.y, 20, 580);
  }
}