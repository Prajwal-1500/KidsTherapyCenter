import SimpleCrudPage from '../../components/SimpleCrudPage';

function Doctors() {
  return (
    <SimpleCrudPage
      title="Doctors"
      subtitle="Create therapist profiles and maintain doctor availability."
      listEndpoint="/Doctor"
      createEndpoint="/Doctor/createdoctor"
      updateEndpoint="/Doctor"
      deleteEndpoint="/Doctor"
      idKey="doctorId"
      fields={[
        { name: 'firstName', label: 'First name', col: 6 },
        { name: 'lastName', label: 'Last name', col: 6 },
        { name: 'email', label: 'Email', type: 'email', col: 6, disabledWhenEditing: true },
        { name: 'password', label: 'Password', type: 'password', col: 6, disabledWhenEditing: true },
        { name: 'phoneNumber', label: 'Phone number', col: 6 },
        { name: 'specialization', label: 'Specialization', col: 6 },
        { name: 'availableDays', label: 'Available days', col: 6, placeholder: 'Mon,Wed,Fri' },
        { name: 'startTime', label: 'Start time', type: 'time', col: 6 },
        { name: 'endTime', label: 'End time', type: 'time', col: 6 },
        { name: 'bio', label: 'Bio', type: 'textarea', col: 12, rows: 3 }
      ]}
      columns={[
        { key: 'doctorId', label: 'ID' },
        { key: 'fullName', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'specialization', label: 'Specialization' },
        { key: 'availableDays', label: 'Days' },
        { key: 'startTime', label: 'Start', render: (item) => String(item.startTime || '').slice(0, 5) },
        { key: 'endTime', label: 'End', render: (item) => String(item.endTime || '').slice(0, 5) }
      ]}
      mapItemToForm={(item) => ({
        firstName: item.firstName || '',
        lastName: item.lastName || '',
        email: item.email || '',
        password: '',
        phoneNumber: item.phoneNumber || '',
        specialization: item.specialization || '',
        availableDays: item.availableDays || '',
        startTime: String(item.startTime || '').slice(0, 5),
        endTime: String(item.endTime || '').slice(0, 5),
        bio: item.bio || ''
      })}
      buildCreatePayload={(form) => ({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
        phoneNumber: form.phoneNumber,
        specialization: form.specialization,
        bio: form.bio,
        availableDays: form.availableDays,
        startTime: form.startTime,
        endTime: form.endTime
      })}
      buildUpdatePayload={(form) => ({
        firstName: form.firstName,
        lastName: form.lastName,
        phoneNumber: form.phoneNumber,
        specialization: form.specialization,
        bio: form.bio,
        availableDays: form.availableDays,
        startTime: form.startTime,
        endTime: form.endTime
      })}
    />
  );
}

export default Doctors;
