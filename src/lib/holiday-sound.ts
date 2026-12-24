let audioCtx: AudioContext | null = null

export function playHolidayChime(mode: 'christmas' | 'newyear' | 'neon') {
  if (typeof window === 'undefined') return
  const AudioContextCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioContextCtor) return

  if (!audioCtx) {
    audioCtx = new AudioContextCtor()
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume()
  }

  const notes =
    mode === 'christmas'
      ? [523.25, 659.25, 783.99, 1046.5]
      : mode === 'newyear'
        ? [587.33, 739.99, 880, 1174.66]
        : [440, 554.37, 659.25, 880]

  const now = audioCtx.currentTime
  notes.forEach((freq, i) => {
    if (!audioCtx) return
    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = mode === 'neon' ? 'triangle' : 'sine'
    osc.frequency.setValueAtTime(freq, now + i * 0.09)

    gain.gain.setValueAtTime(0.0001, now + i * 0.09)
    gain.gain.exponentialRampToValueAtTime(0.04, now + i * 0.09 + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.28)

    osc.connect(gain)
    gain.connect(audioCtx.destination)
    osc.start(now + i * 0.09)
    osc.stop(now + i * 0.09 + 0.3)
  })
}
