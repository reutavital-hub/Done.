// import { useState, useEffect } from 'react';
// import TaskRow from '../components/TaskRow';
// import { supabase } from '../supabaseClient';

// export default function TaskBoard() {
//   // 1. משיכת הנתונים מהזיכרון: פונקציה שרצה פעם אחת כשהדף נטען
 
//   // 1. ה-State החדש של המשימות - מתחיל ריק ומחכה לענן
//   const [tasks, setTasks] = useState([]);

//   // השורות האלו נשארות בדיוק כמו שהן היו!
//   const [filterUrgency, setFilterUrgency] = useState('הכל');
//   const [filterDate, setFilterDate] = useState('');

//   // 2. השליפה החדשה מהענן (במקום ה-useEffect הישן של ה-localStorage)
//   useEffect(() => {
//     async function fetchTasks() {
//       try {
//         const { data, error } = await supabase
//           .from('tasks')
//           .select('*')
//           .order('created_at', { ascending: false }); // מציג משימות חדשות קודם
        
//         if (error) throw error;
//         setTasks(data || []);
//       } catch (error) {
//         console.error('Error fetching tasks from cloud:', error.message);
//       }
//     }

//     fetchTasks();
//   }, []);

//   const toggleTaskStatus = (taskId) => {
//     setTasks(tasks.map(task => {
//       if (task.id === taskId) {
//         let newStatus;
//         if (task.status === 'צריך לעשות') newStatus = 'התחלתי';
//         else if (task.status === 'התחלתי') newStatus = 'סיימתי';
//         else newStatus = 'צריך לעשות'; 
        
//         return { ...task, status: newStatus };
//       }
//       return task;
//     }));
//   };

//   // const deleteTask = (taskId) => {
//   //   setTasks(tasks.filter(task => task.id !== taskId));
//   // };
// const deleteTask = (taskId) => {
//     const isConfirmed = window.confirm("את בטוחה שתרצי למחוק את המשימה?");
//     if (isConfirmed) {
//       setTasks(tasks.filter(task => task.id !== taskId));
//     }
//   };

//   const editTaskName = (taskId, newName) => {
//     setTasks(tasks.map(task => {
//       if (task.id === taskId) {
//         return { ...task, name: newName }; // מעדכן רק את השם, משאיר את השאר כפי שהוא
//       }
//       return task;
//     }));
//   };

//   const filteredTasks = tasks.filter(task => {
//     const matchesUrgency = filterUrgency === 'הכל' || task.urgency === filterUrgency;
//     const matchesDate = filterDate === '' || task.dueDate === filterDate;
//     return matchesUrgency && matchesDate;
//   });

//   return (
//     <div className="max-w-3xl mx-auto mt-8">
//       <h2 className="text-3xl font-bold text-brand-main mb-6 text-center font-print">הלוח שלי</h2>

//       <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-8 flex gap-4 items-end">
//         <div className="flex flex-col gap-1 w-1/2">
//           <label className="text-sm font-semibold text-gray-600">סינון לפי דחיפות:</label>
//           <select 
//             value={filterUrgency} 
//             onChange={(e) => setFilterUrgency(e.target.value)}
//             className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-main bg-white"
//           >
//             <option value="הכל">הכל</option>
//             <option value="נמוכה">נמוכה</option>
//             <option value="בינונית">בינונית</option>
//             <option value="גבוהה">גבוהה</option>
//           </select>
//         </div>

//         <div className="flex flex-col gap-1 w-1/2">
//           <label className="text-sm font-semibold text-gray-600">סינון לפי תאריך יעד:</label>
//           <input 
//             type="date" 
//             value={filterDate}
//             onChange={(e) => setFilterDate(e.target.value)}
//             className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-main font-print bg-white"
//           />
//         </div>
//       </div>

//       <div className="flex flex-col gap-2">
//         {filteredTasks.length > 0 ? (
//           filteredTasks.map(task => (
//             <TaskRow 
//               key={task.id} 
//               task={task} 
//               onToggleStatus={toggleTaskStatus}
//               onDelete={deleteTask}
//               onEdit = {editTaskName}
//             />
//           ))
//         ) : (
//           <p className="text-center text-gray-500 mt-10 text-lg">
//             {tasks.length === 0 ? 'אין לך משימות עדיין. הגיע הזמן להוסיף!' : 'לא נמצאו משימות שתואמות לסינון.'}
//           </p>
//         )}
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from 'react';
import TaskRow from '../components/TaskRow';
import { supabase } from '../supabaseClient';

export default function TaskBoard() {
  const [tasks, setTasks] = useState([]);
  const [filterUrgency, setFilterUrgency] = useState('הכל');
  const [filterDate, setFilterDate] = useState('');

  // שליפת הנתונים מהענן כשהדף נטען
  useEffect(() => {
    async function fetchTasks() {
      try {
        const { data, error } = await supabase
          .from('tasks')
          .select('*')
          .order('created_at', { ascending: false });
        
        if (error) throw error;
        setTasks(data || []);
      } catch (error) {
        console.error('Error fetching tasks from cloud:', error.message);
      }
    }

    fetchTasks();
  }, []);

  // עדכון סטטוס המשימה בענן + שמירת זמן סיום
  const toggleTaskStatus = async (taskId) => {
    const taskToUpdate = tasks.find(t => t.id === taskId);
    if (!taskToUpdate) return;

    let newStatus;
    if (taskToUpdate.status === 'צריך לעשות') newStatus = 'התחלתי';
    else if (taskToUpdate.status === 'התחלתי') newStatus = 'סיימתי';
    else newStatus = 'צריך לעשות'; 
    
    const completedAt = newStatus === 'סיימתי' ? new Date().toISOString() : null;

    try {
      const { error } = await supabase
        .from('tasks')
        .update({ status: newStatus, completed_at: completedAt })
        .eq('id', taskId);

      if (error) throw error;

      setTasks(tasks.map(task => 
        task.id === taskId ? { ...task, status: newStatus, completed_at: completedAt } : task
      ));
    } catch (error) {
      console.error('Error updating status:', error.message);
    }
  };

  // מחיקת משימה מהענן
  const deleteTask = async (taskId) => {
    const isConfirmed = window.confirm("את בטוחה שתרצי למחוק את המשימה?");
    if (isConfirmed) {
      try {
        const { error } = await supabase
          .from('tasks')
          .delete()
          .eq('id', taskId);

        if (error) throw error;
        setTasks(tasks.filter(task => task.id !== taskId));
      } catch (error) {
        console.error('Error deleting task:', error.message);
      }
    }
  };

  // עריכת שם משימה ושמירה בענן
  const editTaskName = async (taskId, newName) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .update({ name: newName })
        .eq('id', taskId);

      if (error) throw error;
      setTasks(tasks.map(task => 
        task.id === taskId ? { ...task, name: newName } : task
      ));
    } catch (error) {
      console.error('Error updating task name:', error.message);
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesUrgency = filterUrgency === 'הכל' || task.urgency === filterUrgency;
    const matchesDate = filterDate === '' || task.due_date === filterDate;
    return matchesUrgency && matchesDate;
  });

  return (
    // כאן הוספנו את ה- dir="rtl" שיפתור את בעיית הכיווניות לכל הדף!
    <div className="max-w-3xl mx-auto mt-8" dir="rtl">
      <h2 className="text-3xl font-bold text-brand-main mb-6 text-center font-print">הלוח שלי</h2>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-8 flex gap-4 items-end">
        <div className="flex flex-col gap-1 w-1/2">
          <label className="text-sm font-semibold text-gray-600">סינון לפי דחיפות:</label>
          <select 
            value={filterUrgency} 
            onChange={(e) => setFilterUrgency(e.target.value)}
            className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-main bg-white"
          >
            <option value="הכל">הכל</option>
            <option value="נמוכה">נמוכה</option>
            <option value="בינונית">בינונית</option>
            <option value="גבוהה">גבוהה</option>
          </select>
        </div>

        <div className="flex flex-col gap-1 w-1/2">
          <label className="text-sm font-semibold text-gray-600">סינון לפי תאריך יעד:</label>
          <input 
            type="date" 
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="border border-gray-300 p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-main font-print bg-white"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <TaskRow 
              key={task.id} 
              task={task} 
              onToggleStatus={toggleTaskStatus}
              onDelete={deleteTask}
              onEdit={editTaskName}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 mt-10 text-lg">
            {tasks.length === 0 ? 'אין לך משימות עדיין. הגיע הזמן להוסיף!' : 'לא נמצאו משימות שתואמות לסינון.'}
          </p>
        )}
      </div>
    </div>
  );
}