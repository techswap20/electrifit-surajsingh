export default function PaymentsManagement() {
  return (
    <div style={{ padding: '2rem', color: '#fff', minHeight: '100vh', width: '100%', boxSizing: 'border-box' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Payment Methods</h1>

      <div style={{
        backgroundColor: '#1e293b',
        padding: '2rem',
        borderRadius: '12px',
        border: '1px solid rgba(6, 182, 212, 0.2)',
        textAlign: 'center'
      }}>
        <h3>Payment Gateway Configuration</h3>
        
        <div style={{ marginTop: '2rem' }}>
          <h4>Razorpay Integration</h4>
          <p style={{ color: '#94a3b8', marginTop: '1rem' }}>
            To enable Razorpay payments:
          </p>
          <ol style={{ textAlign: 'left', maxWidth: '500px', margin: '1rem auto', color: '#cbd5e1' }}>
            <li>Set your Razorpay Key ID in environment variables</li>
            <li>Set your Razorpay Key Secret in environment variables</li>
            <li>Payment API is ready at <code style={{ color: '#06b6d4' }}>/api/payment.php</code></li>
            <li>Frontend handles checkout and payment verification</li>
          </ol>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <h4>Payment Methods Available</h4>
          <ul style={{ listStyle: 'none', padding: '1rem 0' }}>
            <li style={{ padding: '0.5rem' }}>✅ Razorpay (Online)</li>
            <li style={{ padding: '0.5rem' }}>✅ Bank Transfer (Offline)</li>
            <li style={{ padding: '0.5rem' }}>✅ UPI (Online)</li>
            <li style={{ padding: '0.5rem' }}>✅ Cash on Delivery (Offline)</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
