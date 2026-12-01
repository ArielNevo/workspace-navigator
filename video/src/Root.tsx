import { Composition } from 'remotion'
import { Explainer, VIDEOS, totalFrames } from './Explainer'
import { FPS, H, W } from './theme'

export function Root() {
  return (
    <>
      {VIDEOS.map((v) => (
        <Composition key={v.id} id={v.id} component={Explainer} durationInFrames={totalFrames(v)} fps={FPS} width={W} height={H} defaultProps={{ id: v.id }} />
      ))}
    </>
  )
}
