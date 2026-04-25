import { useState } from "react";
import "./App.css";

export default function App() {
  const [pincode, setPincode] = useState("");
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filterText, setFilterText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLookup = async () => {
    setError("");
    setData([]);
    setFilteredData([]);

    if (pincode.length !== 6) {
      setError("Pincode must be 6 digits");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`
      );
      const result = await res.json();

      if (result[0].Status === "Error") {
        setError(result[0].Message);
      } else {
        setData(result[0].PostOffice);
        setFilteredData(result[0].PostOffice);
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = (e) => {
    const value = e.target.value;
    setFilterText(value);

    const filtered = data.filter((item) =>
      item.Name.toLowerCase().includes(value.toLowerCase())
    );

    setFilteredData(filtered);
  };

  return (
    <div className="container">
      <h1>Pincode Lookup</h1>

      <input
        type="text"
        placeholder="Enter Pincode"
        value={pincode}
        onChange={(e) => setPincode(e.target.value)}
      />

      <button onClick={handleLookup}>Lookup</button>

      {loading && <p>Loading...</p>}

      {error && <p className="error">{error}</p>}

      {data.length > 0 && !loading && (
        <>
          
          <p><strong>Pincode:</strong> {pincode}</p>

          <input
            type="text"
            placeholder="Filter"
            value={filterText}
            onChange={handleFilter}
          />

          {filteredData.length === 0 ? (
            <p>Couldn’t find the postal data you’re looking for…</p>
          ) : (
            <div className="grid">
              {filteredData.map((item, index) => (
                <div key={index} className="card">
                  <p><strong>Name:</strong> {item.Name}</p>
                  <p><strong>Branch Type:</strong> {item.BranchType}</p>
                  <p><strong>Delivery Status:</strong> {item.DeliveryStatus}</p>
                  <p><strong>District:</strong> {item.District}</p>
                  <p><strong>Division:</strong> {item.Division}</p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
