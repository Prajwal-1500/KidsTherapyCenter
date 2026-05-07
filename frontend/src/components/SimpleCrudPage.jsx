
import { useEffect, useState } from 'react';
import { Alert, Badge, Button, Card, Col, Form, Row, Spinner, Table } from 'react-bootstrap';
import { FaEdit, FaTrash, FaSave, FaTimes } from 'react-icons/fa';
import http from '../api/http';

const buildInitialForm = (fields, initialForm = {}) =>
  fields.reduce((acc, field) => {
    acc[field.name] = initialForm[field.name] ?? field.defaultValue ?? '';
    return acc;
  }, {});

function SimpleCrudPage({
  title,
  subtitle,
  listEndpoint,
  createEndpoint,
  updateEndpoint,
  deleteEndpoint,
  idKey = 'id',
  fields = [],
  columns = [],
  initialForm = {},
  mapItemToForm,
  buildCreatePayload = (form) => form,
  buildUpdatePayload = (form) => form,
  canCreate = true,
  canEdit = true,
  canDelete = true,
  rowActions = [],
  extraTopActions = null
}) {

  // FIXED
  const [form, setForm] = useState(() =>
    buildInitialForm(fields, initialForm)
  );

  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

const load = async () => {
  setLoading(true);
  setError('');

  try {

    const res = await http.get(listEndpoint);

    let data = res.data;

    // ASP.NET nested array handling
    if (data?.$values) {
      data = data.$values;
    }

    // normal fallback
    if (!Array.isArray(data)) {
      data = [];
    }

    setItems(data);

  } catch (err) {

    console.error(err);

    setError(
      err?.response?.data ||
      err.message ||
      'Failed to load data'
    );

  } finally {
    setLoading(false);
  }
};



  useEffect(() => {
    load();
  }, [listEndpoint]);

  const reset = () => {
    setEditingItem(null);

    // FIXED
    setForm(buildInitialForm(fields, initialForm));
  };

  const onEdit = (item) => {
    setEditingItem(item);

    setForm(
      mapItemToForm
        ? mapItemToForm(item)
        : buildInitialForm(fields, item)
    );

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const onDelete = async (item) => {
    const id = item[idKey];

    if (!window.confirm('Delete this record?')) return;

    try {
      await http.delete(`${deleteEndpoint}/${id}`);
      await load();
    } catch (err) {
      alert(err?.response?.data || err.message || 'Delete failed');
    }
  };

  const submit = async (e) => {
    e.preventDefault();

    if (!createEndpoint && !updateEndpoint) return;

    setSaving(true);
    setError('');

    try {
      if (editingItem) {
        const id = editingItem[idKey];
        const payload = buildUpdatePayload(form, editingItem);

        await http.put(`${updateEndpoint}/${id}`, payload);

      } else {
        const payload = buildCreatePayload(form);

        await http.post(createEndpoint, payload);
      }

      await load();
      reset();

    } catch (err) {
      setError(
        err?.response?.data?.message ||
        err?.response?.data ||
        err.message ||
        'Save failed'
      );

    } finally {
      setSaving(false);
    }
  };

  const filtered = items.filter((item) => {
    if (!search) return true;

    return JSON.stringify(item)
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  return (
    <div>

      <div className="d-flex flex-wrap gap-3 align-items-center justify-content-between mb-4">
        <div>
          <h2 className="mb-1 page-title fw-bold">
            {title}
          </h2>

          {subtitle && (
            <div className="text-muted">
              {subtitle}
            </div>
          )}
        </div>

        <div className="d-flex gap-2 flex-wrap">
          <Form.Control
            style={{ minWidth: 220 }}
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <Button
            variant="outline-secondary"
            onClick={load}
          >
            Refresh
          </Button>

          {extraTopActions}
        </div>
      </div>

      {error && (
        <Alert variant="danger">
          {String(error)}
        </Alert>
      )}

      {canCreate && (createEndpoint || updateEndpoint) && (
        <Card className="card-soft mb-4">
          <Card.Body>

            <div className="d-flex align-items-center justify-content-between mb-3">
              <h5 className="mb-0">
                {editingItem ? 'Edit record' : 'Add new record'}
              </h5>

              {editingItem && (
                <Badge bg="warning" text="dark">
                  Editing #{editingItem[idKey]}
                </Badge>
              )}
            </div>

            <Form onSubmit={submit}>
              <Row className="g-3">

                {fields.map((field) => {
                  const value = form[field.name] ?? '';

                  const isDisabled =
                    Boolean(field.disabledWhenEditing && editingItem) ||
                    Boolean(field.disabled);

                  return (
                    <Col md={field.col || 6} key={field.name}>

                      <Form.Group>
                        <Form.Label>
                          {field.label}
                        </Form.Label>

                        {field.type === 'textarea' ? (

                          <Form.Control
                            as="textarea"
                            rows={field.rows || 3}
                            value={value}
                            disabled={isDisabled}
                            placeholder={field.placeholder || ''}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                [field.name]: e.target.value
                              }))
                            }
                          />

                        ) : field.type === 'select' ? (

                          <Form.Select
                            value={value}
                            disabled={isDisabled}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                [field.name]: e.target.value
                              }))
                            }
                          >
                            <option value="">
                              {field.placeholder || `Select ${field.label}`}
                            </option>

                            {(field.options || []).map((opt) => (
                              <option
                                key={String(opt.value)}
                                value={opt.value}
                              >
                                {opt.label}
                              </option>
                            ))}
                          </Form.Select>

                        ) : field.type === 'checkbox' ? (

                          <Form.Check
                            checked={Boolean(value)}
                            disabled={isDisabled}
                            label={field.checkboxLabel || field.label}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                [field.name]: e.target.checked
                              }))
                            }
                          />

                        ) : (

                          <Form.Control
                            type={field.type || 'text'}
                            step={field.step}
                            value={value}
                            disabled={isDisabled}
                            placeholder={field.placeholder || ''}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                [field.name]: e.target.value
                              }))
                            }
                          />

                        )}

                        {field.helpText && (
                          <Form.Text muted>
                            {field.helpText}
                          </Form.Text>
                        )}

                      </Form.Group>

                    </Col>
                  );
                })}

                <Col xs={12} className="d-flex gap-2">

                  <Button
                    type="submit"
                    className="btn-brand"
                    disabled={saving}
                  >
                    {saving ? (
                      <>
                        <Spinner size="sm" className="me-2" />
                        Saving...
                      </>
                    ) : (
                      <>
                        <FaSave className="me-2" />
                        {editingItem ? 'Update' : 'Save'}
                      </>
                    )}
                  </Button>

                  {editingItem && (
                    <Button
                      variant="outline-secondary"
                      onClick={reset}
                    >
                      <FaTimes className="me-2" />
                      Cancel
                    </Button>
                  )}

                </Col>

              </Row>
            </Form>

          </Card.Body>
        </Card>
      )}

      <Card className="card-soft">
        <Card.Body>

          {loading ? (

            <div className="py-5 text-center">
              <Spinner animation="border" />
            </div>

          ) : (

            <Table responsive hover className="align-middle">

              <thead>
                <tr>

                  {columns.map((col) => (
                    <th key={col.key}>
                      {col.label}
                    </th>
                  ))}

                  {(canEdit || canDelete || rowActions.length > 0) && (
                    <th>Actions</th>
                  )}

                </tr>
              </thead>

              <tbody>

                {filtered.length === 0 ? (

                  <tr>
                    <td
                      colSpan={columns.length + 1}
                      className="text-center text-muted py-5"
                    >
                      No records found
                    </td>
                  </tr>

                ) : filtered.map((item) => (

                  <tr key={item[idKey] ?? JSON.stringify(item)}>

                    {columns.map((col) => (
                      <td key={col.key}>
                        {col.render
                          ? col.render(item)
                          : String(item[col.key] ?? '-')}
                      </td>
                    ))}

                    {(canEdit || canDelete || rowActions.length > 0) && (
                      <td>

                        <div className="d-flex flex-wrap gap-2">

                          {rowActions.map((action, index) => (
                            <Button
                              key={index}
                              size="sm"
                              variant={action.variant || 'secondary'}
                              onClick={() => action.onClick(item)}
                            >
                              {action.icon
                                ? <action.icon className="me-1" />
                                : null}

                              {action.label}
                            </Button>
                          ))}

                          {canEdit && (
                            <Button
                              size="sm"
                              variant="warning"
                              onClick={() => onEdit(item)}
                            >
                              <FaEdit className="me-1" />
                              Edit
                            </Button>
                          )}

                          {canDelete && (
                            <Button
                              size="sm"
                              variant="danger"
                              onClick={() => onDelete(item)}
                            >
                              <FaTrash className="me-1" />
                              Delete
                            </Button>
                          )}

                        </div>

                      </td>
                    )}

                  </tr>

                ))}

              </tbody>

            </Table>

          )}

        </Card.Body>
      </Card>

    </div>
  );
}

export default SimpleCrudPage;

