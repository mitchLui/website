import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, fn } from 'storybook/test';
import { BackButton, Button } from './Button';
import { resolved } from '../../testing/resolve';

const meta = {
  component: Button,
  parameters: { layout: 'centered' }
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

const middleOfLowercase = (link: HTMLElement, text: Node) => {
  const style = getComputedStyle(link);
  const context = document.createElement('canvas').getContext('2d')!;
  context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent, actualBoundingBoxAscent: xHeight } = context.measureText('x');
  const range = document.createRange();
  range.selectNodeContents(text);
  const line = range.getBoundingClientRect();
  return line.top + (line.height - ascent - descent) / 2 + ascent - xHeight / 2;
};

// Linux rounds font metrics to whole pixels, so the measured middle can land a pixel away from macOS.
const alignmentTolerance = 1;

const middleOf = (element: Element) => {
  const box = element.getBoundingClientRect();
  return box.top + box.height / 2;
};

export const AsButton: Story = {
  args: { as: 'button', children: 'Submit', onClick: fn() },
  play: async ({ canvas, args, userEvent }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Submit' }));
    await expect(args.onClick).toHaveBeenCalledOnce();
    await expect(canvas.getByRole('button', { name: 'Submit' })).not.toHaveAttribute('as');
  }
};

export const AsLink: Story = {
  args: { as: 'a', to: '/work', children: 'See all work' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'See all work' })).toHaveAttribute('href', '/work');
    await expect(canvas.getByRole('link', { name: 'See all work' })).not.toHaveAttribute('as');
  }
};

export const Variants: Story = {
  args: { as: 'button', children: 'Primary' },
  render: () =>
    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
      <Button as="button">Primary</Button>
      <Button as="button" variant="secondary">Secondary</Button>
      <Button as="button" variant="tertiary">Tertiary</Button>
      <Button as="button" variant="route" line="education">Route</Button>
    </div>,
  play: async ({ canvas }) => {
    const style = (name: string) => getComputedStyle(canvas.getByRole('button', { name }));
    await expect(style('Primary').backgroundColor).toBe(resolved('backgroundColor', 'var(--color-text)'));
    await expect(style('Primary').color).toBe(resolved('color', 'var(--color-bg)'));
    await expect(style('Secondary').backgroundColor).toBe(resolved('backgroundColor', 'var(--color-surface-sunken)'));
    await expect(style('Tertiary').textDecorationLine).toBe('underline');
    await expect(style('Route').backgroundColor).toBe('rgba(0, 0, 0, 0)');
  }
};

export const Disabled: Story = {
  args: { as: 'button', children: 'Submit', disabled: true, onClick: fn() },
  play: async ({ canvas, args }) => {
    canvas.getByRole('button', { name: 'Submit' }).click();
    await expect(args.onClick).not.toHaveBeenCalled();
  }
};

export const Back: Story = {
  args: { as: 'a', to: '/work', children: 'All work' },
  render: () => <BackButton to="/work" text="All work"/>,
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'All work' });
    await expect(link).toHaveAttribute('href', '/work');
    const track = link.querySelector('[aria-hidden]')!.getBoundingClientRect();
    const text = document.createRange();
    text.selectNodeContents(link.firstChild!);
    await expect(track.right).toBeLessThanOrEqual(text.getBoundingClientRect().left);
    await expect(Math.abs(middleOf(link.querySelector('[aria-hidden] > :nth-child(2)')!) - middleOfLowercase(link, link.firstChild!))).toBeLessThanOrEqual(alignmentTolerance);
  }
};

export const ReadMore: Story = {
  args: { as: 'a', to: '/work/wise/', variant: 'route', line: 'wise', children: 'Read more' },
  play: async ({ canvas }) => {
    const link = canvas.getByRole('link', { name: 'Read more' });
    const track = link.querySelector<HTMLElement>('[aria-hidden]')!;
    const [stop, rail] = [...track.children] as HTMLElement[];
    await expect(getComputedStyle(rail).backgroundColor).toBe(resolved('backgroundColor', 'var(--color-line-wise)'));
    await expect(getComputedStyle(stop).backgroundColor).toBe(resolved('backgroundColor', 'var(--color-station-fill)'));
    await expect(track.getBoundingClientRect().width).toBe(66);
    await expect(link.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    await expect(Math.abs(middleOf(rail) - middleOfLowercase(link, link.firstChild!))).toBeLessThanOrEqual(alignmentTolerance);
  }
};
