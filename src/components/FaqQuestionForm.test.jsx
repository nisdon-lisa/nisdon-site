import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { createTranslator } from '../i18n';
import FaqQuestionForm from './FaqQuestionForm';

afterEach(cleanup);

const fillRequiredFields = () => {
  fireEvent.change(screen.getByLabelText('Name'), { target: { value: 'Lisa Buyer' } });
  fireEvent.change(screen.getByLabelText('Company'), { target: { value: 'Buyer GmbH' } });
  fireEvent.change(screen.getByLabelText('Business email'), { target: { value: 'buyer@example.com' } });
  fireEvent.change(screen.getByLabelText('Country or target market'), { target: { value: 'Germany' } });
  fireEvent.change(screen.getByLabelText('Question topic'), { target: { value: 'standards' } });
  fireEvent.change(screen.getByLabelText('Your question'), { target: { value: 'Can this model meet EN ISO 20345?' } });
  fireEvent.click(screen.getByRole('checkbox'));
};

describe('FaqQuestionForm', () => {
  test('shows localized required, email and privacy validation without sending', async () => {
    const fetchImpl = vi.fn();
    render(<FaqQuestionForm t={createTranslator('en')} language="en" fetchImpl={fetchImpl} />);
    fireEvent.change(screen.getByLabelText('Business email'), { target: { value: 'bad-email' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send question' }));
    expect(await screen.findAllByText('This field is required.')).toHaveLength(5);
    expect(screen.getByText('Enter a valid business email.')).toBeInTheDocument();
    expect(screen.getByText('Please confirm the privacy agreement.')).toBeInTheDocument();
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  test('submits the exact payload once and disables duplicate submission', async () => {
    let resolveRequest;
    const fetchImpl = vi.fn(() => new Promise((resolve) => { resolveRequest = resolve; }));
    render(<FaqQuestionForm t={createTranslator('en')} language="en" fetchImpl={fetchImpl} />);
    fillRequiredFields();
    fireEvent.change(screen.getByLabelText('Product number or reference model'), { target: { value: 'NSD-101' } });
    fireEvent.change(screen.getByLabelText('Expected quantity'), { target: { value: '1000 pairs' } });
    const submit = screen.getByRole('button', { name: 'Send question' });
    fireEvent.click(submit);
    fireEvent.click(submit);
    await waitFor(() => expect(fetchImpl).toHaveBeenCalledTimes(1));
    expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled();
    const [url, options] = fetchImpl.mock.calls[0];
    const payload = JSON.parse(options.body);
    expect(url).toBe('/api/faq-question');
    expect(options).toMatchObject({ method: 'POST', headers: { 'Content-Type': 'application/json' } });
    expect(payload).toMatchObject({
      name: 'Lisa Buyer', company: 'Buyer GmbH', email: 'buyer@example.com', market: 'Germany',
      topic: 'standards', product: 'NSD-101', quantity: '1000 pairs',
      message: 'Can this model meet EN ISO 20345?', privacyAccepted: true, website: '', language: 'en',
    });
    expect(typeof payload.startedAt).toBe('number');
    resolveRequest({ ok: true, json: async () => ({ ok: true }) });
    expect(await screen.findByText('Your question has been sent. We will reply by email.')).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toHaveValue('');
  });

  test('keeps entered data after an API error and permits retry', async () => {
    const fetchImpl = vi.fn().mockResolvedValueOnce({ ok: false, json: async () => ({ ok: false }) }).mockResolvedValueOnce({ ok: true, json: async () => ({ ok: true }) });
    render(<FaqQuestionForm t={createTranslator('en')} language="en" fetchImpl={fetchImpl} />);
    fillRequiredFields();
    fireEvent.click(screen.getByRole('button', { name: 'Send question' }));
    expect(await screen.findByText(/We could not send your question/)).toBeInTheDocument();
    expect(screen.getByText('You can also email sales@nisdon.com.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'sales@nisdon.com' })).toHaveAttribute('href', 'mailto:sales@nisdon.com');
    expect(screen.getByLabelText('Name')).toHaveValue('Lisa Buyer');
    fireEvent.click(screen.getByRole('button', { name: 'Send question' }));
    await waitFor(() => expect(fetchImpl).toHaveBeenCalledTimes(2));
  });

  test('recovers from a network exception and renders localized Chinese labels', async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new Error('offline'));
    render(<FaqQuestionForm t={createTranslator('zh')} language="zh" fetchImpl={fetchImpl} />);
    expect(screen.getByRole('heading', { name: '还有问题？' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '发送问题' }));
    expect(await screen.findAllByText('此项为必填。')).toHaveLength(6);
  });

  test('marks privacy errors accessibly and keeps technical inputs LTR in RTL locales', async () => {
    render(<FaqQuestionForm t={createTranslator('ar')} language="ar" fetchImpl={vi.fn()} />);
    fireEvent.click(screen.getByRole('button', { name: 'إرسال السؤال' }));
    const privacy = screen.getByRole('checkbox');
    expect(privacy).toHaveAttribute('aria-invalid', 'true');
    expect(privacy).toHaveAttribute('aria-describedby', 'faq-error-privacy');
    expect(document.getElementById('faq-error-privacy')).toHaveTextContent('يرجى تأكيد الموافقة على الخصوصية.');
    expect(screen.getByRole('textbox', { name: /البريد الإلكتروني للعمل/ })).toHaveAttribute('dir', 'ltr');
    expect(screen.getByRole('textbox', { name: /رقم المنتج أو الطراز المرجعي/ })).toHaveAttribute('dir', 'ltr');
  });
});
