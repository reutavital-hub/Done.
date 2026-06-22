// import { useState } from 'react';

// export default function CreateTask() {
//   const [taskName, setTaskName] = useState('');
//   const [urgency, setUrgency] = useState('בינונית');
//   const [dueDate, setDueDate] = useState('');
  
//   // ה"שקית" החדשה שלנו שתזכור אם יש שגיאת התראה
//   const [isError, setIsError] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault(); 
    
//     // --- הבדיקה (ולידציה) שלנו ---
//     // הפונקציה trim מוחקת רווחים מיותרים. ככה אי אפשר לרמות עם משימה שכולה רק רווח.
//     if (taskName.trim() === '') {
//       setIsError(true); // מדליקים את השגיאה
//       return; // עוצרים את הפונקציה כאן! המשימה לא תישמר.
//     }

//     // יצירת המשימה (אם הגענו לכאן, סימן שיש טקסט תקין)
//     const newTask = {
//       id: Date.now(), 
//       name: taskName.trim(),
//       urgency: urgency,
//       dueDate: dueDate,
//       status: 'צריך לעשות' 
//     };

//     const existingTasks = JSON.parse(localStorage.getItem('myTasks')) || [];
//     const updatedTasks = [...existingTasks, newTask];
//     localStorage.setItem('myTasks', JSON.stringify(updatedTasks));

//     alert('המשימה נשמרה בהצלחה!'); 
    
//     // איפוס הטופס והשגיאות
//     setTaskName('');
//     setUrgency('בינונית');
//     setDueDate(''); 
//     setIsError(false);
//   };

//   return (
//     <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-xl shadow-lg border border-brand-main">
//       <h2 className="text-2xl font-bold text-brand-main mb-6 text-center">
//         מה המשימה הבאה שלך?
//       </h2>
      
//       <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        
//         <div className="flex flex-col gap-2">
//           <label className="font-semibold text-gray-700">שם המשימה:</label>
//           <input 
//             type="text" 
//             value={taskName}
//             onChange={(e) => {
//               setTaskName(e.target.value);
//               if (isError) setIsError(false); // ברגע שמתחילים להקליד מחדש, השגיאה נעלמת
//             }}
//             placeholder="למשל: לסיים את הפרויקט..."
//             // כאן קורה הקסם של העיצוב: אם יש שגיאה המסגרת אדומה, אם לא - היא רגילה
//             className={`border p-3 rounded-lg focus:outline-none focus:ring-2 font-handwritten text-xl transition-colors ${
//               isError 
//                 ? 'border-red-500 focus:ring-red-500 bg-red-50' 
//                 : 'border-gray-300 focus:ring-brand-main bg-white'
//             }`}
//             autoFocus
//           />
//           {/* הודעת טקסט קטנה שמופיעה רק כשיש שגיאה */}
//           {isError && (
//             <span className="text-red-500 text-sm font-semibold">
//               אופס! נראה ששכחת לכתוב את שם המשימה.
//             </span>
//           )}
//         </div>

//         <div className="flex flex-col gap-2">
//           <label className="font-semibold text-gray-700">רמת דחיפות:</label>
//           <select 
//             value={urgency}
//             onChange={(e) => setUrgency(e.target.value)}
//             className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-main bg-white"
//           >
//             <option value="נמוכה">נמוכה</option>
//             <option value="בינונית">בינונית</option>
//             <option value="גבוהה">גבוהה</option>
//           </select>
//         </div>

//         <div className="flex flex-col gap-2">
//           <label className="font-semibold text-gray-700">תאריך יעד לסיום:</label>
//           <input 
//             type="date" 
//             value={dueDate}
//             onChange={(e) => setDueDate(e.target.value)}
//             className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-main font-print"
//           />
//         </div>

//         <button 
//           type="submit" 
//           className="mt-4 bg-brand-main text-white font-bold py-3 rounded-lg hover:bg-urgency-high transition-colors shadow-md text-lg"
//         >
//           הכנס משימה
//         </button>
//       </form>
//     </div>
//   );
// }

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient'; // הייבוא של החיבור לענן שלנו!

export default function CreateTask() {
  const [taskName, setTaskName] = useState('');
  const [urgency, setUrgency] = useState('בינונית');
  const [dueDate, setDueDate] = useState('');
  const [createdBy, setCreatedBy] = useState(''); // השדה החדש לשם המשתמש
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false); // מצב טעינה בזמן השמירה לענן

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // עכשיו חובה גם שם משימה וגם שם של מי שיצר אותה
    if (taskName.trim() === '' || createdBy.trim() === '') {
      setIsError(true);
      return;
    }

    setIsSubmitting(true); // מפעיל את חיווי הטעינה בכפתור

    try {
      // הפקודה ששולחת את הנתונים ישירות לטבלת tasks ב-Supabase
      const { error } = await supabase
        .from('tasks')
        .insert([
          {
            name: taskName,
            urgency: urgency,
            due_date: dueDate || null, // אם אין תאריך, שולחים null
            status: 'צריך לעשות',
            created_by: createdBy // שומרים את שם המשתמש!
          }
        ]);

      // if (error) throw error;

      // // אם הכל עבר בהצלחה, מנווטים חזרה לדף הראשי
      // navigate('/');
      if (error) throw error;

      // --- התוספת החדשה: איפוס השדות מיד אחרי השמירה ---
      setTaskName('');
      setDueDate('');
      setUrgency('בינונית');
      setCreatedBy(''); //האם להשאיר או למחוק?
      // טיפ UX: בכוונה לא איפסנו את `setCreatedBy('')`. 
      // ככה, אם את מוסיפה כמה משימות ברצף, לא תצטרכי להקליד את השם שלך בכל פעם מחדש!

      // --- הודעת הצלחה במקום לזרוק את המשתמש לדף הראשי ---
      alert('המשימה נוספה בהצלחה');
      
      // הפכנו את הניווט להערה כדי שתישארי באותו דף להמשך הקלדה
      // navigate('/'); 

    } catch (error) {
      console.error('Error saving task to cloud:', error.message);
      alert('אופס, הייתה בעיה בשמירת המשימה לענן. נסי שוב.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
      <h2 className="text-3xl font-bold text-brand-main mb-8 text-center font-print">משימה חדשה</h2>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        
        {/* שדה חדש: מי מוסיף את המשימה */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-gray-700">מי מוסיף את המשימה?</label>
          <input 
            type="text" 
            value={createdBy}
            onChange={(e) => {
              setCreatedBy(e.target.value);
              if (isError) setIsError(false);
            }}
            placeholder="למשל: רעות, יאיר, שירה..."
            className={`border p-3 rounded-lg focus:outline-none focus:ring-2 transition-colors ${
              isError && createdBy.trim() === '' ? 'border-red-500 focus:ring-red-500 bg-red-50' : 'border-gray-300 focus:ring-brand-main bg-white'
            }`}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold text-gray-700">שם המשימה:</label>
          <input 
            type="text" 
            value={taskName}
            onChange={(e) => {
              setTaskName(e.target.value);
              if (isError) setIsError(false);
            }}
            placeholder="למשל: לסיים את הפרויקט..."
            className={`border p-3 rounded-lg focus:outline-none focus:ring-2 font-handwritten text-xl transition-colors ${
              isError && taskName.trim() === '' ? 'border-red-500 focus:ring-red-500 bg-red-50' : 'border-gray-300 focus:ring-brand-main bg-white'
            }`}
            autoFocus 
          />
          {isError && (
            <span className="text-red-500 text-sm font-semibold">
              אופס! חובה למלא גם את שם המשתמש וגם את שם המשימה.
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold text-gray-700">דחיפות:</label>
          <select 
            value={urgency} 
            onChange={(e) => setUrgency(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-main bg-white"
          >
            <option value="נמוכה">נמוכה</option>
            <option value="בינונית">בינונית</option>
            <option value="גבוהה">גבוהה</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="font-semibold text-gray-700">תאריך יעד:</label>
          <input 
            type="date" 
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-main"
          />
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className={`mt-4 text-white font-bold py-3 px-6 rounded-lg transition-all ${
            isSubmitting ? 'bg-gray-400 cursor-not-allowed' : 'bg-brand-main hover:bg-teal-700 hover:shadow-lg'
          }`}
        >
          {isSubmitting ? 'שומר בענן...' : 'הוסף משימה לרשימה'}
        </button>
      </form>
    </div>
  );
}