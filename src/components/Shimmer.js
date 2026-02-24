const Shimmer = ()=>{
    const cards = [...Array(16)]
    return (
        <>
        <div className="shimmer-container">
          {
            cards.map((_, index)=>(
              <div key = {index} className="shimmer-card"/>
            ))
          }
        </div>
        </>
    )
}

export default Shimmer