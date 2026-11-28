import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router';
import { expect, userEvent, within } from 'storybook/test';
import { Website } from './Website';

const meta = {
  title: 'Website/VOID & FORM',
  component: Website,
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    docs: { description: { component: 'Human Correction Round 1: sculptural brutalism, a separate editorial reference hero, monumental typography and monochrome photography. Fictional Melbourne studio. Website-only brand scope; shared APIs are unchanged. Routes, filter state and local enquiry behaviour are covered below. Use the Vite app for real browser history and direct URL review.' } },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Website>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Home: Story = {
  render: () => <MemoryRouter><Website /></MemoryRouter>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('VOID & FORM');
    await expect(canvas.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#vf-main');
    const hero = canvas.getByRole('img', { name: /massive angular concrete building/ });
    await expect(hero).toHaveAttribute('loading', 'eager');
    const selected = canvas.getByRole('region', { name: 'Selected concepts.' });
    await expect(within(selected).queryByRole('img', { name: /massive angular concrete building/ })).not.toBeInTheDocument();
    await expect(within(selected).getAllByRole('article')).toHaveLength(3);
    for (const image of within(selected).getAllByRole('img')) {
      await expect(image.getAttribute('src')).not.toBe(hero.getAttribute('src'));
    }
    await expect(canvas.getByText('Form study — reference photography, not studio work.')).toBeVisible();
    await expect(canvas.getByText('Fictional studio. Concept projects. Demo enquiries only.')).toBeVisible();
  },
};

export const NotFound: Story = {
  render: () => <MemoryRouter initialEntries={['/missing']}><Website /></MemoryRouter>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('A littleoff plan.');
    await userEvent.click(canvas.getByRole('link', { name: 'Back to home' }));
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('VOID & FORM');
    await expect(canvas.getByRole('main')).toHaveFocus();
  },
};

export const Projects: Story = {
  render: () => <MemoryRouter initialEntries={['/projects']}><Website /></MemoryRouter>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('status')).toHaveTextContent('4 projects');
    await userEvent.click(canvas.getByRole('button', { name: 'Interiors' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('2 projects');
    await expect(canvas.queryByRole('heading', { name: 'Stone House' })).not.toBeInTheDocument();
    await expect(canvas.getByRole('button', { name: 'Interiors' })).toHaveAttribute('aria-pressed', 'true');
    await userEvent.click(canvas.getByRole('button', { name: 'Residential' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('1 project');
    await userEvent.click(canvas.getByRole('button', { name: 'All' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('4 projects');
  },
};

export const FilteredDeepLink: Story = {
  render: () => <MemoryRouter initialEntries={['/projects?category=commercial']}><Website /></MemoryRouter>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('status')).toHaveTextContent('1 project');
    await userEvent.click(canvas.getByRole('link', { name: /Public Threshold Commercial/ }));
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('Public Threshold');
    await expect(canvas.getByText('Fictional concept · Unbuilt')).toBeVisible();
    await expect(canvas.getByRole('main')).toHaveFocus();
    await userEvent.click(canvas.getByRole('link', { name: 'All commercial projects' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('1 project');
  },
};

export const EmptyCategory: Story = {
  render: () => <MemoryRouter initialEntries={['/projects?category=unknown']}><Website /></MemoryRouter>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('status')).toHaveTextContent('0 projects');
    await userEvent.click(canvas.getByRole('button', { name: 'Show all projects' }));
    await expect(canvas.getByRole('status')).toHaveTextContent('4 projects');
  },
};

export const ProjectDetail: Story = {
  render: () => <MemoryRouter initialEntries={['/projects/stone-house']}><Website /></MemoryRouter>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('Stone House');
    await expect(canvas.getByRole('link', { name: 'Aram Ramazyan on Unsplash' })).toHaveAttribute('href', 'https://unsplash.com/photos/xiDKBSSRzt8');
    await expect(canvas.getByText('Material study — a closer crop of the same reference photograph.')).toBeVisible();
    await userEvent.click(canvas.getByRole('link', { name: 'Timber Fold' }));
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('Timber Fold');
  },
};

export const MissingProject: Story = {
  render: () => <MemoryRouter initialEntries={['/projects/not-a-project']}><Website /></MemoryRouter>,
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByRole('heading', { level: 1 })).toHaveTextContent('A littleoff plan.');
  },
};

export const Studio: Story = {
  render: () => <MemoryRouter initialEntries={['/studio']}><Website /></MemoryRouter>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('Less noise.More meaning.');
    await userEvent.click(canvas.getByRole('link', { name: 'Explore our thinking through projects' }));
    await expect(canvas.getByRole('heading', { level: 1 })).toHaveTextContent('Space, considered.');
  },
};

export const Services: Story = {
  render: () => <MemoryRouter initialEntries={['/services']}><Website /></MemoryRouter>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole('heading', { name: 'Architecture', level: 2 })).toBeVisible();
    await userEvent.click(canvas.getByRole('link', { name: 'Try a demo enquiry' }));
    await expect(canvas.getByRole('form', { name: 'Demo enquiry' })).toBeVisible();
  },
};

export const Contact: Story = {
  render: () => <MemoryRouter initialEntries={['/contact']}><Website /></MemoryRouter>,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const name = canvas.getByRole('textbox', { name: 'Name' });
    const email = canvas.getByRole('textbox', { name: 'Email address' });
    const message = canvas.getByRole('textbox', { name: 'Tell us about your space' });
    const submit = canvas.getByRole('button', { name: 'Try demo enquiry' });
    await userEvent.click(submit);
    await expect(name).toHaveFocus();
    await expect(name).toHaveAccessibleDescription('Enter your name.');
    await expect(canvas.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true');
    await userEvent.type(name, '   ');
    await userEvent.type(email, 'not-an-email');
    await userEvent.type(message, '   ');
    await userEvent.click(submit);
    await expect(name).toHaveAttribute('aria-invalid', 'true');
    await expect(email).toHaveAccessibleDescription('Enter a valid email address.');
    await userEvent.clear(name);
    await userEvent.type(name, 'Sample Person');
    await userEvent.clear(email);
    await userEvent.type(email, 'sample@example.com');
    await userEvent.selectOptions(canvas.getByRole('combobox'), 'Interiors');
    await userEvent.clear(message);
    await userEvent.type(message, 'A sample room to rethink.');
    await userEvent.click(submit);
    await expect(canvas.getByRole('status')).toHaveTextContent('Demo complete. No message was sent.');
    await expect(canvas.queryByRole('alert')).not.toBeInTheDocument();
    await expect(name).toHaveValue('');
    await expect(email).toHaveValue('');
    await expect(message).toHaveValue('');
    await expect(canvas.getByRole('combobox')).toHaveValue('');
    await userEvent.type(name, 'Another sample');
    await expect(canvas.queryByRole('status')).not.toBeInTheDocument();
  },
};
