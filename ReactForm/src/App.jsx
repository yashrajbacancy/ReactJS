import FormRenderer from "./Form/FormRenderer"
import FormContextProvider from "./Form/FormContextProvider"
import formConfig from "./Form/formConfig"
import "./App.css"
function App() {
  return (
    <FormContextProvider formConfig={formConfig.registrationForm}>
      <FormRenderer />
    </FormContextProvider>
  )
}

export default App