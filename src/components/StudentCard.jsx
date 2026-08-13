// Reusable Student Profile Card Component demonstrating Props & Destructuring
function StudentCard({ name, enrollmentNo, semester, division, course }) {
  return (
    <div className="group relative rounded-2xl bg-slate-800/80 border border-slate-700/60 p-6 flex flex-col justify-between hover:border-indigo-500/50 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300">
      <div className="space-y-4">
        {/* Student Name & Avatar Icon */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-xl shadow-md">
            🎓
          </div>
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
              {name}
            </h3>
            <p className="text-xs text-slate-400 font-mono">Enrollment No: {enrollmentNo}</p>
          </div>
        </div>

        {/* Academic Details Grid */}
        <div className="grid grid-cols-3 gap-2 text-xs p-3.5 rounded-xl bg-slate-900/80 border border-slate-700/60">
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-mono">COURSE</span>
            <span className="text-indigo-300 font-semibold">{course}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-mono">SEMESTER</span>
            <span className="text-slate-200 font-medium">Sem {semester}</span>
          </div>
          <div>
            <span className="text-slate-400 block text-[10px] uppercase font-mono">DIVISION</span>
            <span className="text-slate-200 font-medium">Div {division}</span>
          </div>
        </div>
      </div>

      {/* Component Footer */}
      <div className="mt-5 pt-3 border-t border-slate-700/40 flex items-center justify-between text-xs text-slate-400">
        <span className="text-[10px] font-mono text-slate-400">Props Destructuring</span>
        <span className="text-[10px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
          StudentCard
        </span>
      </div>
    </div>
  )
}

export default StudentCard
