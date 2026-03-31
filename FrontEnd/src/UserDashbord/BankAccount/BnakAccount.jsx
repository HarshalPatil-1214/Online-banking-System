import React from "react";
import "./BankAccount.css";

const BankAccount = () => {
  return (
    <div className="account-page">
      
      {/* Date Filter Section */}
      <div className="filter-section">
        <div className="date-group">
          <label>Select Start Date</label>
          <input type="date" />
        </div>

        <div className="date-group">
          <label>Select End Date</label>
          <input type="date" />
        </div>

        <button className="download-btn">Download Statement</button>
      </div>

      {/* Account Detail Card */}
      <div className="account-card">
        <div className="account-header">
          <h3>Customer Bank Account Detail</h3>
        </div>

        <div className="account-body">
          <div className="row">
            <div className="field">
              <label>Bank</label>
              <input type="text" value="Demo Bank10" disabled />
            </div>

            <div className="field">
              <label>Bank Account No.</label>
              <input type="text" disabled />
            </div>
          </div>

          <div className="row">
            <div className="field">
              <label>IFSC Code</label>
              <input type="text" disabled />
            </div>

            <div className="field">
              <label>Customer</label>
              <input type="text" value="Demo Customer10" disabled />
            </div>
          </div>

          <div className="row">
            <div className="field">
              <label>Customer Contact</label>
              <input type="text" disabled />
            </div>

            <div className="field">
              <label>Creation Date</label>
              <input type="text" value="8/30/2023, 7:33:22 PM" disabled />
            </div>
          </div>

          <div className="row">
            <div className="field">
              <label>Available Balance</label>
              <input type="text" value="1000" disabled />
            </div>

            <div className="field">
              <label>Account Status</label>
              <input type="text" value="Open" disabled />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BankAccount;
