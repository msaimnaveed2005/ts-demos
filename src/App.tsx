import Button from './components/Button'

const App = () => {
  return (
    <div>
      <Button label="Click Me" onClick={() => alert('Button clicked!')} disabled={false} />
    </div>
  )
}

export default App