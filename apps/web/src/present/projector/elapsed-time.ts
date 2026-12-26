export function elapsedTime(ms: number): string {
  const seconds = Math.floor(ms / 1000);
  const hours = Math.floor(seconds / 3600);
  const pair = (n: number) => String(n % 60).padStart(2, '0');
  return (hours ? String(hours) + ':' : '') + pair(Math.floor(seconds / 60)) + ':' + pair(seconds);
}
