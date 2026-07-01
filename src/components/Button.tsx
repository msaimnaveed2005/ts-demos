const Button = (props:{label:string; onClick:any; disabled:boolean}) => {
  return (
    <div>
        <button onClick={props.onClick}>
            {props.label}
        </button>
        <button onClick={() => {}} disabled={true}>
         Also,{props.label}
        </button>
    </div>
  )
}

export default Button