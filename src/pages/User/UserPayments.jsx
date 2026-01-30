import React, { useEffect, useState } from "react";
import { Modal, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import paymentService from "../../api/paymentService";
import { useAuth } from "../../context/AuthContext";

export default function UserPayments() {
    const { user } = useAuth();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [amount, setAmount] = useState("");
  const [month, setMonth] = useState("");
  const [months, setMonths] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Helper for consistent currency formatting
  const formatCurrency = (val) => {
    return "₦" + Number(val).toLocaleString();
  };

  useEffect(() => {
    async function fetchPayments() {
      try {
        const data = await paymentService.myPayments();
        setPayments(data.payments || data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    setMonths([
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ]);

    fetchPayments();
  }, []);

  async function handlePayment(e) {
    e.preventDefault();

      const userId = user?.id || user?._id; 
    if (!userId) {
      alert("User session not found. Please log in.");
      return;
    }

    try {
      
      await paymentService.pay(userId,{ monthPaidFor: month, amountPaid: Number(amount) });
      const data = await paymentService.myPayments();
      setPayments(data.payments || data);
      setAmount("");
      setMonth("");
      alert("Payment Successful!");
    } catch (err) {
      alert(err.message || "Payment failed");
    }
  }

  function openDetails(payment) {
    setSelectedPayment(payment);
    setShowModal(true);
  }

  function closeDetails() {
    setSelectedPayment(null);
    setShowModal(false);
  }

  return (
    <div className="container py-5" style={{ maxWidth: "1000px" }}>
      {/* Header & Back Button */}
      <div className="d-flex align-items-center mb-4">
        <Link 
          to="/user/profile" 
          className="btn btn-outline-secondary btn-sm me-3 rounded-circle d-flex align-items-center justify-content-center"
          style={{ width: "32px", height: "32px" }}
        >
          <span>&larr;</span>
        </Link>
        <div>
          <h3 className="fw-bold m-0">Payments & History</h3>
          <p className="text-muted m-0 small">Manage your billing and view receipts</p>
        </div>
      </div>

      {/* Make Payment Section */}
      <div className="card border-0 shadow-sm rounded-4 mb-5 overflow-hidden">
        <div className="card-header bg-primary bg-gradient text-white p-3 border-0">
          <h5 className="mb-0 fw-semibold">Make a New Payment</h5>
        </div>
        <div className="card-body p-4 bg-light">
          <form onSubmit={handlePayment} className="row g-3 align-items-center">
            
            {/* Month Select */}
            <div className="col-md-5">
              <div className="form-floating">
                <select 
                  className="form-select border-0 shadow-sm" 
                  id="monthSelect"
                  value={month} 
                  onChange={e => setMonth(e.target.value)} 
                  required
                >
                  <option value="">Choose month...</option>
                  {months.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
                <label htmlFor="monthSelect">Payment For (Month)</label>
              </div>
            </div>

            {/* Amount Input */}
            <div className="col-md-5">
              <div className="input-group shadow-sm rounded-2 overflow-hidden">
                <span className="input-group-text border-0 bg-white text-muted">₦</span>
                <div className="form-floating flex-grow-1">
                  <input 
                    type="number" 
                    className="form-control border-0" 
                    id="amountInput"
                    placeholder="Amount" 
                    value={amount} 
                    onChange={e => setAmount(e.target.value)} 
                    required 
                  />
                  <label htmlFor="amountInput">Amount</label>
                </div>
              </div>
            </div>

            <div className="col-md-2">
              <button className="btn btn-primary w-100 py-3 rounded-3 fw-bold shadow-sm">
                Pay Now
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* History Section */}
      <h5 className="fw-bold mb-3 ps-1">Transaction History</h5>
      
      {loading ? (
        <div className="text-center py-5 text-muted">
          <div className="spinner-border spinner-border-sm me-2"></div>
          Loading transactions...
        </div>
      ) : payments.length === 0 ? (
        <div className="alert alert-light border text-center py-5 rounded-4">
          <p className="mb-0 text-muted">No payment history found.</p>
        </div>
      ) : (
        <div className="row g-3">
          {payments.map(p => (
            <div key={p._id || p.createdAt} className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm rounded-4 transition-card">
                <div className="card-body p-4 d-flex flex-column">
                  
                  {/* Card Header: Month & Badge */}
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <small className="text-uppercase text-muted fw-bold" style={{fontSize: "0.75rem"}}>Paid For</small>
                      <h5 className="fw-bold text-primary mb-0">{p.monthPaidFor}</h5>
                    </div>
                    <span className="badge bg-success bg-opacity-10 text-success rounded-pill px-3 py-2">
                      Success
                    </span>
                  </div>

                  {/* Amount Display */}
                  <div className="mb-4">
                     <h2 className="mb-0 fw-bold">{formatCurrency(p.amountPaid)}</h2>
                     <small className="text-muted">
                       Date: {new Date(p.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                     </small>
                  </div>

                  {/* Footer Action */}
                  <div className="mt-auto">
                    <Button 
                      variant="outline-primary" 
                      className="w-100 rounded-pill border-2 fw-semibold" 
                      size="sm" 
                      onClick={() => openDetails(p)}
                    >
                      View Receipt Details
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modern Modal */}
      {selectedPayment && (
        <Modal show={showModal} onHide={closeDetails} centered size="lg">
          <Modal.Header closeButton className="border-0 pb-0">
            <div>
              <Modal.Title className="fw-bold">Payment Receipt</Modal.Title>
              <p className="text-muted small mb-0">Transaction ID: {selectedPayment._id || "N/A"}</p>
            </div>
          </Modal.Header>
          <Modal.Body className="p-4">
            
            {/* Summary Box */}
            <div className="bg-light p-4 rounded-3 text-center mb-4 border border-dashed">
              <p className="mb-1 text-muted text-uppercase small fw-bold">Amount Paid</p>
              <h1 className="display-4 fw-bold text-dark mb-0">{formatCurrency(selectedPayment.amountPaid)}</h1>
              <span className="badge bg-success mt-2">Paid on {new Date(selectedPayment.createdAt).toLocaleString()}</span>
            </div>

            <div className="row g-4">
              {/* User Details Column */}
              <div className="col-md-6">
                <h6 className="text-primary fw-bold text-uppercase border-bottom pb-2 mb-3">Payer Details</h6>
                <div className="mb-2"><small className="text-muted d-block">Name</small> <strong>{selectedPayment.name}</strong></div>
                <div className="mb-2"><small className="text-muted d-block">Account No.</small> <span className="font-monospace bg-light px-1">{selectedPayment.account}</span></div>
                <div className="mb-2"><small className="text-muted d-block">Address</small> <span>{selectedPayment.houseNumber} {selectedPayment.street}</span></div>
              </div>

              {/* Financial Details Column */}
              <div className="col-md-6">
                <h6 className="text-primary fw-bold text-uppercase border-bottom pb-2 mb-3">Balance Details</h6>
                <div className="d-flex justify-content-between mb-2 border-bottom border-light pb-2">
                  <span className="text-muted">Outstanding Before</span>
                  <span>{formatCurrency(selectedPayment.outstandingBefore)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2 border-bottom border-light pb-2">
                   <span className="text-muted">Required Amount</span>
                   <span>{formatCurrency(selectedPayment.requiredAmount)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2 pt-1">
                   <span className="fw-bold">Outstanding After</span>
                   <span className="fw-bold text-danger">{formatCurrency(selectedPayment.outstandingAfter)}</span>
                </div>
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer className="border-0 pt-0 pb-4 pe-4">
            <Button variant="light" onClick={closeDetails} className="px-4">Close</Button>
            {/* Optional: Add a print button here in the future */}
            <Button variant="dark" onClick={() => window.print()} className="px-4">Print</Button>
          </Modal.Footer>
        </Modal>
      )}
    </div>
  );
}










// import React, { useEffect, useState } from "react";
// import { Modal, Button } from "react-bootstrap";
// import paymentService from "../../api/paymentService";
// import { Link } from "react-router-dom";

// export default function UserPayments() {
//   const [payments, setPayments] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [amount, setAmount] = useState("");
//   const [month, setMonth] = useState("");
//   const [months, setMonths] = useState([]);
//   const [selectedPayment, setSelectedPayment] = useState(null);
//   const [showModal, setShowModal] = useState(false);

//   useEffect(() => {
//     async function fetchPayments() {
//       try {
//         const data = await paymentService.myPayments();
//         setPayments(data.payments || data);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     }

//     setMonths([
//       "January","February","March","April","May","June",
//       "July","August","September","October","November","December"
//     ]);

//     fetchPayments();
//   }, []);

//   async function handlePayment(e) {
//     e.preventDefault();
//     try {
//       await paymentService.pay({ monthPaidFor: month, amountPaid: Number(amount) });
//       const data = await paymentService.myPayments();
//       setPayments(data.payments || data);
//       setAmount("");
//       setMonth("");
//     } catch (err) {
//       alert(err.message || "Payment failed");
//     }
//   }

//   function openDetails(payment) {
//     setSelectedPayment(payment);
//     setShowModal(true);
//   }

//   function closeDetails() {
//     setSelectedPayment(null);
//     setShowModal(false);
//   }

//   return (
//     <div>
//           <div className="mb-3">
//         <Link to="/user/profile" className="btn btn-dark btn-sm">⬅ Back to Profile</Link>
//       </div>
//       <h4 className="mb-3">Make Payment</h4>
//       <div className="card p-3 mb-4">
//         <form onSubmit={handlePayment} className="row g-2">
//           <div className="col-md-6">
//             <select className="form-select" value={month} onChange={e => setMonth(e.target.value)} required>
//               <option value="">Select Month</option>
//               {months.map(m => <option key={m} value={m}>{m}</option>)}
//             </select>
//           </div>
//           <div className="col-md-4">
//             <input className="form-control" placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} required />
//           </div>
//           <div className="col-md-2">
//             <button className="btn btn-success w-100">Pay</button>
//           </div>
//         </form>
//       </div>

//       <h4 className="mb-3">Payment History</h4>
//       {loading ? <p>Loading...</p> : (
//         payments.length === 0 ? <p>No payments yet</p> : (
//           <div className="row g-3">
//             {payments.map(p => (
//               <div key={p._id || p.createdAt} className="col-md-4">
//                 <div className="card shadow-sm">
//                   <div className="card-body">
//                     <h5 className="card-title">{p.monthPaidFor} — ₦{p.amountPaid}</h5>
//                     <p className="card-text text-muted">Paid on {new Date(p.createdAt).toLocaleDateString()}</p>
//                     <Button variant="primary" size="sm" onClick={() => openDetails(p)}>View Details</Button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )
//       )}

//       {/* Modal for Payment Details */}
//       {selectedPayment && (
//         <Modal show={showModal} onHide={closeDetails} centered>
//           <Modal.Header closeButton>
//             <Modal.Title>Payment Details — {selectedPayment.monthPaidFor}</Modal.Title>
//           </Modal.Header>
//           <Modal.Body>
//             <ul className="list-group list-group-flush">
//               <li className="list-group-item"><strong>Name:</strong> {selectedPayment.name}</li>
//               <li className="list-group-item"><strong>Email:</strong> {selectedPayment.email}</li>
//               <li className="list-group-item"><strong>Account:</strong> {selectedPayment.account}</li>
//               <li className="list-group-item"><strong>House Number:</strong> {selectedPayment.houseNumber || "-"}</li>
//               <li className="list-group-item"><strong>Street:</strong> {selectedPayment.street}</li>
//               <li className="list-group-item"><strong>Required Amount:</strong> ₦{selectedPayment.requiredAmount}</li>
//               <li className="list-group-item"><strong>Outstanding Before:</strong> ₦{selectedPayment.outstandingBefore}</li>
//               <li className="list-group-item"><strong>Outstanding After:</strong> ₦{selectedPayment.outstandingAfter}</li>
//               <li className="list-group-item"><strong>Paid Amount:</strong> ₦{selectedPayment.amountPaid}</li>
//               <li className="list-group-item"><strong>Paid At:</strong> {new Date(selectedPayment.createdAt).toLocaleString()}</li>
//             </ul>
//           </Modal.Body>
//           <Modal.Footer>
//             <Button variant="secondary" onClick={closeDetails}>Close</Button>
//           </Modal.Footer>
//         </Modal>
//       )}
//     </div>
//   );
// }

