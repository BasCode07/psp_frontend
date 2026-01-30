
import React, { useEffect, useState, useMemo } from "react";
import adminService from "../../api/adminService";
import paymentService from "../../api/paymentService";
import { toast } from "react-toastify";

// 1. Loading Spinner Component
const LoadingSpinner = () => (
  <div className="text-center p-5">
    <div className="spinner-border text-primary" role="status">
      <span className="visually-hidden">Loading...</span>
    </div>
    <p className="mt-2 text-muted">Fetching data...</p>
  </div>
);

// 2. User Action/Update Modal Component
const UserActionModal = ({ user, onClose, onActionSuccess }) => {
  const [newRole, setNewRole] = useState(user.role);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const availableRoles = ['user', 'moderator', 'admin'];

  const handleRoleUpdate = async () => {
    if (newRole === user.role) {
      alert("Role is already set to this value.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await adminService.updateUserRole(user._id, newRole);
      onActionSuccess({ userId: user._id, newRole });
      onClose();
       toast.success(`New role assign to ${user.name}`)
    } catch (err) {
      setError(err.message || "Failed to update user role. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async () => {
    if (!window.confirm(`Are you sure you want to permanently delete user: ${user.email}?`)) {
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await adminService.deleteUser(user._id);
      onActionSuccess({ userId: user._id, deleted: true });
      onClose();
       toast.warning(`${user.name}  Deleted successful`)
    } catch (err) {
      setError(err.message || "Failed to delete user. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }} tabIndex="-1">
      <div className="modal-dialog modal-md">
        <div className="modal-content">
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">Manage User: {user.name}</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Current Role:</strong> <span className={`badge bg-${user.role === 'admin' ? 'danger' : 'primary'}`}>{user.role}</span></p>

            {error && <div className="alert alert-danger">{error}</div>}

            <hr />

            {/* Role Update Section */}
            <h6>Update Role</h6>
            <div className="input-group mb-3">
              <select 
                className="form-select" 
                value={newRole} 
                onChange={(e) => setNewRole(e.target.value)}
                disabled={loading}
              >
                {availableRoles.map(role => (
                    <option key={role} value={role}>{role.charAt(0).toUpperCase() + role.slice(1)}</option>
                ))}
              </select>
              <button 
                className="btn btn-success" 
                onClick={handleRoleUpdate} 
                disabled={loading || newRole === user.role}
              >
                {loading && <span className="spinner-border spinner-border-sm me-2"></span>}
                Update Role
              </button>
            </div>

            {/* Delete Section */}
            <div className="d-flex justify-content-between align-items-center bg-light p-3 border rounded mt-4">
                <span className="text-danger">Danger Zone: Delete User</span>
                <button 
                  className="btn btn-danger" 
                  onClick={handleDeleteUser} 
                  disabled={loading}
                >
                  {loading && <span className="spinner-border spinner-border-sm me-2"></span>}
                  Delete User
                </button>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>Close</button>
          </div>
        </div>
      </div>
    </div>
  );
};


// 3. Payment Details Modal Component
const PaymentDetailsModal = ({ payment, onClose }) => {
    if (!payment) return null;
    
    return (
        <div className="modal d-block" style={{ background: "rgba(0,0,0,0.5)" }} tabIndex="-1">
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header bg-info text-white">
                        <h5 className="modal-title">Payment Transaction Details</h5>
                        <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        <table className="table table-bordered">
                            <tbody>
                                <tr>
                                    <th>User Email</th>
                                    <td>{payment.email}</td>
                                </tr>
                                <tr>
                                    <th>Amount</th>
                                    <td><strong className="text-success">₦{payment.amountPaid}</strong></td>
                                </tr>
                                <tr>
                                    <th>Month Paid For</th>
                                    <td>{payment.monthPaidFor}</td>
                                </tr>
                                <tr>
                                    <th>Transaction Date</th>
                                    <td>{new Date(payment.createdAt).toLocaleString()}</td>
                                </tr>
                                <tr>
                                    <th>PaymentID</th>
                                    <td>{payment._id}</td>
                                </tr>
                                {/* Add more relevant payment fields here if available (e.g., status, transaction ID) */}
                            </tbody>
                        </table>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>Close</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- Main Dashboard Component ---

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  // State for Data
  const [users, setUsers] = useState([]);
  const [payments, setPayments] = useState([]);

  // State for UI/Modals
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedPayment, setSelectedPayment] = useState(null);

  // Combined Load function
  async function loadData() {
    setLoading(true);
    setError(null);
    try {
      const [usersData, paymentsData] = await Promise.all([
        adminService.getAllUsers().catch(err => {
            console.error("User load failed:", err);
            return { users: [] }; // Return a default structure on individual failure
        }),
        paymentService.allPayments().catch(err => {
            console.error("Payment load failed:", err);
            return { payments: [] }; // Return a default structure on individual failure
        })
      ]);

      // Normalize data structure: handle cases where response is an array or an object with a key (e.g., u.users)
      setUsers(usersData.users || usersData || []);
      setPayments(paymentsData.payments || paymentsData || []);

    } catch (err) {
      setError(err.message || "Failed to load initial dashboard data.");
      console.error("Initial Load Error:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  // Handler to update the users list after a successful action (update/delete)
  const handleUserActionSuccess = ({ userId, newRole, deleted }) => {
    if (deleted) {
        setUsers(prevUsers => prevUsers.filter(u => u._id !== userId));
    } else if (newRole) {
        setUsers(prevUsers => 
            prevUsers.map(u => u._id === userId ? { ...u, role: newRole } : u)
        );
    }
    setSelectedUser(null); // Close modal
  };

  // --- Derived State for Overview Tab (Dynamic Calculations) ---
  const overviewStats = useMemo(() => {
    const totalRevenue = payments.reduce((sum, p) => sum + Number(p.amountPaid || 0), 0);
    const adminCount = users.filter(u => u.role === 'admin').length;

    return {
      totalUsers: users.length,
      totalPayments: payments.length,
      totalRevenue: totalRevenue.toLocaleString('en-US', { style: 'currency', currency: 'NGN' }), // Formatting for Naira (₦)
      adminCount: adminCount
    };
  }, [users, payments]);
  // 

  // --- Render Functions for Tabs ---

  const renderUsersTab = () => (
    <div className="card p-4 shadow-lg">
        <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="mb-0 text-primary">All Users ({users.length})</h5>
            <button className="btn btn-sm btn-outline-secondary" onClick={loadData} disabled={loading}>
                <i className="bi bi-arrow-clockwise me-1"></i> Refresh
            </button>
        </div>
        
        {loading ? <LoadingSpinner /> : (
            <div className="table-responsive">
                <table className="table table-hover align-middle">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th className="text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center text-muted">
                                    No users found.
                                </td>
                            </tr>
                        ) : (
                            users.map((u) => (
                                <tr key={u._id}>
                                    <td className="text-muted small">{u._id.slice(0, 8)}...</td>
                                    <td>{u.name}</td>
                                    <td>{u.email}</td>
                                    <td>
                                        <span className={`badge bg-${u.role === 'admin' ? 'danger' : 'primary'}`}>{u.role.toUpperCase()}</span>
                                    </td>
                                    <td className="text-center">
                                        <button
                                            className="btn btn-sm btn-outline-info"
                                            onClick={() => setSelectedUser(u)}
                                        >
                                            <i className="bi bi-pencil-square"></i> Manage
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        )}
    </div>
  );

  const renderPaymentsTab = () => (
    <div className="card p-4 shadow-lg">
        <div className="d-flex justify-content-between align-items-center mb-4">
            <h5 className="mb-0 text-success">All Payments ({payments.length})</h5>
            <button className="btn btn-sm btn-outline-secondary" onClick={loadData} disabled={loading}>
                <i className="bi bi-arrow-clockwise me-1"></i> Refresh
            </button>
        </div>
        
        {loading ? <LoadingSpinner /> : (
            <div className="table-responsive">
                <table className="table table-striped align-middle">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Email</th>
                            <th>Amount</th>
                            <th>Month</th>
                            <th>Date</th>
                            <th className="text-center">Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        {payments.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="text-center text-muted">
                                    No payment records found.
                                </td>
                            </tr>
                        ) : (
                            payments.map((p) => (
                                <tr key={p._id}>
                                    <td className="text-muted small">{p._id.slice(0, 8)}...</td>
                                    <td>{p.email}</td>
                                    <td><strong className="text-success">₦{p.amountPaid}</strong></td>
                                    <td>{p.monthPaidFor}</td>
                                    <td>{new Date(p.createdAt).toLocaleDateString()}</td>
                                    <td className="text-center">
                                        <button
                                            className="btn btn-sm btn-outline-info"
                                            onClick={() => setSelectedPayment(p)}
                                        >
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        )}
    </div>
  );

  const renderOverviewTab = () => (
    <div className="row g-4">
        <div className="col-md-3">
            <div className="card p-3 text-center shadow-lg border-primary border-3 border-start">
                <h6 className="text-muted mb-1">Total Users</h6>
                <h3 className="text-primary">{overviewStats.totalUsers}</h3>
            </div>
        </div>

        <div className="col-md-3">
            <div className="card p-3 text-center shadow-lg border-success border-3 border-start">
                <h6 className="text-muted mb-1">Total Payments</h6>
                <h3 className="text-success">{overviewStats.totalPayments}</h3>
            </div>
        </div>

        <div className="col-md-3">
            <div className="card p-3 text-center shadow-lg border-info border-3 border-start">
                <h6 className="text-muted mb-1">Total Revenue</h6>
                <h3 className="text-info">{overviewStats.totalRevenue}</h3>
            </div>
        </div>
        
        <div className="col-md-3">
            <div className="card p-3 text-center shadow-lg border-danger border-3 border-start">
                <h6 className="text-muted mb-1">Admins</h6>
                <h3 className="text-danger">{overviewStats.adminCount}</h3>
            </div>
        </div>
        
        <div className="col-12 mt-4">
            <div className="card p-4">
                <h5 className="mb-3">Quick Charts (Placeholder)</h5>
                <p className="text-muted">A modern dashboard needs charts! This area should contain dynamic charts (e.g., using Chart.js or Recharts) showing Revenue Trends, User Registrations over time, and Payment breakdowns. </p>
            </div>
        </div>
    </div>
  );

  // --- Main Render ---
  return (
    <div className="d-flex">
      {/* SIDEBAR */}
      <aside
        className="bg-dark text-white p-3 shadow"
        style={{ width: "250px", minHeight: "100vh" }}
      >
        <h4 className="text-center mb-5 border-bottom pb-2">Admin Panel <i className="bi bi-gear-fill text-info"></i></h4>

        <ul className="nav flex-column">
          {[{ key: "overview", label: "Overview", icon: "bi-graph-up" },
            { key: "users", label: "Users", icon: "bi-people-fill" },
            { key: "payments", label: "Payments", icon: "bi-credit-card-fill" }
          ].map(({ key, label, icon }) => (
            <li className="nav-item mb-2" key={key}>
              <button
                className={`nav-link w-100 text-start text-white py-2 rounded-3 ${activeTab === key ? "bg-primary fw-bold" : "btn btn-outline-secondary"}`}
                onClick={() => setActiveTab(key)}
              >
                <i className={`bi ${icon} me-2`}></i> {label}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* MAIN CONTENT */}
      <main className="p-4 flex-grow-1 bg-light">
        <h3 className="mb-4 text-secondary border-bottom pb-2">{activeTab.toUpperCase()}</h3>
        
        {error && (
            <div className="alert alert-danger mb-4">
                <strong>Error:</strong> {error}
            </div>
        )}

        {/* Tab Content Rendering */}
        {activeTab === "overview" && renderOverviewTab()}
        {activeTab === "users" && renderUsersTab()}
        {activeTab === "payments" && renderPaymentsTab()}
      </main>

      {/* DYNAMIC MODALS (Portals recommended for production) */}
      {selectedUser && (
        <UserActionModal 
            user={selectedUser} 
            onClose={() => setSelectedUser(null)} 
            onActionSuccess={handleUserActionSuccess}
        />
      )}
      
      {selectedPayment && (
        <PaymentDetailsModal 
            payment={selectedPayment} 
            onClose={() => setSelectedPayment(null)} 
        />
      )}
    </div>
  );
}
