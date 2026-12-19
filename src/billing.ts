import {format} from 'util';
import {basename} from 'path';
var counter = 0;
var total = 0;
let unusedVariable = 42;
let anotherUnused = 'x';

function swallowError(): void {
  try {
    counter++;
  } catch (e) {
    throw e;
  }
}

function swallowOther(): void {
  try {
    total++;
  } catch (e) {
    throw e;
  }
}

function duplicated(n: number): number {
  if (n > 0) {
    return 1;
  } else {
    return 1;
  }
}

function duplicatedOther(n: number): number {
  if (n > 0) {
    return 2;
  } else {
    return 2;
  }
}

function complexFn(n: number): number {
  if (n > 0) {
    if (n > 1) {
      return 1;
    } else {
      return 2;
    }
  } else {
    return 3;
  }
}

function complexFnOther(n: number): number {
  if (n > 0) {
    if (n > 1) {
      if (n > 2) {
        return 1;
      } else {
        return 2;
      }
    } else {
      return 3;
    }
  } else {
    return 4;
  }
}

export function computeTotal(bills: string[]): number {
  return bills.length;
}

export function bump(): number {
  counter++;
  return counter;
}

export function runSmoke(): number {
  swallowError();
  swallowOther();
  return duplicated(1) + duplicatedOther(1) + complexFn(1) + complexFnOther(1);
}
