/* Keep all selected photos together in one email attachment. */
async function preparePhotoAttachment(files, resizePhoto) {
  if (!files.length) return null;

  // Leave room for archive headers below FormSubmit's 10 MB file limit.
  const budget = 9800000;
  const resize = files.reduce((total, file) => total + file.size, 0) > budget;
  const photos = [];
  for (const file of files) {
    photos.push(resize ? await resizePhoto(file, Math.floor(budget / files.length)) : file);
  }
  if (photos.length === 1) {
    if (photos[0].size > 10000000) throw new Error('Photo exceeds the upload limit');
    return photos[0];
  }

  const archive = new JSZip();
  for (const [index, photo] of photos.entries()) {
    const extension = (photo.name.match(/\.[a-z0-9]+$/i) || [''])[0];
    const number = String(index + 1).padStart(2, '0');
    archive.file('damage-photo-' + number + extension.toLowerCase(), await photo.arrayBuffer());
  }
  const zip = await archive.generateAsync({type: 'blob'});
  if (zip.size > 10000000) throw new Error('Photo archive exceeds the upload limit');
  return new File([zip], 'vehicle-damage-photos.zip', {type: 'application/zip'});
}
