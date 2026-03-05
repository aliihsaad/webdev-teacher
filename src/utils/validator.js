/**
 * Validates user code against an array of validation rules.
 * @param {{ html: string, css: string, js: string }} code
 * @param {Array} rules
 * @returns {{ passed: boolean, messages: string[] }}
 */
export function validate(code, rules) {
  const failures = [];
  const safeRules = Array.isArray(rules) ? rules : [];

  for (const rule of safeRules) {
    const target = code[rule.target] || '';

    switch (rule.type) {
      case 'contains':
        if (!target.toLowerCase().includes((rule.value || '').toLowerCase())) {
          failures.push(rule.message);
        }
        break;

      case 'not-contains':
        if (target.toLowerCase().includes((rule.value || '').toLowerCase())) {
          failures.push(rule.message);
        }
        break;

      case 'regex': {
        const pattern = rule.value || rule.pattern || '';
        const re = new RegExp(pattern, rule.flags || 'is');
        if (!re.test(target)) {
          failures.push(rule.message);
        }
        break;
      }

      case 'count': {
        const countPattern = rule.value || rule.pattern || '';
        const occurrences = (target.match(new RegExp(countPattern, 'gi')) || []).length;
        const minCount = rule.min ?? rule.count ?? 1;
        if (occurrences < minCount) {
          failures.push(rule.message);
        }
        break;
      }

      case 'html':
      case 'css':
      case 'js': {
        // Backward-compatible rule format used in older project lessons.
        const legacyTarget = code[rule.type] || '';
        const pattern = rule.pattern || '';
        const re = new RegExp(pattern, rule.flags || 'is');
        if (!re.test(legacyTarget)) {
          failures.push(rule.message);
        }
        break;
      }

      default:
        console.warn(`Unknown validation type: ${rule.type}`);
    }
  }

  return {
    passed: failures.length === 0,
    messages: failures,
  };
}
