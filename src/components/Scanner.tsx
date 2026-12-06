import { useEffect, useRef } from 'react';
import { useT } from '../i18n';

export const canScan = () => 'BarcodeDetector' in window && !!navigator.mediaDevices?.getUserMedia;

export default function Scanner({ onCode, onClose }: { onCode: (c: string) => void; onClose: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const { t } = useT();
  useEffect(() => {
    let stream: MediaStream | undefined;
    let stop = false;
    const detector = new (window as any).BarcodeDetector();
    navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } }).then(async (s) => {
      stream = s;
      if (stop) { s.getTracks().forEach((x) => x.stop()); return; }
      video.current!.srcObject = s;
      await video.current!.play();
      const tick = async () => {
        if (stop) return;
        try {
          const found = await detector.detect(video.current!);
          if (found[0]) { onCode(found[0].rawValue); return; }
        } catch { /* keep trying */ }
        setTimeout(tick, 300);
      };
      tick();
    }).catch(onClose);
    return () => { stop = true; stream?.getTracks().forEach((x) => x.stop()); };
  }, []);
  return (
    <div className="card">
      <p>{t('Point the camera at a barcode')}</p>
      <video ref={video} muted playsInline style={{ width: '100%', borderRadius: 8 }} />
      <button className="ghost" onClick={onClose}>{t('Close')}</button>
    </div>
  );
}
