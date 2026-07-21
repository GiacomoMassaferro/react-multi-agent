import { useState } from 'react'
import { Form, Button, Spinner, ListGroup, Card } from 'react-bootstrap'
import { callMistral } from '../services/mistralApi'

function ClassicAgent() {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    setLoading(true)
    setError(null)

    try {
      const userMessage = { role: 'user', text: input }
      setMessages(prev => [...prev, userMessage])
      setInput('')

      const response = await callMistral(input)
      setMessages(prev => [...prev, { role: 'assistant', text: response }])
    } catch {
      setError('Errore nella connessione con API. Controlla la chiave API nel file .env')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Card className="mb-4">
        <Card.Header className="bg-info text-white">
          <h4>Chat con Agente Classico</h4>
        </Card.Header>
        <Card.Body>
          <div className="chat-container" style={{ maxHeight: '400px', overflowY: 'auto', marginBottom: '1rem' }}>
            {messages.length === 0 ? (
              <p className="text-muted text-center">Inizia una conversazione...</p>
            ) : (
              <ListGroup variant="flush">
                {messages.map((msg, index) => (
                  <ListGroup.Item 
                    key={index}
                    className={msg.role === 'user' ? 'text-end bg-light' : 'text-start'}
                  >
                    <strong>{msg.role === 'user' ? 'Tu: ' : 'Agente: '}</strong>
                    {msg.text}
                  </ListGroup.Item>
                ))}
              </ListGroup>
            )}
            {loading && (
              <div className="text-center my-3">
                <Spinner animation="border" size="sm" />
              </div>
            )}
            {error && (
              <div className="alert alert-danger">{error}</div>
            )}
          </div>

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Control
                as="textarea"
                rows={3}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Scrivi il tuo messaggio..."
                disabled={loading}
              />
            </Form.Group>
            <Button variant="primary" type="submit" disabled={loading || !input.trim()}>
              {loading ? <><Spinner animation="border" size="sm" /> Invia...</> : 'Invia'}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  )
}

export default ClassicAgent
