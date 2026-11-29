import Phaser from 'phaser';
import { Player } from '../entities/Player';
import { patients } from '../data/patients';

export class PharmacyScene extends Phaser.Scene {
  private player!: Player;

  constructor() {
    super('PharmacyScene');
  }

  preload() {
    this.load.image('pharmacy-map', '/pharmacy-map.jpg');
  }

  create() {
    const firstPatient = patients[0];
    console.log('Aktualny pacjent:', firstPatient);

    this.add.image(500, 300, 'pharmacy-map').setDisplaySize(900, 600);

    this.add.text(18, 18, 'RUCH: STRZAŁKI  |  ZWIEDZAJ APTEKĘ', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '15px',
      color: '#ffffff',
      backgroundColor: '#153b70',
      padding: { x: 10, y: 7 },
    }).setScrollFactor(0).setDepth(10);

    this.player = new Player(this, 500, 455);
    this.player.setDepth(5);
  }

  update(_time: number, delta: number) {
    this.player.update(delta);
  }
}
