import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Building2, UserCircle } from 'lucide-react';

export const RoleSelection: React.FC = () => {
  const { updateProfileRole } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSelectRole = async (role: 'ngo' | 'volunteer') => {
    setLoading(true);
    try {
      await updateProfileRole(role);
      if (role === 'ngo') navigate('/ngo-dashboard');
      else navigate('/volunteer-dashboard');
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f0f0f0] text-black pt-20 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div animate={{ x: [0, -30, 0], y: [0, 50, 0] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] rounded-full bg-gradient-to-br from-blue-300/40 to-indigo-200/40 blur-[80px]" />
        <motion.div animate={{ x: [0, 40, 0], y: [0, -40, 0] }} transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-1/4 right-1/4 w-[35vw] h-[35vw] rounded-full bg-gradient-to-br from-pink-300/40 to-rose-200/40 blur-[80px]" />
      </div>

      <div className="relative z-10 sm:mx-auto sm:w-full sm:max-w-md text-center">
        <h2 className="mt-6 text-4xl font-light tracking-tighter uppercase text-black">
          Select Role
        </h2>
        <p className="mt-2 text-sm uppercase tracking-widest font-medium text-black/60">
          How would you like to participate?
        </p>
      </div>

      <div className="relative z-10 mt-8 sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 px-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelectRole('ngo')}
            disabled={loading}
            className="border border-black rounded-[2.5rem] p-8 bg-white/30 backdrop-blur-2xl hover:bg-white/50 transition-colors flex flex-col items-center text-center group"
          >
            <div className="w-16 h-16 border border-black rounded-full flex items-center justify-center mb-6 bg-white/50 group-hover:bg-black group-hover:text-white transition-colors">
              <Building2 className="w-8 h-8 stroke-1" />
            </div>
            <h3 className="text-2xl font-light uppercase tracking-tight mb-3">I am an NGO</h3>
            <p className="text-black/70 font-light text-sm">
              I want to upload field data, create tasks, and coordinate volunteers.
            </p>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleSelectRole('volunteer')}
            disabled={loading}
            className="border border-black rounded-[2.5rem] p-8 bg-white/30 backdrop-blur-2xl hover:bg-white/50 transition-colors flex flex-col items-center text-center group"
          >
            <div className="w-16 h-16 border border-black rounded-full flex items-center justify-center mb-6 bg-white/50 group-hover:bg-black group-hover:text-white transition-colors">
              <UserCircle className="w-8 h-8 stroke-1" />
            </div>
            <h3 className="text-2xl font-light uppercase tracking-tight mb-3">I am a Volunteer</h3>
            <p className="text-black/70 font-light text-sm">
              I want to find tasks, use my skills, and help the community.
            </p>
          </motion.button>
        </div>
      </div>
    </div>
  );
};
