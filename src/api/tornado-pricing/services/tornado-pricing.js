'use strict';

/**
 * tornado-pricing service
 */

const { createCoreService } = require('@strapi/strapi').factories;

module.exports = createCoreService('api::tornado-pricing.tornado-pricing');
