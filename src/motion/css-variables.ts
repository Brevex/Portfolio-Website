type VariableName = `--${string}`;

export function variableReader(element: Element): (name: VariableName) => string {
  const styles = getComputedStyle(element);
  return (name) => styles.getPropertyValue(name).trim();
}
