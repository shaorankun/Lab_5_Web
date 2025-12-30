import React from 'react';

// Class component is required for Error Boundaries
class MyErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    // Update state so the next render will show the fallback UI
    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    // Log error information (e.g., to an error reporting service)
    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            // You can render any custom fallback UI
            return this.props.fallback || (
                <div style={{ padding: '20px', border: '1px solid red', background: '#ffe6e6' }}>
                    <h2>Something went wrong.</h2>
                    <details style={{ whiteSpace: 'pre-wrap' }}>
                        {this.state.error && this.state.error.toString()}
                    </details>
                </div>
            );
        }

        return this.props.children;
    }
}

export default MyErrorBoundary;