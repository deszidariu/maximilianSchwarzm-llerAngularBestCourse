import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'sort',
  standalone: true,
  // impure pipe
  pure: false
})
export class SortPipe implements PipeTransform {

  transform(value: string[] | number[], direction: 'asc' | 'desc' = 'asc') {
    // Create a new array containing the same values as value, without mutating value itself.
    const sorted = [...value];

    sorted.sort((a, b) => {
      if (direction === 'asc') {
        return a > b ? 1: -1;
      } else {
        return a > b ? -1: 1;
      }
    });

    return sorted;
  }

}
