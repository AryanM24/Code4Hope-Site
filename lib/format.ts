const NUMBER_WORDS = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
  "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty",
]

export function numberWord(n: number) {
  return NUMBER_WORDS[n] ?? String(n)
}

export function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}
