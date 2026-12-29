/*
 * level-plan.js - how the 100 cases are organized.
 * Ten terms of ten cases. Every term starts harder than the last one started and
 * adds one new idea. sizes are the board sizes of its ten cases.
 */
const TERMS = [
  { name: 'First Year, Fall', idea: 'areas, objects, and who was near whom', sizes: [5, 6, 6, 6, 7, 7, 7, 8, 8, 9] },
  { name: 'First Year, Spring', idea: 'clues about where people were not', sizes: [6, 7, 7, 7, 8, 8, 8, 8, 9, 9] },
  { name: 'Sophomore, Fall', idea: 'every area has somebody in it', sizes: [7, 7, 8, 8, 8, 9, 9, 9, 9, 10] },
  { name: 'Sophomore, Spring', idea: 'two people on the same kind of object', sizes: [8, 8, 8, 9, 9, 9, 9, 10, 10, 10] },
  { name: 'Junior, Fall', idea: 'students, professors, staff, and places only some of them can go', sizes: [8, 9, 9, 9, 9, 10, 10, 10, 10, 11] },
  { name: 'Junior, Spring', idea: 'head counts for some areas', sizes: [9, 9, 9, 10, 10, 10, 10, 11, 11, 11] },
  { name: 'Senior, Fall', idea: 'either-or clues', sizes: [9, 10, 10, 10, 10, 11, 11, 11, 11, 12] },
  { name: 'Senior, Spring', idea: 'people who were diagonally next to each other', sizes: [10, 10, 10, 11, 11, 11, 11, 12, 12, 12] },
  { name: 'Graduate, Fall', idea: 'the murderer is lying', sizes: [10, 11, 11, 11, 11, 12, 12, 12, 12, 12] },
  { name: 'Graduate, Spring', idea: 'everything at once', sizes: [11, 11, 11, 12, 12, 12, 12, 12, 12, 12] }
];
if (typeof module !== 'undefined') module.exports = { TERMS };
