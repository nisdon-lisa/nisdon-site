import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import HomeInquirySection from './HomeInquirySection';

afterEach(cleanup);

const fillForm = () => {
  fireEvent.change(screen.getByLabelText('Work email'), { target: { value: 'buyer@example.com' } });
  fireEvent.change(screen.getByLabelText('Product interest'), { target: { value: 'industrial-boots' } });
  fireEvent.change(screen.getByLabelText('Destination country or market'), { target: { value: 'Germany' } });
  fireEvent.change(screen.getByLabelText('Expected quantity'), { target: { value: '1000 pairs' } });
  fireEvent.change(screen.getByLabelText('Requirements'), { target: { value: 'Please quote EN ISO 20345 options.' } });
  fireEvent.click(screen.getByRole('checkbox', { name: /use this information/i }));
};

describe('HomeInquirySection', () => {
  test('renders NISDON identity and the exact clickable contact details', () => {
    render(<HomeInquirySection language="en" logo="/logo.png" factoryImage="/factory.jpg" fetchImpl={vi.fn()} />);
    expect(screen.getByRole('img', { name: 'NISDON safety footwear' })).toHaveAttribute('src', '/logo.png');
    expect(screen.getByText('NISDON')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'sales@nisdon.com' })).toHaveAttribute('href', 'mailto:sales@nisdon.com');
    expect(screen.getByRole('link', { name: 'WhatsApp +86 15653688833' }).getAttribute('href')).toContain('https://wa.me/8615653688833?text=');
    expect(screen.getByRole('link', { name: 'Call +86 15653688833' })).toHaveAttribute('href', 'tel:+8615653688833');
    expect(screen.getByText('No. 5, 2603, Shuguang Road (North), Gaomi City, Shandong, China')).toBeInTheDocument();
  });

  test('shows accessible validation without sending an incomplete inquiry', async () => {
    const fetchImpl = vi.fn();
    render(<HomeInquirySection language="en" logo="/logo.png" factoryImage="/factory.jpg" fetchImpl={fetchImpl} />);
    fireEvent.change(screen.getByLabelText('Work email'), { target: { value: 'bad' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send inquiry' }));
    expect(await screen.findAllByText('This field is required.')).toHaveLength(4);
    expect(screen.getByText('Enter a valid work email.')).toBeInTheDocument();
    expect(screen.getByText('Please confirm the privacy agreement.')).toBeInTheDocument();
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  test('submits the exact inquiry once and resets after success', async () => {
    let resolveRequest;
    const fetchImpl = vi.fn(() => new Promise((resolve) => { resolveRequest = resolve; }));
    render(<HomeInquirySection language="en" logo="/logo.png" factoryImage="/factory.jpg" fetchImpl={fetchImpl} />);
    fillForm();
    const submit = screen.getByRole('button', { name: 'Send inquiry' });
    fireEvent.click(submit);
    fireEvent.click(submit);
    await waitFor(() => expect(fetchImpl).toHaveBeenCalledTimes(1));
    expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled();
    const [url, options] = fetchImpl.mock.calls[0];
    expect(url).toBe('/api/home-inquiry');
    expect(JSON.parse(options.body)).toMatchObject({
      email: 'buyer@example.com', productInterest: 'industrial-boots', market: 'Germany', quantity: '1000 pairs',
      requirements: 'Please quote EN ISO 20345 options.', privacyAccepted: true, website: '', language: 'en',
    });
    resolveRequest({ ok: true, json: async () => ({ ok: true }) });
    expect(await screen.findByText('Your inquiry has been sent. Our export team will reply by email.')).toBeInTheDocument();
    expect(screen.getByLabelText('Work email')).toHaveValue('');
  });

  test('retains values and exposes email and WhatsApp fallbacks after failure', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({ ok: false, json: async () => ({ ok: false }) });
    render(<HomeInquirySection language="en" logo="/logo.png" factoryImage="/factory.jpg" fetchImpl={fetchImpl} />);
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: 'Send inquiry' }));
    expect(await screen.findByText(/We could not send your inquiry/)).toBeInTheDocument();
    expect(screen.getByLabelText('Work email')).toHaveValue('buyer@example.com');
    const status = screen.getByRole('status');
    expect(status.querySelector('a[href="mailto:sales@nisdon.com"]')).toBeInTheDocument();
    expect(status.querySelector('a[href^="https://wa.me/8615653688833?text="]')).toBeInTheDocument();
  });

  test('fully localizes the inquiry interface and validation in Vietnamese', async () => {
    render(<HomeInquirySection language="vi" logo="/logo.png" factoryImage="/factory.jpg" fetchImpl={vi.fn()} />);
    expect(screen.getByRole('heading', { name: 'Hãy cho chúng tôi biết nhu cầu thị trường của bạn.' })).toBeInTheDocument();
    expect(screen.getByLabelText('Email công việc')).toBeInTheDocument();
    expect(screen.getByLabelText('Sản phẩm quan tâm')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Giày bảo hộ nhẹ' })).toBeInTheDocument();
    expect(screen.getByText('Tôi đồng ý để NISDON sử dụng thông tin này để trả lời yêu cầu của tôi.')).toBeInTheDocument();
    expect(screen.queryByText('WORK EMAIL')).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Gửi yêu cầu' }));
    expect(await screen.findAllByText('Trường này là bắt buộc.')).toHaveLength(5);
  });

  test('uses right-to-left layout for Arabic while keeping the email input left-to-right', () => {
    document.documentElement.dir = 'rtl';
    render(<HomeInquirySection language="ar" logo="/logo.png" factoryImage="/factory.jpg" fetchImpl={vi.fn()} />);
    expect(document.querySelector('.home-inquiry')).toHaveAttribute('dir', 'rtl');
    expect(screen.getByLabelText('البريد الإلكتروني للعمل')).toHaveAttribute('dir', 'ltr');
    document.documentElement.dir = 'ltr';
  });
});
