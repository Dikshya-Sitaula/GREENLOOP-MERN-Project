import { useRef, useState } from 'react';
import { ImagePlus, X } from 'lucide-react';

const MAX_FILES = 5;
const MAX_BYTES = 5 * 1024 * 1024;
const OK_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// photos: [{ file, preview }]
export default function PhotosStep({ photos, onChange }) {
  const input = useRef(null);
  const [problem, setProblem] = useState('');

  function addFiles(fileList) {
    const incoming = Array.from(fileList);
    const valid = [];
    let msg = '';
    incoming.forEach((f) => {
      if (!OK_TYPES.includes(f.type)) msg = `${f.name} is not a JPG, PNG or WebP image`;
      else if (f.size > MAX_BYTES) msg = `${f.name} is larger than 5MB`;
      else valid.push({ file: f, preview: URL.createObjectURL(f) });
    });
    const room = MAX_FILES - photos.length;
    if (valid.length > room) {
      msg = `You can add up to ${MAX_FILES} photos`;
      valid.slice(room).forEach((p) => URL.revokeObjectURL(p.preview));
    }
    setProblem(msg);
    onChange([...photos, ...valid.slice(0, room)]);
    if (input.current) input.current.value = '';
  }

  function remove(i) {
    URL.revokeObjectURL(photos[i].preview);
    onChange(photos.filter((_, idx) => idx !== i));
  }

  return (
    <div>
      <h2 className="text-3xl tracking-tightest">Show it off</h2>
      <p className="mt-2 text-ink-muted">Clear, bright photos help it find a new home faster. Up to 5 images, 5MB each.</p>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((p, i) => (
          <div key={p.preview} className="group relative aspect-square overflow-hidden rounded-card border border-line">
            <img src={p.preview} alt={`Upload ${i + 1}`} className="h-full w-full object-cover" />
            {i === 0 && <span className="absolute left-2 top-2 rounded-full bg-ink/80 px-2 py-0.5 text-[11px] font-medium text-white">Cover</span>}
            <button type="button" onClick={() => remove(i)} aria-label={`Remove photo ${i + 1}`} className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-ink shadow-soft hover:bg-white">
              <X className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        ))}
        {photos.length < MAX_FILES && (
          <button
            type="button"
            onClick={() => input.current?.click()}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); addFiles(e.dataTransfer.files); }}
            className="flex aspect-square flex-col items-center justify-center gap-2 rounded-card border-2 border-dashed border-line bg-surface text-sm text-ink-muted transition hover:border-forest-500 hover:text-forest-700"
          >
            <ImagePlus className="h-6 w-6" strokeWidth={1.5} />
            Add photos
          </button>
        )}
      </div>
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={(e) => addFiles(e.target.files)} />
      {problem && <p role="alert" className="mt-3 text-sm font-medium text-error">{problem}</p>}
    </div>
  );
}
