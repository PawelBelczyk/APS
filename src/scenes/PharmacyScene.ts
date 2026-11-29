import Phaser from 'phaser';
import { Player } from '../entities/Player';

export class PharmacyScene extends Phaser.Scene {
  private player!: Player;

  constructor() {
    super('PharmacyScene');
  }

  preload() {
    this.load.image('pharmacy-map', '/apteka-tlo.jpg');
  }

  create() {
    // Tło dopasowujemy do planszy 1000 × 600.
    this.add.image(500, 300, 'pharmacy-map').setDisplaySize(1066, 600);

    // Krótka podpowiedź sterowania w lewym górnym rogu.
    this.add.text(18, 18, 'RUCH: STRZAŁKI  |  ZWIEDZAJ APTEKĘ', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '15px',
      color: '#ffffff',
      backgroundColor: '#1e3a5f',
      padding: { x: 10, y: 7 },
    }).setScrollFactor(0).setDepth(10);

    // Start w otwartej, centralnej części apteki.
    this.player = new Player(this, 500, 455);
    this.player.setDepth(5);
  }

  update(_time: number, delta: number) {
    this.player.update(delta);
  }
}
