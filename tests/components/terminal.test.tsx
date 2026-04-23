import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Terminal } from '~/components/terminal';

afterEach(cleanup);

describe('<Terminal />', () => {
  it('renders with a prompt and input when open', () => {
    render(<Terminal open onClose={() => {}} />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    render(<Terminal open={false} onClose={() => {}} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('executes a command on Enter and shows output', async () => {
    const user = userEvent.setup();
    render(<Terminal open onClose={() => {}} />);
    const input = screen.getByRole('textbox');
    await user.type(input, 'whoami{Enter}');
    expect(screen.getByText(/Tim Hoover/)).toBeInTheDocument();
    expect(screen.getByText(/Engineering Manager/)).toBeInTheDocument();
  });

  it('calls onClose when exit is typed', async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<Terminal open onClose={onClose} />);
    await user.type(screen.getByRole('textbox'), 'exit{Enter}');
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('calls onClose when Escape is pressed', async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<Terminal open onClose={onClose} />);
    await user.type(screen.getByRole('textbox'), '{Escape}');
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('clears the buffer on `clear`', async () => {
    const user = userEvent.setup();
    render(<Terminal open onClose={() => {}} />);
    const input = screen.getByRole('textbox');
    await user.type(input, 'whoami{Enter}');
    expect(screen.getByText(/Tim Hoover/)).toBeInTheDocument();
    await user.type(input, 'clear{Enter}');
    expect(screen.queryByText(/Tim Hoover/)).not.toBeInTheDocument();
  });

  it('recalls the previous command with ArrowUp', async () => {
    const user = userEvent.setup();
    render(<Terminal open onClose={() => {}} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    await user.type(input, 'help{Enter}');
    await user.type(input, '{ArrowUp}');
    expect(input.value).toBe('help');
  });
});
