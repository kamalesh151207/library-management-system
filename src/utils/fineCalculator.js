export const calculateFine = (dueDateStr, finePerDay = 10) => {
  const dueDate = new Date(dueDateStr);
  const today = new Date();
  
  // Strip time components for accurate day counting
  dueDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const diffTime = today - dueDate;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays > 0) {
    return {
      isOverdue: true,
      overdueDays: diffDays,
      amount: diffDays * finePerDay,
    };
  }

  return { isOverdue: false, overdueDays: 0, amount: 0 };
};