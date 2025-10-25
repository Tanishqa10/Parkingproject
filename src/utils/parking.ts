export function calculateParkingFee(entryTime: number): number {
  const exitTime = Date.now();
  const durationMs = exitTime - entryTime;
  const durationHours = durationMs / (1000 * 60 * 60);

  if (durationHours <= 1) {
    return 5;
  }

  const additionalHours = Math.ceil(durationHours - 1);
  return 5 + (additionalHours * 2);
}

export function calculateDuration(entryTime: number): string {
  const exitTime = Date.now();
  const durationMs = exitTime - entryTime;

  const hours = Math.floor(durationMs / (1000 * 60 * 60));
  const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((durationMs % (1000 * 60)) / 1000);

  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  } else if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  } else {
    return `${seconds}s`;
  }
}
