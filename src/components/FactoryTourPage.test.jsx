import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import FactoryTourPage from './FactoryTourPage';

afterEach(cleanup);

describe('FactoryTourPage', () => {
  test('shows the original seventeen stages plus ten additional production views', () => {
    const navigate = vi.fn();
    render(<FactoryTourPage language="en" navigate={navigate} />);

    expect(screen.getByRole('heading', { level: 1, name: /real safety footwear factory tour/i })).toBeInTheDocument();
    expect(document.querySelectorAll('.factory-tour-stage')).toHaveLength(27);
    expect(screen.getByText('Material preparation')).toBeInTheDocument();
    expect(screen.getByText('Outsole heat setting')).toBeInTheDocument();
    expect(screen.getByText('Production workshop overview')).toBeInTheDocument();
    expect(document.querySelectorAll('.factory-tour-stage img[loading="lazy"]')).toHaveLength(27);
    fireEvent.click(screen.getByRole('button', { name: /review quality control/i }));
    expect(navigate).toHaveBeenCalledWith('/quality');
  });

  test('provides complete Chinese factory-tour content', () => {
    render(<FactoryTourPage language="zh" navigate={() => {}} />);

    expect(screen.getByRole('heading', { level: 1, name: '劳保鞋工厂实景与生产流程' })).toBeInTheDocument();
    expect(screen.getByText('材料准备')).toBeInTheDocument();
    expect(screen.getByText('鞋底热定型')).toBeInTheDocument();
    expect(screen.getByText('生产车间全景')).toBeInTheDocument();
  });
});
