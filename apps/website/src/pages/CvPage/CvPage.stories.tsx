import type { Meta, StoryObj } from '@storybook/react-vite';
import { CvPage } from './CvPage';

const meta = {
  component: CvPage,
  parameters: { layout: 'padded' }
} satisfies Meta<typeof CvPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Phone: Story = {
  globals: { viewport: { value: 'mobile', isRotated: false } }
};
