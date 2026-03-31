import AddminDashbordNav from "../AddminDashbordNav/AddminDashbordNav";
import "./AllBankTransaction.css";

function AllBankTransaction() {
  return (
    <div className="transactions-page">
      <div className="transactions-card">
        <h2 className="transactions-title">Customer Transactions</h2>

        <div className="table-wrapper">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Transaction Id</th>
                <th>Source Bank</th>
                <th>Customer Name</th>
                <th>Source Account</th>
                <th>Transaction Type</th>
                <th>Amount</th>
                <th>Recipient Bank</th>
                <th>Recipient Account</th>
                <th>Narration</th>
                <th>Transaction Time</th>
              </tr>
            </thead>

            <tbody>
              {/* Data will come from database */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AllBankTransaction;
