import React, { useState } from "react";

interface Fee {
  id: string;
  studentName: string;
  studentId: string;
  feeType: string;
  amount: number;
  dueDate: string;
  status: string;
}

interface Payment {
  id: string;
  studentName: string;
  amount: number;
  paymentDate: string;
  method: string;
  reference: string;
  status: string;
}

interface FeeData {
  studentName: string;
  studentId: string;
  feeType: string;
  amount: number;
  dueDate: string;
  status: string;
}

const AccountantDashboard: React.FC = () => {
  const [fees, setFees] = useState<Fee[]>([
    { id: '1', studentName: 'John Doe', studentId: 'ST001', feeType: 'Tuition Fee', amount: 1000, dueDate: '2024-02-15', status: 'pending' },
    { id: '2', studentName: 'Jane Smith', studentId: 'ST002', feeType: 'Library Fee', amount: 150, dueDate: '2024-02-20', status: 'pending' },
    { id: '3', studentName: 'Michael Brown', studentId: 'ST003', feeType: 'Lab Fee', amount: 200, dueDate: '2024-02-25', status: 'overdue' },
    { id: '4', studentName: 'Emily Wilson', studentId: 'ST004', feeType: 'Tuition Fee', amount: 5000, dueDate: '2024-03-01', status: 'paid' },
  ]);

  const [showFeeModal, setShowFeeModal] = useState(false);
  const [payments, setPayments] = useState<Payment[]>([
    { id: '1', studentName: 'Sarah Johnson', amount: 150, paymentDate: '2024-02-10', method: 'Credit Card', reference: 'PAY001', status: 'completed' },
    { id: '2', studentName: 'Emily Wilson', amount: 5000, paymentDate: '2024-02-08', method: 'Bank Transfer', reference: 'PAY002', status: 'completed' },
  ]);

  const handleAddFee = (feeData: FeeData) => {
    const newFee: Fee = {
      id: (fees.length + 1).toString(),
      ...feeData,
    };
    setFees([...fees, newFee]);
    setShowFeeModal(false); // Close modal after adding fee
  };

  return (
    <div>
      <button onClick={() => setShowFeeModal(true)}>Add Fee</button>
      {showFeeModal && (
        <div>
          {/* Example modal content */}
          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.target as HTMLFormElement);
            handleAddFee({
              studentName: formData.get('studentName') as string,
              studentId: formData.get('studentId') as string,
              feeType: formData.get('feeType') as string,
              amount: Number(formData.get('amount')),
              dueDate: formData.get('dueDate') as string,
              status: formData.get('status') as string,
            });
          }}>
            <input name="studentName" placeholder="Student Name" required />
            <input name="studentId" placeholder="Student ID" required />
            <input name="feeType" placeholder="Fee Type" required />
            <input name="amount" type="number" placeholder="Amount" required />
            <input name="dueDate" type="date" placeholder="Due Date" required />
            <input name="status" placeholder="Status" required />
            <button type="submit">Submit</button>
            <button type="button" onClick={() => setShowFeeModal(false)}>Cancel</button>
          </form>
        </div>
      )}
      {/* Render fees and payments */}
      <div>
        <h2>Fees</h2>
        <ul>
          {fees.map((fee) => (
            <li key={fee.id}>{`${fee.studentName} - ${fee.feeType}: $${fee.amount} (${fee.status})`}</li>
          ))}
        </ul>
        <h2>Payments</h2>
        <ul>
          {payments.map((payment) => (
            <li key={payment.id}>{`${payment.studentName} - $${payment.amount} via ${payment.method} (${payment.status})`}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AccountantDashboard;