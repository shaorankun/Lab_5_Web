import React, { useState, useMemo, useCallback } from 'react';

// Ex 2.1: Prevent unnecessary re-renders of child when parent state changes
const ListItem = React.memo(({ item, onDelete }) => {
    return (
        <div style={{ padding: '5px', borderBottom: '1px solid #ccc' }}>
            <span>{item.name}</span>
            <button onClick={() => onDelete(item.id)} style={{ marginLeft: '10px' }}>
                Delete
            </button>
        </div>
    );
});

const Dashboard = () => {
    // Generate 10k items for performance testing
    const [items, setItems] = useState(() =>
        Array.from({ length: 10000 }, (_, i) => ({ id: i, name: `Item ${i}` }))
    );
    const [isDark, setIsDark] = useState(false);

    // Ex 2.2: Stabilize function reference to keep React.memo effective
    const handleDelete = useCallback((id) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
    }, []);

    // Ex 2.1: Cache sorting logic; runs only when 'items' changes, not on theme toggle
    const sortedItems = useMemo(() => {
        console.log('Sorting items...'); // Verify optimization in console
        return [...items].sort((a, b) => a.name.localeCompare(b.name));
    }, [items]);

    return (
        <div style={{ background: isDark ? '#333' : '#fff', color: isDark ? '#fff' : '#000', padding: '20px' }}>
            <h2>Performance Dashboard</h2>
            <button onClick={() => setIsDark((prev) => !prev)}>
                Toggle Theme (Current: {isDark ? 'Dark' : 'Light'})
            </button>

            <div style={{ marginTop: '20px' }}>
                {sortedItems.map((item) => (
                    <ListItem key={item.id} item={item} onDelete={handleDelete} />
                ))}
            </div>
        </div>
    );
};

export default Dashboard;