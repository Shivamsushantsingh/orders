import { useState } from 'react'
import './App.css'

function App() {
  const [orders, setOrders] = useState([])
  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    address: '',
    serviceType: '',
    pickupSlot: '',
  })
  const [errors, setErrors] = useState({})

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    if (!formData.customerName.trim()) {
      newErrors.customerName = 'Customer name is required'
    }
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required'
    }
    if (!formData.serviceType) {
      newErrors.serviceType = 'Service type is required'
    }
    if (!formData.pickupSlot) {
      newErrors.pickupSlot = 'Pickup slot is required'
    }
    return newErrors
  }

  const handleCreateOrder = (e) => {
    e.preventDefault()
    const newErrors = validateForm()

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    const newOrder = {
      id: Date.now(),
      ...formData,
      createdAt: new Date().toLocaleTimeString()
    }

    setOrders(prev => [newOrder, ...prev])
    setFormData({
      customerName: '',
      phoneNumber: '',
      address: '',
      serviceType: '',
      pickupSlot: '',
    })
    setErrors({})
  }

  return (
    <div className="app-container">
      <h1>Orders Management</h1>

      <div className="content">
        <section className="form-section">
          <h2>Create New Order</h2>
          <form onSubmit={handleCreateOrder}>
            <div className="form-group">
              <label htmlFor="customerName">Customer Name *</label>
              <input
                type="text"
                id="customerName"
                name="customerName"
                value={formData.customerName}
                onChange={handleInputChange}
                placeholder="Enter customer name"
                className={errors.customerName ? 'error' : ''}
              />
              {errors.customerName && <span className="error-msg">{errors.customerName}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number *</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleInputChange}
                placeholder="Enter phone number"
                className={errors.phoneNumber ? 'error' : ''}
              />
              {errors.phoneNumber && <span className="error-msg">{errors.phoneNumber}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="address">Address</label>
              <input
                type="text"
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Enter address"
              />
            </div>

            <div className="form-group">
              <label htmlFor="serviceType">Service Type</label>
              <select
                id="serviceType"
                name="serviceType"
                value={formData.serviceType}
                onChange={handleInputChange}
                placeholder="Select service type"
                className={errors.serviceType ? 'error' : ''}
              >
                <option value="">Select Service Type</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
              </select>
              {errors.serviceType && <span className="error-msg">{errors.serviceType}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="pickupSlot">Preferred Pickup Slot</label>
              <select
                id="pickupSlot"
                name="pickupSlot"
                value={formData.pickupSlot}
                onChange={handleInputChange}
                placeholder="Select pickup slot"
                className={errors.pickupSlot ? 'error' : ''}
              >
                <option value="">Select Pickup Slot</option>
                <option value="Today Evening">Today Evening</option>
                <option value="Tomorrow Morning">Tomorrow Morning</option>
                <option value="Tomorrow Evening">Tomorrow Evening</option>
                <option value="Next Week">Next Week</option>
              </select>
              {errors.pickupSlot && <span className="error-msg">{errors.pickupSlot}</span>}
            </div>

            <button type="submit" className="submit-btn">Create Order</button>
          </form>
        </section>

        <section className="orders-section">
          <h2>Orders ({orders.length})</h2>
          {orders.length === 0 ? (
            <p className="no-orders">No orders created yet. Fill the form above to create one.</p>
          ) : (
            <div className="orders-list">
              {orders.map(order => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <h3>{order.customerName}</h3>
                    <span className="order-time">{order.createdAt}</span>
                  </div>
                  <div className="order-details">
                    <p><strong>Phone:</strong> {order.phoneNumber}</p>
                    {order.address && <p><strong>Address:</strong> {order.address}</p>}
                    <p><strong>Service Type:</strong> {order.serviceType}</p>
                    <p><strong>Pickup Slot:</strong> {order.pickupSlot}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
    //             Learn more
    //           </a>
    //         </li>
    //       </ul>
    //     </div>
    //     <div id="social">
    //       <svg className="icon" role="presentation" aria-hidden="true">
    //         <use href="/icons.svg#social-icon"></use>
    //       </svg>
    //       <h2>Connect with us</h2>
    //       <p>Join the Vite community</p>
    //       <ul>
    //         <li>
    //           <a href="https://github.com/vitejs/vite" target="_blank">
    //             <svg
    //               className="button-icon"
    //               role="presentation"
    //               aria-hidden="true"
    //             >
    //               <use href="/icons.svg#github-icon"></use>
    //             </svg>
    //             GitHub
    //           </a>
    //         </li>
    //         <li>
    //           <a href="https://chat.vite.dev/" target="_blank">
    //             <svg
    //               className="button-icon"
    //               role="presentation"
    //               aria-hidden="true"
    //             >
    //               <use href="/icons.svg#discord-icon"></use>
    //             </svg>
    //             Discord
    //           </a>
    //         </li>
    //         <li>
    //           <a href="https://x.com/vite_js" target="_blank">
    //             <svg
    //               className="button-icon"
    //               role="presentation"
    //               aria-hidden="true"
    //             >
    //               <use href="/icons.svg#x-icon"></use>
    //             </svg>
    //             X.com
    //           </a>
    //         </li>
    //         <li>
    //           <a href="https://bsky.app/profile/vite.dev" target="_blank">
    //             <svg
    //               className="button-icon"
    //               role="presentation"
    //               aria-hidden="true"
    //             >
    //               <use href="/icons.svg#bluesky-icon"></use>
    //             </svg>
    //             Bluesky
    //           </a>
    //         </li>
    //       </ul>
    //     </div>
    //   </section>

    //   <div className="ticks"></div>
    //   <section id="spacer"></section>
    // </>
  )
}

export default App
