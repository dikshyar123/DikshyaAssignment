import React, { useState } from 'react';
import { Tabs } from '@mantine/core';
import ActionsTab from './ActionsTab';
import SubletsTab from './SubletsTab';
import ServicesTab from './ServicesTab';
import TotalsTab from './TotalsTab';
import OtherTab from './OtherTab';

export default function TabsContainer() {
  const [value, setValue] = useState('actions');

  return (
    <div className="mt-6">
      <Tabs value={value} onChange={setValue}>
        <Tabs.List>
          <Tabs.Tab value="actions">Actions</Tabs.Tab>
          <Tabs.Tab value="sublets">Sublets</Tabs.Tab>
          <Tabs.Tab value="services">Services</Tabs.Tab>
          <Tabs.Tab value="totals">Totals</Tabs.Tab>
          <Tabs.Tab value="other">Other</Tabs.Tab>
        </Tabs.List>

        <div className="mt-4">
          {value === 'actions' && <ActionsTab />}
          {value === 'sublets' && <SubletsTab />}
          {value === 'services' && <ServicesTab />}
          {value === 'totals' && <TotalsTab />}
          {value === 'other' && <OtherTab />}
        </div>
      </Tabs>
    </div>
  );
}
