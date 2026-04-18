import { Entity } from './Entity.js';
import { Context } from './Context.js';

/**
 * Quad-Tree Nodes for Faster collision detection
 */
export class Node {

	/** @type {?Node[]} top-left, top-right, bottom-left, bottom-right */
	branches = [null, null, null, null];

	/** @type {?Box} The bounds of the current nodes within this branch */
	bounds = null;

	/** @type {?Entity} The child leaf of this node */
	leaf = null;


	/**
	 * @param {Entity} entity
	 * @return {Node}
	*/
	insert(entity) {
		if (this.leaf === null) {
			this.leaf = entity;
			this.bounds = entity.bounds.clone();
			return this;
		}
		let index = 0;
		if (entity.dest.x > this.leaf.dest.x) {
			//Go right
			index += 1;
		}
		if (entity.dest.y > this.leaf.dest.y) {
			//Go down
			index += 2;
		}
		if (this.branches[index] === null) {
			this.branches[index] = new Node();
		}
		let childNode = this.branches[index].insert(entity);
		//Update the bounds of this node
		this.bounds.totalBound(childNode.bounds);
		return childNode;
	}


	/**
	* @param {Entity} entity
	*/
	intersects(entity) {
		if (this.leaf === null) {
			return;
		}
		if (entity.velocity.x === 0 && entity.velocity.y === 0) {
			//If the entity ain't moving don't propagate any further
			return;
		}
		if (entity.bounds.intersects(this.bounds) === false) {
			return;
		}
		//First do an inexpensive collision calculation
		if (this.leaf != entity && this.leaf.bounds.intersects(entity.bounds)) {
			//Then do an expensive check inside of collide
			entity.collide(this.leaf);
		}
		this.branches.forEach((node) => {
			if (node === null) {
				return;
			}
			node.intersects(entity);
		});
	}

	/**
	* @param {Context} context
	*/
	draw(context) {
		if (this.leaf === null) {
			return;
		}
		if (context.windowBounds.intersects(this.bounds) === false) {
			//return;
		}
		this.branches.forEach((node) => {
			if (node === null) {
				return;
			}
			node.draw(context);
		});
		this.leaf.draw(context);
	}
};
