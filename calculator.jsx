export default function Calculator() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 20, backgroundColor: '#f0f0f0', maxWidth: 300, margin: '0 auto' }}>
      <h2 style={{ marginBottom: 10 }}>Simple Calculator</h2>
      <input style={{ width: '100%', height: 30, fontSize: 18, padding: 10, marginBottom: 10 }} type="number" value="0" />
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
        <button style={{ width: '48%', height: 30, fontSize: 18, padding: 10 }} onClick={() => document.querySelector("input").value = Number(document.querySelector("input").value) + 1 }>+</button>
        <button style={{ width: '48%', height: 30, fontSize: 18, padding: 10 }} onClick={() => document.querySelector("input").value = Number(document.querySelector("input").value) - 1 }>-</button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
        <button style={{ width: '48%', height: 30, fontSize: 18, padding: 10 }} onClick={() => document.querySelector("input").value = Number(document.querySelector("input").value) * 2 }>×</button>
        <button style={{ width: '48%', height: 30, fontSize: 18, padding: 10 }} onClick={() => document.querySelector("input").value = Number(document.querySelector("input").value) / 2 }>/</button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
        <button style={{ width: '48%', height: 30, fontSize: 18, padding: 10 }} onClick={() => document.querySelector("input").value = Number(document.querySelector("input").value) + Number(document.querySelector("input").value) }>+</button>
        <button style={{ width: '48%', height: 30, fontSize: 18, padding: 10 }} onClick={() => document.querySelector("input").value = Number(document.querySelector("input").value) - Number(document.querySelector("input").value) }>-</button>
      </div>
      <button style={{ width: '100%', height: 30, fontSize: 18, padding: 10, backgroundColor: '#4CAF50', color: '#fff', border: 'none' }} onClick={() => alert("Current value: " + document.querySelector("input").value)}>Calculate</button>
    </div>
  );
}