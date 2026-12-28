import { useMemo, useState } from 'react';
import { exportContent, importContent } from '../cms/contentStore';
import {
  EDITOR_PASSWORD_KEY,
  applyCategoryPatch,
  applyProductPatch,
  applySitePatch,
  hashPassphrase,
  readImageFile,
  verifyPassphrase,
} from './editorModel';
import './editor.css';

function AccessGate({ authStorage, onUnlock }) {
  const existingHash = authStorage.getItem(EDITOR_PASSWORD_KEY);
  const [passphrase, setPassphrase] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    if (!existingHash) {
      if (passphrase.length < 8) return setError('Use at least 8 characters.');
      if (passphrase !== confirmation) return setError('The passphrases do not match.');
      authStorage.setItem(EDITOR_PASSWORD_KEY, await hashPassphrase(passphrase));
      onUnlock();
      return;
    }
    if (await verifyPassphrase(passphrase, existingHash)) onUnlock();
    else setError('Incorrect passphrase.');
  };

  return <main className="editor-access"><form onSubmit={submit}><p className="editor-kicker">NISDON LOCAL CMS</p><h1>{existingHash ? 'Unlock content editor' : 'Create editor passphrase'}</h1><p>This editor saves changes in this browser. Export a backup after important updates.</p><label>{existingHash ? 'Passphrase' : 'New passphrase'}<input type="password" value={passphrase} onChange={(event) => setPassphrase(event.target.value)} /></label>{!existingHash && <label>Confirm passphrase<input type="password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} /></label>}{error && <p className="editor-error" role="alert">{error}</p>}<button type="submit">{existingHash ? 'Unlock editor' : 'Create editor access'}</button></form></main>;
}

function ProductEditor({ content, store, commit, resolveImage }) {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState(content.products[0]?.id ?? '');
  const selectedProduct = content.products.find((product) => product.id === selectedId) ?? content.products[0];
  const [draft, setDraft] = useState(selectedProduct);
  const [message, setMessage] = useState('');
  const filteredProducts = content.products.filter((product) => `${product.id} ${product.name}`.toLowerCase().includes(query.toLowerCase()));

  const selectProduct = (id) => {
    const product = content.products.find((item) => item.id === id);
    setSelectedId(id);
    setDraft(product);
    setMessage('');
  };
  const update = (field, value) => setDraft((current) => ({ ...current, [field]: value }));
  const toggleTag = (tag) => update('tags', draft.tags.includes(tag) ? draft.tags.filter((item) => item !== tag) : [...draft.tags, tag]);
  const upload = async (event) => {
    try { update('imageData', await readImageFile(event.target.files[0])); setMessage('Image ready. Save the product to keep it.'); }
    catch (error) { setMessage(error.message); }
  };
  const save = () => {
    const patch = Object.fromEntries(['name', 'function', 'material', 'size', 'description', 'tags', 'isPlaceholder', 'imageData'].filter((key) => draft[key] !== undefined).map((key) => [key, draft[key]]));
    const overrides = applyProductPatch(store.getOverrides(), draft.id, patch);
    commit(overrides);
    setMessage(`Product ${draft.id} saved on this device.`);
  };

  return <section className="editor-panel product-editor"><div className="editor-product-list"><label>Search products<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="001 or product name" /></label><label>Product to edit<select size="14" value={selectedId} onChange={(event) => selectProduct(event.target.value)}>{filteredProducts.map((product) => <option key={product.id} value={product.id}>{product.id} — {product.name}</option>)}</select></label></div><div className="editor-product-form"><div className="editor-preview"><img src={draft.imageData || resolveImage(draft)} alt={`Product ${draft.id} preview`} /><span>{draft.id}</span></div><div className="editor-form-grid"><label>Product name<input value={draft.name} onChange={(event) => update('name', event.target.value)} /></label><label>Catalogue function<input value={draft.function} onChange={(event) => update('function', event.target.value)} /></label><label>Outsole material<input value={draft.material} onChange={(event) => update('material', event.target.value)} /></label><label>Size range<input value={draft.size} onChange={(event) => update('size', event.target.value)} /></label><label className="full-field">Product description<textarea rows="4" value={draft.description} onChange={(event) => update('description', event.target.value)} /></label><label className="file-field">Replace product image<input type="file" accept="image/jpeg,image/png,image/webp" onChange={upload} /><span>JPG, PNG or WebP, maximum 5 MB</span></label><label className="checkbox-field"><input type="checkbox" checked={Boolean(draft.isPlaceholder)} onChange={(event) => update('isPlaceholder', event.target.checked)} /> Mark as open product slot</label></div><fieldset><legend>Product categories</legend>{content.categories.filter((category) => category.id !== 'all').map((category) => <label key={category.id}><input type="checkbox" checked={draft.tags.includes(category.id)} onChange={() => toggleTag(category.id)} /> {category.label}</label>)}</fieldset>{message && <p className="editor-message" aria-live="polite">{message}</p>}<button type="button" className="editor-save" onClick={save}>Save product</button></div></section>;
}

function CategoryEditor({ content, store, commit }) {
  const [categories, setCategories] = useState(content.categories);
  const save = () => {
    let overrides = store.getOverrides();
    categories.forEach((category) => { overrides = applyCategoryPatch(overrides, category.id, { label: category.label, labelZh: category.labelZh, visible: category.visible }); });
    commit(overrides);
  };
  return <section className="editor-panel category-editor"><div className="editor-panel-heading"><h2>Product categories</h2><p>Change filter names or hide categories from the public catalogue.</p></div>{categories.map((category, index) => <div className="category-row" key={category.id}><code>{category.id}</code><label htmlFor={`category-${category.id}`}>English<input id={`category-${category.id}`} aria-label={`Category label ${category.id}`} value={category.label} onChange={(event) => setCategories((items) => items.map((item, itemIndex) => itemIndex === index ? { ...item, label: event.target.value } : item))} /></label><label>中文<input value={category.labelZh ?? ''} onChange={(event) => setCategories((items) => items.map((item, itemIndex) => itemIndex === index ? { ...item, labelZh: event.target.value } : item))} /></label><label className="visibility"><input type="checkbox" checked={category.visible !== false} onChange={(event) => setCategories((items) => items.map((item, itemIndex) => itemIndex === index ? { ...item, visible: event.target.checked } : item))} /> Visible</label></div>)}<button type="button" className="editor-save" onClick={save}>Save categories</button></section>;
}

function SiteEditor({ content, store, commit }) {
  const [site, setSite] = useState(() => JSON.parse(JSON.stringify(content.site)));
  const [message, setMessage] = useState('');
  const update = (section, field, value) => setSite((current) => ({ ...current, [section]: { ...current[section], [field]: value } }));
  const updateFeature = (id, field, value) => setSite((current) => ({ ...current, safetyFeatures: { ...current.safetyFeatures, items: current.safetyFeatures.items.map((item) => item.id === id ? { ...item, [field]: value } : item) } }));
  const upload = async (section, event) => {
    try { update(section, 'imageData', await readImageFile(event.target.files[0])); setMessage('Image ready. Save site content to keep it.'); }
    catch (error) { setMessage(error.message); }
  };
  const uploadFeature = async (id, event) => {
    try { updateFeature(id, 'imageData', await readImageFile(event.target.files[0])); setMessage('Feature image ready. Save site content to keep it.'); }
    catch (error) { setMessage(error.message); }
  };
  const save = () => {
    let overrides = store.getOverrides();
    ['brand', 'hero', 'about', 'catalogue', 'safetyFeatures', 'contact'].forEach((section) => { overrides = applySitePatch(overrides, section, site[section]); });
    commit(overrides);
    setMessage('Site content saved on this device.');
  };
  return <section className="editor-panel site-editor"><div className="editor-panel-heading"><h2>Site content</h2><p>Edit the main public copy and key images. Product content remains in the Products tab.</p></div><div className="site-edit-section"><h3>Hero</h3><label>Hero title<input value={site.hero.title} onChange={(event) => update('hero', 'title', event.target.value)} /></label><label>Chinese hero title<input value={site.hero.titleZh} onChange={(event) => update('hero', 'titleZh', event.target.value)} /></label><label>Hero copy<textarea rows="3" value={site.hero.copy} onChange={(event) => update('hero', 'copy', event.target.value)} /></label><label>Replace hero image<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => upload('hero', event)} /></label></div><div className="site-edit-section"><h3>About</h3><label>About title<input value={site.about.title} onChange={(event) => update('about', 'title', event.target.value)} /></label><label>About copy<textarea rows="3" value={site.about.copy} onChange={(event) => update('about', 'copy', event.target.value)} /></label><label>Replace about image<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => upload('about', event)} /></label></div><div className="site-edit-section"><h3>Catalogue</h3><label>Catalogue title<input value={site.catalogue.title} onChange={(event) => update('catalogue', 'title', event.target.value)} /></label><label>Catalogue introduction<textarea rows="3" value={site.catalogue.copy} onChange={(event) => update('catalogue', 'copy', event.target.value)} /></label></div><div className="site-edit-section"><h3>Safety footwear features</h3><label>Feature section title<input value={site.safetyFeatures.title} onChange={(event) => update('safetyFeatures', 'title', event.target.value)} /></label><label>Feature section introduction<textarea rows="3" value={site.safetyFeatures.copy} onChange={(event) => update('safetyFeatures', 'copy', event.target.value)} /></label>{site.safetyFeatures.items.map((item) => <div className="feature-edit-card" key={item.id}><h4>{item.id}</h4><label>Feature title {item.id}<input value={item.title} onChange={(event) => updateFeature(item.id, 'title', event.target.value)} /></label><label>Feature keywords {item.id}<input value={item.keywords} onChange={(event) => updateFeature(item.id, 'keywords', event.target.value)} /></label><label>Feature description {item.id}<textarea rows="3" value={item.copy} onChange={(event) => updateFeature(item.id, 'copy', event.target.value)} /></label><label>Replace feature image {item.id}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => uploadFeature(item.id, event)} /></label></div>)}</div><div className="site-edit-section"><h3>Contact</h3>{['title', 'copy', 'name', 'email', 'phone', 'market', 'location'].map((field) => <label key={field}>{field[0].toUpperCase() + field.slice(1)}<input value={site.contact[field]} onChange={(event) => update('contact', field, event.target.value)} /></label>)}</div>{message && <p className="editor-message">{message}</p>}<button type="button" className="editor-save" onClick={save}>Save site content</button></section>;
}

function BackupEditor({ store, commit }) {
  const [backup, setBackup] = useState(() => exportContent(store.getOverrides()));
  const [message, setMessage] = useState('');
  const refresh = () => { setBackup(exportContent(store.getOverrides())); setMessage('Backup refreshed. Copy it to a safe file.'); };
  const importBackup = () => {
    try { const overrides = importContent(backup); commit(overrides); setMessage('Backup imported successfully.'); }
    catch (error) { setMessage(error.message); }
  };
  const reset = () => {
    if (!window.confirm('Reset every local edit and return to the catalogue defaults?')) return;
    store.reset();
    commit({});
    setBackup(exportContent({}));
    setMessage('Local edits reset.');
  };
  return <section className="editor-panel backup-editor"><div className="editor-panel-heading"><h2>Backup & restore</h2><p>Copy this JSON into a local file after major changes. Paste a backup here to restore it on another browser.</p></div><label>Backup JSON<textarea rows="18" value={backup} onChange={(event) => setBackup(event.target.value)} /></label><div className="backup-actions"><button type="button" onClick={refresh}>Refresh export</button><button type="button" className="editor-save" onClick={importBackup}>Import backup</button><button type="button" className="danger-button" onClick={reset}>Reset all local edits</button></div>{message && <p className="editor-message" role="status">{message}</p>}</section>;
}

export default function EditorApp({ content, store, authStorage = globalThis.localStorage, onContentChange, resolveImage, onExit }) {
  const [unlocked, setUnlocked] = useState(false);
  const [tab, setTab] = useState('products');
  const tabs = useMemo(() => [['products', 'Products'], ['categories', 'Categories'], ['site', 'Site content'], ['backup', 'Backup & restore']], []);
  const commit = (overrides) => { store.save(overrides); onContentChange(store.load()); };
  if (!unlocked) return <AccessGate authStorage={authStorage} onUnlock={() => setUnlocked(true)} />;
  return <main className="editor-app"><header className="editor-header"><div><p className="editor-kicker">NISDON LOCAL CMS</p><h1>Content editor</h1><p>Changes save on this device. Export a backup when you finish.</p></div><button type="button" onClick={onExit}>View website ↗</button></header><nav className="editor-tabs" aria-label="Editor sections">{tabs.map(([id, label]) => <button type="button" key={id} className={tab === id ? 'active' : ''} onClick={() => setTab(id)}>{label}</button>)}</nav>{tab === 'products' && <ProductEditor content={content} store={store} commit={commit} resolveImage={resolveImage} />}{tab === 'categories' && <CategoryEditor content={content} store={store} commit={commit} />}{tab === 'site' && <SiteEditor content={content} store={store} commit={commit} />}{tab === 'backup' && <BackupEditor store={store} commit={commit} />}</main>;
}
