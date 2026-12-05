import Scenes from './scenes/scenes.mjs';

const palette = { // Olive Grove
	background: '#3F4A2F', // olive green
	color: '#F5F1E3', // light parchment
	accent: '#C2A878', // grain gold
	highlight: '#6B5A3C', // wood brown
	stroke: '#3A2F2A', // dark walnut brown
};

yodasws.page('pageGame').setRoute({
	template: 'pages/game/game.html',
	canonicalRoute: '/game/',
	route: '/game/?',
}).on('load', () => {
	const game = new Phaser.Game({
		type: Phaser.AUTO,
		backgroundColor: '#000000',
		scale: {
			mode: Phaser.Scale.EXPAND,
			autoCenter: Phaser.Scale.CENTER_BOTH,
		},
		scene: [
			{
				key: 'PreloadScene',
				preload() {
					// Load Assets only for the first scene, a mini loading screen
					this.cameras.main.setBackgroundColor(palette.background);
					const { width, height } = this.cameras.main;
					const centerX = width / 2;
					const centerY = height / 2;

					this.add.text(
						centerX,
						centerY - 50,
						'Samuel B Grundman',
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

					this.add.text(
						centerX,
						centerY + 30,
						'presents',
						{
							fontFamily: 'Trebuchet MS',
							fontSize: '32px',
							fontStyle: 'normal',
							color: palette.color,
							stroke: palette.stroke,
							strokeThickness: 0,
							align: 'center',
						},
					).setOrigin(0.5);
				},
				create() {
					this.time.delayedCall(Math.random() * 500 + 1000, () => {
						this.scene.start('TitleScene');
					});
				},
			},
			...Scenes,
		],
		parent: document.querySelector('main'),
		dom: {
			createContainer: true,
		},
	});
});
