import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, query, onSnapshot, doc, updateDoc, arrayUnion, arrayRemove, addDoc } from 'firebase/firestore';
import { MapPin, Users, AlertCircle, CheckCircle2, Search, Edit2, Save, X } from 'lucide-react';
import { toast } from 'sonner';
import { Footer } from '../components/Footer';

export const VolunteerDashboard: React.FC = () => {
  const { user, profile, updateProfile } = useAuth();
  const [tasks, setTasks] = useState<any[]>([]);
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterUrgency, setFilterUrgency] = useState('All');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [matchSkills, setMatchSkills] = useState(false);

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [skillsInput, setSkillsInput] = useState(profile?.skills?.join(', ') || '');
  const [locationInput, setLocationInput] = useState(profile?.location || '');
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  useEffect(() => {
    const q = query(collection(db, 'tasks'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const taskData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTasks(taskData);
    }, (error) => {
      console.error("Error fetching tasks:", error);
      toast.error("Failed to load tasks. Please check your connection.");
    });
    return unsubscribe;
  }, []);

  const handleRegister = async (task: any, isRegistered: boolean) => {
    if (!user) return;
    const taskRef = doc(db, 'tasks', task.id);
    try {
      if (isRegistered) {
        await updateDoc(taskRef, {
          registeredVolunteers: arrayRemove(user.uid)
        });
        toast.success("Successfully unregistered from task.");
      } else {
        await updateDoc(taskRef, {
          registeredVolunteers: arrayUnion(user.uid)
        });
        toast.success("Successfully registered for task!");
        
        // Notify NGO
        try {
          await addDoc(collection(db, 'notifications'), {
            userId: task.ngoId,
            message: `${profile?.displayName || 'A volunteer'} registered for your task: ${task.title}`,
            read: false,
            createdAt: new Date(),
            taskId: task.id
          });
        } catch (notifError) {
          console.error("Failed to send notification", notifError);
        }
      }
    } catch (error) {
      console.error("Error updating registration:", error);
      toast.error("Could not update registration. Please try again.");
    }
  };

  const handleSaveProfile = async () => {
    setIsSavingProfile(true);
    try {
      await updateProfile({
        skills: skillsInput.split(',').map(s => s.trim()).filter(Boolean),
        location: locationInput.trim()
      });
      setIsEditingProfile(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      console.error("Error saving profile:", error);
      toast.error("Failed to save profile. Please try again.");
    } finally {
      setIsSavingProfile(false);
    }
  };

  const filteredTasks = tasks.filter(t => {
    const matchCategory = filterCategory === 'All' || t.category === filterCategory;
    const matchUrgency = filterUrgency === 'All' || t.urgency === filterUrgency;
    const keyword = searchKeyword.toLowerCase();
    const matchKeyword = !keyword || 
      t.title?.toLowerCase().includes(keyword) || 
      t.description?.toLowerCase().includes(keyword);
    
    let matchUserSkills = true;
    if (matchSkills && profile?.skills && profile.skills.length > 0) {
      const taskText = `${t.title} ${t.description} ${t.category}`.toLowerCase();
      matchUserSkills = profile.skills.some((skill: string) => taskText.includes(skill.toLowerCase()));
    }
    
    return matchCategory && matchUrgency && matchKeyword && matchUserSkills;
  });

  const myTasks = tasks.filter(t => t.registeredVolunteers?.includes(user?.uid));

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1 className="text-2xl font-bold text-foreground">Volunteer Dashboard</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="md:col-span-1 space-y-6">
            {/* Profile Section */}
            <div className="bg-card p-6 rounded-xl shadow-sm border border-border">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-foreground">Your Profile</h3>
                {!isEditingProfile ? (
                  <button onClick={() => setIsEditingProfile(true)} className="text-muted-foreground hover:text-primary transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                ) : (
                  <button onClick={() => setIsEditingProfile(false)} className="text-muted-foreground hover:text-destructive transition-colors">
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
              
              {isEditingProfile ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">Skills (comma separated)</label>
                    <input 
                      type="text" 
                      value={skillsInput} 
                      onChange={(e) => setSkillsInput(e.target.value)}
                      className="w-full rounded-md border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border"
                      placeholder="e.g. First Aid, Driving, Cooking"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-muted-foreground mb-1">Location</label>
                    <input 
                      type="text" 
                      value={locationInput} 
                      onChange={(e) => setLocationInput(e.target.value)}
                      className="w-full rounded-md border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border"
                      placeholder="City, Neighborhood"
                    />
                  </div>
                  <button 
                    onClick={handleSaveProfile}
                    disabled={isSavingProfile}
                    className="w-full flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-primary-foreground bg-primary hover:bg-primary/90 transition-colors"
                  >
                    {isSavingProfile ? 'Saving...' : <><Save className="w-4 h-4 mr-2" /> Save Changes</>}
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Skills</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {profile?.skills && profile.skills.length > 0 ? (
                        profile.skills.map((skill: string, idx: number) => (
                          <span key={idx} className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-md">
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span className="text-sm text-muted-foreground italic">No skills added</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="text-sm font-medium text-foreground mt-1 flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-muted-foreground" />
                      {profile?.location || <span className="italic text-muted-foreground">Not specified</span>}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Impact Section */}
            <div className="bg-card p-6 rounded-xl shadow-sm border border-border">
              <h3 className="text-lg font-medium text-foreground mb-4">Your Impact</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Tasks Joined</p>
                  <p className="text-3xl font-bold text-primary">{myTasks.length}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Tasks Completed</p>
                  <p className="text-3xl font-bold text-green-600 dark:text-green-500">
                    {myTasks.filter(t => t.status === 'Completed').length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-3 space-y-6">
            {/* Smart Filtering */}
            <div className="bg-card p-4 rounded-xl shadow-sm border border-border flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <input
                    type="text"
                    placeholder="Search tasks by keyword..."
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    className="block w-full pl-10 pr-3 py-2 border border-border rounded-md leading-5 bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary sm:text-sm"
                  />
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <select 
                    value={filterCategory} 
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="block w-full sm:w-auto pl-3 pr-10 py-2 text-base border border-border focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md bg-background text-foreground"
                  >
                    <option value="All">All Categories</option>
                    <option value="Food">Food</option>
                    <option value="Health">Health</option>
                    <option value="Education">Education</option>
                    <option value="Shelter">Shelter</option>
                    <option value="Other">Other</option>
                  </select>
                  <select 
                    value={filterUrgency} 
                    onChange={(e) => setFilterUrgency(e.target.value)}
                    className="block w-full sm:w-auto pl-3 pr-10 py-2 text-base border border-border focus:outline-none focus:ring-primary focus:border-primary sm:text-sm rounded-md bg-background text-foreground"
                  >
                    <option value="All">All Urgencies</option>
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={matchSkills} 
                    onChange={(e) => setMatchSkills(e.target.checked)}
                    className="rounded border-border text-primary focus:ring-primary bg-background"
                  />
                  <span className="text-sm font-medium text-foreground">Match My Skills</span>
                </label>
              </div>
            </div>

            <h3 className="text-lg font-medium text-foreground">Available Tasks</h3>
            {filteredTasks.length === 0 ? (
              <div className="bg-card p-8 rounded-xl shadow-sm border border-border text-center text-muted-foreground">
                No tasks match your filters. Try adjusting your search!
              </div>
            ) : (
              <div className="space-y-4">
                {filteredTasks.map(task => {
                  const isRegistered = task.registeredVolunteers?.includes(user?.uid);
                  const isFull = task.registeredVolunteers?.length >= task.requiredVolunteers;

                  return (
                    <div key={task.id} className="bg-card p-6 rounded-xl shadow-sm border border-border flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center transition-all hover:shadow-md">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="text-lg font-semibold text-foreground">{task.title}</h4>
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${task.urgency === 'Critical' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' : task.urgency === 'High' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'}`}>
                            {task.urgency}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{task.description}</p>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" /> {task.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="w-4 h-4" /> {task.registeredVolunteers?.length || 0} / {task.requiredVolunteers} Volunteers
                          </div>
                          <div className="flex items-center gap-1">
                            <AlertCircle className="w-4 h-4" /> {task.category}
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 sm:mt-0 flex-shrink-0">
                        {isRegistered ? (
                          <button
                            onClick={() => handleRegister(task, true)}
                            className="inline-flex items-center px-4 py-2 border border-border text-sm font-medium rounded-md text-foreground bg-background hover:bg-muted transition-colors"
                          >
                            <CheckCircle2 className="w-4 h-4 mr-2 text-green-500" />
                            Registered
                          </button>
                        ) : (
                          <button
                            onClick={() => handleRegister(task, false)}
                            disabled={isFull}
                            className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-primary-foreground transition-colors ${isFull ? 'bg-muted-foreground cursor-not-allowed' : 'bg-primary hover:bg-primary/90'}`}
                          >
                            {isFull ? 'Task Full' : 'Volunteer Now'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};
