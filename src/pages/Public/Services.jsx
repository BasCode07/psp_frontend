import React, { useEffect, useState } from "react";
import publicService from "../../api/publicService";

// Helper function to format the currency
const formatCurrency = (val) => {
  return "₦" + Number(val).toLocaleString();
};

// Simple icon mapping (you might need a library like FontAwesome or use custom SVGs)
const getServiceIcon = (title) => {
  const lowerTitle = title.toLowerCase();
  if (lowerTitle.includes("water")) return "💧";
  if (lowerTitle.includes("sanitation") || lowerTitle.includes("waste")) return "🗑️";
  if (lowerTitle.includes("electricity") || lowerTitle.includes("power")) return "⚡";
  if (lowerTitle.includes("internet") || lowerTitle.includes("data")) return "📶";
  return "🛠️";
};

export default function Services() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await publicService.services();
        setList(res.services || res);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="fw-bolder text-dark">Our Public Services</h1>
        <p className="lead text-muted">
          Explore the range of utility services we provide to your community, along with the monthly billing rates.
        </p>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading services...</span>
          </div>
        </div>
      ) : list.length === 0 ? (
        <div className="alert alert-info text-center py-4 rounded-4">
          <h4 className="alert-heading">No Services Available</h4>
          <p className="mb-0">Please check back later or contact support for more information.</p>
        </div>
      ) : (
        <div className="row g-4">
          {list.map(s => (
            <div key={s._id} className="col-lg-4 col-md-6">
              <div className="card h-100 border-0 shadow-lg rounded-4 overflow-hidden service-card">
                
                {/* Header with Icon and Title */}
                <div className="card-body p-4">
                  <div className="d-flex align-items-center mb-3">
                    <div 
                      className="rounded-circle bg-primary bg-opacity-10 text-primary p-3 me-3"
                      style={{ fontSize: "1.5rem" }}
                    >
                      {getServiceIcon(s.title)}
                    </div>
                    <h4 className="card-title fw-bold mb-0">{s.title}</h4>
                  </div>
                  
                  {/* Description */}
                  <p className="card-text text-muted mb-4">{s.description}</p>
                </div>

                {/* Footer with Price */}
                <div className="card-footer bg-light border-0 p-4 d-flex justify-content-between align-items-center">
                  <div>
                    <small className="text-uppercase text-secondary fw-semibold">Monthly Rate</small>
                    <h3 className="fw-bolder text-dark mb-0">{formatCurrency(s.price)}</h3>
                  </div>
                  <button className="btn btn-outline-primary rounded-pill px-4 fw-semibold" disabled>
                    Learn More
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}





// import React, {useEffect, useState} from "react";
// import publicService from "../../api/publicService";

// export default function Services(){
//   const [list,setList] = useState([]);

//   useEffect(()=> {
//     (async ()=> {
//       try {
//         const res = await publicService.services();
//         setList(res.services || res);
//       } catch (err) { console.error(err); }
//     })();
//   },[]);

//   return (
//     <div>
//       <h4>Our Services</h4>
//       {list.length === 0 ? <p>No services found</p> : (
//         <div className="row">
//           {list.map(s => (
//             <div key={s._id} className="col-md-6 mb-3">
//               <div className="card p-3 h-100">
//                 <h5>{s.title}</h5>
//                 <p>{s.description}</p>
//                 <div className="fw-bold">₦{s.price}</div>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }
