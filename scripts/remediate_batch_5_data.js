#!/usr/bin/env node
/* eslint-disable @typescript-eslint/no-require-imports */

/**
 * Deprecated remediation wrapper.
 * All Batch 5 research data generation is now consolidated into scripts/generate_batch_5_research.js
 * as the single source of truth.
 */

console.log('Notice: scripts/remediate_batch_5_data.js is deprecated. Invoking scripts/generate_batch_5_research.js...');
const { writeDatasets } = require('./generate_batch_5_research');
writeDatasets();
