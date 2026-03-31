import React from "react";
import "./TransferMoney.css";

const TransferMoney = () => {
  return (
    <div className="transfer-page">
      <div className="transfer-card">
        <div className="transfer-header">
          <h3>Transfer Money</h3>
        </div>

        <div className="transfer-body">
          <div className="form-row">
            <div className="form-group">
              <label>Account Number</label>
              <input type="text" placeholder="Enter account number" />
            </div>

            <div className="form-group">
              <label>IFSC Code</label>
              <input type="text" placeholder="Enter IFSC code" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Amount</label>
              <input type="number" placeholder="Enter amount" />
            </div>

            <div className="form-group2">
              <label>Purpose</label>
              <textarea placeholder="reason for transfer..." />
            </div>
          </div>

          <div className="btn-container">
            <button className="transfer-btn">Transfer</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransferMoney;
