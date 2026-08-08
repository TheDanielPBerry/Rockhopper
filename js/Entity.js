import { Point } from "./Point.js";
import { Box } from "./Box.js";
import { Context } from "./Context.js";
import { Direction } from "./Tick.js";

/**
 * A something that exists in the world-space
 */
export class Entity {

	/** @type {string} type */
	type = '';

	/** @type {Box[]} */
	boxes = [];

	/** @type {?string} The path to the image */
	imagePath = null;

	/** @type {Box} The source rectangle from the image to draw from */
	src = new Box();

	/** @type {Box} The position on the screen buffer to draw to */
	dest = new Box();

	/** @type {Point} The current speed of the entity on each axis */
	velocity = new Point();

	/** @type {Point} Intermediary storage of the delta of a current frame velocity */
	deltaVelocity = new Point();

	/** @type {number} The mass of the object */
	mass = 0.0;

	/** @type {Box} The max values of all the values */
	bounds = new Box();

	/** @type {Object} Entities that are connected to this one 
	 * @property {Entity[]} UP
	 * @property {Entity[]} DOWN
	 * @property {Entity[]} LEFT
	 * @property {Entity[]} RIGHT
	 **/
	connections = {
		UP: [],
		DOWN: [],
		LEFT: [],
		RIGHT: [],
	};

	dynamicFrictionCoefficient = 0.99;
	staticFrictionCoefficient = 0.0;


	/**
	 * @return {Box} Get the largest bounds of all the boxes on the article
	 */
	calculateBounds() {
		this.bounds.zero();
		this.boxes.forEach((box) => {
			//Need to temporarily update the dimensions of the box to be their position
			this.bounds.totalBound(box);
		});
		return this.bounds;
	}


	/**
	 * Set all the boxes to be of bound type where w and h are the world offset edges
	 */
	boundBoxes() {
		this.boxes.forEach((box) => {
			box.bound();
			box.translate(this.dest.pos);
			box.grow(this.dest.pos);
		});
	}


	/**
	 * Test if another entity intersects and then maybe do something about it
	 * @param {Entity} entity
	 * @return {[number, number]} both null if no collision
	 */
	intersects(entity) {
		let outerIndex = null, innerIndex = null;
		this.boxes.findIndex((outer, oIDX) => {
			return entity.boxes.findIndex((inner, iIDX) => {
				if (outer.intersects(inner)) {
					outerIndex = oIDX;
					innerIndex = iIDX;
					return true;
				}
				return false;
			}) >= 0;
		});
		return [outerIndex, innerIndex];
	}



	/**
	 * @param {Entity} entity
	 */
	collide(entity) {
		let deltaVelocityX = this.deltaVelocity.x;
		Point.colliderFrame.x = this.deltaVelocity.x;
		Point.colliderFrame.y = this.deltaVelocity.y;

		let innerBoxIndex = null, outerBoxIndex = null;

		//Move the boxes back by minus y
		Point.colliderFrame.mul(Point.NEGATIVE_Y)
		this.translateBoxes(Point.colliderFrame);

		//Do intersect with just the x movement
		[innerBoxIndex, outerBoxIndex] = this.intersects(entity);
		if (innerBoxIndex !== null) {
			let overlap = this.boxes[outerBoxIndex].overlap(entity.boxes[innerBoxIndex]);
			console.log(overlap.pos.y)
			let overLapDirection = 0.0;
			if (this.deltaVelocity.x > 0) {
				overLapDirection = overlap.pos.x;
			} else {
				overLapDirection = overlap.dim.x;
			}
			if (overLapDirection > 0.1) {
				if (overlap.pos.y > 20) {
					if (this.deltaVelocity.x > 0) {
						this.connections.RIGHT.push(entity);
					} else {
						this.connections.LEFT.push(entity);
					}
					this.velocity.x = 0;
					this.deltaVelocity.x -= overLapDirection;
				} else if (overlap.pos.y < 10) {
					//Here we want to see if they overlap to a point of being able to step up onto it
					this.deltaVelocity.y -= overlap.pos.y;
				}
			}
		}

		//Swap the x and y movement on the boxes
		Point.colliderFrame.x = -this.deltaVelocity.x;
		Point.colliderFrame.y *= -1;
		this.translateBoxes(Point.colliderFrame);

		[innerBoxIndex, outerBoxIndex] = this.intersects(entity);
		if (innerBoxIndex !== null) {
			let overlap = this.boxes[outerBoxIndex].overlap(entity.boxes[innerBoxIndex]);
			let overLapDirection = 0.0;
			if (this.deltaVelocity.y > 0) {
				overLapDirection = overlap.pos.y;
			} else {
				overLapDirection = overlap.dim.y;
			}
			if (overLapDirection > 0.1 && (overlap.pos.x > 3 || overlap.dim.x < 3)) {
				if (this.deltaVelocity.y > 0) {
					this.connections.DOWN.push(entity);
				} else {
					this.connections.UP.push(entity);
				}
				this.velocity.y = 0;
				this.deltaVelocity.y -= overLapDirection;
			}
		}

		Point.colliderFrame.x *= -1;
		Point.colliderFrame.y = 0;
		this.translateBoxes(Point.colliderFrame);
	}


	/**
	 * @param {Point} delta
	 */
	translateBoxes(delta) {
		this.bounds.zero();
		this.boxes.forEach((box) => {
			box.translate(delta);
			box.grow(delta);
			this.bounds.max(box);
		});
	}

	/**
	 * @param {Point} delta
	 */
	translate(delta) {
		this.dest.pos.add(delta);
		this.translateBoxes(delta);
	}


	/**
	 * @param {string} direction
	 */
	applyConnection(direction, entity) {
		if (direction === Direction.UP || direction === Direction.DOWN) {
			if (entity.mass === Number.POSITIVE_INFINITY) {
				//this.velocity.x *= this.dynamicFrictionCoefficient;
				return;
			}
			if (abs(entity.velocity.x - this.velocity.x) > 0.1) {
				//Dynamic Friction
				this.velocity.x += (entity.velocity.x * this.dynamicFrictionCoefficient);
			} else {
				//Static Friction
				this.velocity.x = entity.velocity.x;
			}
		} else {
			if (entity.mass === Number.POSITIVE_INFINITY) {
				this.velocity.y *= this.dynamicFrictionCoefficient;
				return;
			}
			if (abs(entity.velocity.y - this.velocity.y) > 0.1) {
				//Dynamic Friction
				this.velocity.y += (entity.velocity.y * this.dynamicFrictionCoefficient);
			} else {
				//Static Friction
				this.velocity.y = entity.velocity.y;
			}
		}
	}


	clearConnections() {
		this.connections.UP = [];
		this.connections.RIGHT = [];
		this.connections.LEFT = [];
		this.connections.RIGHT = [];
	}


	/**
	 * @param {Context} context
	 **/
	tick(context) {
		if (this.mass === Number.POSITIVE_INFINITY) {
			return;
		}
		this.connections.UP.forEach((entity) => this.applyConnection(Direction.UP, entity));
		this.connections.DOWN.forEach((entity) => this.applyConnection(Direction.DOWN, entity));
		this.connections.LEFT.forEach((entity) => this.applyConnection(Direction.LEFT, entity));
		this.connections.RIGHT.forEach((entity) => this.applyConnection(Direction.RIGHT, entity));
		if (Math.abs(this.velocity.x) < 0.005) {
			this.velocity.x = 0;
		}
		if (Math.abs(this.velocity.y) < 0.005) {
			this.velocity.y = 0;
		}
	}

	keyPress() {}
	keyRelease() {}


	/**
	* @param {Context} context 
	* @return void
	**/
	draw(context) {
		if (this.imagePath !== null) {
			context.graphics.drawImage(
				context.getTexture(this.imagePath),
				this.src.x(),
				this.src.y(),
				this.src.w(),
				this.src.h(),
				this.dest.x(),
				this.dest.y(),
				this.dest.w(),
				this.dest.h()
			);
		}
		this.boxes.forEach((box) => {
			context.graphics.strokeStyle = 'red';
			context.graphics.strokeRect(box.x(), box.y(), box.w() - box.x(), box.h() - box.y());
		});
	}
}
