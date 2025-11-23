export function wgsl(strings: TemplateStringsArray, ...values: unknown[]) {
  return strings.reduce((result, str, i) => {
    result += str;
    result += i < values.length ? String(values[i]) : "";
    return result;
  }, "");
}
