const test = require('node:test');
const assert = require('node:assert/strict');
const { calculatePremium } = require('../../src/services/premiumService');
const config = require('../../src/config');

  test('STORY-301 regression 001: AUTO 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-001', policyType: 'AUTO', coverageAmount: 1373, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 24.51) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 24.51) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-302 regression 002: HOME 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-002', policyType: 'HOME', coverageAmount: 1546, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 27.83) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 27.27) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-303 regression 003: LIFE 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-003', policyType: 'LIFE', coverageAmount: 1719, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 38.29) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 36.38) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-304 regression 004: COMMERCIAL 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-004', policyType: 'COMMERCIAL', coverageAmount: 1892, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 115.79) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 106.53) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-301 regression 005: AUTO 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-005', policyType: 'AUTO', coverageAmount: 2065, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 260.19) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 234.17) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-302 regression 006: HOME 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-006', policyType: 'HOME', coverageAmount: 2238, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 217.53) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 217.53) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-303 regression 007: LIFE 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-007', policyType: 'LIFE', coverageAmount: 2411, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 11.27) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 11.04) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });


  test('STORY-301 regression 009: AUTO 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-009', policyType: 'AUTO', coverageAmount: 2757, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 234.48) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 222.76) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-302 regression 010: HOME 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-010', policyType: 'HOME', coverageAmount: 2930, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 89.66) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 80.69) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-303 regression 011: LIFE 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-011', policyType: 'LIFE', coverageAmount: 3103, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 102.40) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 102.40) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-304 regression 012: COMMERCIAL 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-012', policyType: 'COMMERCIAL', coverageAmount: 3276, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 636.85) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 624.11) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-301 regression 013: AUTO 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-013', policyType: 'AUTO', coverageAmount: 3449, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 5, adjustmentCodes: ['ADJ-002'] }, config);
    assert.ok(Math.abs(result.basePremium - 61.56) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 57.89) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-302 regression 014: HOME 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-014', policyType: 'HOME', coverageAmount: 3622, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 65.20) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 59.98) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-303 regression 015: LIFE 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-015', policyType: 'LIFE', coverageAmount: 3795, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 84.53) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 80.30) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-308 regression 016: COMMERCIAL 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-016', policyType: 'COMMERCIAL', coverageAmount: 3968, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 242.84) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 242.84) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-305 regression 017: AUTO 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-017', policyType: 'AUTO', coverageAmount: 4141, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 521.77) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 511.33) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });


  test('STORY-307 regression 019: LIFE 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-019', policyType: 'LIFE', coverageAmount: 4487, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 20.98) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 19.30) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-308 regression 020: COMMERCIAL 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-020', policyType: 'COMMERCIAL', coverageAmount: 4660, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 167.76) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 150.98) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-305 regression 021: AUTO 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-021', policyType: 'AUTO', coverageAmount: 4833, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 411.05) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 411.05) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-306 regression 022: HOME 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-022', policyType: 'HOME', coverageAmount: 5006, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 153.18) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 150.12) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-307 regression 023: LIFE 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-023', policyType: 'LIFE', coverageAmount: 5179, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 170.91) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 162.36) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-308 regression 024: COMMERCIAL 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-024', policyType: 'COMMERCIAL', coverageAmount: 5352, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1040.43) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 988.41) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-305 regression 025: AUTO 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-025', policyType: 'AUTO', coverageAmount: 5525, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 98.62) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 88.76) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-306 regression 026: HOME 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-026', policyType: 'HOME', coverageAmount: 5698, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 102.56) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 102.56) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-307 regression 027: LIFE 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-027', policyType: 'LIFE', coverageAmount: 5871, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 130.78) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 128.16) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-308 regression 028: COMMERCIAL 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-028', policyType: 'COMMERCIAL', coverageAmount: 6044, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 5, adjustmentCodes: ['ADJ-004'] }, config);
    assert.ok(Math.abs(result.basePremium - 369.89) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 353.15) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-305 regression 029: AUTO 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-029', policyType: 'AUTO', coverageAmount: 6217, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 783.34) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 720.67) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-306 regression 030: HOME 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-030', policyType: 'HOME', coverageAmount: 6390, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 621.11) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 590.05) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-307 regression 031: LIFE 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-031', policyType: 'LIFE', coverageAmount: 6563, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 30.68) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 30.68) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-308 regression 032: COMMERCIAL 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-032', policyType: 'COMMERCIAL', coverageAmount: 6736, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 242.50) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 237.65) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });


  test('STORY-306 regression 034: HOME 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-034', policyType: 'HOME', coverageAmount: 7082, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 216.71) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 199.37) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-307 regression 035: LIFE 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-035', policyType: 'LIFE', coverageAmount: 7255, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 239.42) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 215.48) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-308 regression 036: COMMERCIAL 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-036', policyType: 'COMMERCIAL', coverageAmount: 7428, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1444.00) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1444.00) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-305 regression 037: AUTO 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-037', policyType: 'AUTO', coverageAmount: 7601, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 135.68) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 132.97) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-310 regression 038: HOME 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-038', policyType: 'HOME', coverageAmount: 7774, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 5, adjustmentCodes: ['ADJ-006'] }, config);
    assert.ok(Math.abs(result.basePremium - 139.93) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 134.93) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-311 regression 039: LIFE 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-039', policyType: 'LIFE', coverageAmount: 7947, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 177.02) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 168.17) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-312 regression 040: COMMERCIAL 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-040', policyType: 'COMMERCIAL', coverageAmount: 8120, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 496.94) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 447.25) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-309 regression 041: AUTO 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-041', policyType: 'AUTO', coverageAmount: 8293, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1044.92) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1044.92) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-310 regression 042: HOME 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-042', policyType: 'HOME', coverageAmount: 8466, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 822.90) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 806.44) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });


  test('STORY-312 regression 044: COMMERCIAL 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-044', policyType: 'COMMERCIAL', coverageAmount: 8812, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 317.23) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 291.85) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-309 regression 045: AUTO 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-045', policyType: 'AUTO', coverageAmount: 8985, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 764.17) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 725.96) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-310 regression 046: HOME 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-046', policyType: 'HOME', coverageAmount: 9158, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 280.23) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 280.23) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-311 regression 047: LIFE 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-047', policyType: 'LIFE', coverageAmount: 9331, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 307.92) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 301.76) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-312 regression 048: COMMERCIAL 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-048', policyType: 'COMMERCIAL', coverageAmount: 9504, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: ['ADJ-008'] }, config);
    assert.ok(Math.abs(result.basePremium - 1847.58) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1790.30) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-309 regression 049: AUTO 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-049', policyType: 'AUTO', coverageAmount: 9677, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 172.73) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 158.91) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-310 regression 050: HOME 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-050', policyType: 'HOME', coverageAmount: 9850, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 177.30) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 159.57) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-311 regression 051: LIFE 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-051', policyType: 'LIFE', coverageAmount: 10023, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 223.26) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 223.26) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-312 regression 052: COMMERCIAL 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-052', policyType: 'COMMERCIAL', coverageAmount: 10196, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 624.00) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 611.52) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-309 regression 053: AUTO 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-053', policyType: 'AUTO', coverageAmount: 10369, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 5, adjustmentCodes: ['ADJ-009'] }, config);
    assert.ok(Math.abs(result.basePremium - 1306.49) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1231.24) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-310 regression 054: HOME 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-054', policyType: 'HOME', coverageAmount: 10542, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1024.68) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 973.45) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-311 regression 055: LIFE 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-055', policyType: 'LIFE', coverageAmount: 10715, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 50.09) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 45.08) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-312 regression 056: COMMERCIAL 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-056', policyType: 'COMMERCIAL', coverageAmount: 10888, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 391.97) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 391.97) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-309 regression 057: AUTO 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-057', policyType: 'AUTO', coverageAmount: 11061, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 940.74) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 921.93) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });


  test('STORY-311 regression 059: LIFE 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-059', policyType: 'LIFE', coverageAmount: 11407, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 376.43) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 346.32) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-312 regression 060: COMMERCIAL 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-060', policyType: 'COMMERCIAL', coverageAmount: 11580, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 2251.15) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 2138.59) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-309 regression 061: AUTO 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-061', policyType: 'AUTO', coverageAmount: 11753, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 209.79) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 209.79) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-310 regression 062: HOME 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-062', policyType: 'HOME', coverageAmount: 11926, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 214.67) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 210.38) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-311 regression 063: LIFE 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-063', policyType: 'LIFE', coverageAmount: 12099, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: ['ADJ-011'] }, config);
    assert.ok(Math.abs(result.basePremium - 269.51) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 255.26) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-312 regression 064: COMMERCIAL 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-064', policyType: 'COMMERCIAL', coverageAmount: 12272, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 751.05) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 690.97) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-309 regression 065: AUTO 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-065', policyType: 'AUTO', coverageAmount: 12445, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1568.07) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1411.26) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-314 regression 066: HOME 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-066', policyType: 'HOME', coverageAmount: 12618, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1226.47) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1226.47) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-315 regression 067: LIFE 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-067', policyType: 'LIFE', coverageAmount: 12791, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 59.80) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 58.60) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });


  test('STORY-313 regression 069: AUTO 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-069', policyType: 'AUTO', coverageAmount: 13137, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1117.30) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1061.43) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-314 regression 070: HOME 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-070', policyType: 'HOME', coverageAmount: 13310, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 407.29) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 366.56) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-315 regression 071: LIFE 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-071', policyType: 'LIFE', coverageAmount: 13483, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 444.94) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 444.94) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-316 regression 072: COMMERCIAL 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-072', policyType: 'COMMERCIAL', coverageAmount: 13656, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 2654.73) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 2601.64) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-313 regression 073: AUTO 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-073', policyType: 'AUTO', coverageAmount: 13829, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 5, adjustmentCodes: ['ADJ-013'] }, config);
    assert.ok(Math.abs(result.basePremium - 246.85) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 228.65) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-314 regression 074: HOME 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-074', policyType: 'HOME', coverageAmount: 14002, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 252.04) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 231.88) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-315 regression 075: LIFE 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-075', policyType: 'LIFE', coverageAmount: 14175, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 315.75) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 299.96) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-316 regression 076: COMMERCIAL 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-076', policyType: 'COMMERCIAL', coverageAmount: 14348, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 878.10) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 878.10) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-313 regression 077: AUTO 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-077', policyType: 'AUTO', coverageAmount: 14521, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1829.65) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1793.06) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });


  test('STORY-315 regression 079: LIFE 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-079', policyType: 'LIFE', coverageAmount: 14867, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 69.50) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 63.94) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-316 regression 080: COMMERCIAL 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-080', policyType: 'COMMERCIAL', coverageAmount: 15040, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 541.44) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 487.30) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-313 regression 081: AUTO 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-081', policyType: 'AUTO', coverageAmount: 15213, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1293.87) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1293.87) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-314 regression 082: HOME 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-082', policyType: 'HOME', coverageAmount: 15386, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 470.81) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 461.39) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-315 regression 083: LIFE 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-083', policyType: 'LIFE', coverageAmount: 15559, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 513.45) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 487.78) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-320 regression 084: COMMERCIAL 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-084', policyType: 'COMMERCIAL', coverageAmount: 15732, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 3058.30) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 2905.38) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-317 regression 085: AUTO 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-085', policyType: 'AUTO', coverageAmount: 15905, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 283.90) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 255.51) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-318 regression 086: HOME 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-086', policyType: 'HOME', coverageAmount: 16078, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 289.40) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 289.40) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-319 regression 087: LIFE 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-087', policyType: 'LIFE', coverageAmount: 16251, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 361.99) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 354.75) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-320 regression 088: COMMERCIAL 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-088', policyType: 'COMMERCIAL', coverageAmount: 16424, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 5, adjustmentCodes: ['ADJ-015'] }, config);
    assert.ok(Math.abs(result.basePremium - 1005.15) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 943.44) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-317 regression 089: AUTO 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-089', policyType: 'AUTO', coverageAmount: 16597, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 2091.22) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1923.92) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-318 regression 090: HOME 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-090', policyType: 'HOME', coverageAmount: 16770, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1630.04) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1548.54) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-319 regression 091: LIFE 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-091', policyType: 'LIFE', coverageAmount: 16943, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 79.21) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 79.21) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-320 regression 092: COMMERCIAL 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-092', policyType: 'COMMERCIAL', coverageAmount: 17116, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 616.18) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 603.86) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });


  test('STORY-318 regression 094: HOME 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-094', policyType: 'HOME', coverageAmount: 17462, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 534.34) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 491.59) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-319 regression 095: LIFE 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-095', policyType: 'LIFE', coverageAmount: 17635, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 581.96) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 523.76) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-320 regression 096: COMMERCIAL 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-096', policyType: 'COMMERCIAL', coverageAmount: 17808, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 3461.88) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 3461.88) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-317 regression 097: AUTO 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-097', policyType: 'AUTO', coverageAmount: 17981, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 320.96) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 314.54) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-318 regression 098: HOME 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-098', policyType: 'HOME', coverageAmount: 18154, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 5, adjustmentCodes: ['ADJ-017'] }, config);
    assert.ok(Math.abs(result.basePremium - 326.77) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 308.26) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-319 regression 099: LIFE 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-099', policyType: 'LIFE', coverageAmount: 18327, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 408.23) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 387.82) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-320 regression 100: COMMERCIAL 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-100', policyType: 'COMMERCIAL', coverageAmount: 18500, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1132.20) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1018.98) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-317 regression 101: AUTO 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-101', policyType: 'AUTO', coverageAmount: 18673, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 2352.80) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 2352.80) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-318 regression 102: HOME 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-102', policyType: 'HOME', coverageAmount: 18846, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1831.83) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1795.19) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });


  test('STORY-320 regression 104: COMMERCIAL 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-104', policyType: 'COMMERCIAL', coverageAmount: 19192, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 690.91) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 635.64) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-317 regression 105: AUTO 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-105', policyType: 'AUTO', coverageAmount: 19365, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1646.99) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1564.64) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-318 regression 106: HOME 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-106', policyType: 'HOME', coverageAmount: 19538, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 597.86) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 597.86) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-319 regression 107: LIFE 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-107', policyType: 'LIFE', coverageAmount: 19711, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 650.46) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 637.45) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-320 regression 108: COMMERCIAL 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-108', policyType: 'COMMERCIAL', coverageAmount: 19884, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: ['ADJ-019'] }, config);
    assert.ok(Math.abs(result.basePremium - 3865.45) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 3606.08) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-321 regression 109: AUTO 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-109', policyType: 'AUTO', coverageAmount: 20057, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 358.02) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 329.38) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-322 regression 110: HOME 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-110', policyType: 'HOME', coverageAmount: 20230, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 364.14) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 327.73) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-323 regression 111: LIFE 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-111', policyType: 'LIFE', coverageAmount: 20403, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 454.48) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 454.48) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-321 regression 112: COMMERCIAL 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-112', policyType: 'COMMERCIAL', coverageAmount: 20576, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1259.25) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1234.06) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-322 regression 113: AUTO 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-113', policyType: 'AUTO', coverageAmount: 20749, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 5, adjustmentCodes: ['ADJ-020'] }, config);
    assert.ok(Math.abs(result.basePremium - 2614.37) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 2528.36) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-323 regression 114: HOME 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-114', policyType: 'HOME', coverageAmount: 20922, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 2033.62) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1931.94) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-321 regression 115: LIFE 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-115', policyType: 'LIFE', coverageAmount: 21095, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 98.62) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 88.76) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-322 regression 116: COMMERCIAL 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-116', policyType: 'COMMERCIAL', coverageAmount: 21268, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 765.65) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 765.65) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-323 regression 117: AUTO 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-117', policyType: 'AUTO', coverageAmount: 21441, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1823.56) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1787.09) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });


  test('STORY-322 regression 119: LIFE 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-119', policyType: 'LIFE', coverageAmount: 21787, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 718.97) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 661.45) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-323 regression 120: COMMERCIAL 48m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-120', policyType: 'COMMERCIAL', coverageAmount: 21960, termMonths: 48, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 4269.02) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 4055.57) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-321 regression 121: AUTO 6m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-121', policyType: 'AUTO', coverageAmount: 22133, termMonths: 6, riskTier: 'LOW', requestedDiscountPercent: 0, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 395.07) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 395.07) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-322 regression 122: HOME 12m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-122', policyType: 'HOME', coverageAmount: 22306, termMonths: 12, riskTier: 'STANDARD', requestedDiscountPercent: 2, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 401.51) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 393.48) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-323 regression 123: LIFE 18m HIGH quote', () => {
    const result = calculatePremium({ policyId: 'CASE-123', policyType: 'LIFE', coverageAmount: 22479, termMonths: 18, riskTier: 'HIGH', requestedDiscountPercent: 5, adjustmentCodes: ['ADJ-022'] }, config);
    assert.ok(Math.abs(result.basePremium - 500.72) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 477.58) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-321 regression 124: COMMERCIAL 24m LOW quote', () => {
    const result = calculatePremium({ policyId: 'CASE-124', policyType: 'COMMERCIAL', coverageAmount: 22652, termMonths: 24, riskTier: 'LOW', requestedDiscountPercent: 8, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 1386.30) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 1275.40) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

  test('STORY-322 regression 125: AUTO 36m STANDARD quote', () => {
    const result = calculatePremium({ policyId: 'CASE-125', policyType: 'AUTO', coverageAmount: 22825, termMonths: 36, riskTier: 'STANDARD', requestedDiscountPercent: 10, adjustmentCodes: [] }, config);
    assert.ok(Math.abs(result.basePremium - 2875.95) < 0.011);
    assert.ok(Math.abs(result.finalPremium - 2588.35) < 0.011);
    assert.ok(result.finalPremium >= 0);
  });

