import { Context } from './Context.js';
import { Point } from './Point.js';

/**
 * @param {Context} context
 */
export const Tick = (context) => {
	let deltaVelocityTemp = new Point();
	context.delta = (performance.now() - context.frameTimestamp) / 1.4;
	context.delta = 2;
	context.frameTimestamp = performance.now();
	context.entities.forEach((entity) => {
		//Gravity
		entity.velocity.y += 0.008 * context.delta;
		entity.velocity.x *= (Point.AIR_RESISTANCE.x);
		entity.velocity.y *= (Point.AIR_RESISTANCE.y);

		//Temporarily move the entities bounding boxes
		entity.deltaVelocity.x = entity.velocity.x * context.delta;
		entity.deltaVelocity.y = entity.velocity.y * context.delta;
		deltaVelocityTemp.x = entity.deltaVelocity.x;
		deltaVelocityTemp.y = entity.deltaVelocity.y;
		entity.translateBoxes(entity.deltaVelocity);

		entity.tick(context);

		entity.clearConnections();

		//Do some collision detection
		//Traverse the quad tree on static entities
		context.quadTree.intersects(entity);
		//Traverse the non-static Entity array
		context.entities.forEach((innerEntity) => {
			if (entity == innerEntity) {
				return;
			}
			entity.collide(innerEntity);
		});


		//Move the bounding boxes back
		deltaVelocityTemp.mul(Point.OPPOSITE);
		entity.translateBoxes(deltaVelocityTemp);

		//Make the final movement calculation
		entity.translate(entity.deltaVelocity);

		//Draw it
		entity.draw(context);
	});

	context.quadTree.draw(context);
};

/** @enum {string} */
export class Direction {
	/** @type {string} */
	static UP = 'ArrowUp';
	/** @type {string} */
	static DOWN = 'ArrowDown';
	/** @type {string} */
	static LEFT = 'ArrowLeft';
	/** @type {string} */
	static RIGHT = 'ArrowRight';

	/**
	 * @type {string[]}
	 */
	static KEYS = [
		this.UP,
		this.LEFT,
		this.DOWN,
		this.RIGHT,
	];

	/**
	 * @param {string} key
	*/
	static IsValid(key) {
		return this.KEYS.includes(key);
	}

};
