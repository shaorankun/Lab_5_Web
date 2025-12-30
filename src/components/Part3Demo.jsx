import React, { useState } from 'react';
import Tabs from './Tabs';
import Modal from './Modal';

const Part3Demo = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Ex 3.2: Verify event bubbling from Portal
    const handleParentClick = () => {
        console.log('Clicked inside Part3Demo wrapper (Bubbling works!)');
    };

    return (
        <div onClick={handleParentClick} style={{ padding: '20px' }}>
            <h2>Part 3: Advanced Patterns</h2>

            {/* Ex 3.1: Compound Tabs Usage */}
            <Tabs defaultIndex={0}>
                <Tabs.List>
                    <Tabs.Tab index={0}>Tab 1 (React)</Tabs.Tab>
                    <Tabs.Tab index={1}>Tab 2 (Redux)</Tabs.Tab>
                </Tabs.List>
                <hr />
                <Tabs.Panel index={0}>Content for React...</Tabs.Panel>
                <Tabs.Panel index={1}>Content for Redux...</Tabs.Panel>
            </Tabs>

            <hr style={{ margin: '30px 0' }} />

            {/* Ex 3.2: Portal Modal Usage */}
            <div style={{ border: '1px solid red', padding: '10px', overflow: 'hidden' }}>
                <p>This box has overflow: hidden. A normal modal would be clipped.</p>
                <button onClick={() => setIsModalOpen(true)}>Open Portal Modal</button>

                <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                    <h3>I am a Portal Modal</h3>
                    <p>I am rendered in document.body!</p>
                </Modal>
            </div>
        </div>
    );
};

export default Part3Demo;