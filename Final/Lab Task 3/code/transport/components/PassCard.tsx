export type Pass = {
  fullName: string;
  studentId: string;
  route: string;
  slot: string;
  months: string;
};

export default function PassCard({ pass, onReset }: { pass: Pass; onReset: () => void }) {
  const totalFee = 1500 * Number(pass.months);

  return (
    <div className="w-full max-w-md rounded-xl border-t-8 border-green-500 bg-white p-6 shadow-lg">
      <h2 className="mb-4 text-2xl font-bold text-gray-800">Transport Pass Confirmed</h2>
      <p className="py-1 text-gray-700">Name: {pass.fullName}</p>
      <p className="py-1 text-gray-700">Student ID: {pass.studentId}</p>
      <p className="py-1 text-gray-700">Route: {pass.route}</p>
      <p className="py-1 text-gray-700">Pickup Slot: {pass.slot}</p>
      <p className="py-1 text-gray-700">Months: {pass.months}</p>
      <p className="mt-3 text-xl font-bold text-gray-900">Total fee: {totalFee} Tk</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 w-full cursor-pointer rounded-lg bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700"
      >
        Apply again
      </button>
    </div>
  );
}