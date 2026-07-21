import axios from 'axios'

const apiKey = import.meta.env.VITE_MISTRAL_API_KEY
const apiUrl = import.meta.env.VITE_MISTRAL_API_URL || 'https://api.mistral.ai/v1'

const client = axios.create({
  baseURL: apiUrl,
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`,
  },
})

export const callMistral = async (prompt, options = {}) => {
  try {
    const response = await client.post('/chat/completions', {
      model: 'mistral-small-latest',
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: options.temperature !== undefined ? options.temperature : 0.7,
      max_tokens: options.maxTokens !== undefined ? options.maxTokens : 500,
      top_p: options.topP !== undefined ? options.topP : 1.0,
    })
    return response.data.choices[0].message.content
  } catch (error) {
    console.error('Error calling Mistral API:', error)
    if (error.response) {
      console.error('Response data:', error.response.data)
      console.error('Response status:', error.response.status)
      console.error('Response headers:', error.response.headers)
    }
    throw error
  }
}

export const translateText = async (text, targetLanguage = 'en') => {
  if (!text?.trim()) return ''
  const prompt = `Traduci il seguente testo in ${targetLanguage} mantenendo il tono originale: ${text}`
  return callMistral(prompt, { temperature: 0.3, maxTokens: 500 })
}

export const generateEmail = async (topic, tone = 'formale', length = 'medio') => {
  if (!topic?.trim()) return ''
  
  const toneMap = {
    formale: 'formale e professionale',
    informale: 'amichevole e informale',
    tecnico: 'tecnico e preciso',
  }

  const lengthMap = {
    corto: 'breve (massimo 50 parole)',
    medio: 'di media lunghezza (100-150 parole)',
    lungo: 'dettagliato (200-300 parole)',
  }

  const maxTokensMap = { corto: 200, medio: 400, lungo: 600 }

  const prompt = `Scrivi un'email su: ${topic}. Usa un tono ${toneMap[tone]} e rendila ${lengthMap[length]}.`
  
  return callMistral(prompt, { 
    temperature: 0.7, 
    maxTokens: maxTokensMap[length] || 500 
  })
}

export const extractTodos = async (text) => {
  if (!text?.trim()) return { todos: [] }
  
  const prompt = `Analizza il seguente testo e estrai tutte le azioni, compiti o to-do list. Restituisci SOLO un array JSON con oggetti nel formato: [{"text": "testo del compito", "priority": "alta"}]. Non aggiungere altre spiegazioni. Testo: ${text}`
  
  try {
    const response = await callMistral(prompt, { temperature: 0.2, maxTokens: 500 })
    
    const jsonMatch = response.match(/\[[\s\S]*\]/)
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0])
      } catch {
        // Fallback
      }
    }
    
    return { todos: text.split('\n').filter(t => t.trim()).map(t => ({ text: t.trim(), priority: 'media' })) }
  } catch (error) {
    console.error('Error extracting todos:', error)
    return { todos: [] }
  }
}
