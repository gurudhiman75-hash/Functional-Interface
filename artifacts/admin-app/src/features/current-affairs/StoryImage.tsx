import { useRef, useState } from 'react';
import { Images, ImagePlus, Loader2, Search, Trash2 } from 'lucide-react';

import { showToast } from '@/components/shared/toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { listMediaAssets, uploadMediaAsset, type LiveMediaAsset } from '@/lib/media-assets';
import { creditFor, searchCommons, type CommonsPicture } from './commons';
import type { Story } from './quick-desk-api';

type Image = NonNullable<Story['image']>;

/** One optional picture for a story: upload a file or paste a link. Caption and credit are optional. */
export function StoryImage({ image, disabled, idea, onChange }: { image?: Image; disabled: boolean; idea: string; onChange: (image: Image | undefined) => void }) {
  const [busy, setBusy] = useState(false);
  const [finder, setFinder] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<CommonsPicture[] | null>(null);
  const [searching, setSearching] = useState(false);
  const [commonsCredit, setCommonsCredit] = useState<{ url: string; text: string } | null>(null);
  const file = useRef<HTMLInputElement>(null);
  const [library, setLibrary] = useState(false);
  const [libraryQuery, setLibraryQuery] = useState('');
  const [assets, setAssets] = useState<LiveMediaAsset[] | null>(null);
  const [loadingLibrary, setLoadingLibrary] = useState(false);

  // Pictures already uploaded for Current Affairs, newest first, so one can be reused on another story.
  const loadLibrary = async (search: string) => {
    setLoadingLibrary(true);
    try { setAssets(await listMediaAssets({ type: 'Current Affairs Image', status: 'active', search: search.trim() || undefined })); } catch (error) {
      setAssets(null);
      showToast.error('Could not open the library', error instanceof Error ? error.message : 'Unknown error');
    } finally { setLoadingLibrary(false); }
  };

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

  const find = async (text: string) => {
    if (!text.trim()) return;
    setSearching(true);
    try { setResults(await searchCommons(text)); } catch (error) {
      setResults(null);
      showToast.error('Search failed', error instanceof Error ? error.message : 'Unknown error');
    } finally { setSearching(false); }
  };

  // The picture is copied into our own storage, so it keeps working if Commons changes. If the copy fails the link is used.
  const use = async (picture: CommonsPicture) => {
    setBusy(true);
    let url = picture.thumb;
    try {
      const blob = await (await fetch(picture.thumb, { signal: AbortSignal.timeout(30_000) })).blob();
      url = (await uploadMediaAsset(new File([blob], `${picture.title.slice(0, 60)}.${blob.type.split('/')[1] ?? 'jpg'}`, { type: blob.type }), 'Current Affairs Image')).url;
    } catch { showToast.error('Kept the Commons link', 'Could not copy the picture into your storage.'); }
    setCommonsCredit({ url, text: creditFor(picture) });
    onChange({ url, caption: image?.caption ?? '', credit: image?.credit ?? '' });
    setBusy(false);
    setFinder(false);
  };

  return <div className="space-y-2 rounded-md border p-2">
    <p className="text-xs font-semibold text-muted-foreground">Picture (optional)</p>
    {image?.url ? <img src={image.url} alt={image.caption || 'Story picture'} className="max-h-40 rounded-md object-cover" /> : null}
    <div className="flex flex-wrap gap-2">
      <input ref={file} type="file" accept="image/png,image/jpeg,image/webp" className="sr-only" aria-label="Upload picture" onChange={(event) => void upload(event.target.files?.[0])} />
      <Button type="button" size="sm" variant="outline" disabled={disabled || busy} onClick={() => file.current?.click()}>
        {busy ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <ImagePlus className="mr-2 h-4 w-4" />}{image?.url ? 'Replace picture' : 'Upload picture'}
      </Button>
      <Button type="button" size="sm" variant="outline" disabled={disabled || busy} onClick={() => { setLibrary(false); setFinder((value) => !value); if (!finder && !query) { setQuery(idea); void find(idea); } }}><Search className="mr-2 h-4 w-4" />Find free picture</Button>
      <Button type="button" size="sm" variant="outline" disabled={disabled || busy} onClick={() => { setFinder(false); const open = !library; setLibrary(open); if (open) void loadLibrary(libraryQuery); }}><Images className="mr-2 h-4 w-4" />Choose from library</Button>
      {image?.url ? <Button type="button" size="sm" variant="ghost" disabled={disabled || busy} onClick={() => { setCommonsCredit(null); onChange(undefined); }}><Trash2 className="mr-2 h-4 w-4" />Remove</Button> : null}
    </div>
    {library ? <div className="space-y-2 rounded-md bg-muted/50 p-2">
      <form className="flex gap-2" onSubmit={(event) => { event.preventDefault(); void loadLibrary(libraryQuery); }}>
        <Input aria-label="Search the library" placeholder="Search your uploaded pictures by file name" value={libraryQuery} onChange={(event) => setLibraryQuery(event.target.value)} />
        <Button type="submit" size="sm" disabled={loadingLibrary}>{loadingLibrary ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Search'}</Button>
      </form>
      <p className="text-xs text-muted-foreground">Pictures uploaded earlier for Current Affairs. Choosing one keeps this story's caption and credit; edit them below.</p>
      {assets && assets.length === 0 ? <p className="text-xs">No pictures yet. Pictures you upload here, or copy in with Find free picture, appear in this list.</p> : null}
      <ul className="grid max-h-64 grid-cols-2 gap-2 overflow-y-auto sm:grid-cols-4">
        {(assets ?? []).map((asset) => <li key={asset.id}>
          <button type="button" className="w-full space-y-1 text-left" disabled={busy || disabled} onClick={() => { onChange({ url: asset.url, caption: image?.caption ?? '', credit: image?.credit ?? '' }); setLibrary(false); }}>
            <img src={asset.url} alt={asset.name} loading="lazy" className="h-24 w-full rounded object-cover" />
            <span className="block truncate text-[11px]">{asset.name}</span>
          </button>
        </li>)}
      </ul>
    </div> : null}
    {finder ? <div className="space-y-2 rounded-md bg-muted/50 p-2">
      <form className="flex gap-2" onSubmit={(event) => { event.preventDefault(); void find(query); }}>
        <Input aria-label="Search free pictures" placeholder="Search Wikimedia Commons" value={query} onChange={(event) => setQuery(event.target.value)} />
        <Button type="submit" size="sm" disabled={searching || !query.trim()}>{searching ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Search'}</Button>
      </form>
      <p className="text-xs text-muted-foreground">Only pictures that allow reuse with credit are shown. Enter the attribution yourself before publishing if the licence requires it.</p>
      {results && results.length === 0 ? <p className="text-xs">No free picture found. Try other words, such as the place or the person's name.</p> : null}
      <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {(results ?? []).map((picture) => <li key={picture.id}>
          <button type="button" className="w-full space-y-1 text-left" disabled={busy || disabled} onClick={() => void use(picture)}>
            <img src={picture.thumb} alt={picture.title} loading="lazy" className="h-24 w-full rounded object-cover" />
            <span className="block truncate text-[11px]">{picture.title}</span>
            <span className="block truncate text-[11px] text-muted-foreground">{picture.license}</span>
          </button>
        </li>)}
      </ul>
    </div> : null}
    <Input aria-label="Picture link" placeholder="…or paste a picture link (https://)" disabled={disabled || busy} value={image?.url ?? ''}
      onChange={(event) => onChange(event.target.value.trim() ? { url: event.target.value.trim(), caption: image?.caption ?? '', credit: image?.credit ?? '' } : undefined)} />
    {image?.url ? <div className="grid gap-2 sm:grid-cols-2">
      <Input aria-label="Picture caption" placeholder="Caption (optional)" autoComplete="off" disabled={disabled || busy} value={image.caption} onChange={(event) => onChange({ ...image, caption: event.target.value })} />
      <Input aria-label="Picture credit" placeholder="Credit (optional)" autoComplete="off" disabled={disabled || busy} value={image.credit} onChange={(event) => onChange({ ...image, credit: event.target.value })} />
    </div> : null}
    {image?.url && commonsCredit?.url === image.url ? <p className="text-xs text-muted-foreground">Commons attribution: {commonsCredit.text}</p> : null}
  </div>;
}
