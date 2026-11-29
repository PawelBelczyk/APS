import Phaser from 'phaser';

export class Player extends Phaser.GameObjects.Rectangle {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 40, 40, 0x2563eb);

    scene.add.existing(this);
  }
}