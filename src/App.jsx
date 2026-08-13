import StudentCard from './components/StudentCard'

function App() {
  // Official Student Dataset passed via Props to StudentCard component instances
  const students = [
    {
      id: 1,
      name: 'Nax Chaudhary',
      enrollmentNo: '24032211016',
      semester: 5,
      division: 'A',
      course: 'BCA Hons',
    },
    {
      id: 2,
      name: 'Mayuri Kumari',
      enrollmentNo: '24032211193',
      semester: 5,
      division: 'D',
      course: 'BCA Hons',
    },
    {
      id: 3,
      name: 'Man Chaudhary',
      enrollmentNo: '24032211013',
      semester: 5,
      division: 'A',
      course: 'BCA Hons',
    },
  ]

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-between font-sans antialiased p-4 md:p-8">
      {/* Top Header */}
      <header className="max-w-6xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-bold text-xl shadow-lg shadow-indigo-500/10">
            🎴
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">Student Profile Cards</h1>
            <p className="text-xs text-slate-400">BCA Practical 02 • Props & Destructuring</p>
          </div>
        </div>
        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
          Component Communication
        </span>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto w-full my-8 flex-1 space-y-6">
        {/* Concept Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-indigo-950/40 via-slate-800/80 to-purple-950/40 border border-indigo-500/20 p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h2 className="text-base font-bold text-white flex items-center gap-2 justify-center sm:justify-start">
              <span>💡</span> Passing Student Information via Props
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl">
              Renders reusable <code className="text-indigo-300 bg-slate-900 px-1.5 py-0.5 rounded font-mono">&lt;StudentCard /&gt;</code> components receiving explicit props.
            </p>
          </div>
          <span className="px-3 py-1 text-xs font-mono rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/30 whitespace-nowrap">
            3 Reusable Cards
          </span>
        </div>

        {/* Student Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {students.map((student) => (
            <StudentCard
              key={student.id}
              name={student.name}
              enrollmentNo={student.enrollmentNo}
              semester={student.semester}
              division={student.division}
              course={student.course}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto w-full pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
        React JS Practical Lab • Practical 02
      </footer>
    </div>
  )
}

export default App
