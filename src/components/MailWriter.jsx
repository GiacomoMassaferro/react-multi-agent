import { useState } from 'react'
import { Form, Button, Spinner, Card, Row, Col } from 'react-bootstrap'
import { generateEmail } from '../services/mistralApi'

const toneOptions = [
  { value: 'formale', label: 'Formale' },
  { value: 'informale', label: 'Informale' },
  { value: 'tecnico', label: 'Tecnico' },
]

const lengthOptions = [
  { value: 'corto', label: 'Corto' },
  { value: 'medio', label: 'Medio' },
  { value: 'lungo', label: 'Lungo' },
]

function MailWriter() {
  const [topic, setTopic] = useState('')
  const [tone, setTone] = useState('formale')
  const [length, setLength] = useState('medio')
  const [generatedEmail, setGeneratedEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!topic.trim()) return

    setLoading(true)
    setError(null)

    try {
      const email = await generateEmail(topic, tone, length)
      setGeneratedEmail(email)
    } catch {
      setError('Errore nella generazione email. Controlla la chiave API.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedEmail)
  }

  return (
    <div>
      <Card className="mb-4">
        <Card.Header className="bg-success text-white">
          <h4>Generatore di Email</h4>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Argomento dell'email</Form.Label>
              <Form.Control
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Es: Riunione di progetto, Richiesta informazioni..."
                disabled={loading}
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Registro</Form.Label>
                  <Form.Select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    disabled={loading}
                  >
                    {toneOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Lunghezza</Form.Label>
                  <Form.Select
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    disabled={loading}
                  >
                    {lengthOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Button variant="success" type="submit" disabled={loading || !topic.trim()}>
              {loading ? <><Spinner animation="border" size="sm" /> Genera...</> : 'Genera Email'}
            </Button>
          </Form>

          {error && (
            <div className="alert alert-danger mt-3">{error}</div>
          )}

          {generatedEmail && (
            <Card className="mt-4">
              <Card.Header className="bg-light">
                <div className="d-flex justify-content-between align-items-center">
                  <span>Email Generata</span>
                  <Button variant="outline-secondary" size="sm" onClick={handleCopy}>
                    Copia
                  </Button>
                </div>
              </Card.Header>
              <Card.Body>
                <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit' }}>
                  {generatedEmail}
                </pre>
              </Card.Body>
            </Card>
          )}
        </Card.Body>
      </Card>
    </div>
  )
}

export default MailWriter
