/**
 * 2D representation of a point in space
 */
export class Point {
	/** @type {number} */
	x = 0.0;
	/** @type {number} */
	y = 0.0;


	/**
	 * @param {number} x
	 * @param {number} y
	 */
	constructor(x, y) {
		if (arguments.length === 1) {
			this.x = x;
			this.y = x;
		} else if (arguments.length === 2) {
			this.x = x;
			this.y = y;
		}
	}

	/**
	* @param {Point} p The point to add to the current state
	* @return void
	*/
	add(p) {
		this.x += p.x;
		this.y += p.y;
	}

	/**
	 * @param {Point} p
	 * @return {Point} new point with the changes
	 */
	plus(p) {
		return new Point(this.x + p.x, this.y + p.y);
	}


	/**
	* @param {Point} p The point to sub from the current state
	* @return void
	*/
	sub(p) {
		this.x -= p.x;
		this.y -= p.y;
	}

	/**
	 * @param {Point} p
	 * @return {Point} new point with the changes
	 */
	minus(p) {
		return new Point(this.x - p.x, this.y - p.y);
	}


	/**
	* @param {Point} p The point to multiply to the current state
	* @return void
	*/
	mul(p) {
		this.x *= p.x;
		this.y *= p.y;
	}

	/**
	 * @param {Point} p
	 * @return {Point} new point with the changes
	 */
	times(p) {
		return new Point(this.x * p.x, this.y * p.y);
	}



	/**
	* @param {Point} p The point to divide from the current state
	* @return void
	*/
	div(p) {
		this.x /= p.x;
		this.y /= p.y;
	}

	/**
	* @param {Point} p
	*/
	max(p) {
		this.x = Math.max(p.x, this.x);
		this.y = Math.max(p.y, this.y);
	}

	/**
	* @param {Point} p
	*/
	min(p) {
		this.x = Math.min(p.x, this.x);
		this.y = Math.min(p.y, this.y);
	}


	zero() {
		this.x = 0;
		this.y = 0;
	}

	/**
	 * @return {Point} The point cloned
	 **/
	clone() {
		return new Point(this.x, this.y);
	}


	/** @type {Point} Negative ones */
	static OPPOSITE = new Point(-1, -1);

	/** @type {Point} X-axis vector */
	static X = new Point(1, 0);

	/** @type {Point} Y-axis vector */
	static Y = new Point(0, 1);

	/** @type {Point} Negative X-axis vector */
	static NEGATIVE_X = new Point(-1, 0);

	/** @type {Point} Negative Y-axis vector */
	static NEGATIVE_Y = new Point(0, -1);

	/** @type {Point} How much to slow down an object */
	static AIR_RESISTANCE = new Point(0.99, 0.99);


	/** @type {Point} Collider point used as a temp scratch pad */
	static colliderFrame = new Point();
}



