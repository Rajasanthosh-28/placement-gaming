import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { UserPlus, Lock, Mail, User, ChevronRight } from 'lucide-react';
import ritLogo from '../assets/rit_logo.png';
import m1 from '../assets/male_avatar_1.png';
import m2 from '../assets/male_avatar_2.png';
import m3 from '../assets/male_avatar_3.png';
import f1 from '../assets/female_avatar_1.png';
import f2 from '../assets/female_avatar_2.png';
import f3 from '../assets/female_avatar_3.png';

const maleAvatars = [
  { id: 'male_1', src: m1, label: 'Professional' },
  { id: 'male_2', src: m2, label: 'Casual' },
  { id: 'male_3', src: m3, label: 'Formal' },
];
const femaleAvatars = [
  { id: 'female_1', src: f1, label: 'Professional' },
  { id: 'female_2', src: f2, label: 'Casual' },
  { id: 'female_3', src: f3, label: 'Formal' },
];

const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [gender, setGender] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1); // 1 = form, 2 = gender+avatar
  const navigate = useNavigate();

  const avatarOptions = gender === 'male' ? maleAvatars : gender === 'female' ? femaleAvatars : [];
  const selectedAvatarSrc = [...maleAvatars, ...femaleAvatars].find(a => a.id === selectedAvatar)?.src;

  const handleNext = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all fields');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    setError('');
    setStep(2);
  };

  const handleSignup = async () => {
    if (!gender) { setError('Please select your gender'); return; }
    if (!selectedAvatar) { setError('Please choose a profile avatar'); return; }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Signup failed');
      // Store avatar choice with user data
      const userData = { ...data, gender, avatarId: selectedAvatar };
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(userData));
      localStorage.setItem('userAvatar', selectedAvatar);
      localStorage.setItem('userGender', gender);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] bg-purple-500/10 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] bg-pink-500/10 blur-[100px] rounded-full"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel w-full max-w-md p-8 rounded-3xl z-10 border border-slate-700 shadow-2xl relative"
      >
        <div className="text-center mb-6">
          <img src={ritLogo} alt="RIT Logo" className="w-16 h-16 rounded-2xl mx-auto shadow-[0_0_20px_rgba(176,38,255,0.4)] mb-4" />
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-500 uppercase tracking-wider">New Player</h2>
          <p className="text-slate-400 mt-2 font-medium">
            {step === 1 ? 'Register for the Placement Arena' : 'Choose your identity'}
          </p>
          {/* Step indicator */}
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className={`w-3 h-3 rounded-full transition-all ${step === 1 ? 'bg-purple-500 scale-125' : 'bg-purple-500/30'}`}></div>
            <div className={`w-8 h-0.5 ${step === 2 ? 'bg-purple-500' : 'bg-slate-700'}`}></div>
            <div className={`w-3 h-3 rounded-full transition-all ${step === 2 ? 'bg-purple-500 scale-125' : 'bg-purple-500/30'}`}></div>
          </div>
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-3 rounded-xl mb-6 text-sm text-center">
            {error}
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 1 ? (
            <motion.form
              key="step1"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handleNext}
              className="space-y-4"
            >
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400 group-focus-within:text-purple-400 transition-colors" />
                </div>
                <input type="text" required
                  className="w-full bg-slate-800/50 border border-slate-700 text-slate-100 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-slate-500"
                  placeholder="Player Name (Username)" value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-purple-400 transition-colors" />
                </div>
                <input type="email" required
                  className="w-full bg-slate-800/50 border border-slate-700 text-slate-100 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-slate-500"
                  placeholder="Player Email Address" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-purple-400 transition-colors" />
                </div>
                <input type="password" required
                  className="w-full bg-slate-800/50 border border-slate-700 text-slate-100 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all placeholder:text-slate-500"
                  placeholder="Create Strong Password" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <button type="submit"
                className="w-full mt-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_0_rgba(192,38,211,1)] hover:shadow-[0_2px_0_rgba(192,38,211,1)] hover:translate-y-[2px] transition-all">
                Next: Choose Avatar <ChevronRight className="w-5 h-5" />
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="space-y-5"
            >
              {/* Gender Selection */}
              <div>
                <label className="block text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">Select Gender</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'male', emoji: '👨', label: 'Male' },
                    { value: 'female', emoji: '👩', label: 'Female' },
                  ].map(g => (
                    <button key={g.value} type="button" onClick={() => { setGender(g.value); setSelectedAvatar(''); }}
                      className={`flex items-center justify-center gap-3 py-3 px-4 rounded-xl border-2 font-bold text-sm transition-all ${
                        gender === g.value
                          ? 'border-purple-500 bg-purple-500/20 text-purple-300 shadow-[0_0_15px_rgba(168,85,247,0.3)] scale-[1.02]'
                          : 'border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-600 hover:bg-slate-800'
                      }`}>
                      <span className="text-2xl">{g.emoji}</span>
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Avatar Selection */}
              {gender && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                  <label className="block text-sm font-bold text-slate-300 mb-3 uppercase tracking-wider">Choose Your Avatar</label>
                  <div className="grid grid-cols-3 gap-3">
                    {avatarOptions.map(avatar => (
                      <motion.button
                        key={avatar.id}
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedAvatar(avatar.id)}
                        className={`relative rounded-2xl overflow-hidden border-3 transition-all ${
                          selectedAvatar === avatar.id
                            ? 'border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.4)] ring-2 ring-purple-400'
                            : 'border-slate-700 hover:border-slate-500'
                        }`}
                      >
                        <img src={avatar.src} alt={avatar.label} className="w-full h-28 object-cover" />
                        {selectedAvatar === avatar.id && (
                          <div className="absolute inset-0 bg-purple-500/20 flex items-end justify-center pb-1">
                            <span className="bg-purple-600 text-white text-[10px] font-black px-2 py-0.5 rounded-full uppercase">Selected</span>
                          </div>
                        )}
                        <div className="text-center py-1.5 bg-slate-900/80 text-xs font-bold text-slate-300">{avatar.label}</div>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setStep(1)}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 font-bold py-3 px-4 rounded-xl transition-all text-sm">
                  ← Back
                </button>
                <button type="button" onClick={handleSignup} disabled={loading || !gender || !selectedAvatar}
                  className="flex-[2] bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow-[0_4px_0_rgba(192,38,211,1)] hover:shadow-[0_2px_0_rgba(192,38,211,1)] hover:translate-y-[2px] transition-all disabled:opacity-50 text-sm">
                  <UserPlus className="w-5 h-5" />
                  {loading ? 'REGISTERING...' : 'CREATE ACCOUNT'}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 text-center">
          <p className="text-slate-400 text-sm">
            Already registered? <Link to="/login" className="text-purple-400 hover:text-purple-300 font-bold ml-1">Login directly</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
