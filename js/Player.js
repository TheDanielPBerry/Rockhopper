import { Entity } from "./Entity.js";
import { Point } from "./Point.js";
import { Direction } from "./Tick.js";

export class Player extends Entity {

	/** @type Map<string, boolean> state of the described key */
	keyState = new Map();

	constructor() {
		super();
		Direction.KEYS.forEach((key) => this.keyState.set(key, false));
	}

	/**
	 * @param {KeyboardEvent} e
	*/
	keyPress(e) {
		if (Direction.IsValid(e.key)) {
			this.keyState.set(e.key, true);
		}
	}

	/**
	 * @param {KeyboardEvent} e
	*/
	keyRelease(e) {
		if (Direction.IsValid(e.key)) {
			this.keyState.set(e.key, false);
		}
	}

	tick(context) {
		if (this.connections.DOWN.length > 0 && this.keyState.get(Direction.UP)) {
			this.velocity.y = -1.2;
		}
		if (this.keyState.get(Direction.LEFT)) {
			this.velocity.x -= 0.02 * context.delta;
		}
		if (this.keyState.get(Direction.RIGHT)) {
			this.velocity.x += 0.02 * context.delta;
		}
		super.tick(context);
	}


	/**
	* @param {Context} context 
	* @return void
	**/
	draw(context) {
		if (this.imagePath !== null) {
			if (this.keyState.get(Direction.LEFT)) {
				context.graphics.save();
				context.graphics.translate(-this.dest.pos.x, this.dest.pos.y);
				context.graphics.scale(-1, 1);
			}
			context.graphics.drawImage(
				context.getTexture(this.imagePath),
				this.src.x(),
				this.src.y(),
				this.src.w(),
				this.src.h(),
				this.dest.x(),
				this.dest.y(),
				this.keyState.get(Direction.LEFT) ? -this.dest.w() : this.dest.w(),
				this.dest.h()
			);
			if (this.keyState.get(Direction.LEFT)) {
				context.graphics.restore();
			}
		}
		this.boxes.forEach((box) => {
			context.graphics.strokeStyle = 'red';
			context.graphics.strokeRect(box.x(), box.y(), box.w() - box.x(), box.h() - box.y());
		});
	}
}

