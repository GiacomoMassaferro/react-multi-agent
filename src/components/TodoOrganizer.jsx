import { useState } from 'react'
import { Form, Button, Spinner, Card, ListGroup, Badge, Row, Col } from 'react-bootstrap'
import { extractTodos } from '../services/mistralApi'

const priorityColors = {
  alta: 'danger',
  media: 'warning',
  bassa: 'success',
}

function TodoOrganizer() {
  const [inputText, setInputText] = useState('')
  const [fileContent, setFileContent] = useState('')
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleTextSubmit = async (e) => {
    e.preventDefault()
    if (!inputText.trim() && !fileContent.trim()) return

    await processText(inputText || fileContent)
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      setFileContent(event.target.result)
      setInputText('')
    }
    reader.readAsText(file)
  }

  const processText = async (text) => {
    setLoading(true)
    setError(null)

    try {
      const result = await extractTodos(text)
      setTodos(result.todos || [])
    } catch {
      setError('Errore estrazione to-do. Controlla la chiave API.')
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveTodo = (index) => {
    setTodos(prev => prev.filter((_, i) => i !== index))
  }

  return (
    <div>
      <Card className="mb-4">
        <Card.Header className="bg-dark text-white">
          <h4>Organizzatore To-Do</h4>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleTextSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Incollare testo o caricare file</Form.Label>
              <Form.Control
                as="textarea"
                rows={5}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Incollare il testo da analizzare..."
                disabled={loading}
              />
            </Form.Group>

            <Row className="mb-3">
              <Col md={6}>
                <Form.Group controlId="formFile">
                  <Form.Label>Oppure carica un file di testo</Form.Label>
                  <Form.Control
                    type="file"
                    accept=".txt,.md,.docx"
                    onChange={handleFileChange}
                    disabled={loading}
                  />
                </Form.Group>
              </Col>
              <Col md={6} className="d-flex align-items-end">
                <Button 
                  variant="primary" 
                  type="submit" 
                  disabled={loading || (!inputText.trim() && !fileContent.trim())}
                >
                  {loading ? <><Spinner animation="border" size="sm" /> Estrazione...</> : 'Estrai To-Do'}
                </Button>
              </Col>
            </Row>
          </Form>

          {error && (
            <div className="alert alert-danger">{error}</div>
          )}

          {todos.length > 0 && (
            <Card className="mt-4">
              <Card.Header className="bg-light">
                <h5>To-Do Estratte ({todos.length})</h5>
              </Card.Header>
              <Card.Body>
                <ListGroup variant="flush">
                  {todos.map((todo, index) => (
                    <ListGroup.Item 
                      key={index}
                      className="d-flex justify-content-between align-items-center"
                    >
                      <div>
                        <Badge 
                          bg={priorityColors[todo.priority?.toLowerCase()] || 'secondary'}
                          className="me-2"
                        >
                          {todo.priority || 'media'}
                        </Badge>
                        <span>{todo.text}</span>
                      </div>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleRemoveTodo(index)}
                      >
                        Rimuovi
                      </Button>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </Card.Body>
            </Card>
          )}

          {todos.length === 0 && !loading && (inputText.trim() || fileContent.trim()) && (
            <div className="alert alert-info mt-3">
              Inserisci del testo e clicca "Estrai To-Do" per iniziare
            </div>
          )}
        </Card.Body>
      </Card>
    </div>
  )
}

export default TodoOrganizer
