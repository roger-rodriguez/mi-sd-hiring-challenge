import la from './locations/la';
import ny from './locations/ny';
import chicago from './locations/chicago';
import houston from './locations/houston';

/**
 *
 * @param {number} time - Unix time in seconds returns it in miliseconds
 */
export function convertDate(time) {
  return time * 1000;
}

export function getLocationData(zip) {
  const allowedZips = [90210, 10018, 60601, 77001];

  if (!allowedZips.includes(zip)) {
    throw new Error('No data for this location.');
  }

  switch (zip) {
    case 90210:
      return la;
    case 10018:
      return ny;
    case 60601:
      return chicago;
    case 77001:
      return houston;
  }
}
