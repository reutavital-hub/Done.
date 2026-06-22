// import { useState, useEffect } from 'react';

// export default function TaskCalendar() {
//   // 1. משיכת המשימות מהזיכרון
//   const [tasks, setTasks] = useState([]);
  
//   // 2. ניהול מצב הלוח (חודשי/שבועי והתאריך המוצג כרגע)
//   const [currentDate, setCurrentDate] = useState(new Date());
//   const [viewMode, setViewMode] = useState('month'); // 'month' או 'week'

//   useEffect(() => {
//     const savedTasks = localStorage.getItem('myTasks');
//     if (savedTasks) {
//       setTasks(JSON.parse(savedTasks));
//     }
//   }, []);

//   // --- פונקציות עזר ללוח השנה ---

//   // עיצוב תאריך לפורמט YYYY-MM-DD (כדי להשוות למשימות שלנו)
//   const formatDateString = (date) => {
//     const d = new Date(date);
//     let month = '' + (d.getMonth() + 1);
//     let day = '' + d.getDate();
//     const year = d.getFullYear();

//     if (month.length < 2) month = '0' + month;
//     if (day.length < 2) day = '0' + day;

//     return [year, month, day].join('-');
//   };

//   // פונקציה לבחירת צבע לפי דחיפות ופג תוקף
//   const getUrgencyColor = (urgency, isOverdue) => {
//     if (isOverdue) {
//       // גוונים כהים ועמוקים משמעותית למשימות שחלפו
//       switch (urgency) {
//         case 'גבוהה': return 'bg-rose-950 text-rose-100 border border-rose-500 font-bold';
//         case 'בינונית': return 'bg-teal-950 text-teal-100 border border-teal-500';
//         case 'נמוכה': return 'bg-stone-800 text-stone-200';
//         default: return 'bg-neutral-900 text-white';
//       }
//     }

//     // הגוונים הרגילים שלנו למשימות בזמן
//     switch (urgency) {
//       case 'גבוהה': return 'bg-teal-900 text-white';
//       case 'בינונית': return 'bg-brand-main text-white';
//       case 'נמוכה': return 'bg-teal-200 text-teal-900';
//       default: return 'bg-gray-200 text-gray-800';
//     }
//   };

//   // --- ניווט בין חודשים/שבועות ---
//   const nextPeriod = () => {
//     if (viewMode === 'month') {
//       setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
//     } else {
//       setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() + 7));
//     }
//   };

//   const prevPeriod = () => {
//     if (viewMode === 'month') {
//       setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
//     } else {
//       setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() - 7));
//     }
//   };

//   // --- חישוב הימים לתצוגה ---
//   const getDaysToRender = () => {
//     const year = currentDate.getFullYear();
//     const month = currentDate.getMonth();
//     const daysArray = [];

//     if (viewMode === 'month') {
//       const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = ראשון
//       const daysInMonth = new Date(year, month + 1, 0).getDate();

//       // מוסיפים ימים ריקים לתחילת החודש
//       for (let i = 0; i < firstDayOfMonth; i++) {
//         daysArray.push(null);
//       }
//       // מוסיפים את ימי החודש
//       for (let i = 1; i <= daysInMonth; i++) {
//         daysArray.push(new Date(year, month, i));
//       }
//     } else {
//       // תצוגה שבועית
//       const dayOfWeek = currentDate.getDay();
//       const startOfWeek = new Date(currentDate);
//       startOfWeek.setDate(currentDate.getDate() - dayOfWeek);

//       for (let i = 0; i < 7; i++) {
//         const d = new Date(startOfWeek);
//         d.setDate(startOfWeek.getDate() + i);
//         daysArray.push(d);
//       }
//     }
//     return daysArray;
//   };

//   const daysToRender = getDaysToRender();
//   const weekDaysHeaders = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
//   const monthNames = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];

//   return (
//     <div className="max-w-5xl mx-auto mt-8 bg-white p-6 rounded-xl shadow-lg border border-brand-main">
      
//       {/* כותרת וניווט */}
//       <div className="flex justify-between items-center mb-6">
//         <div className="flex gap-2">
//           <button onClick={() => setViewMode('month')} className={`px-4 py-2 rounded-lg font-bold transition-colors ${viewMode === 'month' ? 'bg-brand-main text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
//             חודש
//           </button>
//           <button onClick={() => setViewMode('week')} className={`px-4 py-2 rounded-lg font-bold transition-colors ${viewMode === 'week' ? 'bg-brand-main text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
//             שבוע
//           </button>
//         </div>

//         <div className="flex items-center gap-4">
//           <button onClick={nextPeriod} className="p-2 bg-gray-100 rounded-full hover:bg-brand-main hover:text-white transition-colors">
//             {/* חץ ימינה (הפוך כי אנחנו ב-RTL) */}
//             &gt;
//           </button>
//           <h2 className="text-2xl font-bold text-gray-800 w-48 text-center font-print">
//             {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
//           </h2>
//           <button onClick={prevPeriod} className="p-2 bg-gray-100 rounded-full hover:bg-brand-main hover:text-white transition-colors">
//             {/* חץ שמאלה */}
//             &lt;
//           </button>
//         </div>
//       </div>

//       {/* ימי השבוע (כותרות) */}
//       <div className="grid grid-cols-7 gap-2 mb-2">
//         {weekDaysHeaders.map(day => (
//           <div key={day} className="text-center font-bold text-brand-main bg-brand-bg py-2 rounded-md">
//             {day}
//           </div>
//         ))}
//       </div>

//       {/* רשת הימים */}
//       <div className="grid grid-cols-7 gap-2">
//         {daysToRender.map((dateObj, index) => {
//           if (!dateObj) {
//             // משבצת ריקה (לפני תחילת החודש)
//             return <div key={`empty-${index}`} className="min-h-[100px] bg-gray-50 rounded-lg border border-gray-100"></div>;
//           }

//           const dateString = formatDateString(dateObj);
//           // סינון המשימות ששייכות ליום הספציפי הזה
//           const dayTasks = tasks.filter(t => t.dueDate === dateString);
          
//           // בדיקה אם זה היום הנוכחי (כדי להדגיש אותו)
//           const isToday = dateString === formatDateString(new Date());

//           return (
//             <div key={dateString} className={`min-h-[120px] bg-white rounded-lg border p-2 transition-shadow hover:shadow-md ${isToday ? 'border-brand-main border-2' : 'border-gray-200'}`}>
//               <div className={`text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full mb-1 ${isToday ? 'bg-brand-main text-white' : 'text-gray-600'}`}>
//                 {dateObj.getDate()}
//               </div>
              
//               {/* רשימת המשימות בתוך היום */}
//              {/* רשימת המשימות בתוך היום */}
//               <div className="flex flex-col gap-1 overflow-y-auto max-h-[80px] custom-scrollbar">
//                 {dayTasks.map(task => {
//                   // חישוב פנימי אם המשימה הספציפית הזו בלוח פג תוקפה
//                   const todayStrObj = formatDateString(new Date());
//                   const isTaskOverdue = task.dueDate && task.dueDate < todayStrObj && task.status !== 'סיימתי';

//                   return (
//                     <div 
//                       key={task.id} 
//                       className={`text-xs px-2 py-1 rounded truncate shadow-sm font-medium ${getUrgencyColor(task.urgency, isTaskOverdue)} ${task.status === 'סיימתי' ? 'opacity-45 line-through' : ''}`}
//                       title={task.name}
//                     >
//                       {task.name}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           );
//         })}
//       </div>

//     </div>
//   );
// }

import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient'; // 1. ייבוא החיבור לענן

export default function TaskCalendar() {
  const [tasks, setTasks] = useState([]);
  
  // ניהול מצב הלוח (חודשי/שבועי והתאריך המוצג כרגע)
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month'); // 'month' או 'week'

  // 2. השליפה החדשה מהענן
  useEffect(() => {
    async function fetchTasks() {
      try {
        const { data, error } = await supabase
          .from('tasks')
          .select('*');
        
        if (error) throw error;
        setTasks(data || []);
      } catch (error) {
        console.error('Error fetching tasks for calendar:', error.message);
      }
    }

    fetchTasks();
  }, []);

  // --- פונקציות עזר ללוח השנה ---

  // עיצוב תאריך לפורמט YYYY-MM-DD (כדי להשוות למשימות שלנו)
  const formatDateString = (date) => {
    const d = new Date(date);
    let month = '' + (d.getMonth() + 1);
    let day = '' + d.getDate();
    const year = d.getFullYear();

    if (month.length < 2) month = '0' + month;
    if (day.length < 2) day = '0' + day;

    return [year, month, day].join('-');
  };

  // פונקציה לבחירת צבע לפי דחיפות ופג תוקף
  const getUrgencyColor = (urgency, isOverdue) => {
    if (isOverdue) {
      // גוונים כהים ועמוקים משמעותית למשימות שחלפו
      switch (urgency) {
        case 'גבוהה': return 'bg-rose-950 text-rose-100 border border-rose-500 font-bold';
        case 'בינונית': return 'bg-teal-950 text-teal-100 border border-teal-500';
        case 'נמוכה': return 'bg-stone-800 text-stone-200';
        default: return 'bg-neutral-900 text-white';
      }
    }

    // הגוונים הרגילים שלנו למשימות בזמן
    switch (urgency) {
      case 'גבוהה': return 'bg-teal-900 text-white';
      case 'בינונית': return 'bg-brand-main text-white';
      case 'נמוכה': return 'bg-teal-200 text-teal-900';
      default: return 'bg-gray-200 text-gray-800';
    }
  };

  // --- ניווט בין חודשים/שבועות ---
  const nextPeriod = () => {
    if (viewMode === 'month') {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    } else {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() + 7));
    }
  };

  const prevPeriod = () => {
    if (viewMode === 'month') {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    } else {
      setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth(), currentDate.getDate() - 7));
    }
  };

  // --- חישוב הימים לתצוגה ---
  const getDaysToRender = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const daysArray = [];

    if (viewMode === 'month') {
      const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = ראשון
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      // מוסיפים ימים ריקים לתחילת החודש
      for (let i = 0; i < firstDayOfMonth; i++) {
        daysArray.push(null);
      }
      // מוסיפים את ימי החודש
      for (let i = 1; i <= daysInMonth; i++) {
        daysArray.push(new Date(year, month, i));
      }
    } else {
      // תצוגה שבועית
      const dayOfWeek = currentDate.getDay();
      const startOfWeek = new Date(currentDate);
      startOfWeek.setDate(currentDate.getDate() - dayOfWeek);

      for (let i = 0; i < 7; i++) {
        const d = new Date(startOfWeek);
        d.setDate(startOfWeek.getDate() + i);
        daysArray.push(d);
      }
    }
    return daysArray;
  };

  const daysToRender = getDaysToRender();
  const weekDaysHeaders = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
  const monthNames = ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'];

  return (
    <div className="max-w-5xl mx-auto mt-8 bg-white p-6 rounded-xl shadow-lg border border-brand-main">
      
      {/* כותרת וניווט */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <button onClick={() => setViewMode('month')} className={`px-4 py-2 rounded-lg font-bold transition-colors ${viewMode === 'month' ? 'bg-brand-main text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            חודש
          </button>
          <button onClick={() => setViewMode('week')} className={`px-4 py-2 rounded-lg font-bold transition-colors ${viewMode === 'week' ? 'bg-brand-main text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
            שבוע
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button onClick={nextPeriod} className="p-2 bg-gray-100 rounded-full hover:bg-brand-main hover:text-white transition-colors">
            {/* חץ ימינה (הפוך כי אנחנו ב-RTL) */}
            &gt;
          </button>
          <h2 className="text-2xl font-bold text-gray-800 w-48 text-center font-print">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          <button onClick={prevPeriod} className="p-2 bg-gray-100 rounded-full hover:bg-brand-main hover:text-white transition-colors">
            {/* חץ שמאלה */}
            &lt;
          </button>
        </div>
      </div>

      {/* ימי השבוע (כותרות) */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {weekDaysHeaders.map(day => (
          <div key={day} className="text-center font-bold text-brand-main bg-brand-bg py-2 rounded-md">
            {day}
          </div>
        ))}
      </div>

      {/* רשת הימים */}
      <div className="grid grid-cols-7 gap-2">
        {daysToRender.map((dateObj, index) => {
          if (!dateObj) {
            // משבצת ריקה (לפני תחילת החודש)
            return <div key={`empty-${index}`} className="min-h-[100px] bg-gray-50 rounded-lg border border-gray-100"></div>;
          }

          const dateString = formatDateString(dateObj);
          
          // 3. עדכון הסינון ל-due_date
          const dayTasks = tasks.filter(t => t.due_date === dateString);
          
          // בדיקה אם זה היום הנוכחי (כדי להדגיש אותו)
          const isToday = dateString === formatDateString(new Date());

          return (
            <div key={dateString} className={`min-h-[120px] bg-white rounded-lg border p-2 transition-shadow hover:shadow-md ${isToday ? 'border-brand-main border-2' : 'border-gray-200'}`}>
              <div className={`text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full mb-1 ${isToday ? 'bg-brand-main text-white' : 'text-gray-600'}`}>
                {dateObj.getDate()}
              </div>
              
              {/* רשימת המשימות בתוך היום */}
              <div className="flex flex-col gap-1 overflow-y-auto max-h-[80px] custom-scrollbar">
                {dayTasks.map(task => {
                  // חישוב פנימי אם המשימה הספציפית הזו בלוח פג תוקפה (עודכן ל-due_date)
                  const todayStrObj = formatDateString(new Date());
                  const isTaskOverdue = task.due_date && task.due_date < todayStrObj && task.status !== 'סיימתי';

                  return (
                    <div 
                      key={task.id} 
                      className={`text-xs px-2 py-1 rounded truncate shadow-sm font-medium ${getUrgencyColor(task.urgency, isTaskOverdue)} ${task.status === 'סיימתי' ? 'opacity-45 line-through' : ''}`}
                      title={task.name}
                    >
                      {task.name}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}