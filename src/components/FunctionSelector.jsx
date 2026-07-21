import { useState } from 'react'
import { Dropdown, DropdownButton } from 'react-bootstrap'
import ClassicAgent from './ClassicAgent'
import MailWriter from './MailWriter'
import Translator from './Translator'
import TodoOrganizer from './TodoOrganizer'

const functions = {
  classic: { name: 'Agente Classico', component: ClassicAgent },
  mail: { name: 'Scrittura Mail', component: MailWriter },
  translator: { name: 'Traduttore', component: Translator },
  todo: { name: 'Organizzatore To-Do', component: TodoOrganizer },
}

function FunctionSelector() {
  const [selectedFunction, setSelectedFunction] = useState('classic')

  const SelectedComponent = functions[selectedFunction].component

  return (
    <div className="container mt-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h2 className="text-center m-0">Agente Multi-Funzione</h2>
            </div>
            <div className="card-body">
              <div className="d-flex justify-content-center mb-4">
                <DropdownButton
                  id="function-selector"
                  title={functions[selectedFunction].name}
                  variant="outline-primary"
                  onSelect={(eventKey) => setSelectedFunction(eventKey)}
                >
                  {Object.entries(functions).map(([key, func]) => (
                    <Dropdown.Item key={key} eventKey={key}>
                      {func.name}
                    </Dropdown.Item>
                  ))}
                </DropdownButton>
              </div>
              
              <div className="function-container">
                <SelectedComponent />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FunctionSelector
