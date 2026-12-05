const palette = { // Olive Grove
	background: '#3F4A2F', // olive green
	color: '#F5F1E3', // light parchment
	accent: '#C2A878', // grain gold
	highlight: '#6B5A3C', // wood brown
	stroke: '#3A2F2A', // dark walnut brown
};

export default class MainMenuScene extends Phaser.Scene {
	constructor() {
		super({
			key: 'MainMenuScene',
		});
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
				fontFamily: 'Trebuchet MS',
				fontSize: '72px',
				fontStyle: 'bold',
				color: palette.color,
				stroke: palette.stroke,
				strokeThickness: 0,
				align: 'center',
			},
		).setOrigin(0.5, 0);

		this.add.text(
			centerX,
			90,
			'Main Menu',
			{
				fontFamily: 'Trebuchet MS',
				fontSize: '40px',
				fontStyle: '',
				color: palette.color,
				stroke: palette.stroke,
				strokeThickness: 0,
				align: 'center',
			},
		).setOrigin(0.5, 0);
	}

	create() {
	}
}
