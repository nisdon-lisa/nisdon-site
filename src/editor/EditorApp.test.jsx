import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { createContentStore } from '../cms/contentStore';
import EditorApp from './EditorApp';
import { EDITOR_PASSWORD_KEY, hashPassphrase } from './editorModel';

afterEach(cleanup);

const defaults = {
  version: 1,
  products: [
    { id: '001', model: '001', name: 'Shoe 001', function: 'IMPACT / PUNCTURE', material: 'RUBBER OUTSOLE', size: '36-46', image: '001.jpg', tags: ['impact-puncture'], description: 'Default' },
    { id: '135', model: '135', name: 'Editable product slot 135', function: 'IMPACT / PUNCTURE', material: 'RUBBER OUTSOLE', size: '36-46', image: '135.jpg', tags: ['impact-puncture'], description: 'Reserved', isPlaceholder: true },
  ],
  categories: [{ id: 'all', label: 'All products', visible: true }, { id: 'impact-puncture', label: 'Impact', visible: true }],
  site: {
    brand: { name: 'NISDON', descriptor: 'Safety Footwear' },
    hero: { eyebrow: 'Catalogue', title: 'Default hero', titleZh: '默认标题', copy: 'Default copy', image: 'page-01.jpg' },
    about: { eyebrow: 'About', title: 'About title', copy: 'About copy', image: 'page-03.jpg' },
    catalogue: { eyebrow: 'Products', title: 'Product title', copy: 'Product copy' },
    safetyFeatures: { eyebrow: 'Protection', title: 'Safety solutions', copy: 'Feature copy', items: [{ id: 'impact-puncture', title: 'Impact protection', keywords: 'SAFETY SHOES', copy: 'Feature description' }] },
    contact: { eyebrow: 'Contact', title: 'Contact title', copy: 'Contact copy', name: 'Lisa', phone: '123', email: 'a@b.com', market: 'Global', location: 'China' },
    services: [],
  },
};

const memoryStorage = () => {
  const values = new Map();
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value), removeItem: (key) => values.delete(key) };
};

const setup = async ({ existingPassphrase = null } = {}) => {
  const contentStorage = memoryStorage();
  const authStorage = memoryStorage();
  if (existingPassphrase) authStorage.setItem(EDITOR_PASSWORD_KEY, await hashPassphrase(existingPassphrase));
  const store = createContentStore({ storage: contentStorage, defaults });
  const onContentChange = vi.fn();
  render(<EditorApp content={store.load()} store={store} authStorage={authStorage} onContentChange={onContentChange} resolveImage={(product) => product.imageData || product.image} onExit={() => {}} />);
  return { store, authStorage, onContentChange };
};

describe('EditorApp', () => {
  test('creates a local passphrase on first use', async () => {
    const { authStorage } = await setup();
    expect(screen.getByRole('heading', { name: 'Create editor passphrase' })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('New passphrase'), { target: { value: 'catalogue-owner' } });
    fireEvent.change(screen.getByLabelText('Confirm passphrase'), { target: { value: 'catalogue-owner' } });
    fireEvent.click(screen.getByRole('button', { name: 'Create editor access' }));

    expect(await screen.findByRole('heading', { name: 'Content editor' })).toBeInTheDocument();
    expect(authStorage.getItem(EDITOR_PASSWORD_KEY)).not.toContain('catalogue-owner');
  });

  test('unlocks and saves an edited catalogue product', async () => {
    const { store, onContentChange } = await setup({ existingPassphrase: 'catalogue-owner' });
    fireEvent.change(screen.getByLabelText('Passphrase'), { target: { value: 'catalogue-owner' } });
    fireEvent.click(screen.getByRole('button', { name: 'Unlock editor' }));
    expect(await screen.findByRole('heading', { name: 'Content editor' })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText('Product to edit'), { target: { value: '135' } });
    fireEvent.change(screen.getByLabelText('Product name'), { target: { value: 'New safety shoe 135' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save product' }));

    expect(store.load().products.find((product) => product.id === '135').name).toBe('New safety shoe 135');
    expect(onContentChange).toHaveBeenCalled();
  });

  test('edits categories and homepage copy', async () => {
    const { store } = await setup({ existingPassphrase: 'catalogue-owner' });
    fireEvent.change(screen.getByLabelText('Passphrase'), { target: { value: 'catalogue-owner' } });
    fireEvent.click(screen.getByRole('button', { name: 'Unlock editor' }));
    await screen.findByRole('heading', { name: 'Content editor' });

    fireEvent.click(screen.getByRole('button', { name: 'Categories' }));
    fireEvent.change(screen.getByLabelText('Category label impact-puncture'), { target: { value: 'Core protection' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save categories' }));
    expect(store.load().categories[1].label).toBe('Core protection');

    fireEvent.click(screen.getByRole('button', { name: 'Site content' }));
    fireEvent.change(screen.getByLabelText('Hero title'), { target: { value: 'Edited professional hero' } });
    fireEvent.change(screen.getByLabelText('Feature title impact-puncture'), { target: { value: 'Edited impact protection' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save site content' }));
    await waitFor(() => expect(store.load().site.hero.title).toBe('Edited professional hero'));
    expect(store.load().site.safetyFeatures.items[0].title).toBe('Edited impact protection');
  });

  test('rejects a malformed backup without replacing current content', async () => {
    const { store } = await setup({ existingPassphrase: 'catalogue-owner' });
    fireEvent.change(screen.getByLabelText('Passphrase'), { target: { value: 'catalogue-owner' } });
    fireEvent.click(screen.getByRole('button', { name: 'Unlock editor' }));
    await screen.findByRole('heading', { name: 'Content editor' });

    fireEvent.click(screen.getByRole('button', { name: 'Backup & restore' }));
    fireEvent.change(screen.getByLabelText('Backup JSON'), { target: { value: '{bad json' } });
    fireEvent.click(screen.getByRole('button', { name: 'Import backup' }));

    expect(await screen.findByText(/not valid JSON/i)).toBeInTheDocument();
    expect(store.load().products[0].name).toBe('Shoe 001');
  });
});
