import SimpleCrudPage from '../../components/SimpleCrudPage';

function Therapies() {
  return (
    <SimpleCrudPage
      title="Therapies"
      subtitle="Manage the therapy catalog, duration and costs."
      listEndpoint="/Therapy"
      createEndpoint="/Therapy/createtherapy"
      updateEndpoint="/Therapy"
      deleteEndpoint="/Therapy"
      idKey="therapyId"
      fields={[
        { name: 'name', label: 'Name', col: 6 },
        { name: 'durationMinutes', label: 'Duration minutes', type: 'number', col: 6 },
        { name: 'cost', label: 'Cost', type: 'number', step: '0.01', col: 6 },
        { name: 'description', label: 'Description', type: 'textarea', col: 12, rows: 3 }
      ]}
      columns={[
        { key: 'therapyId', label: 'ID' },
        { key: 'name', label: 'Name' },
        { key: 'durationMinutes', label: 'Duration' },
        { key: 'cost', label: 'Cost', render: (item) => `₹${Number(item.cost || 0).toFixed(2)}` },
        { key: 'description', label: 'Description' }
      ]}
      mapItemToForm={(item) => ({
        name: item.name || '',
        durationMinutes: item.durationMinutes ?? '',
        cost: item.cost ?? '',
        description: item.description || ''
      })}
    />
  );
}

export default Therapies;
