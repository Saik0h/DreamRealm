const Input = ({...props}: & React.InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <input {...props} className="px-4 py-2 border border-gray-300 rounded" placeholder="Enter text" />
  )
}

export default Input