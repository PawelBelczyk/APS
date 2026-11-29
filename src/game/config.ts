
import Phaser from 'phaser';
import { PharmacyScene } from '../scenes/PharmacyScene';

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 1000,
  height: 600,
  backgroundColor: '#f5ead8',
  parent: 'app',
  scene: [PharmacyScene],
};
