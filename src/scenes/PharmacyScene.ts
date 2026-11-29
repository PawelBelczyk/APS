import Phaser from 'phaser';
import { Player } from '../entities/Player';

export class PharmacyScene extends Phaser.Scene {
  private player!: Player;

  constructor() {
    super('PharmacyScene');
  }

  create() {
    this.add.text(500, 250, 'APTEKA', {
      fontSize: '36px',
      color: '#334155',
      fontStyle: 'bold',
    }).setOrigin(0.5);

    this.add.text(500, 310, 'Witaj w punkcie szczepień!', {
      fontSize: '22px',
      color: '#64748b',
    }).setOrigin(0.5);

    this.add.text(500, 550, 'STEROWANIE: STRZAŁKI NA KLAWIATURZE', {
      fontSize: '16px',
      color: '#64748b',
    }).setOrigin(0.5);

    this.player = new Player(this, 500, 400);
  }

  update(_time: number, delta: number) {
    this.player.update(delta);
  }
}