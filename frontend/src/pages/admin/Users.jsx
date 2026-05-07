import SimpleCrudPage from '../../components/SimpleCrudPage';

function Users() {
  return (
    <SimpleCrudPage
      title="Users"
      subtitle="Create and manage system users."
      listEndpoint="/User"
      createEndpoint="/User"
      updateEndpoint="/User"
      deleteEndpoint="/User"
      idKey="userId"
      fields={[
        { name: 'firstName', label: 'First name', col: 6 },
        { name: 'lastName', label: 'Last name', col: 6 },
        { name: 'email', label: 'Email', type: 'email', col: 6, disabledWhenEditing: true },
        { name: 'password', label: 'Password', type: 'password', col: 6, disabledWhenEditing: true },
        { name: 'role', label: 'Role', type: 'select', col: 6, disabledWhenEditing: true, options: [
          { label: 'Admin', value: 'Admin' },
          { label: 'Doctor', value: 'Doctor' },
          { label: 'Receptionist', value: 'Receptionist' },
          { label: 'Patient', value: 'Patient' },
          { label: 'Guardian', value: 'Guardian' }
        ]},
        { name: 'phoneNumber', label: 'Phone number', col: 6 },
        { name: 'isActive', label: 'Active', type: 'checkbox', col: 6, checkboxLabel: 'User is active' }
      ]}
      columns={[
        { key: 'userId', label: 'ID' },
        { key: 'firstName', label: 'First name' },
        { key: 'lastName', label: 'Last name' },
        { key: 'email', label: 'Email' },
        { key: 'role', label: 'Role' },
        { key: 'phoneNumber', label: 'Phone' },
        { key: 'isActive', label: 'Active', render: (item) => (item.isActive ? 'Yes' : 'No') }
      ]}
      mapItemToForm={(item) => ({
        firstName: item.firstName || '',
        lastName: item.lastName || '',
        email: item.email || '',
        password: '',
        role: item.role || 'Patient',
        phoneNumber: item.phoneNumber || '',
        isActive: Boolean(item.isActive)
      })}
      buildCreatePayload={(form) => ({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
        role: form.role,
        phoneNumber: form.phoneNumber
      })}
      buildUpdatePayload={(form) => ({
        firstName: form.firstName,
        lastName: form.lastName,
        phoneNo: form.phoneNumber,
        isActive: Boolean(form.isActive)
      })}
    />
  );
}

export default Users;
