import SimpleCrudPage from '../../components/SimpleCrudPage';

function Findings() {
  return (
    <SimpleCrudPage
      title="Doctor Findings"
      subtitle="Create and update session reports."
      listEndpoint="/DoctorFinding"
      createEndpoint="/DoctorFinding/create_finding"
      updateEndpoint="/DoctorFinding"
      deleteEndpoint="/DoctorFinding"
      idKey="findingId"
      fields={[
        { name: 'appointmentId', label: 'Appointment ID', type: 'number', col: 6 },
        { name: 'nextSessionDate', label: 'Next session date', type: 'date', col: 6 },
        { name: 'observations', label: 'Observations', type: 'textarea', col: 12, rows: 3 },
        { name: 'recommendations', label: 'Recommendations', type: 'textarea', col: 12, rows: 3 }
      ]}
      columns={[
        { key: 'findingId', label: 'ID' },
        { key: 'appointmentId', label: 'Appointment' },
        { key: 'observations', label: 'Observations' },
        { key: 'recommendations', label: 'Recommendations' },
        { key: 'nextSessionDate', label: 'Next session' }
      ]}
      mapItemToForm={(item) => ({
        appointmentId: item.appointmentId || '',
        observations: item.observations || '',
        recommendations: item.recommendations || '',
        nextSessionDate: item.nextSessionDate || ''
      })}
      buildCreatePayload={(form) => ({
        appointmentId: Number(form.appointmentId),
        observations: form.observations,
        recommendations: form.recommendations,
        
nextSessionDate:
  form.nextSessionDate &&
  form.nextSessionDate !== ''
    ? form.nextSessionDate
    : null


      })}
      buildUpdatePayload={(form) => ({
        observations: form.observations,
        recommendations: form.recommendations,
        
nextSessionDate:
  form.nextSessionDate &&
  form.nextSessionDate !== ''
    ? form.nextSessionDate
    : null


      })}
    />
  );
}

export default Findings;
