const palette = {
	fontFamily: 'Trebuchet MS',
	background: 'white',
	color: 'black',
	highlight: 'black',
	stroke: 'none',
	strokeThickness: 0,
	buttons: {
		backgroundColor: 'lightgrey',
		color: 'black',
		stroke: 'none',
		fontSize: '40px',
		fontStyle: '',
	},
	buttonHover: {
		backgroundColor: 'grey',
	},
};

export default class MainMenuScene extends Phaser.Scene {
	constructor() {
		super({
			key: 'MainGameScene',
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
	}

	create() {
		this.#createButton(
			this.cameras.main.width,
			this.cameras.main.height,
			'Win Game',
			() => {
				this.scene.start('WinScene');
			},
		).setOrigin(1);
	}

	update() {
	}
}
