import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './LoginForm';

// Ex 4.1: Integration test for user interaction
test('submits the form and displays success message', async () => {
    // 1. Arrange: Mock API and render component
    const mockSubmit = jest.fn(() => Promise.resolve());
    render(<LoginForm onSubmit={mockSubmit} />);

    // 2. Act: Simulate user typing and clicking
    const user = userEvent.setup();

    // Fill in email and password
    await user.type(screen.getByLabelText(/email/i), 'test@example.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');

    // Click submit button
    await user.click(screen.getByRole('button', { name: /submit/i }));

    // 3. Assert: Check if success message appears
    // findByText is async and waits for the element to appear
    const successMessage = await screen.findByText(/welcome back/i);
    expect(successMessage).toBeInTheDocument();

    // Verify API was called with correct data
    expect(mockSubmit).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'password123',
    });
});