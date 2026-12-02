export interface CommissionBriefInput {
  name: string;
  email: string;
  discipline: string;
  brief: string;
}

export interface CommissionValidationErrors {
  name?: string;
  email?: string;
  discipline?: string;
  brief?: string;
}

export interface CommissionValidationResult {
  valid: boolean;
  errors: CommissionValidationErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateCommissionBrief(
  input: CommissionBriefInput,
): CommissionValidationResult {
  const errors: CommissionValidationErrors = {};

  if (!input.name || input.name.trim().length < 2) {
    errors.name = 'Please enter your name or studio (minimum 2 characters).';
  }

  if (!input.email || !EMAIL_PATTERN.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.discipline || input.discipline.trim().length === 0) {
    errors.discipline = 'Select a primary creative discipline.';
  }

  if (!input.brief || input.brief.trim().length < 12) {
    errors.brief = 'Share at least a brief project outline (12+ characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
