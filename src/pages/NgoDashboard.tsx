import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { collection, addDoc, query, where, onSnapshot, doc, deleteDoc, getDocs, updateDoc, getDoc } from 'firebase/firestore';
import { extractDataFromImage } from '../lib/gemini';
import { Upload, FileText, Plus, Trash2, Loader2, CheckCircle2, Users, ChevronDown, X } from 'lucide-react';
import { toast } from 'sonner';
import { Footer } from '../components/Footer';

interface Volunteer {
  uid: string;
  displayName: string;
  email: string;
  skills?: string[];
}

export const NgoDashboard: React.FC = () => {
  const { user, profile, updateProfile } = useAuth();
  const [tasks, setTasks] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    category: 'Food',
    urgency: 'Medium',
    requiredVolunteers: 1,
  });

  const [isRegistering, setIsRegistering] = useState(false);
  const [ngoRegData, setNgoRegData] = useState({
    ngoName: '',
    contactPerson: '',
    email: '',
    phone: '',
    verificationDocUrl: ''
  });

  const [selectedTaskVolunteers, setSelectedTaskVolunteers] = useState<{taskId: string, volunteers: Volunteer[]} | null>(null);
  const [isLoadingVolunteers, setIsLoadingVolunteers] = useState(false);

  useEffect(() => {
    if (!user || !profile?.ngoDetails) return;
    const q = query(collection(db, 'tasks'), where('ngoId', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const taskData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTasks(taskData);
    }, (error) => {
      console.error("Error fetching tasks:", error);
      toast.error("Failed to load tasks. Please check your connection.");
    });
    return unsubscribe;
  }, [user, profile]);

  const handleNgoRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsRegistering(true);
    try {
      await updateProfile({
        ngoDetails: ngoRegData
      });
      toast.success("NGO details registered successfully!");
    } catch (error) {
      console.error("Error registering NGO:", error);
      toast.error("Failed to register NGO details. Please try again.");
    } finally {
      setIsRegistering(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = (reader.result as string).split(',')[1];
        const extractedData = await extractDataFromImage(base64String, file.type);
        if (extractedData) {
          setFormData({
            title: extractedData.title || '',
            description: extractedData.description || '',
            location: extractedData.location || '',
            category: extractedData.category || 'Other',
            urgency: extractedData.urgency || 'Medium',
            requiredVolunteers: extractedData.requiredVolunteers || 1,
          });
          setShowForm(true);
          toast.success("Data extracted successfully!");
        } else {
          toast.error("Could not extract data from the image.");
        }
        setIsUploading(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error(error);
      setIsUploading(false);
      toast.error("Failed to extract data. Please try again or enter manually.");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      const taskRef = await addDoc(collection(db, 'tasks'), {
        ...formData,
        ngoId: user.uid,
        registeredVolunteers: [],
        status: 'Pending',
        createdAt: new Date(),
      });
      setShowForm(false);
      setFormData({ title: '', description: '', location: '', category: 'Food', urgency: 'Medium', requiredVolunteers: 1 });
      toast.success("Task created successfully!");

      // Notify volunteers with matching skills
      try {
        const usersRef = collection(db, 'users');
        const q = query(usersRef, where('role', '==', 'volunteer'));
        const querySnapshot = await getDocs(q);
        
        const taskText = `${formData.title} ${formData.description} ${formData.category}`.toLowerCase();
        
        querySnapshot.forEach(async (userDoc) => {
          const userData = userDoc.data();
          if (userData.skills && userData.skills.length > 0) {
            const hasMatchingSkill = userData.skills.some((skill: string) => taskText.includes(skill.toLowerCase()));
            if (hasMatchingSkill) {
              await addDoc(collection(db, 'notifications'), {
                userId: userDoc.id,
                message: `New task matching your skills: ${formData.title}`,
                read: false,
                createdAt: new Date(),
                taskId: taskRef.id
              });
            }
          }
        });
      } catch (notifError) {
        console.error("Failed to send notifications to volunteers", notifError);
      }
    } catch (error) {
      console.error("Error adding task:", error);
      toast.error("Failed to create task. Please try again.");
    }
  };

  const handleDelete = async (taskId: string) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      try {
        await deleteDoc(doc(db, 'tasks', taskId));
        toast.success("Task deleted successfully.");
      } catch (error) {
        console.error("Error deleting task:", error);
        toast.error("Failed to delete task.");
      }
    }
  };

  const handleStatusChange = async (taskId: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, 'tasks', taskId), { status: newStatus });
      toast.success(`Task status updated to ${newStatus}`);
    } catch (error) {
      console.error("Error updating task status:", error);
      toast.error("Failed to update task status.");
    }
  };

  const viewVolunteers = async (task: any) => {
    if (!task.registeredVolunteers || task.registeredVolunteers.length === 0) {
      toast.info("No volunteers registered for this task yet.");
      return;
    }

    setIsLoadingVolunteers(true);
    try {
      const volunteerDetails: Volunteer[] = [];
      for (const volunteerId of task.registeredVolunteers) {
        const userDoc = await getDoc(doc(db, 'users', volunteerId));
        if (userDoc.exists()) {
          volunteerDetails.push({ uid: volunteerId, ...userDoc.data() } as Volunteer);
        }
      }
      setSelectedTaskVolunteers({ taskId: task.id, volunteers: volunteerDetails });
    } catch (error) {
      console.error("Error fetching volunteer details:", error);
      toast.error("Failed to load volunteer details.");
    } finally {
      setIsLoadingVolunteers(false);
    }
  };

  if (!profile?.ngoDetails) {
    return (
      <div className="flex flex-col min-h-screen">
        <div className="flex-1 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
          <div className="bg-card p-8 rounded-2xl shadow-sm border border-border">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-foreground">Complete NGO Registration</h2>
              <p className="text-muted-foreground mt-2">Please provide your organization details to start posting tasks.</p>
            </div>
            <form onSubmit={handleNgoRegistration} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">NGO Name</label>
                  <input 
                    type="text" required 
                    value={ngoRegData.ngoName} 
                    onChange={e => setNgoRegData({...ngoRegData, ngoName: e.target.value})} 
                    className="w-full rounded-md border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-3 border" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Contact Person</label>
                  <input 
                    type="text" required 
                    value={ngoRegData.contactPerson} 
                    onChange={e => setNgoRegData({...ngoRegData, contactPerson: e.target.value})} 
                    className="w-full rounded-md border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-3 border" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Email Address</label>
                  <input 
                    type="email" required 
                    value={ngoRegData.email} 
                    onChange={e => setNgoRegData({...ngoRegData, email: e.target.value})} 
                    className="w-full rounded-md border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-3 border" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Phone Number</label>
                  <input 
                    type="tel" required 
                    value={ngoRegData.phone} 
                    onChange={e => setNgoRegData({...ngoRegData, phone: e.target.value})} 
                    className="w-full rounded-md border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-3 border" 
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Verification Document</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-border border-dashed rounded-md">
                  <div className="space-y-1 text-center">
                    <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
                    <div className="flex text-sm text-muted-foreground justify-center">
                      <label className="relative cursor-pointer bg-background rounded-md font-medium text-primary hover:text-primary/80 focus-within:outline-none">
                        <span>Upload a file</span>
                        <input 
                          type="file" 
                          className="sr-only" 
                          onChange={(e) => {
                            if (e.target.files?.[0]) {
                              setNgoRegData({...ngoRegData, verificationDocUrl: e.target.files[0].name});
                            }
                          }}
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-muted-foreground">PDF, PNG, JPG up to 10MB</p>
                    {ngoRegData.verificationDocUrl && (
                      <p className="text-sm text-green-600 flex items-center justify-center gap-1 mt-2">
                        <CheckCircle2 className="w-4 h-4" /> {ngoRegData.verificationDocUrl}
                      </p>
                    )}
                  </div>
                </div>
              </div>
              <button 
                type="submit" 
                disabled={isRegistering}
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none disabled:opacity-50 transition-colors"
              >
                {isRegistering ? 'Registering...' : 'Complete Registration'}
              </button>
            </form>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">NGO Dashboard</h1>
            <p className="text-muted-foreground text-sm mt-1">{profile.ngoDetails.ngoName}</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-primary-foreground bg-primary hover:bg-primary/90 transition-colors"
          >
            <Plus className="h-4 w-4 mr-2" />
            Create Task Manually
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card p-6 rounded-xl shadow-sm border border-border flex flex-col items-center justify-center text-center transition-all hover:shadow-md">
            <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
              <Upload className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">Upload Field Report</h3>
            <p className="text-sm text-muted-foreground mb-4">Let AI extract task details from your scanned documents or images.</p>
            <label className="cursor-pointer inline-flex items-center px-4 py-2 border border-border shadow-sm text-sm font-medium rounded-md text-foreground bg-background hover:bg-muted transition-colors">
              {isUploading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <FileText className="h-4 w-4 mr-2" />}
              {isUploading ? 'Processing...' : 'Select File'}
              <input type="file" className="hidden" accept="image/*,application/pdf" onChange={handleFileUpload} disabled={isUploading} />
            </label>
          </div>

          <div className="bg-card p-6 rounded-xl shadow-sm border border-border transition-all hover:shadow-md">
            <h3 className="text-lg font-medium text-foreground mb-2">Total Tasks</h3>
            <p className="text-4xl font-bold text-primary">{tasks.length}</p>
          </div>
          
          <div className="bg-card p-6 rounded-xl shadow-sm border border-border transition-all hover:shadow-md">
            <h3 className="text-lg font-medium text-foreground mb-2">Active Volunteers</h3>
            <p className="text-4xl font-bold text-green-600 dark:text-green-500">
              {tasks.reduce((acc, task) => acc + (task.registeredVolunteers?.length || 0), 0)}
            </p>
          </div>
        </div>

        {showForm && (
          <div className="bg-card p-6 rounded-xl shadow-sm border border-border mb-8 animate-in fade-in slide-in-from-top-4">
            <h2 className="text-xl font-semibold mb-4 text-foreground">Task Details</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Title</label>
                  <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="block w-full rounded-md border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Location</label>
                  <input type="text" required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="block w-full rounded-md border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Category</label>
                  <select value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="block w-full rounded-md border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border">
                    <option>Food</option>
                    <option>Health</option>
                    <option>Education</option>
                    <option>Shelter</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Urgency</label>
                  <select value={formData.urgency} onChange={e => setFormData({...formData, urgency: e.target.value})} className="block w-full rounded-md border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-muted-foreground mb-1">Required Volunteers</label>
                  <input type="number" min="1" required value={formData.requiredVolunteers} onChange={e => setFormData({...formData, requiredVolunteers: parseInt(e.target.value)})} className="block w-full rounded-md border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-muted-foreground mb-1">Description</label>
                <textarea required rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="block w-full rounded-md border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2 border"></textarea>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border border-border shadow-sm text-sm font-medium rounded-md text-foreground bg-background hover:bg-muted transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-primary-foreground bg-primary hover:bg-primary/90 transition-colors">Save Task</button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-card shadow-sm rounded-xl border border-border overflow-hidden">
          <div className="px-4 py-5 sm:px-6 border-b border-border">
            <h3 className="text-lg leading-6 font-medium text-foreground">Your Active Tasks</h3>
          </div>
          <ul className="divide-y divide-border">
            {tasks.length === 0 ? (
              <li className="px-4 py-8 text-center text-muted-foreground">No tasks created yet.</li>
            ) : (
              tasks.map(task => (
                <li key={task.id} className="px-4 py-4 sm:px-6 hover:bg-muted/50 transition-colors">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-primary truncate">{task.title}</p>
                        <p className="mt-1 flex items-center text-sm text-muted-foreground">
                          <span className="truncate">{task.location}</span>
                          <span className="mx-2">&middot;</span>
                          <span>{task.category}</span>
                          <span className="mx-2">&middot;</span>
                          <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${task.urgency === 'Critical' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400' : task.urgency === 'High' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400' : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'}`}>
                            {task.urgency}
                          </span>
                        </p>
                      </div>
                      <div className="ml-4 flex-shrink-0 flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">Status:</span>
                          <select 
                            value={task.status || 'Pending'} 
                            onChange={(e) => handleStatusChange(task.id, e.target.value)}
                            className="text-xs rounded-md border-border bg-background text-foreground shadow-sm focus:border-primary focus:ring-primary p-1 border"
                          >
                            <option value="Pending">Pending</option>
                            <option value="Ongoing">Ongoing</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </div>
                        <button onClick={() => handleDelete(task.id)} className="text-destructive hover:text-destructive/80 transition-colors">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Users className="h-4 w-4" />
                        <span>{task.registeredVolunteers?.length || 0} / {task.requiredVolunteers} volunteers</span>
                      </div>
                      <button 
                        onClick={() => viewVolunteers(task)}
                        disabled={isLoadingVolunteers}
                        className="text-primary hover:underline flex items-center gap-1"
                      >
                        {isLoadingVolunteers && selectedTaskVolunteers?.taskId === task.id ? <Loader2 className="h-3 w-3 animate-spin" /> : null}
                        View Assigned Volunteers
                      </button>
                    </div>
                  </div>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      {/* Volunteer List Modal */}
      {selectedTaskVolunteers && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-card w-full max-w-md rounded-2xl shadow-xl border border-border overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">Assigned Volunteers</h3>
              <button onClick={() => setSelectedTaskVolunteers(null)} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {selectedTaskVolunteers.volunteers.length === 0 ? (
                <p className="text-center text-muted-foreground py-4">No volunteers found.</p>
              ) : (
                <div className="space-y-4">
                  {selectedTaskVolunteers.volunteers.map(volunteer => (
                    <div key={volunteer.uid} className="flex items-center gap-4 p-3 rounded-xl bg-muted/30 border border-border">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {volunteer.displayName.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{volunteer.displayName}</p>
                        <p className="text-xs text-muted-foreground truncate">{volunteer.email}</p>
                        {volunteer.skills && volunteer.skills.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {volunteer.skills.slice(0, 3).map(skill => (
                              <span key={skill} className="text-[10px] px-1.5 py-0.5 rounded-full bg-primary/5 text-primary border border-primary/10">
                                {skill}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="px-6 py-4 bg-muted/20 border-t border-border flex justify-end">
              <button 
                onClick={() => setSelectedTaskVolunteers(null)}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};
