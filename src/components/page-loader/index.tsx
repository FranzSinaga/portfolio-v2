import './style.css'

const PageLoader = () => {
  return (
    /* From Uiverse.io by davidhbt */
    <div className='loader'>
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} className='circle bg-signal' />
      ))}
    </div>
  )
}

export default PageLoader
