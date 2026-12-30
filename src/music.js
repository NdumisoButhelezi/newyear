import songUrl from './assets/music.m4a'

// The clip carries spare audio on both sides of the loop, because AAC decoders add padding.
const LOOP_START = 0.5
const LOOP_SECONDS = (96 * 60) / 118
const VOLUME = 0.6

let gain = null
let muted = false
let playing = false

const songData = fetch(songUrl).then((response) => {
  if (!response.ok) throw new Error(`Music failed to load: ${response.status}`)
  return response.arrayBuffer()
})
songData.catch((error) => console.warn(error))

export const music = {
  get playing() {
    return playing
  },
  async start(context) {
    if (gain || !context) return
    gain = context.createGain()
    gain.gain.value = muted ? 0 : VOLUME
    gain.connect(context.destination)
    try {
      const data = await songData
      const buffer = await new Promise((resolve, reject) => context.decodeAudioData(data, resolve, reject))
      const source = context.createBufferSource()
      source.buffer = buffer
      source.loop = true
      source.loopStart = LOOP_START
      source.loopEnd = LOOP_START + LOOP_SECONDS
      source.connect(gain)
      source.start(0, LOOP_START)
      playing = true
    } catch (error) {
      console.warn('Music unavailable, using built-in melody', error)
    }
  },
  setMuted(value) {
    muted = value
    if (gain) gain.gain.value = muted ? 0 : VOLUME
  },
}
