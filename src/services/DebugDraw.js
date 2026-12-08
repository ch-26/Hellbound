/**
 * Outlines a rectangle, for seeing collision boxes while debugging.
 *
 * @param {CanvasRenderingContext2D} context Rendering context.
 * @param {CollisionRectangle} rect Box to outline.
 * @param {string} color Outline color.
 * @returns {void}
 */
export function drawDebugBox(context, rect, color) {
	context.strokeStyle = color;
	context.lineWidth = 1;
	context.strokeRect(
		Math.floor(rect.x) + 0.5,
		Math.floor(rect.y) + 0.5,
		rect.width - 1,
		rect.height - 1,
	);
}
