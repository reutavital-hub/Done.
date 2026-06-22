import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

export default function TaskSummary() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTasks() {
      try {
        // משיכת כל המשימות ישירות מטבלת Supabase בענן
        const { data, error } = await supabase
          .from('tasks')
          .select('*');

        if (error) throw error;
        setTasks(data || []);
      } catch (error) {
        console.error('Error fetching data from Supabase:', error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, []);

  if (loading) {
    return <div className="text-center mt-10 text-xl font-print">טוען נתונים מהענן...</div>;
  }

  // --- חישוב המדדים האנליטיים ---
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'סיימתי').length;
  
  // 1. אחוז השלמה
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // 2. כמה משימות הסתיימו לפני או בדיוק בתאריך היעד
  const completedOnTime = tasks.filter(t => {
    if (t.status !== 'סיימתי' || !t.completed_at || !t.due_date) return false;
    // חותכים רק את חלק התאריך מתוך חותמת הזמן (YYYY-MM-DD)
    const completionDate = t.completed_at.split('T')[0];
    return completionDate <= t.due_date;
  }).length;

  // 3. כמה משימות פתוחות עברו את תאריך היעד שלהן (לא הסתיימו בזמן)
  const todayStr = new Date().toLocaleDateString('sv');
  const overdueTasks = tasks.filter(t => t.status !== 'סיימתי' && t.due_date && t.due_date < todayStr).length;

  // 4. פילוח לפי דחיפות (למשימות פתוחות)
  const urgencyBreakdown = { גבוהה: 0, בינונית: 0, נמוכה: 0 };
  tasks.forEach(t => {
    if (t.status !== 'סיימתי' && urgencyBreakdown[t.urgency] !== undefined) {
      urgencyBreakdown[t.urgency]++;
    }
  });

  // 5. תחרות משתמשים: מי השלים הכי הרבה משימות?
  const userLeaderboard = {};
  tasks.forEach(t => {
    if (t.status === 'סיימתי' && t.created_by) {
      userLeaderboard[t.created_by] = (userLeaderboard[t.created_by] || 0) + 1;
    }
  });
  // הפיכה למערך ממוין מהגבוה לנמוך
  const sortedLeaderboard = Object.entries(userLeaderboard).sort((a, b) => b[1] - a[1]);

  return (
    <div className="max-w-4xl mx-auto mt-8 p-6">
      <h2 className="text-3xl font-bold text-brand-main mb-8 text-center font-print">לוח בקרה וסיכומים</h2>

      {/* שורת כרטיסיות המדדים המרכזיים */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 text-center">
          <span className="text-sm font-semibold text-gray-500 block mb-1">סך כל המשימות</span>
          <span className="text-4xl font-black text-gray-800">{totalTasks}</span>
        </div>
        
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 text-center">
          <span className="text-sm font-semibold text-gray-500 block mb-1">אחוז השלמה</span>
          <span className="text-4xl font-black text-teal-600">{completionRate}%</span>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 text-center">
          <span className="text-sm font-semibold text-gray-500 block mb-1">הושלמו בזמן ⏱️</span>
          <span className="text-4xl font-black text-green-500">{completedOnTime}</span>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200 text-center">
          <span className="text-sm font-semibold text-gray-500 block mb-1">בפיגור תאריך ⚠️</span>
          <span className="text-4xl font-black text-[#800020]">{overdueTasks}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* בלוק פילוח דחיפות */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-700 mb-4 border-b pb-2">משימות פתוחות לפי דחיפות</h3>
          <div className="flex flex-col gap-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-gray-600">גבוהה</span>
                <span className="font-bold text-teal-900">{urgencyBreakdown.גבוהה}</span>
              </div>
              <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                <div className="bg-teal-900 h-full" style={{ width: `${totalTasks > 0 ? (urgencyBreakdown.גבוהה / totalTasks) * 100 : 0}%` }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-gray-600">בינונית</span>
                <span className="font-bold text-brand-main">{urgencyBreakdown.בינונית}</span>
              </div>
              <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                <div className="bg-brand-main h-full" style={{ width: `${totalTasks > 0 ? (urgencyBreakdown.בינונית / totalTasks) * 100 : 0}%` }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="font-medium text-gray-600">נמוכה</span>
                <span className="font-bold text-teal-500">{urgencyBreakdown.נמוכה}</span>
              </div>
              <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                <div className="bg-teal-200 h-full" style={{ width: `${totalTasks > 0 ? (urgencyBreakdown.נמוכה / totalTasks) * 100 : 0}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* בלוק טבלת מובילים (Leaderboard) */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-bold text-gray-700 mb-4 border-b pb-2">אלופי המשימות (ביצועים)</h3>
          {sortedLeaderboard.length > 0 ? (
            <div className="flex flex-col gap-2">
              {sortedLeaderboard.map(([user, count], index) => (
                <div key={user} className="flex justify-between items-center bg-brand-bg p-3 rounded-lg border border-teal-100">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-brand-main bg-white w-6 h-6 flex items-center justify-center rounded-full shadow-sm">
                      {index + 1}
                    </span>
                    <span className="font-semibold text-gray-700">{user}</span>
                  </div>
                  <span className="text-sm font-bold bg-brand-main text-white px-3 py-1 rounded-full">
                    {count} משימות שבוצעו
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 text-center mt-6 text-sm">אין עדיין נתונים על משימות שבוצעו על ידי משתמשים.</p>
          )}
        </div>
      </div>
    </div>
  );
}