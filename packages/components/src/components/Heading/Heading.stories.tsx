import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { PageTitle, SectionTitle } from './Heading';
import { resolved } from '../../testing/resolve';

const meta = {
  component: PageTitle
} satisfies Meta<typeof PageTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Page: Story = {
  args: { children: 'Work' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { level: 1, name: 'Work' })).toHaveStyle({ fontSize: resolved('fontSize', 'var(--font-size-display)'), marginTop: '0px' });
  }
};

export const Section: Story = {
  render: () => <SectionTitle id="experience" stops={['wise', 'wise', 'education', 'early']} meta="4 stops">Experience</SectionTitle>,
  play: async ({ canvas, canvasElement }) => {
    const heading = canvas.getByRole('heading', { level: 2, name: 'Experience' });
    await expect(heading).toHaveAttribute('id', 'experience');
    await expect(heading).toHaveStyle({ fontSize: resolved('fontSize', 'var(--font-size-title-1)') });
    await expect(canvas.getByText('4 stops')).toBeVisible();
    const stripeBox = canvasElement.querySelector('[aria-hidden]')!.getBoundingClientRect();
    await expect(heading.getBoundingClientRect().top - stripeBox.bottom).toBeGreaterThanOrEqual(16);
    const stripe = getComputedStyle(canvasElement.querySelector('[aria-hidden]')!).backgroundImage;
    const colours = [...stripe.matchAll(/rgb\([^)]+\)/g)].map(([colour]) => colour).filter((colour, index, all) => colour !== all[index - 1]);
    await expect(colours).toEqual(['wise', 'education', 'early'].map(line => resolved('backgroundColor', `var(--color-line-${line})`)));
  }
};

export const SectionWithoutLine: Story = {
  render: () => <SectionTitle>About</SectionTitle>,
  play: async ({ canvasElement }) => {
    const stripe = canvasElement.querySelector('[aria-hidden]')!;
    await expect(getComputedStyle(stripe).backgroundColor).toBe(resolved('backgroundColor', 'var(--color-text)'));
  }
};
