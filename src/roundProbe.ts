// Keep the game independent of the optional 3D measurement UI.
type Probe = (label: string, now?: number) => void
export let roundProbe: Probe | undefined

export function watchRounds(probe: Probe) {
  roundProbe = probe
  return () => {
    if (roundProbe === probe) roundProbe = undefined
  }
}
