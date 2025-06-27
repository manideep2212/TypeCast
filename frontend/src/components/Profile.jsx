
function Profile({ user }) {
  return (
    <div className="min-h-screen bg-black text-cyan-300 font-[Orbitron] flex items-center justify-center px-6">
      <div className="bg-neutral-900 p-8 rounded-lg border border-cyan-500 shadow-[0_0_20px_#00ffff90] w-full max-w-lg">
        <h2 className="text-3xl text-lime-400 tracking-widest uppercase mb-6">Profile</h2>
        <div className="space-y-4 text-lg">
          <p><span className="text-cyan-500">Email:</span> {user.email}</p>
          <p><span className="text-cyan-500">Best WPM:</span> {user.wpm}</p>
          <p><span className="text-cyan-500">Best Accuracy:</span> {user.accuracy}%</p>
          <p><span className="text-cyan-500">Tests Taken:</span> {user.testsTaken}</p>
        </div>
      </div>
    </div>
  );
}

export default Profile;
