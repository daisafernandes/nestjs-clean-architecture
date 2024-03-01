const replaceQuotes = (value?: string) =>
  value?.trim().replaceAll("'", "''").replace('’', "''");

export { replaceQuotes };
