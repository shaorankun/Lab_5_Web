import React, { useReducer, useEffect } from 'react';

// Starter Logic: Initial State
const initialState = {
    status: 'idle', // 'idle' | 'loading' | 'resolved' | 'rejected'
    data: null,
    error: null,
};

function userReducer(state, action) {
    switch (action.type) {
        case 'FETCH_INIT':
            return { ...state, status: 'loading', error: null };

        case 'FETCH_SUCCESS':
            // FSM Pattern: Prevent transition if not loading
            if (state.status === 'loading') {
                return { ...state, status: 'resolved', data: action.payload };
            }
            return state;

        case 'FETCH_FAILURE':
            // FSM Pattern: Prevent transition if not loading
            if (state.status === 'loading') {
                return { ...state, status: 'rejected', error: action.payload };
            }
            return state;

        default:
            return state;
    }
}

const UserProfile = ({ userId }) => {
    const [state, dispatch] = useReducer(userReducer, initialState);

    useEffect(() => {
        let isMounted = true; // Cleanup flag
        dispatch({ type: 'FETCH_INIT' });

        // Simulating API Call
        fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
            .then((response) => {
                if (!response.ok) throw new Error('Failed to fetch user');
                return response.json();
            })
            .then((data) => {
                if (isMounted) dispatch({ type: 'FETCH_SUCCESS', payload: data });
            })
            .catch((error) => {
                if (isMounted) dispatch({ type: 'FETCH_FAILURE', payload: error.message });
            });

        return () => { isMounted = false; };
    }, [userId]);

    if (state.status === 'loading') return <div>Loading...</div>;
    if (state.status === 'rejected') return <div style={{ color: 'red' }}>Error: {state.error}</div>;
    if (state.status === 'resolved' && state.data) {
        return (
            <div>
                <h2>{state.data.name}</h2>
                <p>Email: {state.data.email}</p>
            </div>
        );
    }

    return <div>No data loaded</div>;
};

export default UserProfile;