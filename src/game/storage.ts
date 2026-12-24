export function validPosition({ x, y, z }: {x: number, y: number, z: number}, size: number) {
  return [x, y, z].every(Number.isFinite) && Math.abs(x) <= size / 2 && Math.abs(z) <= size / 2
}

export function persist(key: string, data: object) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
    return true
  } catch {
    return false
  }
}
