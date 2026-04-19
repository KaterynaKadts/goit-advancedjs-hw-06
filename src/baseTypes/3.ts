// let some:unknown;
// some = 'Text';
// let str: string;
// str = some;

let some: unknown;
some = 'Text';
let str: string;

//Вариант1
if (typeof some === 'string') {
  str = some;
}
//Вариант2
str = some as string;

export {};