import Phaser from 'phaser';
import { Player } from '../entities/Player';
import { patients, type PatientCase } from '../data/patients';

export class PharmacyScene extends Phaser.Scene {
  private player!: Player;
  private patient!: Phaser.GameObjects.Container;
  private interactionText!: Phaser.GameObjects.Text;
  private dialoguePanel!: Phaser.GameObjects.Container;
  private questionTexts: Phaser.GameObjects.Text[] = [];
  private answerText!: Phaser.GameObjects.Text;
  private assessmentText!: Phaser.GameObjects.Text;
  private finishButton!: Phaser.GameObjects.Text;

  private activePatient!: PatientCase;
  private isNearPatient = false;
  private dialogueOpen = false;
  private interviewCompleted = false;
  private askedQuestions = new Set<string>();

  constructor() {
    super('PharmacyScene');
  }

  preload() {
    this.load.image('pharmacy-map', '/pharmacy-map.jpg');
  }

  create() {
    this.activePatient = patients[0];

    this.add.image(500, 300, 'pharmacy-map')
      .setDisplaySize(900, 600);

    this.add.text(18, 18, 'RUCH: STRZAŁKI  |  PODEJDŹ DO PACJENTA  |  E: ROZMOWA', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '14px',
      color: '#ffffff',
      backgroundColor: '#153b70',
      padding: { x: 10, y: 7 },
    }).setScrollFactor(0).setDepth(10);

    this.player = new Player(this, 500, 455);
    this.player.setDepth(5);

    this.createPatient(this.activePatient);
    this.createInteractionHint();
    this.createDialoguePanel(this.activePatient);
    this.registerKeyboardControls();
  }

  update(_time: number, delta: number) {
    if (this.dialogueOpen) return;

    this.player.update(delta);

    const distance = Phaser.Math.Distance.Between(
      this.player.x,
      this.player.y,
      this.patient.x,
      this.patient.y,
    );

    this.isNearPatient = distance < 90;
    this.interactionText.setVisible(this.isNearPatient);
  }

  private createPatient(patient: PatientCase) {
    this.patient = this.add.container(650, 350);

    const body = this.add.rectangle(0, 0, 34, 48, 0xd97745)
      .setStrokeStyle(2, 0x7c3f2a);
    const head = this.add.circle(0, -32, 15, 0xf2c9a5)
      .setStrokeStyle(2, 0x9a684c);
    const hair = this.add.ellipse(0, -42, 28, 14, 0x594236);
    const name = this.add.text(-52, 30, patient.name, {
      fontFamily: 'Arial, sans-serif',
      fontSize: '13px',
      color: '#ffffff',
      backgroundColor: '#153b70',
      padding: { x: 6, y: 4 },
    });

    this.patient.add([body, head, hair, name]);
    this.patient.setDepth(4);
  }

  private createInteractionHint() {
    this.interactionText = this.add.text(500, 555, 'E  •  Rozpocznij rozmowę', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '18px',
      color: '#ffffff',
      backgroundColor: '#153b70',
      padding: { x: 14, y: 9 },
    }).setOrigin(0.5).setScrollFactor(0).setDepth(20).setVisible(false);
  }

  private createDialoguePanel(patient: PatientCase) {
    this.dialoguePanel = this.add.container(0, 0).setDepth(30);

    const background = this.add.rectangle(
      500, 455, 930, 270, 0x102c46, 0.98,
    ).setStrokeStyle(2, 0x8db3c7);

    const header = this.add.text(55, 330, `${patient.name}  •  ${patient.age} lat`, {
      fontFamily: 'Arial, sans-serif',
      fontSize: '22px',
      color: '#ffffff',
      fontStyle: 'bold',
    });

    const intro = this.add.text(55, 362, patient.publicIntroduction, {
      fontFamily: 'Arial, sans-serif',
      fontSize: '15px',
      color: '#e5eef5',
      wordWrap: { width: 850 },
    });

    const questionHeading = this.add.text(55, 397, 'WYBIERZ PYTANIE DO WYWIADU', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '12px',
      color: '#9fc4d8',
      fontStyle: 'bold',
    });

    this.questionTexts = patient.interviewQuestions.map((question, index) => {
      const item = this.add.text(65, 420 + index * 35, `○  ${question.question}`, {
        fontFamily: 'Arial, sans-serif',
        fontSize: '14px',
        color: '#ffffff',
        backgroundColor: '#1d4967',
        padding: { x: 8, y: 5 },
        fixedWidth: 430,
      }).setInteractive({ useHandCursor: true });

      item.on('pointerdown', () => this.revealQuestion(index));
      return item;
    });

    const answerHeading = this.add.text(535, 397, 'ODPOWIEDŹ PACJENTKI', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '12px',
      color: '#9fc4d8',
      fontStyle: 'bold',
    });

    this.answerText = this.add.text(535, 420, 'Wybierz pytanie po lewej stronie, aby poznać odpowiedź.', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '14px',
      color: '#ffffff',
      wordWrap: { width: 385 },
      lineSpacing: 5,
    });

    this.assessmentText = this.add.text(535, 500, '', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '12px',
      color: '#f6d58a',
      wordWrap: { width: 385 },
      lineSpacing: 3,
    });

    this.finishButton = this.add.text(785, 550, 'Zakończ wywiad', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '14px',
      color: '#ffffff',
      backgroundColor: '#16805d',
      padding: { x: 12, y: 8 },
    }).setInteractive({ useHandCursor: true }).setVisible(false);

    this.finishButton.on('pointerdown', () => {
      if (this.interviewCompleted) {
        this.closeDialogue();
      } else {
        this.finishInterview();
      }
    });

    const closeHint = this.add.text(820, 330, 'ESC  •  Zamknij', {
      fontFamily: 'Arial, sans-serif',
      fontSize: '12px',
      color: '#c7d7e2',
    });

    this.dialoguePanel.add([
      background,
      header,
      intro,
      questionHeading,
      ...this.questionTexts,
      answerHeading,
      this.answerText,
      this.assessmentText,
      this.finishButton,
      closeHint,
    ]);

    this.dialoguePanel.setVisible(false);
  }

  private registerKeyboardControls() {
    this.input.keyboard?.on('keydown-E', () => {
      if (!this.dialogueOpen && this.isNearPatient) {
        this.openDialogue();
      }
    });

    this.input.keyboard?.on('keydown-ESC', () => {
      if (this.dialogueOpen) {
        this.closeDialogue();
      }
    });
  }

  private openDialogue() {
    this.dialogueOpen = true;
    this.interactionText.setVisible(false);
    this.dialoguePanel.setVisible(true);
  }

  private closeDialogue() {
    this.dialogueOpen = false;
    this.dialoguePanel.setVisible(false);
  }

  private revealQuestion(index: number) {
    const question = this.activePatient.interviewQuestions[index];
    if (!question) return;

    this.askedQuestions.add(question.id);

    this.questionTexts[index].setText(`✓  ${question.question}`);
    this.questionTexts[index].setBackgroundColor('#17634f');

    this.answerText.setText(
      `${question.answer}\n\nDlaczego o to pytamy? ${question.relevance}`,
    );

    if (this.askedQuestions.size === this.activePatient.interviewQuestions.length) {
      this.finishButton.setVisible(true);
      this.assessmentText.setText('Zebrano odpowiedzi na wszystkie pytania. Możesz teraz podsumować wywiad.');
    }
  }

  private getOutcomeLabel(outcome: PatientCase['expectedOutcome']): string {
    const labels: Record<PatientCase['expectedOutcome'], string> = {
      proceed: 'MOŻNA KONTYNUOWAĆ PO WERYFIKACJI',
      defer: 'ODROCZENIE — WYMAGA OCENY',
      consult: 'KONSULTACJA',
      out_of_scope: 'POZA ZAKRESEM',
      need_more_information: 'POTRZEBNE DALSZE INFORMACJE',
    };

    return labels[outcome];
  }

  private finishInterview() {
    if (this.askedQuestions.size !== this.activePatient.interviewQuestions.length) {
      return;
    }

    this.interviewCompleted = true;

    this.assessmentText.setText(
      'WYNIK EDUKACYJNY: POTRZEBNE DALSZE INFORMACJE\n' +
      'Nie rozstrzygaj kwalifikacji automatycznie. Ustal konkretny preparat, sprawdź jego aktualną ChPL i oceń kompletność dokumentacji.',
    );

    this.answerText.setText(
      this.activePatient.learningPoints.map((point) => `• ${point}`).join('\n'),
    );

    this.finishButton.setText('Zamknij rozmowę');
  }
}
