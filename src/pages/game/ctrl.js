import Scenes from './scenes/scenes.mjs';

yodasws.page('pageGame').setRoute({
	template: 'pages/game/game.html',
	canonicalRoute: '/game/',
	route: '/game/?',
}).on('load', () => {
	const preloadSceneName = 'preload-screen';
	const game = new Phaser.Game({
		type: Phaser.AUTO,
		backgroundColor: '#000000',
		scale: {
			mode: Phaser.Scale.EXPAND,
			autoCenter: Phaser.Scale.CENTER_BOTH,
		},
		scene: {
			key: preloadSceneName,
			preload() {
			},
			create() {
				// TODO: Load assests only for the Title Screen scene, then load the rest of the game assets in the Title Screen scene
			},
		},
		parent: document.querySelector('main'),
		dom: {
			createContainer: true,
		},
	});

	Promise.all(Object.values(Scenes).map((scene) => {
		game.scene.add(scene.key, scene, scene.autoStart || false);
		// This jumps to the Title Scene, the scene holding the title screen
		if (scene.autoStart) {
			return new Promise((resolve) => {
				game.events.once(`scene-created-${scene.key}`, resolve);
			});
		}
		return true;
	})).then(() => {
		game.scene.stop(preloadSceneName);
	});
});
