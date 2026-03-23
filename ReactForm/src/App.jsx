import FormRenderer from "./Form/FormRenderer"
import formConfig from "./Form/formConfig"
import "./App.css"
import ClassBasedForm from "./classBased/components/classBasedForm"
function App() {
  return (
      <FormRenderer formConfig={formConfig.stressTestForm}  />
  )
} 

export default App