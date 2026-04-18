import {Entity} from './Entity.js';
import { Point } from './Point.js';
import { Box } from './Box.js';
import { World } from './World.js';
import { Node } from './Node.js';
import { Tick } from './Tick.js';

export class Context {


	/** @type {number} scale */
	scale = 1.0;
	/** @type {int} The index into entities where the window should focus */
	focusIndex = 0;
	/** @type {?CanvasRenderingContext2D} graphics */
	graphics = null;
	/** @type {?Canvas} */
	canvas = null;
	/** @type {Point} Dimensions of the game window */
	windowDimensions = new Point();
	/** @type {Point} Center of the game window */
	windowCenter = new Point();
	/** @type {Box} intersection box for checking if nodes are worth drawing */
	windowBounds = new Box();

	/** @type {Map<string, Image>} Pool of loaded textures */
	texturePool = new Map();
	/** @type {Map<string, Entity>} Resusable template entities */
	templates = new Map();

	/** @type {Entity[]} The list of entities to draw to the screen and interact with */
	entities = [];
	/** @type {?Node} The root of the quad tree */
	quadTree = null;
	/** @type {number} Timestamp from the last frame */
	frameTimestamp = performance.now();
	/** @type {number} Time difference since last frame */con
	delta = 0.0;

	/** @type {Entity[]} Entities that should be passed key events */
	registeredKeyEvents = [];


	/**
	 * @param {string} The path of the image to retrieve 
	 * @return {Image} The HTMLElement image to draw
	 **/
	getTexture(filePath) {
		if (this.texturePool.has(filePath) === false) {
			this.texturePool.set(filePath, new Image());
			this.texturePool.get(filePath).src = '/img/' + filePath;
		}
		return this.texturePool.get(filePath);
	}

	zoom(e) {
		this.scale += e.deltaY * 0.001;
		this.scale = Math.max(0.1, this.scale);
		this.scale = Math.min(5, this.scale);
	}

	keyPress(e) {
		this.registeredKeyEvents.forEach((entity) => entity.keyPress(e));
	}

	keyRelease(e) {
		this.registeredKeyEvents.forEach((entity) => entity.keyRelease(e));
	}

	/**
	* @param {Entity} entity Insert an entity into the world
	*/
	insert(entity) {
		entity.boundBoxes();
		entity.calculateBounds();
		if (this.quadTree === null) {
			this.quadTree = new Node();
		}
		if (entity.mass === Number.POSITIVE_INFINITY) {
			this.quadTree.insert(entity);
		} else {
			this.entities.push(entity);
		}
	}


	constructor() {
		World(this);
		
		this.canvas = document.getElementById("game");
		document.body.addEventListener('wheel', (e) => this.zoom(e));
		document.body.addEventListener('keydown', (e) => this.keyPress(e));
		document.body.addEventListener('keyup', (e) => this.keyRelease(e));

		this.windowDimensions.x = this.canvas.clientWidth;
		this.windowDimensions.y = this.canvas.clientHeight;
		this.windowCenter.x = this.windowDimensions.x / 2.0;
		this.windowCenter.y = this.windowDimensions.y / 2.0;
		this.canvas.width = this.windowDimensions.x;
		this.canvas.height = this.windowDimensions.y;
		this.graphics = this.canvas.getContext("2d");

		this.frameTimestamp = performance.now();
		setInterval(() => this.mainLoop(), 1);
	}

	updateWindow() {
		let center = this.entities[this.focusIndex].dest.center();
		this.windowBounds.x(center.x - (this.windowDimensions.x / 2));
		this.windowBounds.y(center.y - (this.windowDimensions.y / 2));
		this.windowBounds.w(this.windowBounds.x() + this.windowDimensions.x);
		this.windowBounds.h(this.windowBounds.y() + this.windowDimensions.h);
		this.graphics.translate(this.windowCenter.x - (center.x * this.scale), this.windowCenter.y - (center.y * this.scale));
	}


	mainLoop() {
		this.graphics.clearRect(0, 0, this.canvas.width, this.canvas.height);

		this.graphics.scale(this.scale, this.scale);
		this.updateWindow();

		Tick(this);
		
		this.graphics.resetTransform();
	}
}

document.addEventListener('DOMContentLoaded', () => new Context());
