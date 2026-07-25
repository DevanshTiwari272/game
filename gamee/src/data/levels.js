// All level data lives here. Coordinates are PERCENTAGES of the image's
// rendered width/height, not pixels — that's what keeps the hotspot lined
// up with the artwork at any screen size.
//
// To add or re-position a level:
//   1. Drop the image in /public/levels
//   2. Open it at full size, find the hidden member, and estimate
//      how far across (x) and down (y) their top-left corner sits, as a
//      percentage of the full image width/height. Do the same for how
//      wide/tall their bounding box is.
//   3. Update the hotspot below. Nudge the numbers until the invisible
//      box lines up in-game (Dev Mode outline can help — see ImageScene).

export const levels = [
  {
    id: 1,
    image: '/levels/amphitheater-1.jpg',
    hotspot: {
      x: 54.5,
      y: 76,
      width: 5.5,
      height: 12,
    },
    member: {
      name: 'Kiran Bhatt',
      role: 'Campus Gardening Club — Founder',
      intro:
        "Been quietly tending this courtyard for three years. If it's green and growing here, Kiran probably planted it.",
      skills: ['Composting', 'Native Plants', 'Patience'],
    },
  },
  {
    id: 2,
    image: '/levels/amphitheater-2.jpg',
    hotspot: {
      x: 47,
      y: 62,
      width: 5.5,
      height: 17,
    },
    member: {
      name: 'Arjun Mehta',
      role: 'Sketch Club — Resident Artist',
      intro:
        'Sits in the same spot every afternoon, sketchbook open, waiting for the light under the tree to turn gold.',
      skills: ['Ink Wash', 'Portraits', 'Street Sketching'],
    },
  },
]
