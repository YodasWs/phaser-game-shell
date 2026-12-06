const palette = { // Olive Grove
	fontFamily: 'Trebuchet MS',
	background: '#3F4A2F', // olive green
	color: '#F5F1E3', // light parchment
	highlight: '#6B5A3C', // wood brown
	stroke: 'none',
	strokeThickness: 0,
	buttons: {
		backgroundColor: 'white',
		color: 'black',
		stroke: 'none',
		fontSize: '40px',
		fontStyle: '',
	},
	buttonHover: {
		backgroundColor: '#C2A878', // grain gold
	},
};

export default class MainMenuScene extends Phaser.Scene {
	constructor() {
		super({
			key: 'MainMenuScene',
		});
	}

	#createButton(x, y, text, callback) {
		const button = this.add.text(x, y, text, {
			...palette,
			...palette.buttons,
			align: 'center',
		}).setOrigin(0.5, 0);

		button.setInteractive({ useHandCursor: true })
			.on('pointerdown', () => {
				callback();
			})
			.on('pointerover', () => {
				button.setStyle(palette.buttonHover);
			})
			.on('pointerout', () => {
				button.setStyle(palette.buttons);
			});

		return button;
	}


	preload() {
		this.cameras.main.setBackgroundColor(palette.background);
		const { width, height } = this.cameras.main;
		const centerX = width / 2;
		const centerY = height / 2;

		this.add.text(
			centerX,
			10,
			'Phaser Game Shell',
			{
				...palette,
				fontSize: '72px',
				fontStyle: 'bold',
				align: 'center',
			},
		).setOrigin(0.5, 0);

		this.add.text(
			centerX,
			90,
			'Main Menu',
			{
				...palette,
				fontSize: '40px',
				fontStyle: '',
				align: 'center',
			},
		).setOrigin(0.5, 0);

		// Buttons
		this.#createButton(centerX, centerY, 'New Game', () => {
			this.scene.start('MainGameScene');
		});
	}

	create() {
	}
}
