const barStyles = {
  weak: "h-2 w-1/3 rounded-full bg-red-500",
  medium: "h-2 w-2/3 rounded-full bg-yellow-400",
  strong: "h-2 w-full rounded-full bg-green-500",
};

function getStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/\d/.test(password)) score++;

  if (score === 3) return "strong";
  if (score === 2) return "medium";
  return "weak";
}

export default function StrengthMeter({ password }: { password: string }) {
  if (password === "") return null;

  const strength = getStrength(password);

  return (
    <div className="mt-2">
      <div className="h-2 w-full rounded-full bg-gray-200">
        <div className={barStyles[strength]} />
      </div>
      <p className="mt-1 text-xs text-gray-500">Strength: {strength}</p>
    </div>
  );
}