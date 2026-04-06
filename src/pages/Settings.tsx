import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { updatePassword } from 'firebase/auth';
import { db } from '../firebase';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'sonner';

export const Settings: React.FC = () => {
  const { user, profile, logout } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState(profile?.displayName || user?.displayName || '');
  const [role, setRole] = useState(profile?.role || 'pending');
  const [ngoName, setNgoName] = useState(profile?.ngoDetails?.ngoName || '');
  const [ngoDescription, setNgoDescription] = useState(profile?.ngoDetails?.ngoDescription || '');
  
  const [newPassword, setNewPassword] = useState('');
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  const handleSave = async () => {
    if (!user) return;
    try {
      const updateData: any = {
        displayName,
        role
      };
      if (role === 'ngo') {
        updateData.ngoDetails = {
          ...(profile?.ngoDetails || {}),
          ngoName,
          ngoDescription
        };
      }
      await updateDoc(doc(db, 'users', user.uid), updateData);
      toast.success('Profile updated successfully!');
      setIsEditing(false);
      // Force reload to update context and routing
      setTimeout(() => window.location.reload(), 1000);
    } catch (error) {
      console.error("Error updating profile", error);
      toast.error('Failed to update profile. Please try again.');
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !newPassword) return;
    setIsChangingPassword(true);
    try {
      await updatePassword(user, newPassword);
      toast.success('Password updated successfully!');
      setNewPassword('');
    } catch (error: any) {
      console.error("Error updating password", error);
      if (error.code === 'auth/requires-recent-login') {
        toast.error('Please log out and log back in to change your password.');
      } else {
        toast.error('Failed to update password. Please try again.');
      }
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (window.confirm("Are you sure you want to delete your account? This action cannot be undone.")) {
      try {
        if (user) {
          await deleteDoc(doc(db, 'users', user.uid));
          await user.delete();
          toast.success('Account deleted successfully.');
          navigate('/');
        }
      } catch (error) {
        console.error("Error deleting account", error);
        toast.error("Failed to delete account. You may need to re-authenticate first.");
      }
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast.success('Logged out successfully.');
      navigate('/');
    } catch (error) {
      toast.error('Failed to logout.');
    }
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-foreground tracking-tight">Settings</h1>
        
        <div className="bg-card border border-border rounded-2xl p-6 space-y-6 shadow-sm">
          <h2 className="text-xl font-semibold border-b border-border pb-4">My Account</h2>
          
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">Name</label>
              <input 
                type="text" 
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                disabled={!isEditing}
                className="block w-full rounded-md border border-border bg-background px-4 py-2 text-sm disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">Account Type</label>
              <select 
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                disabled={!isEditing}
                className="block w-full rounded-md border border-border bg-background px-4 py-2 text-sm disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="pending">Pending Selection</option>
                <option value="volunteer">Volunteer</option>
                <option value="ngo">NGO</option>
              </select>
              <p className="text-xs text-muted-foreground mt-2">Changing your account type will redirect you to the respective dashboard.</p>
            </div>

            {role === 'ngo' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">NGO Name</label>
                  <input 
                    type="text" 
                    value={ngoName}
                    onChange={(e) => setNgoName(e.target.value)}
                    disabled={!isEditing}
                    className="block w-full rounded-md border border-border bg-background px-4 py-2 text-sm disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">NGO Description</label>
                  <textarea 
                    value={ngoDescription}
                    onChange={(e) => setNgoDescription(e.target.value)}
                    disabled={!isEditing}
                    rows={3}
                    className="block w-full rounded-md border border-border bg-background px-4 py-2 text-sm disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
              </>
            )}

            <div className="pt-2">
              {isEditing ? (
                <div className="flex gap-3">
                  <button onClick={handleSave} className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors">Save Changes</button>
                  <button onClick={() => setIsEditing(false)} className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md text-sm font-medium hover:bg-secondary/80 transition-colors">Cancel</button>
                </div>
              ) : (
                <button onClick={() => setIsEditing(true)} className="px-4 py-2 border border-border rounded-md text-sm font-medium hover:bg-secondary transition-colors">Edit Information</button>
              )}
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm">
          <h2 className="text-xl font-semibold border-b border-border pb-4">Security</h2>
          <form onSubmit={handleChangePassword} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-muted-foreground mb-1">New Password</label>
              <input 
                type="password" 
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="block w-full max-w-md rounded-md border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
                minLength={6}
              />
            </div>
            <button 
              type="submit" 
              disabled={isChangingPassword || !newPassword}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {isChangingPassword ? 'Updating...' : 'Change Password'}
            </button>
          </form>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm">
          <h2 className="text-xl font-semibold border-b border-border pb-4">Privacy & Policies</h2>
          <p className="text-sm text-muted-foreground">Read our privacy policy and terms of service to understand how we handle your data.</p>
          <div className="flex gap-4">
            <Link to="/privacy-policy" className="text-primary text-sm font-medium hover:underline">View Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-primary text-sm font-medium hover:underline">Terms of Service</Link>
          </div>
        </div>

        <div className="bg-card border border-red-500/20 rounded-2xl p-6 space-y-4 shadow-sm">
          <h2 className="text-xl font-semibold border-b border-border pb-4 text-red-500">Danger Zone</h2>
          <p className="text-sm text-muted-foreground">These actions are irreversible. Please proceed with caution.</p>
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button onClick={handleLogout} className="px-4 py-2 border border-border rounded-md text-sm font-medium hover:bg-secondary transition-colors">Logout</button>
            <button onClick={handleDeleteAccount} className="px-4 py-2 bg-red-500 text-white rounded-md text-sm font-medium hover:bg-red-600 transition-colors">Delete Account</button>
          </div>
        </div>

      </div>
    </div>
  );
};
