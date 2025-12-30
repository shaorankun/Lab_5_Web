import React, { useState } from 'react';
import LoginForm from './LoginForm'; // Ensure this exists from previous step
import MyErrorBoundary from './MyErrorBoundary';

// Ex 4.2: Component that throws an error for testing
const Bomb = () => {
    throw new Error('💥 BOOM! The bomb exploded!');
};

const Part4Demo = () => {
    const [explode, setExplode] = useState(false);

    // Ex 4.1: Handler for LoginForm
    const handleLogin = async (data) => {
        console.log('Login submitted:', data);
        return new Promise(resolve => setTimeout(resolve, 1000));
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Part 4: Testing Strategies & Error Handling</h2>

            {/* Ex 4.1: Integration Testing Scope */}
            <section style={{ marginBottom: '40px' }}>
                <h3>4.1 Login Form</h3>
                <LoginForm onSubmit={handleLogin} />
            </section>

            <hr />

            {/* Ex 4.2: Error Boundary Scope */}
            <section>
                <h3>4.2 Error Boundary Demo</h3>
                <p>Click the button to mount a component that throws an error.</p>

                {/* Wrap the risky component with ErrorBoundary */}
                <MyErrorBoundary fallback={<h3>⚠️ Safety Net: Error caught successfully!</h3>}>
                    {explode ? <Bomb /> : <button onClick={() => setExplode(true)}>Detonate Bomb</button>}
                </MyErrorBoundary>
            </section>
        </div>
    );
};

export default Part4Demo;