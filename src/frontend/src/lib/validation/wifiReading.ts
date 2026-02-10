export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateWifiReading(ssid: string, strength: string): ValidationResult {
  if (!ssid || !ssid.trim()) {
    return { valid: false, error: 'SSID is required' };
  }

  if (!strength || strength.trim() === '') {
    return { valid: false, error: 'Signal strength is required' };
  }

  const strengthNum = parseFloat(strength);
  if (isNaN(strengthNum)) {
    return { valid: false, error: 'Signal strength must be a number' };
  }

  if (strengthNum < 0 || strengthNum > 100) {
    return { valid: false, error: 'Signal strength must be between 0 and 100' };
  }

  return { valid: true };
}
