// import { useState } from 'react';

// export default function TaskRow({ task, onToggleStatus, onDelete, onEdit }) {
//   // משתנה שזוכר אם אנחנו עכשיו בעריכה
//   const [isEditing, setIsEditing] = useState(false);
//   // משתנה ששומר את הטקסט החדש שמוקלד
//   const [newName, setNewName] = useState(task.name);

//   // פונקציה לשמירת העריכה
//   const handleSave = () => {
//     if (newName.trim() !== '') {
//       onEdit(task.id, newName); // מעבירים לאבא את המידע המעודכן
//       setIsEditing(false);      // סוגרים את מצב העריכה
//     }
//   };

//   const renderStatusCircle = () => {
//     if (task.status === 'צריך לעשות') {
//       return <div className="w-6 h-6 border-2 border-gray-400 rounded-full hover:border-brand-main transition-colors"></div>;
//     }
//     if (task.status === 'התחלתי') {
//       return (
//         <div className="w-6 h-6 rounded-full bg-brand-bg border-2 border-brand-main flex items-center justify-center">
//           <span className="text-brand-main text-xs ml-[2px]">▶</span>
//         </div>
//       );
//     }
//     if (task.status === 'סיימתי') {
//       return (
//         <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shadow-sm">
//           <span className="text-white text-sm">✓</span>
//         </div>
//       );
//     }
//   };

//   return (
//     <div className={`flex items-center justify-between p-4 mb-3 bg-white rounded-lg border-r-4 shadow-sm transition-all hover:shadow-md ${task.status === 'סיימתי' ? 'border-green-500 opacity-75' : 'border-brand-main'}`}>
      
//       <div className="flex items-center gap-4">
//         <button onClick={() => onToggleStatus(task.id)} className="focus:outline-none shrink-0">
//           {renderStatusCircle()}
//         </button>

//         {/* --- כאן הקסם של העריכה --- */}
//         {isEditing ? (
//           <div className="flex gap-2 items-center">
//             <input 
//               type="text" 
//               value={newName}
//               onChange={(e) => setNewName(e.target.value)}
//               className="border-b-2 border-brand-main focus:outline-none text-lg px-1 font-handwritten bg-brand-bg/30"
//               autoFocus
//             />
//             <button onClick={handleSave} className="text-green-600 hover:text-green-700 transition-colors" title="שמור">
//               💾
//             </button>
//             <button onClick={() => { setIsEditing(false); setNewName(task.name); }} className="text-red-400 hover:text-red-600 transition-colors" title="בטל">
//               ❌
//             </button>
//           </div>
//         ) : (
//           <span className={`text-lg font-medium ${task.status === 'סיימתי' ? 'line-through text-gray-400' : 'text-gray-800'}`}>
//             {task.name}
//           </span>
//         )}
        
//         <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
//           {task.urgency}
//         </span>
//       </div>

//       <div className="flex items-center gap-3">
//         {/* נסתיר את כפתור העריכה הראשי אם אנחנו כבר במצב עריכה */}
//         {!isEditing && (
//           <button onClick={() => setIsEditing(true)} className="text-gray-400 hover:text-blue-500 transition-colors" title="עריכה">
//             ✏️
//           </button>
//         )}
//         <button onClick={() => onDelete(task.id)} className="text-gray-400 hover:text-red-500 transition-colors" title="מחיקה">
//           🗑️
//         </button>
//       </div>
//     </div>
//   );
// }

import { useState } from 'react';

export default function TaskRow({ task, onToggleStatus, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newName, setNewName] = useState(task.name);

  // חישוב תאריך היום בפורמט YYYY-MM-DD
  const todayStr = new Date().toLocaleDateString('sv'); // 'sv' מייצר פורמט YYYY-MM-DD באופן נקי
  
  // בדיקה אם המשימה עברה את התאריך שלה והיא עדיין לא בוצעה
  const isOverdue = task.dueDate && task.dueDate < todayStr && task.status !== 'סיימתי';

  const handleSave = () => {
    if (newName.trim() !== '') {
      onEdit(task.id, newName);
      setIsEditing(false);
    }
  };

  // תמיכה בשמירה בלחיצה על מקש Enter
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setNewName(task.name);
    }
  };

  const renderStatusCircle = () => {
    if (task.status === 'צריך לעשות') {
      return <div className="w-6 h-6 border-2 border-gray-400 rounded-full hover:border-brand-main transition-colors"></div>;
    }
    if (task.status === 'התחלתי') {
      return (
        <div className="w-6 h-6 rounded-full bg-brand-bg border-2 border-brand-main flex items-center justify-center">
          <span className="text-brand-main text-xs ml-[2px]">▶</span>
        </div>
      );
    }
    if (task.status === 'סיימתי') {
      return (
        <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center shadow-sm">
          <span className="text-white text-sm">✓</span>
        </div>
      );
    }
  };

  return (
    <div className={`flex items-center justify-between p-4 mb-3 bg-white rounded-lg border-r-4 shadow-sm transition-all hover:shadow-md ${
      task.status === 'סיימתי' 
        ? 'border-green-500 opacity-75' 
        : isOverdue 
          ? 'border-[#800020] bg-red-50/30' 
          : 'border-brand-main'
    }`}>
      
      <div className="flex items-center gap-4 min-w-0 flex-1">
        <button onClick={() => onToggleStatus(task.id)} className="focus:outline-none shrink-0">
          {renderStatusCircle()}
        </button>

        {isEditing ? (
          <div className="flex gap-2 items-center flex-1">
            <input 
              type="text" 
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={handleKeyDown} // מאפשר לחיצה על Enter לשמירה
              className="border-b-2 border-brand-main focus:outline-none text-lg px-1 font-handwritten bg-brand-bg/30 flex-1"
              autoFocus
            />
            <button onClick={handleSave} className="text-green-600 hover:text-green-700 transition-colors" title="שמור">💾</button>
            <button onClick={() => { setIsEditing(false); setNewName(task.name); }} className="text-red-400 hover:text-red-600 transition-colors" title="בטל">❌</button>
          </div>
        ) : (
          /* הוספת מנגנון אליפסיס (truncate) וצבע בורדו עם קו תחתון אדום אם פג התוקף */
          <span 
            className={`text-lg font-medium truncate max-w-[180px] sm:max-w-[350px] md:max-w-[500px] ${
              task.status === 'סיימתי' 
                ? 'line-through text-gray-400' 
                : isOverdue 
                  ? 'text-[#800020] font-bold underline decoration-red-500 decoration-2 underline-offset-4' 
                  : 'text-gray-800'
            }`}
            title={task.name} // מציג את הטקסט המלא בבלון כשעומדים על המשימה
          >
            {task.name}
          </span>
        )}
        
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full shrink-0">
          {task.urgency}
        </span>
      </div>

      <div className="flex items-center gap-3 shrink-0 mr-4">
        {!isEditing && (
          <button onClick={() => setIsEditing(true)} className="text-gray-400 hover:text-blue-500 transition-colors" title="עריכה">✏️</button>
        )}
        <button onClick={() => onDelete(task.id)} className="text-gray-400 hover:text-red-500 transition-colors" title="מחיקה">🗑️</button>
      </div>
    </div>
  );
}