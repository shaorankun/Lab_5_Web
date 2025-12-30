import React from 'react';
import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from 'react-error-boundary';

import { test, expect, jest } from 'vitest';
// ---------------------

// Fallback UI to display when error occurs
const ErrorFallback = ({ error }) => (
    <div role="alert">
        <p>Something went wrong:</p>
        <pre>{error.message}</pre>
    </div>
);

// The component that throws error
const Bomb = () => {
    throw new Error('Boom!');
};

// Ex 4.2: Test case
test('catches error and displays fallback UI', () => {
    // 1. Arrange & Act
    render(
        <ErrorBoundary FallbackComponent={ErrorFallback}>
            <Bomb />
        </ErrorBoundary>
    );

    // 2. Assert
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
});