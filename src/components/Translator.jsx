import { useState, useEffect, useCallback } from 'react'
import { Form, Button, Spinner, Card, Row, Col } from 'react-bootstrap'
import { translateText } from '../services/mistralApi'

const languageOptions = [
  { code: 'en', name: 'Inglese' },
  { code: 'es', name: 'Spagnolo' },
  { code: 'fr', name: 'Francese' },
  { code: 'de', name: 'Tedesco' },
  { code: 'it', name: 'Italiano' },
  { code: 'pt', name: 'Portoghese' },
  { code: 'ru', name: 'Russo' },
  { code: 'zh', name: 'Cinese' },
  { code: 'ja', name: 'Giapponese' },
  { code: 'ar', name: 'Arabo' },
]

function Translator() {
  const [inputText, setInputText] = useState('')
  const [targetLanguage, setTargetLanguage] = useState('en')
  const [translatedText, setTranslatedText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const translate = useCallback(async () => {
    if (!inputText.trim()) {
      setTranslatedText('')
      return
    }

    setLoading(true)
    setError(null)
    try {
      const translation = await translateText(inputText, targetLanguage)
      setTranslatedText(translation)
    } catch {
      setError('Errore di traduzione. Controlla la chiave API.')
    } finally {
      setLoading(false)
    }
  }, [inputText, targetLanguage])

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      translate()
    }, 1000)

    return () => clearTimeout(debounceTimer)
  }, [translate])

  const handleCopy = () => {
    navigator.clipboard.writeText(translatedText)
  }

  return (
    <div>
      <Card className="mb-4">
        <Card.Header className="bg-warning text-dark">
          <h4>Traduttore Simultaneo</h4>
        </Card.Header>
        <Card.Body>
          <Row>
            <Col md={5}>
              <Form.Group className="mb-3">
                <Form.Label>Testo da tradurre</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={6}
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Inizia a scrivere..."
                  disabled={loading}
                />
              </Form.Group>
            </Col>
            <Col md={2} className="d-flex align-items-center justify-content-center">
              <Button 
                variant="outline-primary"
                onClick={() => {
                  setInputText('')
                  setTranslatedText('')
                }}
                disabled={loading}
              >
                Pulisci
              </Button>
            </Col>
            <Col md={5}>
              <Form.Group className="mb-3">
                <Form.Label>Traduzione ({languageOptions.find(l => l.code === targetLanguage)?.name || targetLanguage})</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={6}
                  value={translatedText}
                  readOnly
                  placeholder={loading ? 'Traduzione in corso...' : 'La traduzione apparirà qui'}
                />
                {translatedText && (
                  <Button 
                    variant="outline-secondary" 
                    size="sm" 
                    className="mt-2"
                    onClick={handleCopy}
                  >
                    Copia
                  </Button>
                )}
              </Form.Group>
            </Col>
          </Row>

          <Row className="mt-3">
            <Col md={5}>
              <Form.Label>Lingua di destinazione</Form.Label>
              <Form.Select
                value={targetLanguage}
                onChange={(e) => setTargetLanguage(e.target.value)}
                disabled={loading}
              >
                {languageOptions.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.name}
                  </option>
                ))}
              </Form.Select>
            </Col>
          </Row>

          {loading && (
            <div className="text-center mt-3">
              <Spinner animation="border" size="sm" /> Traducendo...
            </div>
          )}
          
          {error && (
            <div className="alert alert-danger mt-3">{error}</div>
          )}
        </Card.Body>
      </Card>
    </div>
  )
}

export default Translator
