import { useState, useEffect } from 'react';
import { Lock, Package, Clock, User, FileText } from 'lucide-react';
import api from '../services/api';

export default function AdminDashboard() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [returnedProducts, setReturnedProducts] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await api.verifyAdminPassword(password);
      if (response.success) {
        setAuthenticated(true);
        loadData();
      } else {
        alert('Invalid password');
      }
    } catch (error) {
      alert('Error verifying password');
    }
  };

  const loadData = async () => {
    setLoading(true);
    try {
      const [returnedRes, logsRes, usersRes] = await Promise.all([
        api.getReturnedProducts(password),
        api.getAuditLogs(password),
        api.getAllUsers(password)
      ]);

      if (returnedRes.success) setReturnedProducts(returnedRes.data.rentals);
      if (logsRes.success) setAuditLogs(logsRes.data.logs);
      if (usersRes.success) setUsers(usersRes.data.users);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!authenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <form onSubmit={handleLogin} className="bg-white p-8 rounded-lg shadow-md">
          <Lock className="w-12 h-12 mx-auto mb-4 text-purple-600" />
          <h2 className="text-2xl font-bold mb-4 text-center">Admin Dashboard</h2>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-4 py-2 border rounded mb-4"
            required
          />
          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700"
          >
            login to dashboard
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

       
        <section className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Package className="w-6 h-6" />
            Returned Products
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-2">Product</th>
                  <th className="text-right p-2">Renter</th>
                  <th className="text-right p-2">Owner</th>
                  <th className="text-right p-2">Return Method</th>
                  <th className="text-right p-2">Return Date & Time</th>
                  <th className="text-right p-2">QR Confirmed</th>
                  <th className="text-right p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {returnedProducts.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-4 text-center text-gray-500">
                      No returned products yet
                    </td>
                  </tr>
                ) : (
                  returnedProducts.map((rental) => (
                    <tr key={rental.id} className="border-b hover:bg-gray-50">
                      <td className="p-2 font-medium">{rental.product?.title || 'N/A'}</td>
                      <td className="p-2">
                        {rental.renter?.first_name} {rental.renter?.last_name}
                      </td>
                      <td className="p-2">
                        {rental.owner?.first_name} {rental.owner?.last_name}
                      </td>
                      <td className="p-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          rental.return_method === 'QR Code scan' 
                            ? 'bg-blue-100 text-blue-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {rental.return_method || 'Manual'}
                        </span>
                      </td>
                      <td className="p-2">
                        {rental.return_time 
                          ? new Date(rental.return_time).toLocaleString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })
                          : 'N/A'}
                      </td>
                      <td className="p-2">
                        {rental.qr_code_confirmed ? (
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                            ✓ Yes
                          </span>
                        ) : (
                          <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-medium">
                            No
                          </span>
                        )}
                      </td>
                      <td className="p-2">
                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-medium">
                          {rental.rental_status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

  
        <section className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <FileText className="w-6 h-6" />
            Audit Logs
          </h2>
          <div className="overflow-x-auto max-h-96 overflow-y-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-2">User</th>
                  <th className="text-right p-2">Action</th>
                  <th className="text-right p-2">Return Details</th>
                  <th className="text-right p-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="p-4 text-center text-gray-500">
                      No audit logs yet
                    </td>
                  </tr>
                ) : (
                  auditLogs.map((log) => (
                    <tr key={log.id} className="border-b hover:bg-gray-50">
                      <td className="p-2">
                        {log.actor?.first_name} {log.actor?.last_name}
                      </td>
                      <td className="p-2">
                        <span className="font-medium">{log.action}</span>
                      </td>
                      <td className="p-2">
                        {log.action === 'RETURN_PRODUCT_VIA_QR' && log.return_details ? (
                          <div className="text-xs space-y-1">
                            <div>
                              <span className="font-medium">Method:</span>{' '}
                              <span className="text-blue-600">{log.return_details.return_method}</span>
                            </div>
                            {log.return_details.renter_name && (
                              <div>
                                <span className="font-medium">Renter:</span>{' '}
                                {log.return_details.renter_name}
                              </div>
                            )}
                            {log.return_details.owner_name && (
                              <div>
                                <span className="font-medium">Owner:</span>{' '}
                                {log.return_details.owner_name}
                              </div>
                            )}
                            {log.return_details.qr_code_confirmed && (
                              <div className="text-green-600 font-medium">
                                ✓ QR Code Confirmed
                              </div>
                            )}
                          </div>
                        ) : log.action === 'RETURN_PRODUCT_VIA_QR' ? (
                          <span className="text-xs text-blue-600">Returned via QR Code</span>
                        ) : (
                          <span className="text-xs text-gray-400">-</span>
                        )}
                      </td>
                      <td className="p-2 text-sm">
                        {new Date(log.created_at).toLocaleString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

      
        <section className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <User className="w-6 h-6" />
            Registered Users ({users.length})
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-right p-2">Name</th>
                  <th className="text-right p-2">Email</th>
                  <th className="text-right p-2">Registration Date</th>
                  <th className="text-right p-2">Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id} className="border-b">
                    <td className="p-2">
                      {user.first_name} {user.last_name}
                    </td>
                    <td className="p-2">{user.email}</td>
                    <td className="p-2">
                      {new Date(user.created_at).toLocaleDateString('ar')}
                    </td>
                    <td className="p-2">{user.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}