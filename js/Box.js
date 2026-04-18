import { Point } from "./Point.js";

export class Box {

	pos = new Point();
	dim = new Point();

	/**
	 * @param {number} x
	 * @param {number} x
	 * @param {number} w
	 * @param {number} h
	 */
	constructor(x, y, w, h) {
		this.pos.x = x;
		this.pos.y = y;
		this.dim.x = w;
		this.dim.y = h;
	}
	/**
	 * @param {number} val 
	 * @return {number} The left start of the box
	 */
	x(val) {
		if (arguments.length > 0) {
			this.pos.x = val;
		}
		return this.pos.x;
	}

	/**
	 * @param {number} val 
	 * @return {number} The top start of the box 
	 */
	y(val) {
		if (arguments.length > 0) {
			this.pos.y = val;
		}
		return this.pos.y;
	}


	/**
	 * @param {number} val 
	 * @return {number} The offset width of the box
	 */
	w(val) {
		if (arguments.length > 0) {
			this.dim.x = val;
		}
		return this.dim.x;
	}

	/**
	 * @param {number} val 
	 * @return {number} The offset height of the box
	 */
	h(val) {
		if (arguments.length > 0) {
			this.dim.y = val;
		}
		return this.dim.y;
	}


	/**
	 * Set the dimensions to be the total world offset
	 */
	bound() {
		this.dim.x += this.pos.x;
		this.dim.y += this.pos.y;
	}

	/**
	* @return {Point} The center of the rectangle
	*/
	center() {
		return new Point(this.x() + this.w()/2, this.y() + this.h()/2);
	}

	/**
	* @param {Point} delta The difference to move the position
	*/
	translate(delta) {
		this.pos.add(delta);
	}



	/**
	* @param {Point} delta The difference to grow the dimensions
	*/
	grow(delta) {
		this.dim.add(delta);
	}

	/**
	* @param {Point} delta The difference to shrink the dimensions
	*/
	shrink(delta) {
		this.dim.sub(delta);
	}


	/**
	* @param {Box} box The comparison to max out against 
	*/
	max(box) {
		this.pos.max(box.pos);
		this.dim.max(box.dim);
	}


	/**
	* @param {Box} box The comparison to min against 
	*/
	min(box) {
		this.pos.min(box.pos);
		this.dim.min(box.dim);
	}

	/**
	* @param {Box} box The comparison to min against 
	*/
	totalBound(box) {
		this.pos.min(box.pos);
		this.dim.max(box.dim);
	}


	/**
	 * @param {Box} box
	 * @return {boolean} True if the 2 boxes intersect via bounds
	 */
	intersects(box) {
		if (box.w() <= this.x()) {
			return false;
		}
		if (box.x() >= this.w()) {
			return false;
		}
		if (box.h() <= this.y()) {
			return false;
		}
		if (box.y() >= this.h()) {
			return false;
		}
		return true;
	}

	overlappingArea(box) {
		let area = 0;
		if (box.w() <= this.x()) {
			area = this.x() - box.w();
		} else if (box.x() >= this.w()) {
			area = box.x() - this.w();
		}
		if (box.h() <= this.y()) {
			area *= this.y() - box.h();
		} else if (box.y() >= this.h()) {
			area *= box.y() - this.h();
		}
		return area;
	}


	zero() {
		this.pos.zero();
		this.dim.zero();
	}

	clone() {
		return new Box(this.x(), this.y(), this.w(), this.h());
	}


	/**
	* @param {Box} box
	* @param {Point} velocity
	**/
	overlap(box, velocity) {
		/** @type {Point} */
		let diff = new Point();
		if (velocity.x > 0) {
			//going right
			diff.x = this.w() - box.x();
		} else {
			//going left
			diff.x = this.x() - box.w();
		}
		if (velocity.y > 0) {
			//going down
			diff.y = this.h() - box.y();
		} else {
			//going up
			diff.y = this.y() - box.h();
		}
		return diff;
	}

}
