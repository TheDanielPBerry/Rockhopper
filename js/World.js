import { Context } from './Context.js';
import { Entity } from './Entity.js';
import { Player } from './Player.js';
import { Box } from './Box.js';

/**
 * @param {Context} context
 */
export const World = (context) => {
	let brick = new Entity();
	brick.imagePath = 'brick.jpg';
	brick.src.x(0);
	brick.src.y(0);
	brick.src.w(236);
	brick.src.h(236);
	brick.dest.x(100);
	brick.dest.y(500);
	brick.dest.w(236);
	brick.dest.h(236);
	brick.boxes.push(new Box(0, 0, 236, 236));
	brick.mass = Number.POSITIVE_INFINITY;
	context.templates.set('brick', brick);
	context.insert(brick);


	let brick_2 = new Entity();
	brick_2.imagePath = 'brick.jpg';
	brick_2.src.x(0);
	brick_2.src.y(0);
	brick_2.src.w(236);
	brick_2.src.h(236);
	brick_2.dest.x(336);
	brick_2.dest.y(490);
	brick_2.dest.w(236);
	brick_2.dest.h(236);
	brick_2.boxes.push(new Box(0, 0, 236, 236));
	brick_2.mass = Number.POSITIVE_INFINITY;
	context.insert(brick_2);


	let penguin = new Player();
	penguin.imagePath = 'penguin.png';
	penguin.src.x(0);
	penguin.src.y(0);
	penguin.src.w(128);
	penguin.src.h(128);
	penguin.dest.x(-710);
	penguin.dest.y(0);
	penguin.dest.w(128);
	penguin.dest.h(128);
	penguin.velocity.x = 5.0;
	penguin.boxes.push(new Box(20, 22, 84, 100));
	penguin.mass = 10;
	context.registeredKeyEvents.push(penguin);
	context.focusIndex = context.entities.length;
	context.insert(penguin);
};
