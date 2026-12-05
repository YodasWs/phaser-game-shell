const palette = { // Olive Grove
	background: '#3F4A2F', // olive green
	color: '#F5F1E3', // light parchment
	accent: '#C2A878', // grain gold
	highlight: '#6B5A3C', // wood brown
	stroke: '#3A2F2A', // dark walnut brown
};

export default class TitleScene extends Phaser.Scene {
	#minimumTimeElapsed = false;
	#introComplete = false;

	constructor() {
		super({
			key: 'TitleScene',
		});
	}

	preload() {
		this.cameras.main.setBackgroundColor(palette.background);
	}

	create() {
		this.time.delayedCall(3000, () => {
			this.#minimumTimeElapsed = true;
			this.#tryAdvance();
		});

		this.playIntro();
	}

	playIntro() {
		// Fade in, logo animation, etc.
		const { width, height } = this.cameras.main;
		const centerX = width / 2;
		const centerY = height / 2;

		this.add.text(
			centerX,
			centerY - 50,
			'Phaser Game Shell',
			{
				fontFamily: 'Trebuchet MS',
				fontSize: '96px',
				fontStyle: 'bold',
				color: palette.color,
				stroke: palette.stroke,
				strokeThickness: 0,
				align: 'center',
			},
		).setOrigin(0.5);

		const line2FontSize = 20;
		this.add.text(
			width - 10,
			height - line2FontSize - 10,
			'version 0.0.1',
			{
				fontFamily: 'Trebuchet MS',
				fontSize: `${line2FontSize}px`,
				fontStyle: '',
				color: palette.color,
				stroke: palette.stroke,
				strokeThickness: 0,
				align: 'right',
			},
		).setOrigin(1, 0);

		this.#introComplete = true;
		this.#tryAdvance();
	}

	#tryAdvance() {
		if (!this.#minimumTimeElapsed) {
			return;
		}

		if (!this.#introComplete) {
			return;
		}

		this.scene.start('MainMenuScene');
	}
}
