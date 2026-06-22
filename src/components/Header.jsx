// import { useState } from 'react';
// import { Link } from 'react-router-dom';

// export default function Header() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <header className="bg-brand-bg border-b border-brand-main p-4 flex justify-between items-center relative z-20">
      
//       {/* הצד הימני: מקבצים את ההמבורגר והכותרת יחד */}
//       <div className="flex items-center gap-3">
//         <button onClick={() => setIsOpen(!isOpen)} className="text-2xl text-brand-main hover:text-urgency-high transition-colors">
//           {isOpen ? '✕' : '☰'}
//         </button>
//         <h1 className="text-xl font-bold text-brand-main">המשימות שלי</h1>
//       </div>

//       {/* תפריט הצד - נשאר צמוד לימין */}
//       {isOpen && (
//         <nav className="absolute top-full right-0 bg-white shadow-md p-6 flex flex-col gap-4 w-48 border-b border-l border-brand-main rounded-bl-lg z-10">
//           <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-brand-main hover:font-bold transition-all">משימה חדשה</Link>
//           <Link to="/board" onClick={() => setIsOpen(false)} className="hover:text-brand-main hover:font-bold transition-all">לוח משימות</Link>
//           <Link to="/calendar" onClick={() => setIsOpen(false)} className="hover:text-brand-main hover:font-bold transition-all">לוח שנה</Link>
//           <Link to="/summary" onClick={() => setIsOpen(false)} className="hover:text-brand-main hover:font-bold transition-all">סיכומים</Link>
//         </nav>
//       )}
//     </header>
//   );
// }

import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    // הוספנו h-24 כדי לתת קצת יותר גובה להדר שיכיל את שתי השורות בנוחות
    <header className="bg-brand-bg border-b border-brand-main p-4 flex justify-between items-center relative z-20 h-24">
      
      {/* צד ימין: כפתור ההמבורגר (תופס מקום קבוע כדי לא להזיז את המרכז) */}
      <div className="flex-none w-12 z-30">
        <button onClick={() => setIsOpen(!isOpen)} className="text-3xl text-brand-main hover:text-urgency-high transition-colors focus:outline-none">
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* מרכז הדף: הלוגו וכותרת המשנה */}
      <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
        <h1 
          className="text-5xl font-black text-brand-main tracking-widest leading-none drop-shadow-sm font-logo" 
          dir="ltr"
        >
          DONE.
        </h1>
        <h2 className="text-sm font-semibold text-gray-500 mt-1 font-print">
          אפליקציית המשימות שלי
        </h2>
      </div>

      {/* צד שמאל: בלוק ריק ונסתר שמאזן את כפתור ההמבורגר בצד השני */}
      <div className="flex-none w-12"></div>

      {/* תפריט הצד (נפתח בלחיצה) */}
      {isOpen && (
        <nav className="absolute top-full right-0 bg-white shadow-md p-6 flex flex-col gap-4 w-52 border-b border-l border-brand-main rounded-bl-lg z-20">
          <Link to="/" onClick={() => setIsOpen(false)} className="hover:text-brand-main hover:font-bold transition-all text-lg">משימה חדשה</Link>
          <Link to="/board" onClick={() => setIsOpen(false)} className="hover:text-brand-main hover:font-bold transition-all text-lg">לוח משימות</Link>
          <Link to="/calendar" onClick={() => setIsOpen(false)} className="hover:text-brand-main hover:font-bold transition-all text-lg">לוח שנה</Link>
          <Link to="/summary" onClick={() => setIsOpen(false)} className="hover:text-brand-main hover:font-bold transition-all text-lg">סיכומים</Link>
        </nav>
      )}
    </header>
  );
}