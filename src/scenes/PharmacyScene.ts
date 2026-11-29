
import Phaser from 'phaser';
import { Player } from '../entities/Player';

export class PharmacyScene extends Phaser.Scene {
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

    // Tworzymy gracza wewnątrz sceny
    new Player(this, 500, 400);
  }
}
