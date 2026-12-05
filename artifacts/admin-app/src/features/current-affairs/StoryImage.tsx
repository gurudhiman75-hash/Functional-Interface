import { useRef, useState } from 'react';
import { ImagePlus, Loader2, Trash2 } from 'lucide-react';

import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { uploadMediaAsset } from '@/lib/media-assets';
import type { Story } from './quick-desk-api';

type Image = NonNullable<Story['image']>;

/** One optional picture for a story: upload a file or paste a link. Caption and credit are optional. */
export function StoryImage({ image, disabled, onChange }: { image?: Image; disabled: boolean; onChange: (image: Image | undefined) => void }) {
  const [busy, setBusy] = useState(false);
  const file = useRef<HTMLInputElement>(null);

  const upload = async (picked: File | undefined) => {
    if (!picked) return;
    setBusy(true);
    try {
      const asset = await uploadMediaAsset(picked, 'Current Affairs Image');
      onChange({ url: asset.url, caption: image?.caption ?? '', credit: image?.credit ?? '' });
    } catch (error) {
      showToast.error('Image not uploaded', error instanceof Error ? error.message : 'Unknown error');
    } finally {
      setBusy(false);
      if (file.current) file.current.value = '';
    }
  };

  return <div className="space-y-2 rounded-md border p-2">
    <p className="text-xs font-semibold text-muted-foreground">Picture (optional)</p>
    {image?.url ? <img src={image.url} alt={image.caption || 'Story picture'} className="max-h-40 rounded-md object-cover" /> : null}
    <div className="flex flex-wrap gap-2">
      <input ref={file} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" aria-label="Upload picture" onChange={(event) => void upload(event.target.files?.[0])} />
      <Button type="button" size="sm" variant="outline" disabled={disabled || busy} onClick={() => file.current?.click()}>
        {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ImagePlus className="mr-2 h-4 w-4" />}{image?.url ? 'Replace picture' : 'Upload picture'}
      </Button>
      {image?.url ? <Button type="button" size="sm" variant="ghost" disabled={disabled || busy} onClick={() => onChange(undefined)}><Trash2 className="mr-2 h-4 w-4" />Remove</Button> : null}
    </div>
    <Input aria-label="Picture link" placeholder="…or paste a picture link (https://)" disabled={disabled} value={image?.url ?? ''}
      onChange={(event) => onChange(event.target.value.trim() ? { url: event.target.value.trim(), caption: image?.caption ?? '', credit: image?.credit ?? '' } : undefined)} />
    {image?.url ? <div className="grid gap-2 sm:grid-cols-2">
      <Input aria-label="Picture caption" placeholder="Caption (optional)" disabled={disabled} value={image.caption} onChange={(event) => onChange({ ...image, caption: event.target.value })} />
      <Input aria-label="Picture credit" placeholder="Credit (optional)" disabled={disabled} value={image.credit} onChange={(event) => onChange({ ...image, credit: event.target.value })} />
    </div> : null}
  </div>;
}
