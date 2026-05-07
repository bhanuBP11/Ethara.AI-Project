import React, { useEffect, useState } from 'react';
import { getTasks, createTask, updateTask, deleteTask, getProjects, getUsers } from '../api';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, Edit2, Calendar } from 'lucide-react';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [projects, setProjects] = useState([]);
    const [users, setUsers] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [formData, setFormData] = useState({ title: '', description: '', assignedTo: '', projectId: '', dueDate: '', status: 'Pending' });
    const { user } = useAuth();

    useEffect(() => {
        fetchTasks();
        if (user?.role === 'Admin') {
            fetchProjectsAndUsers();
        }
    }, []);

    const fetchTasks = async () => {
        try {
            const { data } = await getTasks();
            setTasks(data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchProjectsAndUsers = async () => {
        try {
            const [pRes, uRes] = await Promise.all([getProjects(), getUsers()]);
            setProjects(pRes.data);
            setUsers(uRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createTask(formData);
            setShowModal(false);
            setFormData({ title: '', description: '', assignedTo: '', projectId: '', dueDate: '', status: 'Pending' });
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    };

    const handleStatusChange = async (taskId, newStatus) => {
        try {
            await updateTask(taskId, { status: newStatus });
            fetchTasks();
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await deleteTask(id);
                fetchTasks();
            } catch (err) {
                console.error(err);
            }
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tasks</h1>
                    <p className="text-gray-500 mt-2">Manage and track your tasks.</p>
                </div>
                {user?.role === 'Admin' && (
                    <button
                        onClick={() => setShowModal(true)}
                        className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                        <Plus className="w-5 h-5 mr-2" />
                        New Task
                    </button>
                )}
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-700">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Task</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Project</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Assigned To</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Due Date</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {tasks.map((task) => (
                            <tr key={task._id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                                <td className="px-6 py-4">
                                    <div className="text-sm font-medium text-gray-900 dark:text-white">{task.title}</div>
                                    <div className="text-xs text-gray-500">{task.description}</div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{task.projectId?.title}</td>
                                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">{task.assignedTo?.name}</td>
                                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">
                                    <div className="flex items-center">
                                        <Calendar className="w-4 h-4 mr-2" />
                                        {new Date(task.dueDate).toLocaleDateString()}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <select
                                        value={task.status}
                                        onChange={(e) => handleStatusChange(task._id, e.target.value)}
                                        className={`text-xs font-medium px-2 py-1 rounded-full border-none focus:ring-2 focus:ring-primary-500 ${
                                            task.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                            task.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                                        }`}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Completed">Completed</option>
                                    </select>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    {user?.role === 'Admin' && (
                                        <button onClick={() => handleDelete(task._id)} className="text-red-600 hover:text-red-900">
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-xl max-w-lg w-full p-8 overflow-y-auto max-h-[90vh]">
                        <h2 className="text-2xl font-bold mb-4">Create New Task</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium">Title</label>
                                <input type="text" required className="mt-1 block w-full px-3 py-2 border rounded-md" onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Description</label>
                                <textarea className="mt-1 block w-full px-3 py-2 border rounded-md" rows="2" onChange={(e) => setFormData({ ...formData, description: e.target.value })}></textarea>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium">Project</label>
                                    <select required className="mt-1 block w-full px-3 py-2 border rounded-md" onChange={(e) => setFormData({ ...formData, projectId: e.target.value })}>
                                        <option value="">Select Project</option>
                                        {projects.map(p => <option key={p._id} value={p._id}>{p.title}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium">Assign To</label>
                                    <select required className="mt-1 block w-full px-3 py-2 border rounded-md" onChange={(e) => setFormData({ ...formData, assignedTo: e.target.value })}>
                                        <option value="">Select User</option>
                                        {users.map(u => <option key={u._id} value={u._id}>{u.name}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium">Due Date</label>
                                <input type="date" required className="mt-1 block w-full px-3 py-2 border rounded-md" onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })} />
                            </div>
                            <div className="flex justify-end space-x-3 mt-6">
                                <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 text-gray-600">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">Create Task</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Tasks;
