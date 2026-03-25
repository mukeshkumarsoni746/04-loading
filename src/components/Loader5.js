import React from 'react'
import "./Loader5.css"

function Loader5() {
      const dots = Array.from({ length: 25 });
    //   const dots = Array.from({ length: 40 });


    return (
       <div className="loader5-container">

      <div className="grid">
        {dots.map((_, index) => (
          <span
            key={index}
            style={{ animationDelay: `${index * 0.05}s` }}
          ></span>
        ))}
      </div>

      <h2 className="text">AI PROCESSING...</h2>

    </div>

    // <div className="loader5-container">

    //   <div className="t-grid">
    //     {dots.map((_, index) => (
    //       <span
    //         key={index}
    //         style={{ animationDelay: `${index * 0.05}s` }}
    //       ></span>
    //     ))}
    //   </div>

    //   <h2 className="text">TEROTAM AI...</h2>

    // </div>
    )
}

export default Loader5






















































































