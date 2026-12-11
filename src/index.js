'use strict';

function countFields(line) {
  return line.split(',').length;
}

module.exports = { countFields };
