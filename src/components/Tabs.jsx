import React, { createContext, useContext, useState } from 'react';

// 1. Create Context to share state between components
const TabsContext = createContext();

const Tabs = ({ children, defaultIndex = 0 }) => {
    const [activeIndex, setActiveIndex] = useState(defaultIndex);

    // Provide state and setter to children
    return (
        <TabsContext.Provider value={{ activeIndex, setActiveIndex }}>
            <div className="tabs-container">{children}</div>
        </TabsContext.Provider>
    );
};

// --- Sub-components ---

const List = ({ children }) => {
    return <div className="tabs-list" style={{ display: 'flex', gap: '10px' }}>{children}</div>;
};

const Tab = ({ index, children }) => {
    const { activeIndex, setActiveIndex } = useContext(TabsContext);
    const isActive = activeIndex === index;

    return (
        <button
            onClick={() => setActiveIndex(index)}
            style={{ fontWeight: isActive ? 'bold' : 'normal', borderBottom: isActive ? '2px solid blue' : 'none' }}
        >
            {children}
        </button>
    );
};

const Panel = ({ index, children }) => {
    const { activeIndex } = useContext(TabsContext);
    // Only render content if index matches active state
    return activeIndex === index ? <div className="tab-panel">{children}</div> : null;
};

// Attach sub-components to Parent for cleaner import
Tabs.List = List;
Tabs.Tab = Tab;
Tabs.Panel = Panel;

export default Tabs;